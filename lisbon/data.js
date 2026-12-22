// Ian's Lisbon: content and map shapes only. Styling and layout live in ../guides/.
// Place: [name, text, tip, lat, lon, link or map search, "check it's open" flag, booking link, same number as]
// A place with several spots uses [[name, map search], ...] and [[lat, lon], ...].
window.GUIDE = {
title: "Ian's Lisbon", city: "Lisbon", pdf: "ians-lisbon.pdf",
intro: "Favorite haunts from my time living in the city. Eat, drink, and wander well.",
checked: "Details last checked in 2026.",
sections: [
 {id:"principe-real", name:"Príncipe Real, São Bento & Rato", sub:"Trendy areas just northwest of downtown", groups:[
  ["Views", [
   ["Miradouro de São Pedro de Alcântara","one of my favorite spots in the city, with a great view of Baixa and the castle","",38.71546,-9.14404]]],
  ["Drinks", [
   [[["Pavilhão Chinês"],["Foxtrot","Foxtrot bar"],["Procópio","Procópio bar"]],"a trio of Lisbon classics with super funky décor and great atmosphere","",[[38.71580,-9.14676],[38.71392,-9.15188],[38.72184,-9.15509]]],
   ["Gin Lovers","housed inside a really cool old Moorish-style palace, the Embaixada","",38.71688,-9.14831,"Gin Lovers Príncipe Real"],
   ["Quiosque Príncipe Real","weeknight happy hour with the locals, if the weather is good","",38.71624,-9.14788],
   ["Lost In","drinks with a great view from a colorful, India-inspired terrace","",38.71587,-9.14630,"Lost In Esplanada Bar"]]],
  ["Food", [
   ["A Cevicheria","amazing ceviche, but no reservations and typically long waits","",38.71596,-9.14750],
   ["Atalho Real","fantastic steaks and burgers in the same old palace as Gin Lovers","",38.71695,-9.14821],
   ["Frangasqueira Nacional","take-away piri-piri chicken that is mouth-watering and cheap","",38.71669,-9.15054],
   ["Cafeh Tehran","charming Iranian restaurant on Praça das Flores; the owner reminds me of Amélie Poulain","",38.71517,-9.15193],
   ["Seagull Method","a delicious and creative brunch spot","",38.71467,-9.14995,"Seagull Method Cafe"]]],
  ["Coffee", [
   ["Seagull Method","as above; the coffee is just as good as the brunch","",0,0,"Seagull Method Cafe",0,"","Seagull Method"],
   ["Neighbourhood","coffee shop owned by friendly Australians","Two locations: Santos and Graça.",[[38.70857,-9.15162],[38.71825,-9.12976]],0,"Neighbourhood Café"]]],
  ["Gelato", [
   ["Nannarella","probably the most popular gelato in Lisbon; made by Italians","",38.71416,-9.15317],
   ["Nivà","a competitor to Nannarella that makes incredibly rich gelato","",38.71726,-9.15013,"Nivà Gelato Príncipe Real"]]]]},
 {id:"alfama", name:"Alfama, Castelo & Graça", sub:"The classic trio of old neighborhoods just east of the core", groups:[
  ["Sights & activities", [
   ["Wander the side streets","particularly those directly below the Miradouro de Santa Luzia","",38.71120,-9.12900,"Alfama"],
   ["Castelo de São Jorge","old Moorish castle with great views of the city","",38.71393,-9.13348]]],
  ["Views", [
   [[["Miradouro das Portas do Sol"],["Miradouro de Santa Luzia"]],"side by side, looking out over Alfama and the river","",[[38.71215,-9.13025]]],
   ["Miradouro da Graça","","",38.71652,-9.13154]]],
  ["Drinks", [
   ["Chapitô à Mesa","circus school with a super view; the food is average, so go for drinks","",38.71158,-9.13387],
   ["Café da Garagem","hidden gem of a bar with great views east of the city, tucked inside the Teatro Taborda; it's where I ended up on my first date with my now wife!","",38.71483,-9.13281,"Café da Garagem Teatro Taborda"],
   ["Botequim da Graça","hole-in-the-wall with great atmosphere, but smoky!","",38.71599,-9.13050],
   ["Crafty Corner","a great way to try local craft beers, if that's your thing","Moved here from Cais do Sodré.",38.70948,-9.13185]]],
  ["Food", [
   [[["Mesa de Frades"],["Clube de Fado"]],"go to either for fado that's the real deal; avoid Baiuca at all costs, as it's a tourist trap","",[[38.71304,-9.12609],[38.70964,-9.13120]]],
   ["A Muralha","a classic tasca experience","",38.71160,-9.12728,"A Muralha Tasca Típica"]]]]},
 {id:"baixa", name:"Baixa & Chiado", sub:"Downtown", groups:[
  ["Sights & activities", [
   ["Elevador de Santa Justa","an Eiffel-esque elevator up to the ruins of the Convento do Carmo; honestly, just walk around it rather than riding it","Closed to riders since September 2025.",38.71212,-9.13938],
   ["Café A Brasileira","just to check out the statue of Fernando Pessoa outside","",38.71068,-9.14201],
   ["Rossio Square","the train station and the National Theater are worth seeing","",38.71376,-9.13934],
   ["Rua Augusta","pedestrian street running from Rossio down to Praça do Comércio (aka Terreiro do Paço), a big, beautiful square facing the river","",38.70960,-9.13725]]],
  ["Drinks", [
   ["A Ginjinha","hole-in-the-wall near Rossio serving sour-cherry brandy, popular with tourists and senior Lisboetas alike; try it in the chocolate cup","",38.71470,-9.13906],
   ["By the Wine","awesome décor and a great wine selection; also does tasty food","",38.70900,-9.14368]]],
  ["Food", [
   ["Manteigaria","a real contender for best pastéis de nata; little to no queue, and open late","",38.71076,-9.14406,"Manteigaria Rua do Loreto"],
   [[["Bairro do Avillez"],["Mini Bar","Mini Bar José Avillez"],["Cantinho do Avillez"],["Belcanto"]],"all by the same chef, José Avillez, from casual to two Michelin stars","",[[38.71225,-9.14234],[38.70871,-9.14206],[38.71006,-9.14149]]]]]]},
 {id:"liberdade", name:"Avenida da Liberdade", sub:"Lisbon's main boulevard, lined with trees, luxury stores, and kiosks; essentially the city's Champs-Élysées", groups:[
  ["Views", [
   ["Miradouro do Parque Eduardo VII","great view down the length of Avenida da Liberdade and the heart of Lisbon","",38.73034,-9.15439]]],
  ["Sights & activities", [
   ["Estufa Fria","a real hidden gem; a relatively large botanical garden with a wide variety of plants (perhaps mostly for lovers of vegetation)","",38.72933,-9.15550]]],
  ["Drinks", [
   ["Red Frog","moody speakeasy serving fantastic cocktails","",38.71818,-9.14473,"Red Frog Speakeasy"]]],
  ["Food", [
   ["Solar dos Presuntos","traditional Portuguese food, done properly","",38.71774,-9.14173],
   ["Casa do Alentejo","traditional, simple (and cheap!) Portuguese food and wine in a spectacular Moorish-revival interior","",38.71604,-9.13985]]],
  ["Coffee", [
   ["Fábrica Coffee Roasters","one of the best new-wave coffee shops in Lisbon","",38.71757,-9.14160]]]]},
 {id:"alcantara", name:"Alcântara", sub:"Old warehouse district along the river, a ways west of the core", groups:[
  ["Sights & activities", [
   ["LX Factory","go to Ler Devagar, an old printing press turned into a super cool bookstore","",38.70276,-9.17843]]],
  ["Drinks", [
   ["Café na Fábrica","for a drink outside, if the weather is nice","",38.70340,-9.17880,"Café na Fábrica LX Factory",1]]]]},
 {id:"bairro-alto", name:"Bairro Alto", sub:"Nightlife hub at the northwest edge of downtown", groups:[
  ["Drinks", [
   ["Bar-hopping","head to Rua da Atalaia, Rua do Diário de Notícias, and Rua da Barroca; things get a bit messy, particularly on weekends","",38.71277,-9.14503,"Rua da Atalaia"],
   ["SPOT","great live music on Fridays and Saturdays","",38.71170,-9.14493,"SPOT Bairro Alto",1],
   ["Galeria Zé dos Bois (ZDB)","bar and live music in an arts space","",38.71176,-9.14456,"Galeria Zé dos Bois"],
   [[["Park","Park Rooftop Bar"],["BA Terrace","Bairro Alto Hotel rooftop terrace"]],"great rooftop bars, one atop a parking garage and the other atop the Bairro Alto Hotel","",[[38.71120,-9.14761],[38.71029,-9.14328]]]]],
  ["Food", [
   ["A Nossa Casa","creative and delicious smallish plates","Book ahead.",38.71183,-9.14496],
   ["Bistro 100 Maneiras","for a fancier culinary experience","",38.71209,-9.14286],
   ["Tasca do Chico","beloved hole-in-the-wall fado joint","",38.71163,-9.14413,"Tasca do Chico Bairro Alto"]]]]},
 {id:"cais", name:"Cais do Sodré & Santos", sub:"Lively waterfront neighborhood", groups:[
  ["Drinks", [
   ["Pink Street","officially Rua Nova do Carvalho, a bar-lined street paved in pink; the best bar there is Pensão Amor, an old converted brothel, though most people drink on the street in summer","",38.70724,-9.14380,"Pensão Amor"]]],
  ["Food", [
   ["Churrasqueira da Paz","amazing tasca with super fresh fish and meat; cheap, but cash only!","",38.71237,-9.15179],
   ["Time Out Market","lunch or dinner in the Mercado da Ribeira food court, with outposts of some of the most popular local restaurants, including a bunch from Michelin-starred chefs","",38.70709,-9.14590],
   ["Fumeiro de Santa Catarina","great Portuguese small plates, all of which are smoked","",38.70991,-9.14918],
   [[["Fauna & Flora","Fauna & Flora Santos"],["The Mill","The Mill cafe"],["Dear Breakfast","Dear Breakfast Rua das Gaivotas"]],"the brunch circuit","",[[38.70855,-9.15379],[38.71078,-9.14978],[38.70965,-9.15128]]]]],
  ["Clubbing", [
   [[["Tokyo","Tokyo Lisboa Cais do Gás"],["Jamaica","Jamaica Cais do Gás"]],"legendary clubs (Jamaica for 80s music), now in riverfront warehouses just behind Cais do Sodré station","",[[38.70525,-9.14678]]]]]]},
 {id:"mouraria", name:"Mouraria & Martim Moniz", sub:"Classic, gentrifying neighborhood just northeast of downtown", groups:[
  ["Drinks", [
   ["Casa Independente","one of the funkiest bars in Lisbon","",38.72084,-9.13465,"Casa Independente","closing at the end of 2026"],
   ["Topo","great rooftop bar atop the Martim Moniz shopping center","",38.71684,-9.13653,"Topo Martim Moniz"]]],
  ["Food", [
   ["Cervejaria Ramiro","best seafood restaurant in town, but prepare to queue!","",38.72020,-9.13571]]]]},
 {id:"belem", name:"Belém", sub:"Just west of the core", color:1, groups:[
  ["Sights & activities", [
   ["Mosteiro dos Jerónimos","a wonderful old monastery that mostly survived the great earthquake of 1755","",38.69775,-9.20559],
   ["Padrão dos Descobrimentos","cool monument celebrating the Portuguese discoveries of the 15th and 16th centuries","",38.69361,-9.20570],
   ["Torre de Belém","wonderful old defense tower; best viewed from the outside","",38.69159,-9.21593]]],
  ["Museums", [
   ["MAAT","art, architecture, and tech museum right on the river; it's beautiful","",38.69593,-9.19362],
   ["Centro Cultural de Belém","the contemporary art museum here is worth a look","Now called MAC/CCB; it was the Berardo Collection.",38.69531,-9.20854]]],
  ["Food", [
   ["Pastéis de Belém","the original makers of the pastel de nata, and perhaps still the best; don't queue for take-out, but go through the left-side doorway to the huge tea room in the back","",38.69748,-9.20332]]]]}
],
extras: {id:"extras", name:"Extras!", sub:"Worth leaving the center for", groups:[["Farther afield", [
 ["Sintra","highly recommended day trip; the Quinta da Regaleira is particularly delightful, and the Moorish castle has fantastic views and is surprisingly verdant; the Pena Palace is quirky but, in my opinion, not all that memorable","",0,0,"https://www.google.com/maps/search/?api=1&query=Quinta+da+Regaleira+Sintra"],
 ["Panorâmico de Monsanto","catch an Uber up for 360-degree views of the city from an abandoned restaurant","Check the hours before you go."],
 ["Cascais & Estoril","lovely little seaside towns worth visiting","",0,0,"https://www.google.com/maps/search/?api=1&query=Cascais+Portugal"],
 [[["Museu dos Coches","Museu Nacional dos Coches"],["Museu de Arte Antiga","Museu Nacional de Arte Antiga"]],"more museums, if you have time"]]]]},
gone: "Gone but not forgotten: Season, Rio Maravilha, Pistola y Corazón, and Musicbox, whose team now runs Casa Capitão in Beato.",
bye: "Boa viagem! 🍷",
map: {
 w: 600, h: 456, lat: [38.704,38.7316], lon: [-9.166,-9.1195], kLat: 38.715, gap: 18,
 water: "M599,265 592,275 593,277 526,359 482,390 478,384 459,394 459,393 474,385 471,378 435,397 434,401 436,404 437,404 453,397 454,397 450,400 450,401 432,410 430,410 431,411 404,421 403,420 402,420 397,406 388,409 388,416 386,417 382,413 376,416 359,417 356,418 357,421 317,434 316,431 303,436 298,437 296,437 287,441 286,441 286,440 285,437 275,439 275,440 268,441 267,442 267,441 260,443 261,443 260,444 259,443 254,444 250,442 250,443 249,443 249,441 245,439 244,441 245,439 234,433 233,436 232,435 233,433 228,431 227,433 228,431 222,428 221,431 216,428 143,445 141,448 143,460 132,463 129,448 114,452 118,460 116,461 114,457 111,458 113,461 111,462 109,459 107,460 108,462 90,467 89,471 615,471 615,251Z",
 labels: [["Tagus",38.7062,-9.1300,"blue"]],
 areas: [
  ["principe-real",150,205,["Príncipe","Real"],"M161,330 168,335 173,337 177,339 179,343 183,345 185,345 189,345 197,342 212,340 212,338 209,332 212,331 214,335 219,334 222,321 224,321 227,300 229,300 238,301 239,292 239,289 238,279 236,268 235,259 235,256 236,254 234,251 228,247 232,236 234,235 233,233 234,233 232,231 237,223 237,223 242,221 244,224 261,216 259,213 261,212 261,207 264,207 267,202 249,195 244,194 238,194 233,194 224,195 221,195 210,180 161,108 144,109 124,111 110,112 93,116 81,118 69,121 85,135 115,156 129,175 134,182 135,187 136,190 134,196 135,218 140,237 144,255 146,260 149,266 161,287 163,291 170,320Z"],
  ["alfama",540,262,["Alfama","& Graça"],"M409,313 410,313 410,316 412,318 413,320 415,320 420,326 420,326 418,331 422,334 422,338 415,342 414,341 407,355 407,370 417,372 430,375 431,378 434,389 427,394 425,394 428,402 429,403 431,402 433,408 440,405 436,404 434,401 435,397 447,391 471,378 475,386 478,384 482,390 526,359 565,311 555,303 548,296 549,294 558,284 569,270 581,256 589,247 585,243 570,232 557,224 553,228 530,230 529,218 528,216 531,209 529,202 532,199 525,193 515,185 511,190 510,178 507,176 506,173 491,172 478,170 472,169 463,168 457,164 442,137 440,139 434,144 444,153 446,156 446,159 440,181 439,183 426,193 421,202 421,209 418,213 415,209 409,209 410,216 412,222 430,241 432,246 434,261 435,264 439,267 442,271 446,277 449,283 451,283 452,282 454,286 447,294 446,292 443,292 441,286 439,283 437,282 432,282 424,283 418,283 415,284 413,286 412,288 412,292 411,294 410,299 410,299 410,304 408,304Z"],
  ["baixa",405,385,["Baixa"],"M315,430 317,434 357,421 356,418 372,413 372,414 381,411 383,413 387,417 388,411 388,409 397,406 402,420 419,414 419,413 427,410 433,408 431,402 429,403 428,402 425,394 427,394 434,389 431,378 430,375 417,372 407,370 407,355 414,341 390,329 384,312 379,297 382,284 389,266 390,267 395,256 396,253 398,250 400,247 400,240 402,232 400,226 400,202 400,195 392,195 393,192 387,191 378,189 374,207 382,220 378,230 384,239 376,246 372,246 368,258 361,271 356,271 356,273 348,273 348,269 342,259 338,255 334,257 332,255 330,255 321,243 312,250 301,255 296,260 291,273 305,289 309,293 312,292 314,299 310,299 300,307 294,308 297,323 298,328 297,348 306,349 301,391 316,390 319,390 320,393 320,398 325,396 326,400 310,405 314,417 318,430Z"],
  ["liberdade",290,140,["Avenida da","Liberdade"],"M210,180 221,195 224,195 233,194 238,194 244,194 249,195 267,202 264,207 261,207 261,212 259,213 261,216 244,224 242,221 237,223 237,223 232,231 234,233 233,233 234,235 232,236 228,247 234,251 236,254 240,257 243,258 255,262 270,266 281,261 288,274 291,273 296,260 301,255 312,250 321,243 330,255 332,255 334,257 338,255 342,259 348,269 348,273 356,273 356,271 361,271 368,258 372,246 376,246 384,239 378,230 382,220 374,207 378,189 370,187 377,169 379,140 378,135 375,134 372,132 362,122 362,121 362,107 361,68 307,65 314,77 313,78 307,85 305,97 299,93 299,93 293,86 283,71 270,52 267,53 250,57 245,59 235,59 233,58 231,54 206,105 161,108ZM120,36 119,36 116,38 161,105 164,105 178,103 179,102 191,101 193,97 197,91 202,90 207,89 209,88 211,84 212,82 213,80 216,74 215,73 217,70 216,68 211,61 204,51 176,10 172,5 171,4 170,5 122,38Z"],
  ["bairro-alto",291,289,["Bairro Alto"],"M319,390 316,390 301,391 306,349 297,348 298,328 297,323 294,308 300,307 310,299 314,299 312,292 309,293 305,289 291,273 288,274 281,261 270,266 255,262 260,281 265,301 267,319 263,344 268,345 267,360 268,371 275,373 274,379 293,381 292,395 300,398 303,398 320,393Z"],
  ["cais",110,425,["Santos"],"M90,466 108,462 107,460 109,459 109,459 115,456 113,452 129,448 132,463 143,460 141,448 143,445 216,428 217,428 220,430 222,427 228,430 228,430 234,433 234,433 245,438 245,438 250,441 249,441 254,444 274,439 275,440 276,439 285,437 287,441 296,437 298,437 308,433 316,431 315,430 318,430 314,417 310,405 326,400 325,396 320,398 320,393 303,398 300,398 292,395 293,381 274,379 275,373 268,371 267,360 268,345 263,344 267,319 265,301 260,281 255,262 243,258 240,257 236,254 235,256 235,259 236,268 238,279 239,289 239,292 238,301 229,300 227,300 224,321 222,321 219,334 214,335 212,331 209,332 212,338 212,340 197,342 189,345 185,345 183,345 179,343 177,339 173,337 168,335 162,331 161,330 157,328 147,348 147,350 145,367 138,364 124,364 123,364 108,354 68,381 57,388 62,407 64,413 67,421 70,429 72,433 51,445 48,445 41,446 42,450 45,464 46,469 47,470 48,471 89,471Z"],
  ["mouraria",411,155,["Mouraria"],"M377,134 379,140 377,169 370,187 378,189 387,191 393,192 392,195 400,195 400,202 400,226 402,232 400,240 400,247 398,250 396,253 395,256 390,267 389,266 382,284 379,297 384,312 390,329 414,341 415,342 422,338 422,334 418,331 420,327 415,320 413,320 412,318 410,316 410,313 409,313 408,304 410,304 410,299 410,299 411,294 412,292 412,288 413,286 415,284 418,283 424,283 432,282 436,282 436,281 439,283 441,286 443,292 446,292 447,294 454,286 452,282 451,283 449,283 446,277 442,271 439,267 435,264 434,261 432,246 430,241 412,222 410,216 409,209 415,209 418,213 421,209 421,202 426,193 439,183 440,181 446,159 446,156 444,153 434,144 440,139 442,137 442,134Z"]
 ],
 inset: {note: "Farther west", x: 378, y: 12, w: 212, h: 106, lat: [38.6895,38.7076], lon: [-9.2195,-9.1732], water: "M590,67 580,69 579,64 577,64 577,63 571,64 572,63 576,61 577,55 576,54 564,60 565,64 569,64 570,65 562,67 562,68 561,69 561,67 490,83 491,85 490,84 488,84 489,85 488,85 488,84 483,85 483,87 483,85 451,93 451,91 454,91 452,91 454,90 453,86 442,89 443,93 448,92 448,93 415,101 415,100 418,99 417,94 408,94 407,95 409,101 412,100 413,101 399,105 395,103 393,103 392,105 386,104 382,101 378,97 378,118 590,118Z",
  areas: [["belem",430,46,["Belém"],"M378,97 380,96 381,96 381,99 382,101 388,104 391,105 392,104 393,103 395,103 397,104 398,105 400,105 409,102 407,95 408,94 416,93 417,94 418,100 444,94 442,89 442,88 453,86 454,92 483,85 524,76 522,65 516,67 508,69 501,59 498,53 496,54 493,50 484,53 481,46 474,45 469,43 468,51 464,50 462,49 456,47 456,45 457,25 451,24 446,25 442,27 440,29 439,31 437,36 436,36 435,32 427,34 423,37 419,38 415,42 413,44 415,45 414,47 416,49 417,51 413,52 409,53 404,53 402,52 399,50 396,47 395,42 394,40 393,38 391,36 389,35 387,36 384,37 383,36 385,32 384,31 378,26Z"],["alcantara",524,36,["Alcântara"],"M501,59 508,69 516,67 522,65 524,76 561,67 565,66 564,60 576,54 577,55 576,61 574,63 582,62 580,48 584,31 587,19 587,12 528,12 531,15 524,12 517,12 518,14 516,22 514,25 507,36 504,47 504,49 498,53Z"]]}
}
};
