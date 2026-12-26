// Ian's Valencia: content and map shapes only. Styling and layout live in ../guides/.
// Place: [name, text, tip, lat, lon, link, "check it's open" flag, booking link]
window.GUIDE = {
title: "Ian's Valencia", city: "Valencia", pdf: "ians-valencia.pdf",
list: "https://maps.app.goo.gl/1NfoM8p7u9kjTE877",
intro: "Favorite haunts from my time living in the city. Eat, drink, and wander well.",
checked: "Details last checked fall 2026.",
highlight: {title: "Don't miss: the Turia", text: "The city rerouted its river after a 1957 flood and turned the old riverbed into a 9 km ribbon of park. Rent a bike (or grab a Valenbisi) and ride it end to end, from Cabecera Park to the City of Arts and Sciences. It's the best way to see Valencia."},
sections: [
 {id:"old-town", name:"Ciutat Vella", sub:"The historic core: Gothic landmarks, El Carmen's lanes, and the big markets", groups:[
  ["Sights", [
   ["Plaça de la Reina & the Cathedral","the heart of the old town: a big pedestrian square leading up to the cathedral, home to a chalice many believe is the Holy Grail; climb the Miguelete bell tower for the view","Cathedral €12 with audio guide; the tower is a separate ticket. Sunday visits start at 2 PM.",39.4750,-0.3753,"https://www.google.com/maps/search/?api=1&query=Catedral+de+Valencia"],
   ["Plaça Redona","worth a quick peek for its unusual shape: a round little square from 1840, hidden inside a ring of buildings and long home to lace and haberdashery stalls","Locals used to call it El Clot, or \"the hole.\"",39.4736,-0.3766,"https://www.google.com/maps/search/?api=1&query=Pla%C3%A7a+Redona+Valencia"],
   ["La Lonja de la Seda","stunning Gothic silk exchange with twisting, palm-tree columns; right opposite the Mercat Central","Free on Sundays and holidays.",39.4744,-0.3784,"https://www.google.com/maps/search/?api=1&query=La+Lonja+de+la+Seda+Valencia"],
   ["Jardí Botànic","a hidden, 200-year-old garden oasis by the Torres de Quart; perfect for a quiet hour","Small entry fee. Closes on windy or rainy days.",39.4762,-0.3868,"https://www.google.com/maps/search/?api=1&query=Jard%C3%AD+Bot%C3%A0nic+Universitat+de+Val%C3%A8ncia"]]],
  ["Markets", [
   ["Mercat Central","a stunning Modernista market of iron, tiles, and stained glass; grab a bite at Ricard Camarena's Central Bar inside","Go in the morning, as stalls start closing early afternoon. Closed Sundays.",39.4735,-0.3790,"https://maps.google.com/?cid=1315899186325249421"]]],
  ["Food", [
   ["Le Favole","the carbonara tossed in a parmesan wheel is the move, and we loved it as much for the kids' playground out front as for the food","Book ahead; it gets busy.",39.4722,-0.3785,"https://maps.google.com/?cid=5739549716421363041"],
   ["Bacaro","tiny, charming Italian spot; grab a terrace vermouth and order the croquetas","Closed Sunday and Monday. It's small, so book.",39.4718,-0.3718,"https://maps.google.com/?cid=16006208609112366218"],
   ["Restaurante Yuso","solid paella and rice dishes on the pretty Plaça del Carme","Book on weekends, and make sure it's the Plaça del Carme branch.",39.4792,-0.3789,"https://maps.google.com/?cid=17035102046038072159"],
   ["Tagomago","very reasonable set menu and a great terrace, right in the old town; easy to book online","Weekday lunch menu is about €15 for three courses; a bit more at night and on weekends.",39.4720,-0.3738,"https://maps.google.com/?cid=9582617584244095961",0,"https://www.covermanager.com/reserve/module_restaurant/restaurante-tagomago-valencia/english"],
   ["La Calita","great veggie options and a lovely terrace tucked away behind the restaurant","Book ahead at busy times.",39.4748,-0.3764,"https://www.google.com/maps/search/?api=1&query=La+Calita+Carrer+de+la+Tapineria+16+Valencia"],
   ["Helen Berger","on the fancier side, but a lifesaver if you want an early dinner; the kitchen serves all day, while many places don't open until 7:30 PM or later","Inside the Helen Berger hotel.",39.4723,-0.3725,"https://www.google.com/maps/search/?api=1&query=Restaurante+Helen+Berger+Valencia",0,"https://www.opentable.com/r/helen-berger-valencia"]]],
  ["Coffee", [
   ["Syra Coffee","solid specialty coffee, and the cardamom buns are a good reason to stop in","The Roger de Llòria branch.",39.4693,-0.3750,"https://maps.google.com/?cid=8116576843712424740"]]]]},
 {id:"ruzafa", name:"Ruzafa & L'Eixample", sub:"The buzziest food-and-coffee streets, just south of the center", groups:[
  ["Parks", [
   ["Parc Central","cool new park on old railway land, with fountains, themed gardens, restored rail warehouses, and a play area for kids; easy to pair with coffee or lunch in Ruzafa","Free. Opens 8 AM; closes 7 PM in fall and winter, 9 PM in spring and summer.",39.4576,-0.3785,"https://www.google.com/maps/search/?api=1&query=Parc+Central+Valencia"]]],
  ["Markets", [
   ["Mercado de Colón","gorgeous Modernista market hall turned into cafés and bars; perfect for drinks on the terrace","Open late, until 2 AM (3 AM on Fridays and Saturdays).",39.4690,-0.3684,"https://maps.google.com/?cid=17317955146019029535"]]],
  ["Food", [
   ["Chick Shack","really good fried chicken, including the sandwiches","Open from 12:30 PM straight through to midnight. Closed Tuesdays.",39.4607,-0.3729,"https://www.google.com/maps/search/?api=1&query=Chick+Shack+Carrer+de+Cadis+Valencia",0,"https://chickshack.es/es/reservas"]]],
  ["Coffee", [
   ["Bluebell Coffee Roasters","Valencia's specialty-coffee pioneer; excellent filter coffee and brunch","",39.4619,-0.3758,"https://maps.google.com/?cid=13958552449102137194"],
   ["East Crema Coffee","sleek, minimalist specialty coffee; stick to the filter coffee rather than the food","",39.4704,-0.3676,"https://maps.google.com/?cid=12120935592092373122"]]],
  ["Gelato", [
   ["Gelateria La Romana","proper Italian gelato near Gran Vía; the creamy flavors are the stars","",39.4669,-0.3679,"https://maps.google.com/?cid=7005629276119079255"]]]]},
 {id:"pla-del-real", name:"El Pla del Real", sub:"Our old neighborhood: leafy streets around the Viveros gardens and the Fine Arts museum", groups:[
  ["Parks", [
   ["Jardines del Real (Viveros)","Valencia's prettiest park, on the old royal palace grounds, with fountains, rose gardens, and a big playground","Free. Opens 7:30 AM; closes 8:30 PM in winter, 9:30 PM in summer.",39.4795,-0.3680,"https://www.google.com/maps/search/?api=1&query=Jardines+del+Real+Viveros+Valencia"]]],
  ["Museums", [
   ["Museo de Bellas Artes","fine-arts museum in a grand old palace right beside the Viveros gardens; look for Velázquez's self-portrait, plus works by Goya, El Greco, and Valencia's own Sorolla","Free. Open 10 AM–8 PM; closed Mondays.",39.4793,-0.3710,"https://www.google.com/maps/search/?api=1&query=Museo+de+Bellas+Artes+de+Valencia"]]],
  ["Food", [
   ["Hundred","officially one of the best burgers in the world (No. 1 three years running!)","Book ahead.",39.4754,-0.3630,"https://maps.google.com/?cid=18377340143396503994"]]],
  ["Coffee", [
   ["Navel Brunch & Coffee","our old neighborhood spot, and finally some legitimately good coffee in the area; say hi to Javi, the owner","Weekdays only.",39.4802,-0.3633,"https://maps.google.com/?cid=7419440916959627857"]]]]},
 {id:"alameda", name:"Alameda & the City of Arts and Sciences", sub:"Down the Turia toward Calatrava's futuristic complex", groups:[
  ["Sights", [
   ["City of Arts and Sciences","worth seeing even just from outside, ideally at the end of a Turia bike ride","The Oceanogràfic aquarium is the ticket most worth buying.",39.4555,-0.3530,"https://www.google.com/maps/search/?api=1&query=Ciudad+de+las+Artes+y+las+Ciencias+Valencia"]]],
  ["Food", [
   ["Arrosseria Flor de València","come for the rice, which is some of the best in the city","Book online and order your rice before noon on the day.",39.4681,-0.3558,"https://maps.google.com/?cid=1105523997542275738"]]]]},
 {id:"benimaclet", name:"Benimaclet", sub:"A village-y, student-y neighborhood north of the river", groups:[
  ["Food", [
   ["El Aprendiz de Tapas","creative fusion tapas on a buzzy square; the octopus and ceviche are standouts","Book on weekends.",39.4822,-0.3602,"https://maps.google.com/?cid=15413679378283883065"],
   ["Bar La Negri","lively neighborhood bar with creative tapas; the oversized croquetas are a favorite","Closed Mondays; lunch only on Sundays. Reservations are online only, and it fills up on weekends.",39.48736,-0.36481,"https://maps.google.com/?cid=430277217445908919",0,"https://www.covermanager.com/reservation/module_restaurant/restaurante-lanegri/english"]]]]},
 {id:"cabanyal", name:"Cabanyal & the beaches", sub:"The old fishermen's quarter of tiled houses, and the city beach", groups:[
  ["Beaches", [
   ["Malvarrosa","the classic city beach; go for a swim, then a long paella lunch on the promenade","",39.4785,-0.3245,"https://www.google.com/maps/search/?api=1&query=Playa+de+la+Malvarrosa+Valencia"]]],
  ["Food & drinks", [
   ["La Pepica","beachfront classic and a one-time Hemingway favorite; the paella isn't as good as at Yuso or Flor de València, but it's perfectly fine if you want to eat near the beach","Open daily for lunch and dinner; €30 minimum per person.",39.4634,-0.3235,"https://maps.google.com/?cid=17890279328114081318",0,"https://www.covermanager.com/reservation/module_restaurant/restaurante-lapepica/english"],
   ["Mercader Cabanyal","great food hall in a beautifully restored barrel factory; lots of choice, ideal before or after the beach","Open daily.",39.4696,-0.3341,"https://maps.google.com/?cid=8573712221011967978"],
   ["Mercabanyal","lively open-air food hall a stone's throw from the beach; grab a bit of everything and a drink","Evenings only Mon–Thu; from noon Fri–Sun.",39.4721,-0.3257,"https://maps.google.com/?cid=17736078642580819922",1],
   ["Madre","Latin-inspired sharing plates and cocktails on a lovely terrace, right by Mercabanyal; turns into more of a club as the night goes on","Evenings only Mon–Thu; from noon Fri–Sun.",39.4723,-0.3259,"https://maps.google.com/?cid=14382268382365515230"],
   ["Fets","neighborhood spot for tapas and sharing plates; whatever you order, save room for the fabulous Basque cheesecake","Check the hours before you go; some days it's dinner only.",39.4672,-0.3307,"https://maps.google.com/?cid=3266165875152165359"],
   ["La Fábrica de Hielo","1920s ice factory turned arty hangout near the beach; live jazz, flea markets, and cold beers","Check its listings before you go.",39.4697,-0.3250,"https://maps.google.com/?cid=14567871498706068732",1]]]]}
],
extras: {id:"extras", name:"Extras!", sub:"Worth leaving the center for", groups:[["Farther afield", [
 ["Bioparc Valencia","we like this one; the animal enclosures are more like natural habitats, which makes it much nicer than the average zoo","At the Cabecera Park end of the Turia. Opens 10 AM; prices vary by date.",0,0,"https://www.google.com/maps/search/?api=1&query=Bioparc+Valencia"],
 ["La Albufera","peaceful lagoon and wetland reserve; spot birds at the Racó de l'Olla center, then catch a sunset boat ride from El Palmar","The center is open 9 AM–2 PM only. Bus 24 or 25 from the city, about 20 minutes.",0,0,"https://maps.google.com/?cid=4425380577350111516"],
 ["Castell de Xàtiva","massive hilltop double fortress with sweeping views; Star Wars fans will recognize it from Andor season 2","C2 train from Estació del Nord, about 40–60 minutes. Closed Mondays; buy tickets online.",0,0,"https://maps.google.com/?cid=6612490457947618006"]]]]},
bye: "Bon viatge! 🍊",
map: {
 w: 600, h: 370, lat: [39.452, 39.4901], lon: [-0.395, -0.315], kLat: 39.47,
 coast: [[39.4950,-0.3240],[39.49,-0.3238],[39.483,-0.3235],[39.479,-0.3232],[39.475,-0.3228],[39.471,-0.322],[39.467,-0.321],[39.463,-0.319],[39.4618,-0.3232],[39.458,-0.325],[39.453,-0.3255],[39.448,-0.3255]], coastEnd: [[600,370],[600,-60]],
 park: "M-12,149 28,126 57,115 76,105 93,92 110,85 115,85 127,89 141,99 147,101 149,103 184,131 192,140 207,165 211,168 212,172 227,194 252,247 262,277 273,297 290,302 306,310 309,316 316,322 322,323 336,335 338,342 345,348 352,346 360,349 378,353 395,351 398,350 398,345 396,344 385,345 375,344 366,341 357,335 353,334 350,329 313,296 310,295 306,291 297,289 286,282 281,280 280,276 270,257 264,239 259,237 257,235 256,230 258,224 243,190 226,163 223,161 222,158 204,129 184,112 178,108 171,100 161,94 149,82 133,72 110,70 99,73 86,79 50,101 21,113 -19,135 -20,136 -20,151Z",
 labels: [["Turia gardens",39.4833,-0.3892,"mute"],["Mediterranean",39.4770,-0.3183,"blue",-90]],
 areas: [
 ["old-town",88,122,["Ciutat","Vella"],"M206,147 197,133 187,123 180,118 170,109 166,106 157,99 146,91 142,88 137,84 132,83 123,79 118,78 111,77 106,78 101,80 87,87 65,101 59,105 49,109 44,112 35,115 82,201 87,191 88,193 103,208 107,210 113,212 116,213 127,217 129,217 137,220 143,222 149,223 151,223 153,222 160,215 171,205 179,198 185,191 193,183 197,177 201,175 210,170 217,165 210,154Z"],
 ["ruzafa",192,247,["Ruzafa &","L'Eixample"],"M259,246 251,228 240,204 238,198 235,193 217,165 210,170 201,175 197,177 193,183 185,191 179,198 171,205 160,215 153,222 151,223 149,223 143,222 137,220 126,262 104,345 145,322 253,264 264,259 262,254Z"],
 ["pla-del-real",262,182,["El Pla","del Real"],"M298,114 296,113 284,102 268,86 241,61 245,51 236,48 236,46 227,37 222,43 204,36 197,34 196,37 193,36 192,39 188,37 165,84 157,99 166,106 170,109 180,118 187,123 197,133 206,147 210,154 217,165 235,193 238,198 240,204 251,228 259,246 262,254 264,259 272,257 276,254 278,251 279,248 305,181 319,143 310,140 311,137 313,130 313,129 317,118 310,115 303,112 302,116Z"],
 ["alameda",346,286,["City of Arts","& Sciences"],"M278,251 276,254 272,257 264,259 266,265 269,273 275,283 277,286 282,290 270,295 270,298 274,301 278,305 276,308 257,337 250,347 243,352 244,356 222,390 264,390 324,357 360,370 362,366 369,351 377,353 380,353 386,353 393,352 400,351 402,335 404,323 406,313 385,307 394,296 354,283 326,273 337,242 328,239 339,204 347,208 350,198 321,187 305,181 279,248Z"],
 ["benimaclet",262,48,["Benimaclet"],"M190,33 188,37 192,39 193,36 196,37 197,34 204,36 222,43 227,37 236,46 236,48 245,51 241,61 268,86 284,102 296,113 298,114 302,116 303,112 305,107 309,101 311,97 316,92 327,83 305,74 309,43 298,41 289,40 291,30 280,29 283,14 273,13 261,11 259,15 245,15 245,16 240,21 241,22 233,31 218,17 227,9 222,4 210,13 205,17 198,21 193,27 191,32Z"],
 ["cabanyal",499,92,["Cabanyal"],"M462,136 456,168 455,180 452,185 450,195 450,201 452,210 451,210 449,226 447,236 445,240 443,246 440,253 438,256 486,265 507,262 566,263 563,253 562,246 559,239 556,228 555,224 554,220 553,216 551,209 550,199 548,194 545,174 544,166 543,160 542,151 541,147 540,134 540,132 540,124 539,115 538,109 537,95 537,88 536,70 536,68 536,58 525,58 520,58 504,57 484,49 481,46 477,42 474,58 470,79 467,102 464,128 463,137Z"]
]
}
};
