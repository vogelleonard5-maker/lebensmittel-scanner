// Gentechnik-Check – Daten (Beispielprodukte, Referenzwerte, Texte)
const CHAINS=['Edeka','Rewe','Aldi','Lidl','Netto','Penny','Kaufland'];
const ALL=CHAINS;
// Beispieldaten: gerundete, typische Werte pro 100 g bzw. 100 ml
const DEMO=[
 {id:'3017620422003',ean:'3017620422003',name:'Nutella',brand:'Ferrero',cat:'Süßer Aufstrich',mk:ALL,por:15,n:[539,30.9,10.6,57.5,56.3,0,6.3,0.11],nova:4,ns:'e',ing:'Zucker, Palmöl, Haselnüsse 13 %, Magermilchpulver 8,7 %, fettarmer Kakao 7,4 %, Emulgator Lecithine (Soja), Vanillin',add:['E322'],all:['Milch','Soja','Haselnüsse']},
 {id:'5449000000996',ean:'5449000000996',name:'Coca-Cola',brand:'Coca-Cola',cat:'Süßgetränk',mk:ALL,por:330,liq:1,n:[42,0,0,10.6,10.6,0,0,0],nova:4,ns:'e',ing:'Wasser, Zucker, Kohlensäure, Farbstoff Zuckerkulör E150d, Säuerungsmittel Phosphorsäure, natürliche Aromen, Koffein',add:['E150d','E338'],all:[]},
 {id:'haferflocken',name:'Haferflocken kernig',brand:'Eigenmarke',cat:'Getreide',mk:ALL,por:40,n:[372,7,1.3,59,0.7,10,13.5,0.01],nova:1,mi:['mg','fe','b1'],ing:'Haferflocken (100 %)',add:[],all:['Hafer (Gluten)']},
 {id:'vollkornbrot',name:'Roggenvollkornbrot',brand:'Bäckerei / Eigenmarke',cat:'Getreide',mk:['Edeka','Rewe','Aldi','Lidl','Kaufland'],por:50,n:[210,1.5,0.3,37,3,8,6.5,1.1],nova:3,mi:['mg','b1'],ing:'Roggenvollkornschrot, Wasser, Sauerteig, Salz, Hefe',add:[],all:['Roggen (Gluten)']},
 {id:'vollmilch',name:'Frische Vollmilch 3,5 %',brand:'Eigenmarke',cat:'Milchprodukte',mk:ALL,por:200,liq:1,n:[64,3.5,2.3,4.8,4.8,0,3.3,0.13],nova:1,mi:['ca','b12'],ing:'Vollmilch, pasteurisiert',labels:['de:ohne-gentechnik'],add:[],all:['Milch']},
 {id:'joghurt',name:'Naturjoghurt 3,5 %',brand:'Eigenmarke',cat:'Milchprodukte',mk:ALL,por:150,n:[66,3.5,2.3,4.5,4.5,0,4,0.13],nova:1,mi:['ca','b12'],ing:'Joghurt mild aus Vollmilch',labels:['de:ohne-gentechnik'],add:[],all:['Milch']},
 {id:'fruchtjoghurt',name:'Fruchtjoghurt Erdbeere',brand:'Eigenmarke',cat:'Milchprodukte',mk:ALL,por:150,n:[97,2.8,1.8,14,13,0.3,3.4,0.12],nova:4,mi:['ca'],ing:'Joghurt, Zucker, Erdbeeren 8 %, Glukosesirup, Verdickungsmittel Pektin, Aroma, Farbstoff Rote-Bete-Saft',add:['E440'],all:['Milch']},
 {id:'gouda',name:'Gouda jung, Scheiben',brand:'Eigenmarke',cat:'Käse',mk:ALL,por:30,n:[356,27,18,0,0,0,24,1.8],nova:3,mi:['ca','b12'],ing:'Milch, Speisesalz, Säuerungskultur, Lab, Farbstoff Carotin',add:['E160a'],all:['Milch']},
 {id:'banane',name:'Bananen, lose',brand:'Obst',cat:'Obst & Gemüse',mk:ALL,por:120,fv:1,n:[93,0.2,0.1,20,17,2,1.2,0],nova:1,mi:['k','b6'],ing:'Banane',add:[],all:[]},
 {id:'apfel',name:'Äpfel Elstar',brand:'Obst',cat:'Obst & Gemüse',mk:ALL,por:150,fv:1,n:[54,0.2,0,12,10,2,0.3,0],nova:1,mi:['c'],ing:'Apfel',add:[],all:[]},
 {id:'brokkoli',name:'Brokkoli',brand:'Gemüse',cat:'Obst & Gemüse',mk:ALL,por:150,fv:1,n:[34,0.4,0.1,2.7,1.7,3,3.6,0.04],nova:1,mi:['c','k2','fol'],ing:'Brokkoli',add:[],all:[]},
 {id:'karotten',name:'Karotten',brand:'Gemüse',cat:'Obst & Gemüse',mk:ALL,por:100,fv:1,n:[36,0.2,0,6.6,6,3.6,0.9,0.1],nova:1,mi:['a'],ing:'Karotten',add:[],all:[]},
 {id:'linsen',name:'Rote Linsen, getrocknet',brand:'Eigenmarke',cat:'Hülsenfrüchte',mk:['Edeka','Rewe','Aldi','Lidl','Kaufland','Netto'],por:60,n:[340,1.5,0.2,50,2,11,25,0.03],nova:1,mi:['fe','fol','mg'],ing:'Rote Linsen geschält',add:[],all:[]},
 {id:'lachs',name:'Lachsfilet, tiefgekühlt',brand:'Eigenmarke',cat:'Fisch',mk:ALL,por:125,n:[200,13,2.5,0,0,0,20,0.1],nova:1,mi:['o3','d','b12'],ing:'Lachs (Salmo salar), Aquakultur',add:[],all:['Fisch']},
 {id:'walnuss',name:'Walnusskerne',brand:'Eigenmarke',cat:'Nüsse',mk:ALL,por:25,n:[700,68,6,7,3,6,15,0.02],nova:1,mi:['o3','mg'],ing:'Walnusskerne',add:[],all:['Schalenfrüchte']},
 {id:'chips',name:'Kartoffelchips gesalzen',brand:'Eigenmarke',cat:'Snacks',mk:ALL,por:30,n:[536,32,3,50,0.6,4.5,6,1.3],nova:3,ing:'Kartoffeln, Sonnenblumenöl, Speisesalz',add:[],all:[]},
 {id:'salami',name:'Salami, Scheiben',brand:'Eigenmarke',cat:'Wurst',mk:ALL,por:30,meat:1,n:[380,32,12,1,0.5,0,22,4.5],nova:4,mi:['b12'],ing:'Schweinefleisch, Speck, Nitritpökelsalz (Salz, Konservierungsstoff Natriumnitrit), Dextrose, Gewürze, Antioxidationsmittel Natriumascorbat',add:['E250','E301'],all:[]},
 {id:'popcorn',name:'Mikrowellen-Popcorn, Importware (Beispiel)',brand:'Importware',cat:'Snacks',mk:[],por:30,n:[480,25,12,55,1,9,8,2],nova:4,ing:'Mais (aus genetisch verändertem Mais), Palmöl, Salz, Aroma, Farbstoff Beta-Carotin',add:['E160a'],all:[]},
 {id:'eier',name:'Eier aus Freilandhaltung, 10 Stück',brand:'Eigenmarke',cat:'Eier',mk:ALL,por:60,n:[143,9.5,3.1,0.7,0.4,0,12.6,0.36],nova:1,mi:['b12','d'],ing:'Eier aus Freilandhaltung',labels:['de:ohne-gentechnik'],add:[],all:['Eier']},
 {id:'sojadrink',name:'Bio-Sojadrink ungesüßt',brand:'Eigenmarke Bio',cat:'Pflanzendrink',mk:ALL,por:200,liq:1,n:[33,1.8,0.3,0.4,0.2,0.6,3.3,0.09],nova:3,ing:'Wasser, geschälte Sojabohnen* (8 %), Meersalz. *aus kontrolliert biologischem Anbau',labels:['en:organic','en:eu-organic'],add:[],all:['Soja']},
 {id:'riegel',name:'Erdnuss-Karamell-Riegel, US-Import (Beispiel)',brand:'Importware',cat:'Süßwaren',mk:[],por:50,n:[490,24,9,60,50,2.5,9,0.5],nova:4,ing:'Zucker, Erdnüsse, Glukosesirup (aus genetisch verändertem Mais), Sojaöl (aus genetisch veränderten Sojabohnen), Kakaobutter, Magermilchpulver, Salz, Emulgator Sojalecithin, Vanillin',add:['E322'],all:['Erdnüsse','Milch','Soja']},
 {id:'wasser',name:'Mineralwasser still',brand:'Eigenmarke',cat:'Wasser',mk:ALL,por:500,liq:1,water:1,n:[0,0,0,0,0,0,0,0.01],nova:1,ing:'Natürliches Mineralwasser',add:[],all:[]}
];
const NK=['kcal','fat','sat','carb','sugar','fiber','prot','salt'];
const NL={kcal:'Energie',fat:'Fett',sat:'davon gesättigt',carb:'Kohlenhydrate',sugar:'davon Zucker',fiber:'Ballaststoffe',prot:'Eiweiß',salt:'Salz'};
const RI={kcal:2000,fat:70,sat:20,carb:260,sugar:90,fiber:30,prot:50,salt:6};
const IC={
 darm:'<path d="M12 8c0-3 16-3 16 0s-16 3-16 6 16 3 16 6-16 3-16 6 16 3 16 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
 muskel:'<path d="M8 28c2-10 6-16 12-18 4-1 6 2 4 5l-4 2c4 0 10 2 12 8-6 4-16 5-24 3z" fill="currentColor"/>',
 knochen:'<path d="M12 10a4 4 0 1 1 6 2l6 14a4 4 0 1 1-4 4l-6-14a4 4 0 1 1-2-6z" fill="currentColor"/>',
 herz:'<path d="M20 32S6 23 6 14a7 7 0 0 1 14-2 7 7 0 0 1 14 2c0 9-14 18-14 18z" fill="currentColor"/>',
 gehirn:'<path d="M20 8c-6-3-13 2-12 8-3 3-2 9 2 10 1 5 7 7 10 4 3 3 9 1 10-4 4-1 5-7 2-10 1-6-6-11-12-8z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M20 8v22" stroke="currentColor" stroke-width="2"/>',
 schild:'<path d="M20 5l12 5v9c0 8-6 14-12 16-6-2-12-8-12-16v-9z" fill="currentColor"/>',
 blut:'<path d="M20 5c6 9 11 15 11 21a11 11 0 0 1-22 0c0-6 5-12 11-21z" fill="currentColor"/>',
 auge:'<path d="M4 20s6-10 16-10 16 10 16 10-6 10-16 10S4 20 4 20z" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="20" cy="20" r="5" fill="currentColor"/>',
 nerv:'<path d="M20 4v10M20 14l-9 8M20 14l9 8M11 22v12M29 22v12M20 14v20" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round"/>',
 wasser:'<path d="M20 5c6 9 11 15 11 21a11 11 0 0 1-22 0c0-6 5-12 11-21z" fill="none" stroke="currentColor" stroke-width="3"/>'
};
const MICRO={fe:['blut','Blut','Eisen hilft beim Sauerstofftransport'],ca:['knochen','Knochen & Zähne','Calcium für stabile Knochen'],c:['schild','Immunsystem','Vitamin C unterstützt die Abwehr'],k:['herz','Herz & Blutdruck','Kalium für normalen Blutdruck'],mg:['muskel','Muskeln & Nerven','Magnesium für Muskelfunktion'],a:['auge','Augen & Haut','Vitamin A (Beta-Carotin) für die Sehkraft'],b12:['nerv','Nerven & Blutbildung','Vitamin B12'],b1:['nerv','Nerven & Energie','Vitamin B1 für den Energiestoffwechsel'],b6:['nerv','Nerven & Stoffwechsel','Vitamin B6'],d:['knochen','Knochen & Immunsystem','Vitamin D'],fol:['blut','Zellteilung & Blutbildung','Folat'],k2:['blut','Blutgerinnung','Vitamin K'],o3:['gehirn','Herz & Gehirn','Omega-3-Fettsäuren']};
const ADD={E250:'Natriumnitrit (Pökelsalz): kann beim Erhitzen Nitrosamine bilden – sparsam verzehren.',E150d:'Zuckerkulör (Ammoniumsulfit): umstrittener Farbstoff, ohne Nutzen für die Ernährung.',E338:'Phosphorsäure: in großen Mengen ungünstig für Zahnschmelz und Knochen.',E951:'Aspartam: Süßstoff, für Menschen mit Phenylketonurie ungeeignet.',E621:'Glutamat: Geschmacksverstärker, bei manchen Menschen unverträglich.',E171:'Titandioxid: seit 2022 in der EU als Lebensmittelzusatz verboten.'};
const HARMLESS={E322:'Lecithine – gilt als unbedenklich.',E440:'Pektin – natürlicher Ballaststoff, unbedenklich.',E301:'Natriumascorbat (Vitamin C) – unbedenklich.',E160a:'Carotine – natürlicher Farbstoff, unbedenklich.',E300:'Ascorbinsäure (Vitamin C) – unbedenklich.'};
const ADVICE={'Eier':'Eier liefern hochwertiges Eiweiß sowie Vitamin B12 und D. In einer abwechslungsreichen Ernährung in Maßen.','Pflanzendrink':'Ungesüßte Pflanzendrinks sind eine gute Alternative zu Milch. Wenn sie Milch ersetzen, auf zugesetztes Calcium achten.','Süßwaren':'Süßigkeiten sind Genussmittel: lieber kleine Mengen und nicht täglich.','Süßer Aufstrich':'Als Genussmittel sehen: gelegentlich und dünn aufgestrichen.','Süßgetränk':'Zuckerhaltige Getränke möglichst meiden. Bester Durstlöscher sind Wasser und ungesüßter Tee, etwa 1,5 Liter am Tag (DGE).','Getreide':'Vollkorn ist die beste Wahl: Getreideprodukte gehören täglich auf den Speiseplan (DGE).','Milchprodukte':'Etwa 2 Portionen Milch und Milchprodukte am Tag (DGE).','Käse':'Zählt zu den Milchprodukten (etwa 2 Portionen am Tag), wegen Salz und Fett in kleinen Mengen.','Obst & Gemüse':'„5 am Tag“: 3 Portionen Gemüse und 2 Portionen Obst täglich (DGE).','Hülsenfrüchte':'Mindestens eine Portion (ca. 125 g gegart) Hülsenfrüchte pro Woche (DGE).','Fisch':'1–2 Mal pro Woche Fisch, davon einmal fettreicher Fisch (DGE).','Nüsse':'Etwa eine Handvoll (25 g) Nüsse am Tag (DGE).','Snacks':'Salzige Snacks nur gelegentlich und in kleinen Portionen.','Wurst':'Höchstens 300 g Fleisch und Wurst pro Woche (DGE). Verarbeitetes Fleisch stuft die WHO als krebserregend ein.','Wasser':'Bester Durstlöscher: rund 1,5 Liter Flüssigkeit am Tag (DGE).','Sonstiges':'Auf eine abwechslungsreiche, überwiegend pflanzliche Ernährung achten.'};
const CHAINMAP={edeka:'Edeka',rewe:'Rewe',aldi:'Aldi','aldi-nord':'Aldi','aldi-sud':'Aldi',lidl:'Lidl',netto:'Netto','netto-marken-discount':'Netto',penny:'Penny',kaufland:'Kaufland'};
const ALLG={'en:milk':'Milch','en:soybeans':'Soja','en:nuts':'Schalenfrüchte','en:gluten':'Gluten','en:eggs':'Eier','en:fish':'Fisch','en:peanuts':'Erdnüsse','en:celery':'Sellerie','en:mustard':'Senf','en:sesame-seeds':'Sesam','en:crustaceans':'Krebstiere','en:sulphur-dioxide-and-sulphites':'Sulfite','en:lupin':'Lupinen','en:molluscs':'Weichtiere'};
const CATMAP=[['en:waters','Wasser'],['en:sweetened-beverages','Süßgetränk'],['en:sodas','Süßgetränk'],['en:cheeses','Käse'],['en:dairies','Milchprodukte'],['en:fishes','Fisch'],['en:sausages','Wurst'],['en:prepared-meats','Wurst'],['en:nuts','Nüsse'],['en:legumes','Hülsenfrüchte'],['en:fruits','Obst & Gemüse'],['en:vegetables','Obst & Gemüse'],['en:cereals-and-potatoes','Getreide'],['en:breads','Getreide'],['en:sweet-spreads','Süßer Aufstrich'],['en:eggs','Eier'],['en:plant-based-milk-alternatives','Pflanzendrink'],['en:chocolates','Süßwaren'],['en:confectioneries','Süßwaren'],['en:biscuits','Süßwaren'],['en:sweet-snacks','Süßwaren'],['en:salty-snacks','Snacks'],['en:snacks','Snacks']];
// Herkunft der Beispielprodukte (typische Werte)
const ORIGIN={
 '3017620422003':['Haselnüsse vor allem aus der Türkei und Italien','Deutschland (Werk Stadtallendorf, Hessen)','Ferrero'],
 '5449000000996':['Wasser aus deutschen Abfüllbetrieben','Deutschland (regionale Abfüllung)','Coca-Cola Europacific Partners'],
 haferflocken:['Hafer meist aus Deutschland, Skandinavien oder dem Baltikum','Deutschland','Handelsmarke der Kette'],
 vollkornbrot:['Roggen meist aus Deutschland','Deutschland','Handelsmarke oder Bäckerei'],
 vollmilch:['Milch aus Deutschland, Molkerei laut ovalem Stempel (DE …)','Deutschland','Handelsmarke der Kette'],
 joghurt:['Milch aus Deutschland','Deutschland','Handelsmarke der Kette'],
 fruchtjoghurt:['Milch aus Deutschland, Erdbeeren oft aus Polen oder Spanien','Deutschland','Handelsmarke der Kette'],
 gouda:['Niederlande oder Deutschland','Niederlande oder Deutschland','Handelsmarke der Kette'],
 banane:['Ecuador, Kolumbien oder Costa Rica (je nach Lieferung)','–','lose Ware'],
 apfel:['Deutschland (z. B. Altes Land); außerhalb der Saison Italien oder Neuseeland','–','lose Ware'],
 brokkoli:['Deutschland in der Saison (Juni bis Oktober), sonst Spanien oder Italien','–','lose Ware'],
 karotten:['Deutschland; im Frühjahr auch Israel oder Spanien','–','lose Ware'],
 linsen:['Kanada, Türkei oder Australien','Deutschland (abgepackt)','Handelsmarke der Kette'],
 lachs:['Norwegen, Aquakultur','Polen oder Deutschland (verarbeitet)','Handelsmarke der Kette'],
 walnuss:['USA (Kalifornien) oder Chile','Deutschland (abgepackt)','Handelsmarke der Kette'],
 chips:['Kartoffeln meist aus Deutschland','Deutschland','Handelsmarke der Kette'],
 salami:['Deutschland','Deutschland','Handelsmarke der Kette'],
 wasser:['Quelle in Deutschland (steht auf dem Etikett)','Deutschland','Handelsmarke der Kette'],
 eier:['Deutschland (Erzeugercode auf dem Ei, z. B. 1-DE-…; die 1 steht für Freiland)','Deutschland','Handelsmarke der Kette'],
 sojadrink:['Sojabohnen meist aus der EU, aus biologischem Anbau','Deutschland oder Belgien','Handelsmarke der Kette'],
 riegel:['USA','USA','Importware'],
 popcorn:['USA','USA','Importware']};
for(const p of DEMO){const o=ORIGIN[p.id];if(o){p.org=o[0];p.made=o[1];p.owner=o[2];p.demoOrigin=1}}
const ALT={'Süßwaren':['walnuss','Nüsse oder Obst stillen den Hunger ohne viel Zucker.'],'Süßgetränk':['wasser','Wasser oder ungesüßter Tee löschen den Durst ohne Zucker.'],'Süßer Aufstrich':['walnuss','Nussmus ohne Zucker oder Nüsse liefern gute Fette statt Zucker.'],'Snacks':['walnuss','Eine Handvoll Nüsse sättigt besser und bringt gesunde Fette.'],'Wurst':['linsen','Hülsenfrüchte oder Fisch liefern Eiweiß ohne Pökelsalz.'],'Milchprodukte':['joghurt','Naturjoghurt mit frischem Obst statt gezuckertem Fruchtjoghurt.'],'Käse':['joghurt','Weniger Salz und Fett: Naturjoghurt oder Hüttenkäse.']};


