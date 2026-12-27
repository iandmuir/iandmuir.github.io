"""Refresh every city guide after an edit.

Usage: python guides/build.py [--standalone CITY=FOLDER ...]

For each folder with a data.js: stamps new version numbers into index.html (so browsers
fetch the latest files), rebuilds the PDF, and redraws share.png, the picture shown when
someone shares the link. --standalone also saves a single-file HTML
copy and the PDF to a folder of your choice. Needs Microsoft Edge or Chrome.
"""
import hashlib, os, re, shutil, subprocess, sys, tempfile, time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SHARED = [ROOT / "guides" / f for f in ("guide.css", "guide.js")]
BROWSERS = [r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe", r"C:\Program Files\Google\Chrome\Application\chrome.exe",
            "/usr/bin/google-chrome", "/usr/bin/chromium"]
browser = next(b for b in BROWSERS if os.path.exists(b))
copies = dict(a.split("=", 1) for a in sys.argv[1:] if "=" in a)

# The link picture is the page's own title and map, laid out at 1200x630.
SHARE_CSS = """<style>:root{color-scheme:light!important}nav,main,.extras,footer,.ck,.acts{display:none!important}
.hero{height:630px;padding:0 0 0 64px!important;overflow:hidden}.hero .in{max-width:none;height:100%;grid-template-columns:400px 1fr;gap:44px;align-items:center}
.hero h1{font-size:76px}.hero p{font-size:27px;margin-top:22px}.hero .map{height:100%;border-radius:0;background:var(--land);display:flex;align-items:flex-end}</style>"""

def norm(p): return p.read_bytes().replace(b"\r\n", b"\n")

for data in sorted(ROOT.glob("*/data.js")):
    city, page = data.parent, data.parent / "index.html"
    html = page.read_text(encoding="utf-8")
    bare = re.sub(r'\?v=\w+|GUIDE_VERSION = "\w+"', "", html).encode()
    v = hashlib.sha256(b"".join(map(norm, SHARED + [data])) + SHARE_CSS.encode() + bare).hexdigest()[:8]
    pdf = city / re.search(r'pdf: "([^"]+)"', data.read_text(encoding="utf-8"))[1]
    new = re.sub(r"\?v=\w+", f"?v={v}", re.sub(r'GUIDE_VERSION = "\w+"', f'GUIDE_VERSION = "{v}"', html))
    share = city / "share.png"
    if new != html or not pdf.exists() or not share.exists():
        page.write_text(new, encoding="utf-8", newline="\n")
        with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
            fresh = Path(tmp) / "new.pdf"
            subprocess.run([browser, "--headless", "--disable-gpu", f"--user-data-dir={Path(tmp) / 'profile'}", "--no-pdf-header-footer",
                            "--virtual-time-budget=8000", f"--print-to-pdf={fresh}", page.as_uri()], stderr=subprocess.DEVNULL, stdout=subprocess.DEVNULL)
            for _ in range(40):
                if fresh.exists() and fresh.stat().st_size: break
                time.sleep(.5)
            assert fresh.exists() and fresh.stat().st_size, f"No PDF for {city.name}"
            time.sleep(1)
            shutil.copyfile(fresh, pdf)
            card, shot = Path(tmp) / "card.html", Path(tmp) / "share.png"
            card.write_text(new.replace("<head>", f'<head><base href="{page.as_uri()}">', 1).replace("</head>", SHARE_CSS + "</head>", 1), encoding="utf-8")
            subprocess.run([browser, "--headless", "--disable-gpu", "--hide-scrollbars", f"--user-data-dir={Path(tmp) / 'profile2'}", "--window-size=1200,630",
                            "--virtual-time-budget=8000", f"--screenshot={shot}", card.as_uri()], stderr=subprocess.DEVNULL, stdout=subprocess.DEVNULL)
            for _ in range(40):
                if shot.exists() and shot.stat().st_size: break
                time.sleep(.5)
            assert shot.exists() and shot.stat().st_size, f"No link picture for {city.name}"
            time.sleep(1)
            shutil.copyfile(shot, share)
        print(f"{city.name}: updated to {v}")
    else:
        print(f"{city.name}: already up to date")
    if city.name in copies:
        out, title = Path(copies[city.name]), re.search(r"<title>(.*?)</title>", new)[1]
        one = re.sub(r'<link rel="stylesheet" href="\.\./guides/guide\.css[^>]*>', lambda m: "<style>\n" + norm(SHARED[0]).decode() + "</style>", new)
        one = re.sub(r'<script src="data\.js[^>]*></script>', lambda m: "<script>\n" + norm(data).decode() + "</script>", one)
        one = re.sub(r'<script src="\.\./guides/guide\.js[^>]*></script>', lambda m: "<script>\n" + norm(SHARED[1]).decode() + "</script>", one)
        one = one.replace(f'GUIDE_VERSION = "{v}"', 'GUIDE_VERSION = ""')
        year = time.strftime("%Y")
        (out / f"{title} Recommendations {year}.html").write_text(one.replace(f'pdf: "{pdf.name}"', f'pdf: "{title} Recommendations {year}.pdf"'), encoding="utf-8")
        shutil.copyfile(pdf, out / f"{title} Recommendations {year}.pdf")
        print(f"  copied to {out}")
