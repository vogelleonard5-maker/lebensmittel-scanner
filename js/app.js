// Gentechnik-Check – App-Logik
'use strict';
{
// ---------- Grundlagen ----------
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=(v,d=1)=>v==null||isNaN(v)?'–':Number(v).toLocaleString('de-DE',{maximumFractionDigits:d});
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const DAY=864e5;
const day0=t=>{const d=new Date(t);d.setHours(0,0,0,0);return d.getTime()};
const today0=()=>day0(Date.now());
const dayAt=off=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate()+off).getTime()};
function store(k,v){try{if(v===undefined){const r=localStorage.getItem(k);return r==null?null:JSON.parse(r)}localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return v===undefined?null:false}}
let tt=0;
function toast(text,action,fn){const el=$('#toast');el.innerHTML=`<span>${esc(text)}</span>${action?`<button type="button">${esc(action)}</button>`:''}`;
 if(action)el.querySelector('button').addEventListener('click',()=>{el.classList.remove('on');fn()});
 el.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>el.classList.remove('on'),action?5500:2600)}
const LOGO=s=>`<svg width="${s}" height="${s}" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="13" fill="#ffd64a"/><path d="M10 5c0 7 8 9 8 18M18 5c0 7-8 9-8 18" stroke="#0d3a2a" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M11 9h6M10 14h8M11 19h6" stroke="#0d3a2a" stroke-width="1.6" stroke-linecap="round"/></svg>`;
const EYE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const EYE_OFF='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3l18 18M10.6 5.1A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.2M6.6 6.6C3.9 8.4 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>';
const PIN='<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4a11 11 0 0 1 11 11c0 8-11 21-11 21S9 23 9 15A11 11 0 0 1 20 4z" fill="currentColor"/><circle cx="20" cy="15" r="4.5" fill="#fff"/></svg>';
const cache=new Map(DEMO.map(p=>[p.id,p]));
let live=false;

// ---------- Ernährung ----------
const nut=p=>Object.fromEntries(NK.map((k,i)=>[k,Array.isArray(p.n)&&p.n[i]!=null&&!isNaN(p.n[i])?Number(p.n[i]):null]));
const hasN=p=>Array.isArray(p.n)&&p.n.some(v=>v!=null&&!isNaN(v));
function score(p){if(!hasN(p))return null;const n=nut(p),f=p.liq?2:1,fs=p.liq?2.5:1;let s=75;
 if(!p.fv)s-=clamp((n.sugar||0)*fs/22.5*25,0,30);
 s-=clamp((n.sat||0)*f/5*12,0,20);s-=clamp((n.salt||0)*f/1.5*15,0,20);
 s-=clamp(((n.kcal||0)-150)/400*12,0,12);if(p.nova==4)s-=10;else if(p.nova==3)s-=3;
 s+=clamp((n.fiber||0)*2.5,0,15)+clamp((n.prot||0)*0.8,0,12);if(p.fv)s+=15;if((p.mi||[]).includes('o3'))s+=5;if(p.water)s+=20;if(p.meat)s-=8;
 return Math.round(clamp(s,0,100))}
const band=s=>s==null?['s-x','Keine Daten','Keine Nährwerte erfasst.']:s>=70?['s-g','Gut','Kann regelmäßig auf den Speiseplan.']:s>=40?['s-m','In Maßen','Gelegentlich und in normalen Portionen.']:['s-r','Selten','Eher die Ausnahme als die Regel.'];
const BANDCOL={'s-g':'var(--free)','s-m':'var(--feed)','s-r':'var(--gmo)','s-x':'var(--nodata)'};
function benefits(p){const n=nut(p),out=[];
 if(n.fiber>=3)out.push(['darm','Darm & Verdauung',n.fiber>=6?'Sehr ballaststoffreich, gut für die Darmflora':'Ballaststoffquelle']);
 if(n.prot>=10||(n.kcal>0&&n.prot*4/n.kcal>=.2))out.push(['muskel','Muskeln',`${fmt(n.prot)} g Eiweiß pro 100 ${p.liq?'ml':'g'}`]);
 if(p.water)out.push(['wasser','Flüssigkeitshaushalt','Ohne Kalorien, ideal gegen Durst']);
 for(const m of p.mi||[])if(MICRO[m])out.push(MICRO[m]);
 const seen=new Set();return out.filter(o=>!seen.has(o[1])&&seen.add(o[1]))}
function warnings(p){const n=nut(p),f=p.liq?2:1,u=p.liq?'ml':'g',w=[];
 if(!p.fv&&n.sugar!=null&&n.sugar*(p.liq?2.5:1)>22.5)w.push(['','Viel Zucker',`${fmt(n.sugar)} g pro 100 ${u} – belastet Zähne und Blutzuckerspiegel.`]);
 else if(p.fv&&n.sugar>10)w.push(['i','Natürlicher Fruchtzucker','Im ganzen Obst kein Problem, weil die Ballaststoffe ihn abbremsen. Saft wirkt dagegen fast wie Zuckerwasser.']);
 if(n.sat*f>5)w.push(['','Viele gesättigte Fette','Können das LDL-Cholesterin erhöhen und so Herz und Gefäße belasten.']);
 if(n.salt*f>1.5)w.push(['','Viel Salz',`${fmt(n.salt)} g pro 100 ${u} – zu viel Salz kann den Blutdruck erhöhen. Empfohlen sind höchstens 6 g am Tag.`]);
 if(n.kcal>400)w.push(['i','Sehr energiedicht',`${fmt(n.kcal,0)} kcal pro 100 ${u} – auf die Portionsgröße achten.`]);
 if(p.nova==4)w.push(['i','Stark verarbeitet (NOVA 4)','Hochverarbeitete Produkte sollten nicht die Basis der Ernährung sein.']);
 if(p.meat)w.push(['','Verarbeitetes Fleisch','Laut WHO erhöht regelmäßiger Verzehr das Darmkrebsrisiko.']);
 if(/koffein/i.test(p.ing||''))w.push(['i','Enthält Koffein','Für Kinder und Schwangere nur in kleinen Mengen geeignet.']);
 for(const a of p.add||[]){if(ADD[a])w.push(['',`Zusatzstoff ${a}`,ADD[a]]);else if(HARMLESS[a])w.push(['g',`Zusatzstoff ${a}`,HARMLESS[a]]);else w.push(['i',`Zusatzstoff ${a}`,'In der EU zugelassen, in unserer Liste nicht bewertet.'])}
 if((p.all||[]).length)w.push(['i','Allergene',p.all.join(', ')]);
 return w}
// zugesetzter Zucker (für die WHO-Grenze von 50 g): Zucker aus Obst, Gemüse und Milch zählt nicht
const SUGAR_RE=/zucker|sirup|dextrose|glu[ck]ose|fru[ck]tose|honig|maltodextrin/i;
const freeSugar=p=>{const s=nut(p).sugar;return s==null||p.fv?0:!p.ing||SUGAR_RE.test(p.ing)?s:0};
function limit(p){const n=nut(p),u=p.liq?'ml':'g',c=[];
 if(!p.fv&&n.sugar>0.5&&SUGAR_RE.test(p.ing||''))c.push([50/n.sugar*100,'die Obergrenze der WHO von 50 g Zucker']);
 if(n.salt>0.1)c.push([6/n.salt*100,'die Tagesgrenze von 6 g Salz']);
 if(n.sat>0.5)c.push([20/n.sat*100,'die Tageshöchstmenge von 20 g gesättigten Fetten']);
 c.sort((a,b)=>a[0]-b[0]);const m=c[0];
 return m&&m[0]<1500?`Ab etwa <b>${fmt(Math.round(m[0]/5)*5,0)} ${u}</b> am Tag erreichst du allein mit diesem Produkt ${m[1]}.`:''}
const TL={fat:[3,17.5],sat:[1.5,5],sugar:[5,22.5],salt:[.3,1.5]};
function light(k,v,p){if(v==null)return'';const f=p.liq?2:1;
 if(TL[k]){if(k==='sugar'&&p.fv)return'm';return v*f<=TL[k][0]?'g':v*f>TL[k][1]?'r':'m'}
 if(k==='fiber')return v>=6?'g':v>=3?'m':'';if(k==='prot')return v>=10?'g':'';if(k==='kcal')return v<150?'g':v<=400?'m':'r';return''}
const SHORT={kcal:'kcal',fat:'Fett',sat:'ges. Fett',carb:'Kohlenh.',sugar:'Zucker',fiber:'Ballastst.',prot:'Eiweiß',salt:'Salz'};
const KEY=['sugar','fat','sat','salt'];
const BAD={sugar:'Zucker',sat:'gesättigtes Fett',salt:'Salz',fat:'Fett'};
const joinDE=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' und '+a[a.length-1];
function verdict(p){const s=score(p);if(s==null)return['s-x',null,'Keine Nährwerte','Für dieses Produkt sind keine Nährwerte erfasst.'];
 const [cl]=band(s),ben=benefits(p),n=nut(p);
 const bad=['sugar','sat','salt'].filter(k=>light(k,n[k],p)==='r'||(k==='sugar'&&p.liq&&!p.fv&&n.sugar>5)).map(k=>BAD[k]);
 const but=[bad.length?'enthält viel '+joinDE(bad):'',p.nova==4?'ist stark verarbeitet':''].filter(Boolean).join(' und '),aber=x=>x.replace(/^(\S+)/,'$1 aber');
 const good=ben.slice(0,2).map(b=>b[1]);
 if(s>=70)return[cl,s,'Empfohlen',good.length?`Gut für ${joinDE(good)}. Passt gut in eine ausgewogene Ernährung.`:'Passt gut in eine ausgewogene Ernährung.'];
 if(!ben.length&&(s<55||but))return['s-r',s,'Lieber weglassen',`Bringt deinem Körper keine nennenswerten Vorteile${but?`, ${aber(but)}`:''}. Besser im Regal lassen oder nur ganz selten essen.`];
 if(s<40)return[cl,s,'Nur selten',`Liefert zwar etwas für ${joinDE(good)}, ${aber(but||'ist sehr energiedicht')}. Eher die Ausnahme.`];
 return[cl,s,'In Maßen',`${good.length?`Gut für ${joinDE(good)}`:'Liefert wenig Nährstoffe'}${but?`, ${aber(but)}`:''}. Normale Portionen sind in Ordnung.`]}
function altFor(p){const s=score(p);if(s==null||s>=70)return null;
 const same=DEMO.filter(x=>x.cat===p.cat&&x.id!==p.id&&!x.fake&&!x.liq===!p.liq&&score(x)>=s+20).sort((a,b)=>score(b)-score(a))[0];
 if(same)return[same,'Gleiche Kategorie, deutlich bessere Bewertung.'];
 const a=ALT[p.cat];if(a&&cache.get(a[0])&&a[0]!==p.id)return[cache.get(a[0]),a[1]];return null}
function ring(s,cl){const c=2*Math.PI*42,col=BANDCOL[cl]||'var(--nodata)';
 return `<svg class="ring" viewBox="0 0 100 100" role="img" aria-label="Bewertung ${s??'keine'} von 100"><circle cx="50" cy="50" r="42" fill="none" style="stroke:var(--line)" stroke-width="11"/>${s!=null?`<circle cx="50" cy="50" r="42" fill="none" style="stroke:${col}" stroke-width="11" stroke-linecap="round" stroke-dasharray="${(c*s/100).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 50 50)"/>`:''}<text x="50" y="60" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="800" font-size="30" style="fill:currentColor">${s??'–'}</text></svg>`}

// ---------- Gentechnik ----------
// Hinweise auf Gentechnik in vielen Schreibweisen und Sprachen (Importe, Texte aus Open Food Facts, Tippfehler beim Abschreiben)
const GM_RE=new RegExp([
 '\\bgen(?:etisch|technisch|techn?\\.|\\.)\\s*-?\\s*(?:ver(?:ä|ae|a)nder|modifi[zc]ier|manipulier)\\p{L}*', // genetisch/gentechnisch verändert, gen. verändert
 '\\bgen-?(?:ver(?:ä|ae)nder|modifi[zc]ier|manipulier)\\p{L}*', // genverändert, genmanipuliert
 '\\bgen-?(?:soja|mais|raps|zuckerrüben?)\\p{L}*','\\bgv-(?:soja|mais|raps|zuckerrüben?|pflanzen)\\p{L}*', // Genmais, GV-Soja
 '\\bgentechnisch\\s+hergestellt\\p{L}*','\\bmit\\s+(?:hilfe\\s+(?:von|der)\\s+)?gentechnik\\b',
 '\\btransg[eéê]n\\p{L}*', // transgen, transgénico, transgênico
 '\\bgenetic(?:ally)?[\\s-]+(?:modified|engineered|engineering|altered)', // englisch
 '\\bb[il1]o[\\s-]?engineered', // US-Hinweis „bioengineered“, auch abgetippt als „bloengineered“
 '\\bG[MV]Os?\\b','\\bOGMs?\\b','\\bOMGs?\\b','\\bGGOs?\\b','ГМО(?!\\p{L})', // Abkürzungen
 '\\bGM[\\s-]+(?:soy\\p{L}*|maize|corn|ingredients?|crops?|sugar[\\s-]?beets?|rapeseed|canola|cotton\\p{L}*)',
 'g[ée]n[ée]tiquement[\\s-]+modifi\\p{L}*', // französisch
 'gen[ée]ticamente[\\s-]+modific\\p{L}*','modificad[oa]s?[\\s-]+gen[ée]ticamente', // italienisch, spanisch, portugiesisch
 'genetisch[\\s-]+(?:gemodificeerd|gewijzigd)\\p{L}*', // niederländisch
 'genetycznie[\\s-]+z?modyfikowan\\p{L}*','geneticky[\\s-]+modifikovan\\p{L}*', // polnisch, tschechisch
 'genetski[\\s-]+modifi\\p{L}*','gensko[\\s-]+spremenjen\\p{L}*','modificat\\p{L}*[\\s-]+genetic\\p{L}*', // kroatisch, slowenisch, rumänisch
 'g[ée]nm[óo]dos[íi]tott\\p{L}*','genetikailag[\\s-]+m[óo]dos[íi]tott\\p{L}*', // ungarisch
 'genetiskt?[\\s-]+modifi\\p{L}*','genmodifi\\p{L}*','geneettisesti[\\s-]+muunn\\p{L}*','muuntogeeni\\p{L}*', // skandinavisch, finnisch
 'genetiği[\\s-]+değiştirilmiş\\p{L}*','γενετικά[\\s-]+τροποποιημέν\\p{L}*', // türkisch, griechisch
 'генети\\p{L}*[\\s-]+модиф\\p{L}*','генно[\\s-]*модиф\\p{L}*', // russisch, ukrainisch, bulgarisch
 '转基因','基因改造','基改','遺伝子組み?換え?','유전자\\s*변형' // chinesisch, japanisch, koreanisch
].join('|'),'giu');
// Verneinung davor („ohne“, „nicht aus“, „non“, „sans“, „bez“ …) oder dahinter („-frei“, „GMO free“, „Organismen: keine“).
// Zwischen Verneinung und Hinweis dürfen nur Füllwörter stehen, sonst gilt sie nicht („nicht hydriertes Sojaöl aus genetisch veränderten …“)
const NEG_PRE=/(?:^|[^\p{L}\p{N}])(?:nicht|kein\p{L}*|ohne|frei\s+von|non|no|not|never|without|free\s+(?:from|of)|absence|assenza|ausencia|sans|pas|senza|priv[oaie]\s+di|sin|libre\s+de|sem|não|nao|bez|brez|zonder|vrij\s+van|uden|utan|uten|ilman|nem|neobsahuje|woln[aey]\s+od|fără|fara|не|без|χωρίς)(?:[\s'’]+(?:aus|von|mit|der|die|das|den|dem|des|zutaten|bestandteile|verwendung|einsatz|zusatz|hilfe|the|a|an|made|with|from|of|contain|contains|containing|derived|produced|ingredients?|use|using|any|enthält|enthalten|contient|contiene|contém|contem|sadrži|sadrzi|содержит|zawiera|tartalmaz|utilisation|uso|utilizzo|d|de|di|da|del|dei|delle|degli|du|l|el|la|van|uit|met|z|ze|od))*[\s'’-]*$/iu;
const NEG_CJK=/(?:非|不含|无|無|비)\s*$/u;
const NEG_POST=/^[\s'’-]*(?:frei|free|fri|vrij|libre|mentes|vapaa|でない|ではない|では無い|不使用)|^\s*(?:organismen|organisms|organismes|organismi|zutaten|ingredients|bestandteile)?\s*(?:[:–-]\s*(?:keine?|nein|none|no|non|nicht)(?!\p{L})|(?:sind|are|werden|were|is)?\s*(?:nicht|not|keine?|never)\s+(?:enthalten|verwendet|vorhanden|eingesetzt|contained|used|present|included|added))/iu;
const RISK_RE=/(?:(?:potato|wheat|rice|tapioca|pea|cassava|maize|corn)\s+)?starch[a-z]*|(?:(?:sunflower|rapeseed|soy|soya|canola)\s+)?lecithins?|vegetable\s+(?:oils?|fats?|shortening)|cottonseed[a-z-]*|rapeseed[a-z-]*|sugar[\s-]?beets?|beet\s+sugar|[a-zäöüß-]*(?:soja|mais|raps|zuckerrüb|rübenzucker|baumwoll|canola|soy|maize|corn|lecithin|stärke|glukose|glucose|dextrose|traubenzucker|maltodextrin)[a-zäöüß-]*|pflanzen(?:öl|fett)[a-zäöüß]*|pflanzliche[nrs]?\s+(?:öle?|fette?)/gi;
// Stärke, Glukose & Co. aus Weizen, Kartoffeln usw. gibt es nicht aus Gentechnik-Pflanzen; Pfefferkörner und Cornichons sind kein Mais
const okRisk=w=>!/^(weizen|kartoffel|reis|tapioka|erbsen|dinkel|hafer|maniok|sonnenblumen|cornichon|potato|wheat|rice|tapioca|pea\s|cassava|oat|sunflower|pepper|pfeffer|acorn|corned|cornish|unicorn)/i.test(w);
const ANI_RE=/(?:(?:cocoa|peanut|shea|nut|almond|cashew|coconut|oat|soy|soya|rice|apple|sunflower|hazelnut|pistachio|seed)\s+)?(?:butter|milk|cream(?!\s+of\s+tartar))[a-z]*|[a-zäöüß-]*(?:milch|butter|sahne|rahm|käse|joghurt|quark|molke|fleisch|rind|schwein|geflügel|hähnchen|huhn|pute|speck|schinken|gelatine|eigelb|vollei|eiklar|hühnerei|eier|mozzarella|parmesan|emmentaler|gouda|schmand|kefir|wurst|salami|cheese|cheddar|yog(?:h)?urt|whey|casein|beef|pork|chicken|bacon|lard|gelatin|eggs?)[a-zäöüß-]*|\bei\b/gi;
const PLANT=/^(kakao|shea|erdnuss|nuss|mandel|kokos|hafer|soja|reis|cashew|erbsen|dinkel|zimt|pflanzen|cocoa|peanut|nut\s|almond|coconut|oat|soy|rice|apple|sunflower|hazelnut|pistachio|seed)/i;
const isAnimal=w=>!PLANT.test(w)&&!/rinde|milchsäure|milchsaure|^creamy|^butternut|^eggplant|^veg|^collard/i.test(w);
function gmHits(t){const out=[];GM_RE.lastIndex=0;let m;
 while((m=GM_RE.exec(t))){const a=m.index,b=a+m[0].length;let s=Math.max(0,a-40);while(s>0&&/\p{L}/u.test(t[s-1]))s--;
  const pre=t.slice(s,a);if(NEG_PRE.test(pre)||NEG_CJK.test(pre)||NEG_POST.test(t.slice(b,b+40)))continue;out.push([a,b])}
 return out}
function matches(re,t,f){const out=[];re.lastIndex=0;let m;while((m=re.exec(t))){if(!m[0]){re.lastIndex++;continue}if(!f||f(m[0]))out.push([m.index,m.index+m[0].length,m[0]])}return out}
const RISKNAME=w=>{w=w.toLowerCase();return /soja|soy/.test(w)?'Soja':/mais|maize|corn/.test(w)?'Mais':/raps|canola|rapeseed/.test(w)?'Raps':/rüb|beet/.test(w)?'Zuckerrübe':/baumwoll|cotton/.test(w)?'Baumwolle':/lecithin/.test(w)?'Lecithin (oft aus Soja)':/stärke|starch/.test(w)?'Stärke (oft aus Mais)':/glu[ck]ose|dextrose|traubenzucker|maltodextrin/.test(w)?'Glukose (oft aus Mais)':/pflanz|vegetable/.test(w)?'Pflanzenöl (oft Raps oder Soja)':w};
function riskNames(t){const r=[...new Set(matches(RISK_RE,t,okRisk).map(m=>RISKNAME(m[2])))],has=x=>r.includes(x);
 return r.filter(x=>!(x.startsWith('Pflanzenöl')&&['Raps','Soja','Mais','Baumwolle'].some(has))&&!(x.startsWith('Lecithin')&&(has('Soja')||has('Raps'))))}
function aniKind(ani,aqua){const a=ani.join(' ').toLowerCase();
 return /milch|butter|sahne|rahm|käse|joghurt|quark|molke|mozzarella|parmesan|emmentaler|gouda|schmand|kefir|milk|cream|cheese|cheddar|yog|whey|casein/.test(a)?'Milch':/eier|eigelb|vollei|eiklar|(^|[\s-])ei($|[\s-])|egg/.test(a)?'Ei':/fleisch|rind|schwein|geflügel|hähnchen|huhn|pute|speck|schinken|gelatine|wurst|salami|beef|pork|chicken|bacon|lard|gelatin/.test(a)?'Fleisch':aqua?'Zuchtfisch':'Tier'}
function phrase(t,[a,b]){let s=t.lastIndexOf(',',a),e=t.indexOf(',',b);const open=t.lastIndexOf('(',a);if(open>s){const close=t.indexOf(')',b);if(close>-1&&(e<0||close<e))e=t.indexOf(',',close)}
 let r=t.slice(s+1,e<0?undefined:e).trim().replace(/^[\s(]+/,'').replace(/[\s.]+$/,'');
 if((r.match(/\)/g)||[]).length>(r.match(/\(/g)||[]).length)r=r.replace(/\)+$/,'');return r}
// Kennzeichen aus Open Food Facts (z. B. en:contains-gmos), Siegel ohne Gentechnik und Bio
const GM_TAG=/gmo|gvo|ogm|ggo|genetically|genetic-engineering|bio-?engineered|gentechn|genetisch|transgen/,NOGM_TAG=/(?:^|[:-])(?:no|non|not|without|free|ohne|sans|frei|kein|keine|nicht|sin|senza|sem|bez|zonder|libre|vrij|fri|uden|utan)(?:-|$)|(?:free|frei|fri|vrij|mentes|vapaa)$/;
const FREE_TAG=/no-gmos?|non-gmo|gmo-free|ohne-gentechnik|gentechnikfrei|sans-ogm|senza-ogm|sin-ogm|bez-gmo/,BIO_TAG=/(^|:)(organic|eu-organic|bio|bio-siegel|demeter|bioland|naturland)(-|$)/;
const tagName=x=>x.replace(/^[a-z]{2}:/,'').replace(/-/g,' ').replace(/\b(gmo|gvo|ogm)(s?)\b/g,(m,a,s)=>a.toUpperCase()+s);
// Importe: Barcode (GS1-Präfix) oder Herstellungsort aus Ländern, in denen Mais, Soja, Raps und Zuckerrüben meist gentechnisch
// verändert sind oder daraus verarbeitet werden und Gentechnik oft nicht in der Zutatenliste stehen muss
const GS1=[[0,19,'us'],[30,39,'us'],[60,139,'us'],[450,459,'jp'],[490,499,'jp'],[750,750,'mx'],[754,755,'ca'],[773,773,'uy'],[778,779,'ar'],[784,784,'py'],[880,880,'kr']];
const LAND={us:['den USA oder Kanada',1],ca:['Kanada',1],mx:['Mexiko'],ar:['Argentinien'],py:['Paraguay'],uy:['Uruguay'],jp:['Japan'],kr:['Südkorea']};
const MADE=[[/\b(?:usa|u\.\s?s\.(?!\s?w)(?:\s?a\.?)?|united states|vereinigten? staaten|[ée]tats[\s-]unis)(?![a-z])/i,'us'],[/\b(?:kanada|canada)\b/i,'ca'],[/\bmexi[ck]o\b/i,'mx'],[/\bargentin/i,'ar']];
function importFrom(p){const c=String(p.ean||'');let k='';
 if(/^\d{12,14}$/.test(c)){const n=+(c.length===14?c.slice(1):c.padStart(13,'0')).slice(0,3),g=GS1.find(([a,b])=>n>=a&&n<=b);if(g)k=g[2]}
 else if(/^[01]\d{7}$/.test(c))k='us'; // 8-stellige UPC-E-Codes aus Nordamerika
 if(!k&&p.made){const m=MADE.find(([re])=>re.test(p.made));if(m)k=m[1]}
 return k?{k,land:LAND[k][0],sugar:!!LAND[k][1]}:null}
// In den USA und Kanada stammt Zucker oft aus gentechnisch veränderten Zuckerrüben (Rohrzucker nicht)
const US_SUGAR=/(?:^|[^\p{L}])(?:sugars?|zucker|sucre|fru[ck]tose)(?!\p{L})/iu,CANE=/(?:cane|rohr|kokosblüten|coconut|palm|maple|ahorn)[\s-]*(?:sugars?|zucker)/giu;
// Zutaten, die mit Hilfe gentechnisch veränderter Mikroorganismen hergestellt sein können (muss nicht gekennzeichnet werden)
const GMM=[[/arom[ae]|flavou?r/i,'Aroma'],[/vitamin|riboflavin|cobalamin|\bE\s?101\b/i,'Vitamine'],[/enzym/i,'Enzyme'],[/glutamat|glutamate|\bE\s?62[1-5]\b/i,'Glutamat'],[/citronensäure|zitronensäure|citric acid|\bE\s?330\b/i,'Citronensäure'],[/xanthan|\bE\s?415\b/i,'Xanthan'],[/aspartam|\bE\s?951\b/i,'Aspartam'],[/\blab\b|labaustausch|chymosin|rennet/i,'Lab']];
const GMC=new WeakMap();
function gmoInfo(p){const t=[p.ing,p.ingAll].filter(Boolean).join(' , ').normalize('NFC').replace(/­/g,''),L=(p.labels||[]).map(x=>String(x).toLowerCase()),key=[t,L.join(','),p.ean||'',p.made||''].join('|');
 const c=GMC.get(p);if(c&&c.key===key)return c.v;
 const hits=gmHits(t),ani=[...new Set(matches(ANI_RE,t,isAnimal).map(m=>m[2]))],aqua=/aquakultur|aus zucht/i.test(t);let risk=riskNames(t);
 const gtag=L.find(l=>GM_TAG.test(l)&&!NOGM_TAG.test(l))||'';
 const lab=L.some(l=>FREE_TAG.test(l))||/ohne\s+gen-?technik/i.test(t)?'Siegel „Ohne GenTechnik“':L.some(l=>BIO_TAG.test(l))?'Bio-Siegel':'';
 const imp=t.trim()?importFrom(p):null;
 if(imp&&imp.sugar&&US_SUGAR.test(t.replace(CANE,' ')))risk=['Zucker',...risk];
 const snips=[...new Set(hits.map(h=>phrase(t,h)))];
 let st,what;
 if(hits.length||gtag){st='gmo';what=snips.length?snips.join('; '):`Kennzeichnung „${tagName(gtag)}“ (laut Open Food Facts)`}
 else if(lab){st='free';const a=ani.length||aqua;what=lab==='Bio-Siegel'?`Bio-Siegel: Bei Bio ist Gentechnik verboten${a?', auch im Futter der Tiere':''}.`:`Siegel „Ohne GenTechnik“: kontrolliert ohne Gentechnik hergestellt${a?', auch beim Futter der Tiere':''}.`}
 else if(!t.trim()){st='nodata';what='Für dieses Produkt ist keine Zutatenliste erfasst. Schau auf die Packung.'}
 else if(imp&&risk.length){st='imp';const n=[...new Set(risk.map(x=>x.replace(/\s*\(.*\)$/,'')))];what=`Import aus ${imp.land}: Dort ${n.length>1?'stammen':'stammt'} ${joinDE(n)} oft aus Gentechnik-Pflanzen, und das steht oft nicht in der Zutatenliste. Prüfe den deutschen Aufkleber auf „genetisch verändert“.`}
 else if(ani.length||aqua){st='feed';what=`Tierische Zutat (${aniKind(ani,aqua)}) ohne Siegel: Die Tiere können gentechnisch verändertes Futter bekommen haben. Das muss nicht auf der Packung stehen.`}
 else if(p.fv&&!risk.length){st='none';what='Von diesem Obst oder Gemüse gibt es in der EU keine zugelassenen Gentechnik-Sorten.'}
 else{st='none';what=risk.length?`Keine gentechnisch veränderten Zutaten angegeben. ${joinDE(risk)} ${risk.length>1?'stammen':'stammt'} deshalb nicht aus Gentechnik-Pflanzen (erlaubt sind nur zufällige Spuren bis 0,9 %).`:'Keine gentechnisch veränderten Zutaten angegeben. Wäre etwas aus Gentechnik-Pflanzen enthalten, müsste es ab 0,9 % auf der Packung stehen.'}
 const v={st,what,hits,snips,risk,ani,aqua,lab,t,imp,gtag,gmm:['none','imp','feed'].includes(st)?GMM.filter(([re])=>re.test(t)).map(([,n])=>n):[],fresh:st==='none'&&!!p.fv&&!risk.length};GMC.set(p,{key,v});return v}
const GST={
 gmo:{c:'gmo',stamp:'Mit Gentechnik',sub:'laut Zutatenliste',big:'JA',small:'Gentechnik',name:'Mit Gentechnik'},
 free:{c:'free',stamp:'Ohne Gentechnik',sub:'mit Siegel',big:'NEIN',small:'mit Siegel',name:'Ohne Gentechnik (Siegel)'},
 none:{c:'none',stamp:'Keine Gentechnik',sub:'laut Zutatenliste',big:'NEIN',small:'laut Packung',name:'Keine Gentechnik (laut Packung)'},
 imp:{c:'feed',stamp:'Unklar',sub:'Import, Aufkleber prüfen',big:'UNKLAR',small:'Import',name:'Unklar (Import)'},
 feed:{c:'feed',stamp:'Unklar',sub:'Futter der Tiere ungeprüft',big:'UNKLAR',small:'tierisch',name:'Unklar (Futter der Tiere)'},
 nodata:{c:'nodata',stamp:'Keine Daten',sub:'Zutaten fehlen',big:'?',small:'keine Daten',name:'Keine Daten'}};
// Abzeichen „Gentechnik?“: große Antwort (JA / NEIN / UNKLAR) und darunter der Grund
function badge(st,p){const G=GST[st]||GST.nodata;let s=G.small;
 if(st==='none'&&p&&p.fv&&gmoInfo(p).fresh)s='keine GVO-Sorte';
 if(st==='feed'&&p&&(p.ing||p.ingAll)){const gm=gmoInfo(p),k=gm.st==='feed'?aniKind(gm.ani,gm.aqua):'Tier';if(k!=='Tier')s='wegen '+k}
 return `<span class="mini c-${G.c}" title="${esc(G.name)}"><b>${G.big}</b> <small>${esc(s)}</small></span>`}
const ORD={gmo:0,imp:1,feed:1,nodata:2,none:3,free:4};
function markIng(t){const R=[...gmHits(t).map(([a,b])=>[a,b,'mr']),...matches(RISK_RE,t,okRisk).map(([a,b])=>[a,b,'my']),...matches(ANI_RE,t,isAnimal).map(([a,b])=>[a,b,'ma'])];
 R.sort((x,y)=>x[0]-y[0]||(x[2]==='mr'?-1:y[2]==='mr'?1:0));let out='',i=0;
 for(const [a,b,c] of R){if(a<i)continue;out+=esc(t.slice(i,a))+`<mark class="${c}">${esc(t.slice(a,b))}</mark>`;i=b}
 return out+esc(t.slice(i))}
function gmoAlt(p,gm){if(!['gmo','imp','feed','nodata'].includes(gm.st))return null;const want=gm.st==='gmo'||gm.st==='imp'?['free','none']:['free'],ok=x=>!!x&&x.id!==p.id&&!x.fake&&want.includes(gmoInfo(x).st);
 const c=DEMO.filter(x=>x.cat===p.cat&&ok(x)).sort((a,b)=>(!b.liq===!p.liq)-(!a.liq===!p.liq)||ORD[gmoInfo(b).st]-ORD[gmoInfo(a).st]||(score(b)??-1)-(score(a)??-1))[0];
 if(c&&(score(c)??0)>=40)return c;const a=ALT[p.cat],x=a&&cache.get(a[0]);return ok(x)?x:c||null}

// ---------- Bilder ----------
const okImg=u=>typeof u==='string'&&/^https:\/\/(images|static)\.openfoodfacts\.org\//.test(u);
const OFFIMG='https://images.openfoodfacts.org/images/products/';
// Ordner bei Open Food Facts: Barcode auf 13 Stellen auffüllen, dann 3/3/3/Rest (z. B. 20149802 -> 000/002/014/9802)
const offDir=c=>String(c).padStart(13,'0').replace(/^(...)(...)(...)(.*)$/,'$1/$2/$3/$4');
function offImg(o){const im=o.images||{},c=String(o.code||'');if(!/^\d+$/.test(c))return {img:'',imgs:[],imgT:0};
 const base=OFFIMG+offDir(c)+'/',up=id=>Number(im[id]?.uploaded_t)||0,t=k=>up(im[k]?.imgid);
 // Frontfotos aller Sprachen, das neueste zuerst (bei Gleichstand das deutsche)
 const fr=Object.keys(im).filter(k=>/^front_[a-z]{2}$/.test(k)&&im[k].rev).sort((a,b)=>t(b)-t(a)||(b==='front_de')-(a==='front_de'));
 const imgs=fr.slice(0,3).map(k=>`${base}${k}.${encodeURIComponent(im[k].rev)}.400.jpg`),sel=o.selected_images?.front?.display||{};
 for(const u of [sel.de,...Object.values(sel),o.image_front_url,o.image_url,o.image_front_small_url])if(okImg(u)&&!imgs.includes(u))imgs.push(u);
 let T=fr[0]?t(fr[0]):0;
 // kein Frontfoto ausgewählt: Das zuerst hochgeladene Foto zeigt meist die Vorderseite
 let raw=0;if(!imgs.length){const r=Object.keys(im).filter(k=>/^\d+$/.test(k)).sort((a,b)=>a-b)[0];if(r){imgs.push(`${base}${r}.400.jpg`);T=up(r);raw=1}}
 return {img:imgs[0]||'',imgs,imgT:T,raw}}
// geprüfte Frontfotos der Beispielprodukte sofort anzeigen; online wird danach das neueste nachgeladen
for(const p of DEMO)if(p.fi&&p.ean){const u=`${OFFIMG}${offDir(p.ean)}/${p.fi}.400.jpg`;p.img=u;p.imgs=[u]}
const PAL=['#e4572e','#17a398','#f2b705','#2e86ab','#5c9e31','#a23b72','#f18f01','#5b5f97'];
const hsh=t=>[...t].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
const FRUIT=[[/banan/i,'#f5d03b'],[/apfel|äpfel/i,'#d63a2f'],[/brokkoli|salat|gurke/i,'#3f8f3a'],[/karotte|möhre/i,'#f08a24'],[/tomate|erdbeer/i,'#e23b3b']];
function gen(p){const nm=p.name||'',t=nm.toLowerCase(),c=p.cat||'',col=/^#[0-9a-f]{3,8}$/i.test(p.col||'')?p.col:PAL[hsh((p.brand||'')+nm)%PAL.length],L=esc(((nm.match(/[A-Za-zÄÖÜäöü]/)||['?'])[0]).toUpperCase());
 const tag=(x,y,w,h,fs=15)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#fff" opacity=".93"/><text x="${x+w/2}" y="${y+h/2+fs*.36}" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="900" font-size="${fs}" fill="${col}">${L}</text>`;
 const bowl=top=>`<path d="M9 33h46c0 13-10 21-23 21S9 46 9 33z" fill="${col}"/>${top}<path d="M9 33h46" stroke="#000" stroke-opacity=".12" stroke-width="2"/>`;
 let g,bg=col;
 if(/banan/.test(t)){bg='#f5d03b';g='<path d="M13 21c3 22 27 33 42 17-15 6-32-3-36-19z" fill="#f5d03b" stroke="#c9a21c" stroke-width="2" stroke-linejoin="round"/><path d="M14 21l-3-6" stroke="#6b5a1e" stroke-width="3.5" stroke-linecap="round"/>'}
 else if(/brokkoli|broccoli|blumenkohl/.test(t)){bg='#3f8f3a';g='<path d="M28 36h8l3 19H25z" fill="#8bc46a"/><circle cx="21" cy="29" r="10" fill="#3f8f3a"/><circle cx="43" cy="29" r="10" fill="#3f8f3a"/><circle cx="32" cy="21" r="12" fill="#4fa046"/><circle cx="27" cy="18" r="2.5" fill="#6dbb5c"/><circle cx="38" cy="25" r="2.5" fill="#6dbb5c"/>'}
 else if(/karotte|möhre/.test(t)){bg='#f08a24';g='<path d="M22 21c6-4 15-2 18 5L21 55c-2 2-5 1-5-2z" fill="#f08a24"/><path d="M22 33l6 2M20 42l5 1M26 27l6 2" stroke="#c96a12" stroke-width="2" stroke-linecap="round"/><path d="M36 21c-1-7 3-11 7-12M38 23c5-4 11-4 14-1M34 20c-3-5-2-10 0-13" stroke="#4c9a3a" stroke-width="3.2" fill="none" stroke-linecap="round"/>'}
 else if(c==='Obst & Gemüse'){const f=(FRUIT.find(([r])=>r.test(nm))||[,'#5c9e31'])[1];bg=f;g=`<circle cx="32" cy="37" r="18" fill="${f}"/><ellipse cx="25" cy="30" rx="5" ry="3.5" fill="#fff" opacity=".35"/><path d="M32 19c0-5 3-8 7-9" stroke="#3f6b2a" stroke-width="3" fill="none"/><path d="M34 16c5-4 10-3 12 0-4 3-8 3-12 0z" fill="#4c9a3a"/>`}
 else if(c==='Eier'){bg='#e9cfa2';g='<ellipse cx="25" cy="37" rx="12" ry="15" fill="#f3e3c3"/><ellipse cx="40" cy="39" rx="12" ry="15" fill="#e9cfa2"/><ellipse cx="36" cy="33" rx="3" ry="5" fill="#fff" opacity=".5"/>'}
 else if(c==='Fisch')g=`<path d="M8 33c7-12 22-14 32-6l12-8-3 14 3 14-12-8c-10 8-25 6-32-6z" fill="${col}"/><circle cx="18" cy="31" r="2.5" fill="#fff"/><path d="M27 26c3 4 3 10 0 14" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none"/>`;
 else if(c==='Käse'){bg='#f5c542';g='<path d="M9 36h46v16H9z" fill="#f2b92e"/><path d="M9 36l31-19 15 19z" fill="#fbe08a"/><circle cx="20" cy="44" r="3.2" fill="#d79b17"/><circle cx="35" cy="47" r="2.6" fill="#d79b17"/><circle cx="47" cy="42" r="2" fill="#d79b17"/><circle cx="36" cy="28" r="2.2" fill="#e8c766"/>'}
 else if(c==='Wurst'){bg='#b8323a';g='<circle cx="32" cy="34" r="20" fill="#b8323a" stroke="#7a1f26" stroke-width="3"/><circle cx="24" cy="27" r="2.6" fill="#f6d9d2"/><circle cx="37" cy="24" r="2" fill="#f6d9d2"/><circle cx="40" cy="37" r="2.8" fill="#f6d9d2"/><circle cx="27" cy="41" r="2.2" fill="#f6d9d2"/><circle cx="33" cy="33" r="1.6" fill="#f6d9d2"/>'}
 else if(c==='Nüsse'){bg='#b07a45';g='<ellipse cx="32" cy="34" rx="17" ry="21" fill="#b07a45"/><path d="M32 13v42" stroke="#7a5230" stroke-width="2.5"/><path d="M23 22c4 3 4 8 0 11M41 22c-4 3-4 8 0 11M23 37c4 3 4 8 0 11M41 37c-4 3-4 8 0 11" stroke="#7a5230" stroke-width="2" fill="none" stroke-linecap="round"/>'}
 else if(c==='Hülsenfrüchte'){bg='#c0702a';g=bowl('<ellipse cx="32" cy="33" rx="23" ry="6" fill="#c0702a"/><circle cx="21" cy="32" r="2" fill="#e5954a"/><circle cx="29" cy="30" r="2" fill="#e5954a"/><circle cx="37" cy="33" r="2" fill="#e5954a"/><circle cx="44" cy="31" r="2" fill="#e5954a"/>')}
 else if(c==='Getreide'&&/brot|toast|brötchen|baguette/.test(t)){bg='#c8894a';g='<path d="M8 41c0-13 11-20 24-20s24 7 24 20v9a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3z" fill="#c8894a"/><path d="M8 41c0-13 11-20 24-20s24 7 24 20" fill="none" stroke="#8a5528" stroke-width="2.5"/><path d="M20 31l4 6M31 28l3 7M42 30l3 6" stroke="#8a5528" stroke-width="2.5" stroke-linecap="round"/>'}
 else if(c==='Getreide'){bg='#d9b77a';g=bowl('<ellipse cx="32" cy="33" rx="23" ry="6" fill="#ecd9ad"/><ellipse cx="23" cy="31" rx="3.5" ry="2" fill="#d4b376"/><ellipse cx="33" cy="29.5" rx="3.5" ry="2" fill="#d4b376"/><ellipse cx="42" cy="32" rx="3.5" ry="2" fill="#d4b376"/>')}
 else if(c==='Wasser'){bg='#2e86ab';g='<path d="M27 6h10v8l5 6v36a3 3 0 0 1-3 3H25a3 3 0 0 1-3-3V20l5-6z" fill="#8fd0ea"/><rect x="27" y="4" width="10" height="5" rx="1.5" fill="#2e86ab"/><path d="M32 30c-4 5-6 8-6 11a6 6 0 0 0 12 0c0-3-2-6-6-11z" fill="#fff" opacity=".9"/>'}
 else if(c==='Milchprodukte'&&p.liq)g=`<path d="M19 22l6-10h14l6 10v34H19z" fill="#fff" stroke="${col}" stroke-width="2.5" stroke-linejoin="round"/><path d="M19 22h26" stroke="${col}" stroke-width="2.5"/><rect x="19" y="32" width="26" height="16" fill="${col}"/><text x="32" y="45" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="900" font-size="13" fill="#fff">${L}</text>`;
 else if(c==='Milchprodukte')g=`<path d="M15 23h34l-4 32H19z" fill="${col}"/><rect x="12" y="17" width="40" height="7" rx="2" fill="#e8eef0" stroke="${col}" stroke-width="1.5"/>${tag(24,31,16,15,13)}`;
 else if(c==='Süßgetränk')g=`<rect x="19" y="12" width="26" height="44" rx="6" fill="${col}"/><rect x="21" y="9" width="22" height="5" rx="2.5" fill="#b8c2c8"/><path d="M19 22h26M19 47h26" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>${tag(24,27,16,16,13)}`;
 else if(p.liq)g=`<path d="M27 6h10v8l5 6v36a3 3 0 0 1-3 3H25a3 3 0 0 1-3-3V20l5-6z" fill="${col}"/><rect x="27" y="4" width="10" height="5" rx="1.5" fill="#14201a" opacity=".6"/>${tag(24,30,16,16,13)}`;
 else if(c==='Süßer Aufstrich')g=`<rect x="15" y="22" width="34" height="33" rx="7" fill="${col}"/><rect x="17" y="13" width="30" height="10" rx="2.5" fill="#3a3a3a" opacity=".75"/>${tag(22,31,20,16)}`;
 else if(c==='Snacks')g=`<path d="M13 13l4.75 3 4.75-3 4.75 3 4.75-3 4.75 3 4.75-3 4.75 3 4.75-3 4 3c2 12 2 24 0 36l-4 3-4.75-3-4.75 3-4.75-3-4.75 3-4.75-3-4.75 3-4.75-3-4.75 3-4-3c-2-12-2-24 0-36z" fill="${col}"/>${tag(22,26,20,16)}`;
 else if(c==='Süßwaren')g=`<g transform="rotate(-16 32 34)"><path d="M6 26l8 5v6l-8 5zM58 26l-8 5v6l8 5z" fill="${col}" opacity=".75"/><rect x="13" y="25" width="38" height="18" rx="3" fill="${col}"/>${tag(26,27,12,14,11)}</g>`;
 else g=`<path d="M14 12h36l2 6v36a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3V18z" fill="${col}"/><path d="M14 12h36l2 6H12z" fill="#000" opacity=".15"/>${tag(22,28,20,18)}`;
 return `<svg class="gen" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="${bg}" opacity=".14"/>${g}</svg>`}
let PH=null;const photos=()=>PH??=(store('photos')||{});
const savePhotos=ph=>{const ok=store('photos',ph);PH=ok?ph:null;return ok};
function srcs(p){const own=photos()[p.id];const l=(p.imgs&&p.imgs.length?p.imgs:[p.img]).filter(okImg);return own?[own,...l]:l}
function thumb(p,lg){const l=srcs(p);
 return `<span class="th${lg?' lg':''}">${gen(p)}${l.length?`<img src="${esc(l[0])}" data-alt="${esc(l.slice(1).join(' '))}" alt="" loading="lazy">`:''}</span>`}
document.addEventListener('error',e=>{const t=e.target;if(!t||t.tagName!=='IMG'||!t.closest('.th'))return;const a=(t.dataset.alt||'').split(' ').filter(Boolean);if(a.length){t.dataset.alt=a.slice(1).join(' ');t.src=a[0]}else{const x=t.closest('.ph')?.querySelector('.ptxt');t.remove();if(x)x.textContent='Foto konnte nicht geladen werden, deshalb ein gezeichnetes Bild.'}},true);

// ---------- Open Food Facts ----------
const OFF='https://world.openfoodfacts.org';
const FIELDS='code,product_name,product_name_de,brands,stores_tags,nutriments,nova_group,nutriscore_grade,ingredients_text_de,ingredients_text,ingredients_text_en,additives_tags,allergens_tags,categories_tags,serving_quantity,origins,manufacturing_places,brand_owner,emb_codes,image_front_small_url,image_front_url,image_url,images,selected_images,labels_tags,generic_name_de';
function fromOFF(o){const t=o.nutriments||{},c=o.categories_tags||[],g=k=>t[k]==null||t[k]===''?null:Number(t[k]);
 const mi=[];const m=(k,thr,id)=>{if(g(k)!=null&&g(k)>=thr)mi.push(id)};
 m('calcium_100g',.12,'ca');m('iron_100g',.0021,'fe');m('vitamin-c_100g',.012,'c');m('potassium_100g',.3,'k');m('magnesium_100g',.056,'mg');m('vitamin-a_100g',.00012,'a');m('vitamin-b12_100g',3.75e-7,'b12');m('vitamin-d_100g',7.5e-7,'d');m('vitamin-b9_100g',3e-5,'fol');m('omega-3-fat_100g',.3,'o3');
 const cat=(CATMAP.find(([k])=>c.includes(k))||[,'Sonstiges'])[1],ing=o.ingredients_text_de||o.ingredients_text||'';
 return {id:'off-'+o.code,ean:String(o.code),name:o.product_name_de||o.product_name||o.generic_name_de||'Unbenanntes Produkt',brand:o.brands||'Unbekannte Marke',cat,
  mk:[...new Set((o.stores_tags||[]).map(s=>CHAINMAP[s]).filter(Boolean))],por:Number(o.serving_quantity)||100,liq:c.includes('en:beverages')?1:0,water:c.includes('en:waters')?1:0,fv:c.some(x=>/^en:(fresh-)?(fruits|vegetables)$/.test(x))?1:0,meat:c.includes('en:prepared-meats')?1:0,
  n:[g('energy-kcal_100g'),g('fat_100g'),g('saturated-fat_100g'),g('carbohydrates_100g'),g('sugars_100g'),g('fiber_100g'),g('proteins_100g'),g('salt_100g')],
  ...offImg(o),ing,ingAll:[o.ingredients_text,o.ingredients_text_en].filter(x=>x&&x!==ing).join(' , '),labels:o.labels_tags||[],org:o.origins||'',made:o.manufacturing_places||'',owner:o.brand_owner||'',emb:o.emb_codes||'',
  nova:o.nova_group,ns:['a','b','c','d','e'].includes(o.nutriscore_grade)?o.nutriscore_grade:null,
  add:(o.additives_tags||[]).map(a=>a.replace(/^en:e/,'E')),all:(o.allergens_tags||[]).map(a=>ALLG[a]||a.replace(/^\w+:/,'')),mi}}
async function getJSON(url,ms=8000){const ac=new AbortController(),t=setTimeout(()=>ac.abort(),ms);try{const r=await fetch(url,{signal:ac.signal});if(!r.ok)throw new Error(String(r.status));return await r.json()}finally{clearTimeout(t)}}
async function lookup(code){const d=DEMO.find(p=>p.ean===code);if(d)return d; // geprüfte Daten haben Vorrang
 if(live){try{const j=await getJSON(`${OFF}/api/v2/product/${encodeURIComponent(code)}.json?fields=${FIELDS}`);if(j&&j.status===1&&j.product){const p=fromOFF(j.product);cache.set(p.id,p);return p}}catch(e){}}
 return cache.get('off-'+code)||DEMO.find(p=>p.ean===code||p.id===code)||null}
const sCache=new Map(),sTimes=[];
async function offSearch(q,chain){const key=q.toLowerCase()+'|'+chain;if(sCache.has(key))return sCache.get(key);
 const now=Date.now();while(sTimes.length&&now-sTimes[0]>60000)sTimes.shift();if(sTimes.length>=8)throw new Error('rate');sTimes.push(now);
 const ps=new URLSearchParams({search_terms:q||'',search_simple:'1',action:'process',json:'1',page_size:'24',fields:FIELDS,tagtype_0:'countries',tag_contains_0:'contains',tag_0:'germany'});
 if(chain){ps.set('tagtype_1','stores');ps.set('tag_contains_1','contains');ps.set('tag_1',chain.toLowerCase())}
 const j=await getJSON(`${OFF}/cgi/search.pl?${ps}`,10000);
 const res=(j.products||[]).filter(o=>o.code).map(o=>{const d=DEMO.find(x=>x.ean===String(o.code));if(d)return d;const p=fromOFF(o);if(chain&&!p.mk.includes(chain))p.mk.push(chain);cache.set(p.id,p);return p});
 sCache.set(key,res);return res}
async function enrichDemo(){const todo=DEMO.filter(p=>p.ean);let i=0;
 const work=async()=>{while(i<todo.length){const p=todo[i++];try{const j=await getJSON(`${OFF}/api/v2/product/${p.ean}.json?fields=code,images,selected_images,image_front_url,image_url,image_front_small_url`);const o=j&&j.product?offImg(j.product):null;
  if(o&&o.imgs.length){const old=p.imgs||[];p.imgs=[...new Set(o.raw&&old.length?[...old,...o.imgs]:[...o.imgs,...old])];p.img=p.imgs[0];if(!o.raw||!old.length)p.imgT=o.imgT}}catch(e){}}};
 await Promise.all([work(),work(),work(),work()]);refresh(false)}
function checkLive(){getJSON(`${OFF}/api/v2/product/${K.nutella}.json?fields=code`,5000).then(j=>{if(j&&j.code){live=true;const m=$('#mode');m.textContent='Live';m.classList.add('live');refresh(false);enrichDemo()}}).catch(()=>{})}

// ---------- Startseite ----------
function drawHelix(svg,{A=11,k=9,sw=3.4,rw=2}={}){const c=150,R=128,P=a=>a*Math.PI/180,pt=(r,t)=>`${(c+r*Math.cos(t)).toFixed(1)} ${(c+r*Math.sin(t)).toFixed(1)}`;
 const strand=ph=>{let d='';for(let a=0;a<=360;a+=2){const t=P(a);d+=(a?'L':'M')+pt(R+A*Math.sin(k*t+ph),t)}return d+'Z'};
 let rungs='';for(let a=0;a<360;a+=5){const t=P(a),s=A*Math.sin(k*t);if(Math.abs(s)>2)rungs+=`M${pt(R+s,t)}L${pt(R-s,t)}`}
 svg.innerHTML=`<path d="${rungs}" stroke="rgba(255,255,255,.3)" stroke-width="${rw}" stroke-linecap="round"/><path d="${strand(0)}" fill="none" stroke="#ffd64a" stroke-width="${sw}" stroke-linejoin="round"/><path d="${strand(Math.PI)}" fill="none" stroke="#7fe0b0" stroke-width="${sw}" stroke-linejoin="round"/>`}
let gfil=store('gfil')==='none'?'ohne':store('gfil')||'',chain=store('chain')||'',qt=0,rtok=0;
function renderChips(){
 $('#gf').innerHTML=[['','Alle'],['gmo','Mit Gentechnik'],['ohne','Ohne Gentechnik'],['free','Nur mit Siegel'],['feed','Unklar']].map(([k,l])=>`<button type="button" class="chip${k?' k-'+k:''}" data-g="${k}" aria-pressed="false">${l}</button>`).join('');
 $('#chains').innerHTML=['',...CHAINS].map(c=>`<button type="button" class="chip" data-c="${c}" aria-pressed="false">${c||'Alle Märkte'}</button>`).join('')}
function card(p){return `<a class="card" href="#p-${esc(p.id)}">${thumb(p)}<span class="ct"><b>${esc(p.name)}</b><small>${esc(p.brand)} · ${esc(p.cat)}</small></span>${badge(gmoInfo(p).st,p)}</a>`}
function renderRecent(q){const r=q?[]:(store('recentP')||[]).slice(0,8);r.forEach(p=>{if(!cache.has(p.id))cache.set(p.id,p)});
 $('#recent').innerHTML=r.length?`<h2 class="lh">Zuletzt gescannt</h2><div class="rrow">${r.map(p=>{const q=cache.get(p.id)||p;return `<a class="rt" href="#p-${esc(p.id)}">${thumb(q)}<b>${esc(q.name)}</b>${badge(gmoInfo(q).st,q)}</a>`}).join('')}</div>`:''}
async function refresh(remote){const tok=++rtok;
 $$('#gf .chip').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.g===gfil)));
 $$('#chains .chip').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.c===chain)));
 const q=$('#q').value.trim(),ql=q.toLowerCase();store('gfil',gfil);store('chain',chain);store('q',q);
 const gok=p=>{const s=gmoInfo(p).st;return !gfil||s===gfil||(gfil==='feed'&&(s==='nodata'||s==='imp'))||(gfil==='ohne'&&(s==='free'||s==='none'))};
 const sort=a=>a.sort((x,y)=>ORD[gmoInfo(x).st]-ORD[gmoInfo(y).st]||(score(y)??-1)-(score(x)??-1));
 const loc=sort(DEMO.filter(p=>gok(p)&&(!chain||(p.mk||[]).includes(chain))&&(!ql||(p.name+' '+p.brand+' '+p.cat).toLowerCase().includes(ql))));
 const show=a=>{$('#list').innerHTML=a.length?a.map(card).join(''):`<div class="empty">Nichts gefunden${gfil?' für diesen Filter':''}.</div>`;$('#cnt').textContent=`${q?'Treffer':'Produkte'}${chain?' bei '+chain:''} · ${a.length}`};
 show(loc);renderRecent(q);
 $('#note').textContent=live?'':'Offline-Vorschau mit Beispielprodukten. Fotos und alle weiteren Produkte kommen online von Open Food Facts.';
 if(live&&remote&&(ql.length>=3||chain)){$('#note').textContent='Suche in Open Food Facts …';
  try{const r=await offSearch(q,chain);if(tok!==rtok)return;const ids=new Set(loc.map(p=>p.id));show(sort([...loc,...r.filter(p=>!ids.has(p.id)&&gok(p))]));$('#note').textContent=r.length?'':'Keine weiteren Treffer in Open Food Facts.'}
  catch(e){if(tok===rtok)$('#note').textContent=e.message==='rate'?'Kurz warten: Open Food Facts erlaubt nur wenige Suchen pro Minute.':'Open Food Facts ist gerade nicht erreichbar.'}}}
async function renderToday(){let a=[];try{a=await listEntries()}catch(e){}
 const t0=today0(),td=a.filter(e=>new Date(e.ts).getTime()>=t0),g=td.filter(e=>e.gm==='gmo').length,f=td.filter(e=>e.gm==='free').length;
 $('#today').innerHTML=a.length?`<a class="todayc" href="#profil"><span><b>${td.length}</b><small>heute im Profil</small></span><span class="tg"><b>${g}</b><small>mit Gentechnik</small></span><span class="tf"><b>${f}</b><small>mit Siegel</small></span><span class="go">Profil ›</span></a>`:''}
$('#gf').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(b){gfil=b.dataset.g;refresh(true)}});
$('#chains').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b){chain=b.dataset.c;refresh(true)}});
$('#q').addEventListener('input',()=>{refresh(false);clearTimeout(qt);qt=setTimeout(()=>refresh(true),800)});
$('#q').addEventListener('blur',()=>{const q=$('#q');q.inputMode='search';q.placeholder='Produkt oder Barcode-Nummer'});
$('#sf').addEventListener('submit',e=>{e.preventDefault();const v=$('#q').value.replace(/\s/g,'');$('#q').blur();if(/^\d{8,14}$/.test(v))found(v);else{clearTimeout(qt);refresh(true)}});
$('#numBtn').addEventListener('click',()=>{const q=$('#q');q.inputMode='numeric';q.placeholder='Barcode-Nummer (8 bis 14 Ziffern)';q.value='';q.focus();q.scrollIntoView({block:'center',behavior:'smooth'})});

// ---------- Scanner ----------
const FORMATS=['ean_13','ean_8','upc_a','upc_e'];
let stream=null,timer=0,busy=false,detP=null;
const fmsg=t=>{$('#fmsg').textContent=t};
function getDetector(){return detP??=(async()=>{
 if('BarcodeDetector'in window){try{const f=await BarcodeDetector.getSupportedFormats();if(f.includes('ean_13'))return new BarcodeDetector({formats:FORMATS})}catch(e){}}
 const m=await import('https://cdn.jsdelivr.net/npm/barcode-detector@3.2.5/dist/es/ponyfill.js');return new m.BarcodeDetector({formats:FORMATS})})().catch(e=>{detP=null;throw e})}
const valid=c=>/^\d{8,14}$/.test(c);
async function found(code){if(busy)return;busy=true;stopCam();try{navigator.vibrate&&navigator.vibrate(50)}catch(e){}fmsg(`Erkannt: ${code}. Prüfe …`);
 let p=null;try{p=await lookup(code)}finally{busy=false}
 if(p){fmsg('Halte den Strichcode in den Kreis.');if(location.hash==='#p-'+p.id)route();else location.hash='p-'+p.id}
 else fmsg(live?`${code} ist noch nicht in Open Food Facts erfasst. Schau direkt auf die Zutatenliste der Packung.`:`${code} erkannt. In dieser Vorschau gibt es nur Beispielprodukte.`)}
async function startCam(){if(stream)return;
 if(!navigator.mediaDevices?.getUserMedia){fmsg('Die Kamera ist hier nicht verfügbar. Nimm ein Foto vom Barcode oder tippe die Nummer ein.');return}
 fmsg('Starte Kamera …');
 try{stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}}})}
 catch(e){stream=null;fmsg(e&&e.name==='NotAllowedError'?'Kamerazugriff verweigert. Erlaube ihn in den Browser-Einstellungen oder nimm ein Foto.':'Die Kamera ist hier nicht verfügbar. Nimm ein Foto vom Barcode oder tippe die Nummer ein.');return}
 const v=$('#vid');v.srcObject=stream;v.setAttribute('playsinline','');await v.play().catch(()=>{});
 $('#lens').classList.add('live');$('#stopBtn').hidden=false;fmsg('Lade Scanner …');
 let det;try{det=await getDetector()}catch(e){stopCam();fmsg('Scanner konnte nicht geladen werden. Prüfe die Verbindung oder tippe die Nummer ein.');return}
 if(!stream)return;fmsg('Strichcode in den Kreis halten …');
 const loop=async()=>{if(!stream)return;try{if(v.readyState>=2){const r=await det.detect(v);const c=r.find(x=>valid(x.rawValue));if(c)return found(c.rawValue)}}catch(e){}timer=setTimeout(loop,180)};loop()}
function stopCam(){clearTimeout(timer);timer=0;if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}const v=$('#vid');v.srcObject=null;$('#lens').classList.remove('live');$('#stopBtn').hidden=true}
$('#cam').addEventListener('click',()=>{if(!stream)startCam()});
$('#stopBtn').addEventListener('click',()=>{stopCam();fmsg('Kamera aus.')});
$('#photoBtn').addEventListener('click',()=>$('#photo').click());
$('#photo').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;fmsg('Lese Barcode aus dem Foto …');
 try{const det=await getDetector();const r=await det.detect(await createImageBitmap(f));const c=r.find(x=>valid(x.rawValue));if(c)found(c.rawValue);else fmsg('Kein Barcode erkannt. Geh näher ran, sorge für Licht oder tippe die Nummer ein.')}
 catch(err){fmsg('Das Foto konnte nicht gelesen werden. Tippe die Nummer ins Suchfeld.')}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopCam()});

// ---------- Produktfenster ----------
function paneGM(p,gm){const t=gm.t.trim(),ani=gm.ani.slice(0,4).join(', ')+(gm.aqua?(gm.ani.length?', ':'')+'Zuchtfisch':''),imp=gm.st==='imp',land=gm.imp?gm.imp.land:'';
 const rows=[
  t?['ok','✓','Zutatenliste geprüft','Alle Zutaten wurden nach Gentechnik-Hinweisen durchsucht, auch in anderen Sprachen.']:['na','?','Zutatenliste fehlt','Bitte die Packung prüfen.'],
  gm.st==='gmo'?['bad','✕','Kennzeichnung „gentechnisch verändert“',`Gefunden: ${gm.what}`]:['ok','✓','Kennzeichnung „gentechnisch verändert“',t?'Nicht gefunden.':'Nicht prüfbar.'],
  gm.lab?['ok','✓','Siegel',gm.lab]:['info','i','Siegel „Ohne GenTechnik“ oder Bio','Keines gefunden.'],
  ...(gm.imp&&!['gmo','free'].includes(gm.st)?[imp?['warn','!',`Import aus ${land}`,'Dort steht Gentechnik oft nicht in der Zutatenliste. In Deutschland gehört der Hinweis auf den deutschen Aufkleber, er fehlt bei Importen aber immer wieder.']:['info','i',`Import aus ${land}`,'Keine Zutaten aus Risiko-Pflanzen gefunden.']]:[]),
  gm.ani.length||gm.aqua?[gm.lab?'ok':'warn',gm.lab?'✓':'!','Tierische Zutaten',`${ani}. ${gm.lab?'Durch das Siegel ist auch das Futter ohne Gentechnik.':'Ob das Futter gentechnisch verändert war, muss nicht angegeben werden.'}`]:['ok','✓','Tierische Zutaten','Keine.'],
  gm.risk.length?[gm.st==='gmo'?'bad':gm.lab?'ok':imp?'warn':'info',gm.st==='gmo'?'✕':gm.lab?'✓':imp?'!':'i',imp?'Zutaten, die es dort oft aus Gentechnik-Pflanzen gibt':'Zutaten, die es weltweit oft aus Gentechnik-Pflanzen gibt',`${gm.risk.join(', ')}. ${gm.st==='gmo'?(gm.hits.length?'Hier als gentechnisch verändert gekennzeichnet.':'Das Produkt ist als gentechnisch verändert gekennzeichnet.'):gm.lab?'Durch das Siegel ausgeschlossen.':imp?'Ohne Hinweis auf dem deutschen Aufkleber lässt sich Gentechnik nicht ausschließen.':'Ohne Kennzeichnung stammen sie nicht aus gentechnisch veränderten Pflanzen (zufällige Spuren bis 0,9 % ausgenommen).'}`]:['ok','✓','Zutaten aus Risiko-Pflanzen (Soja, Mais, Raps, Zuckerrübe)','Keine.'],
  ...(gm.gmm.length?[['info','i','Zusatzstoffe, Aromen, Vitamine',`${joinDE(gm.gmm)}: ${gm.gmm.length>1?'können':'kann'} mit Hilfe gentechnisch veränderter Mikroorganismen hergestellt sein. Das muss nicht gekennzeichnet werden.`]]:[])];
 const alt=gmoAlt(p,gm),present=[gm.hits.length&&'<span><mark class="mr">rot</mark> als gentechnisch verändert gekennzeichnet</span>',gm.risk.length&&'<span><mark class="my">gelb</mark> weltweit oft aus Gentechnik-Pflanzen</span>',gm.ani.length&&'<span><mark class="ma">unterstrichen</mark> tierisch</span>'].filter(Boolean);
 return `<div class="sec"><h3>Prüfprotokoll</h3><ul class="proto">${rows.map(([c,i,b,s])=>`<li><i class="pi-${c}" aria-hidden="true">${i}</i><div><b>${esc(b)}</b><span>${esc(s)}</span></div></li>`).join('')}</ul></div>
 ${alt?`<div class="sec"><h3>${gmoInfo(alt).st==='free'?'Alternative mit Siegel':'Alternative ohne Gentechnik'}</h3><a class="altc" href="#p-${esc(alt.id)}">${thumb(alt)}<span><b>${esc(alt.name)}</b><small>${esc(alt.brand)}</small></span>${badge(gmoInfo(alt).st,alt)}</a></div>`:''}
 <div class="sec"><h3>Zutaten</h3>${t?`<p class="ing">${markIng(gm.t)}</p>${present.length?`<div class="legend">${present.join('')}</div>`:''}`:'<p class="ing">Keine Zutatenliste erfasst.</p>'}</div>
 <div class="sec know"><p><b>Gut zu wissen:</b> In der EU muss gekennzeichnet werden, was aus gentechnisch veränderten Pflanzen besteht oder daraus hergestellt ist, auch Öl, Stärke oder Lecithin. Zufällige Spuren bis 0,9 % sind ausgenommen.</p><p>Nicht gekennzeichnet werden müssen Milch, Eier und Fleisch von Tieren, die gentechnisch verändertes Futter bekommen haben, sowie Zusatzstoffe, Aromen, Vitamine und Enzyme, die mit Hilfe gentechnisch veränderter Mikroorganismen hergestellt werden. Am sichersten sind das Siegel „Ohne GenTechnik“ und Bio.</p></div>`}
function paneErn(p){if(!hasN(p))return '<div class="sec empty">Für dieses Produkt sind keine Nährwerte erfasst.</div>';
 const [cl,s,lab,why]=verdict(p),n=nut(p),u=p.liq?'ml':'g',por=p.por||100,ben=benefits(p),w=warnings(p),lim=limit(p),alt=altFor(p);
 const tiles=KEY.map(k=>`<div class="${light(k,n[k],p)}"><b>${n[k]==null?'–':fmt(n[k])+' g'}</b><span>${SHORT[k]}</span></div>`).join('');
 const rows=NK.filter(k=>n[k]!=null).map(k=>{const pv=n[k]*por/100,e=k==='kcal'?' kcal':' g',d=k==='kcal'?0:1;return `<tr><td><span class="dot ${light(k,n[k],p)}"></span>${NL[k]}</td><td>${fmt(n[k],d)}${e}</td><td>${fmt(pv,d)}${e}</td><td>${RI[k]?fmt(pv/RI[k]*100,0)+' %':''}</td></tr>`}).join('');
 const bads=w.filter(x=>x[0]!=='g'),oks=w.filter(x=>x[0]==='g');
 return `<div class="sec rec">${ring(s,cl)}<div><b>${esc(lab)}</b><p>${esc(why)}</p></div></div>
 ${alt?`<a class="altc" href="#p-${esc(alt[0].id)}">${thumb(alt[0])}<span><small>Gesündere Wahl</small><b>${esc(alt[0].name)}</b><small>${esc(alt[1])}</small></span><span class="scp">${score(alt[0])}/100</span></a>`:''}
 <div class="sec"><h3>Pro 100 ${u}</h3><div class="nt">${tiles}</div></div>
 ${ben.length?`<div class="sec"><h3>Gut für</h3><div class="org">${ben.map(b=>`<span><svg viewBox="0 0 40 40" aria-hidden="true">${IC[b[0]]}</svg>${esc(b[1])}</span>`).join('')}</div></div>`:''}
 ${bads.length?`<div class="sec"><h3>Darauf achten</h3><ul class="wl">${bads.map(x=>`<li class="${x[0]}"><b>${esc(x[1])}:</b> ${esc(x[2])}</li>`).join('')}</ul></div>`:''}
 <div class="sec"><h3>Wie viel ist sinnvoll?</h3><div class="amt">${esc(ADVICE[p.cat]||ADVICE.Sonstiges)}${lim?' '+lim:''}</div></div>
 <details class="sec more"><summary>Alle Nährwerte und Portion (${fmt(por,0)} ${u})</summary><table class="nv"><thead><tr><th>Nährstoff</th><th>100 ${u}</th><th>Portion</th><th>Tag</th></tr></thead><tbody>${rows}</tbody></table><p class="note">„Tag“ = Anteil an der EU-Referenzmenge für Erwachsene (2000 kcal), Ballaststoffe nach DGE (30 g).</p></details>
 ${p.nova?`<p class="note">Verarbeitung: NOVA ${esc(p.nova)}, ${['','unverarbeitet oder kaum verarbeitet','verarbeitete Zutat (z. B. Öl, Zucker)','verarbeitet','stark verarbeitet'][p.nova]||''}.</p>`:''}
 ${oks.length?`<div class="sec"><h3>Unbedenkliche Zusatzstoffe</h3><ul class="wl">${oks.map(x=>`<li class="g"><b>${esc(x[1])}:</b> ${esc(x[2])}</li>`).join('')}</ul></div>`:''}`}
function paneHK(p,gm){const own=photos()[p.id],age=p.imgT?Date.now()/1000-p.imgT:0;
 const ptxt=own?'Dein eigenes Foto, gespeichert auf diesem Gerät.':p.imgT?`Foto von Open Food Facts, hochgeladen im ${new Date(p.imgT*1000).toLocaleDateString('de-DE',{month:'long',year:'numeric'})}${age>63e6?'. <span class="old">Älter als 2 Jahre, die Verpackung kann heute anders aussehen.</span>':'.'}`:okImg(p.img)?'Foto von Open Food Facts.':'Kein Foto gefunden, deshalb ein gezeichnetes Bild.';
 return `<div class="sec"><h3>Produktfoto</h3><div class="ph">${thumb(p)}<div><p class="ptxt">${ptxt}</p><div class="row"><button type="button" class="sbtn" id="ownbtn">${own?'Neues Foto':'Eigenes Foto aufnehmen'}</button>${own?'<button type="button" class="sbtn" id="owndel">Entfernen</button>':''}</div>${p.ean?`<p style="margin-top:8px"><a class="link" href="https://world.openfoodfacts.org/product/${esc(p.ean)}">Foto veraltet? Bei Open Food Facts aktualisieren</a></p>`:''}</div></div></div>
 <div class="sec"><div class="pin">${PIN}<div><b>${esc(p.org||'Keine Angabe zur Herkunft')}</b><span>${esc(p.orgSrc||(p.demoOrigin?'Typische Herkunft. Das genaue Land steht auf Packung oder Preisschild.':p.org?'Herkunft der Zutaten laut Packung (Open Food Facts)':'Bei Open Food Facts ist keine Herkunft eingetragen.'))}</span></div></div>
 <dl class="kv"><dt>Gentechnik</dt><dd>${esc(GST[gm.st].name)}</dd><dt>Hergestellt in</dt><dd>${esc(p.made||'–')}</dd><dt>Hersteller</dt><dd>${esc(p.owner||p.brand||'–')}</dd>${p.emb?`<dt>Betrieb</dt><dd>${esc(p.emb)}</dd>`:''}<dt>Erhältlich bei</dt><dd>${esc(p.fake?'nirgends, ausgedachtes Beispiel':(p.mk||[]).join(', ')||'keine Angabe')}</dd>${(p.all||[]).length?`<dt>Allergene</dt><dd>${esc(p.all.join(', '))}</dd>`:''}${p.ean?`<dt>Barcode</dt><dd>${esc(p.ean)}</dd>`:''}</dl></div>
 <p class="note">Bei frischem Obst und Gemüse, Fleisch, Fisch, Eiern und Honig muss das Ursprungsland im Laden angegeben sein.</p>`}
let tab='gm';
function renderProduct(p,anim=true,keepTab=false){const gm=gmoInfo(p),G=GST[gm.st],u=p.liq?'ml':'g',por=p.por||100;
 const sub=gm.st==='free'?(gm.lab==='Bio-Siegel'?'Bio-Siegel':'Siegel „Ohne GenTechnik“'):gm.fresh?'keine Gentechnik-Sorten':G.sub,dt=new Date().toLocaleDateString('de-DE');
 const why=gm.st==='gmo'?`Gefunden: ${gm.what}`:gm.what;
 $('#win').innerHTML=`<div class="band b-${G.c}">
  <div class="bt"><span class="grip"></span><button type="button" class="x" id="close" aria-label="Schließen">×</button></div>
  <div class="sw"><span class="stamp${anim?' go':''}" role="img" aria-label="Ergebnis: ${esc(G.name)}"><b>${G.stamp}</b><small>${esc(sub)} · geprüft am ${dt}</small></span></div>
  <p class="why">${esc(why)}</p>
  <div class="prod">${thumb(p,1)}<div><h2 id="pname">${esc(p.name)}</h2><small>${esc(p.brand)} · ${esc(p.cat)}</small></div></div>
 </div>
 <div class="tabs" role="tablist">${[['gm','Gentechnik'],['ern','Ernährung'],['hk','Herkunft']].map(([k,l])=>`<button type="button" role="tab" data-t="${k}" aria-selected="false">${l}</button>`).join('')}</div>
 <div class="body" id="pbody">
  <div class="pane" data-p="gm" role="tabpanel">${paneGM(p,gm)}</div>
  <div class="pane" data-p="ern" role="tabpanel">${paneErn(p)}</div>
  <div class="pane" data-p="hk" role="tabpanel">${paneHK(p,gm)}</div>
  <p class="disc">Kein medizinischer Rat. Alle Angaben ohne Gewähr; maßgeblich ist die Kennzeichnung auf der Packung.</p>
 </div>
 <div class="addbar"><div class="step"><button type="button" id="pm" aria-label="Weniger">−</button><span><b id="pq">1 ×</b>${fmt(por,0)} ${u}</span><button type="button" id="pp" aria-label="Mehr">+</button></div><button type="button" class="cta" id="add">Ins Profil</button></div>`;
 $('#close').addEventListener('click',closeSheet);
 $('#win .tabs').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b)setTab(b.dataset.t)});
 let q=1;const upd=()=>{$('#pq').textContent=`${fmt(q,1)} ×`};
 $('#pm').addEventListener('click',()=>{q=Math.max(.5,q-.5);upd()});$('#pp').addEventListener('click',()=>{q=Math.min(10,q+.5);upd()});
 $('#add').addEventListener('click',async e=>{const b=e.currentTarget;b.disabled=true;try{await addEntry(p,por*q);b.textContent='Im Profil ✓';b.classList.add('done');toast(`${p.name} gespeichert`,'Profil',()=>{location.hash='profil'})}catch(err){b.disabled=false;toast('Speichern hat nicht geklappt')}});
 $('#ownbtn').addEventListener('click',()=>{ownFor=p;$('#ownphoto').click()});
 $('#owndel')?.addEventListener('click',()=>{const ph={...photos()};delete ph[p.id];savePhotos(ph);renderProduct(p,false,true);refresh(false)});
 const pb=$('#pbody'),win=$('#win');win.classList.remove('tight');pb.addEventListener('scroll',()=>{const y=pb.scrollTop;if(y>70)win.classList.add('tight');else if(y<6)win.classList.remove('tight')},{passive:true});
 setTab(keepTab?tab:'gm')}
function setTab(t){tab=t;$$('#win [data-t]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.t===t)));$$('#win .pane').forEach(x=>x.classList.toggle('on',x.dataset.p===t));const b=$('#pbody');if(b)b.scrollTop=0}
let ownFor=null;
$('#ownphoto').addEventListener('change',async e=>{const f=e.target.files[0],p=ownFor;e.target.value='';if(!f||!p)return;
 try{const bm=await createImageBitmap(f),k=Math.min(1,320/Math.max(bm.width,bm.height)),c=document.createElement('canvas');c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);c.getContext('2d').drawImage(bm,0,0,c.width,c.height);
  const ph={...photos()};ph[p.id]=c.toDataURL('image/jpeg',.75);const keys=Object.keys(ph);if(keys.length>40)delete ph[keys[0]];
  if(!savePhotos(ph))throw new Error('voll');renderProduct(p,false,true);refresh(false);toast('Foto gespeichert')}catch(err){toast('Foto konnte nicht gespeichert werden')}});
function rememberScan(p){const r=(store('recentP')||[]).filter(x=>x.id!==p.id);r.unshift({...p});store('recentP',r.slice(0,12))}

// ---------- Gentechnik-Alarm ----------
let gmoNext=null;
function showGmo(p,next){const gm=gmoInfo(p);$('#gmod').innerHTML=`<b>${esc(p.name)}</b><br>enthält gentechnisch veränderte Zutaten:<br>${esc(gm.what)}${p.fake?'<br><small>Ausgedachtes Beispiel, kein echtes Produkt.</small>':''}`;
 const s=$('#gmot');s.classList.remove('go');void s.offsetWidth;s.classList.add('go');
 gmoNext=next;$('#gmo').hidden=false;document.body.style.overflow='hidden';try{navigator.vibrate&&navigator.vibrate([140,80,140])}catch(e){}setTimeout(()=>(kbd?$('#gmok'):$('#gmo .abox')).focus({preventScroll:true}),40)}
$('#gmok').addEventListener('click',()=>{$('#gmo').hidden=true;const n=gmoNext;gmoNext=null;if(n)n();else document.body.style.overflow=''});

// ---------- Profil-Speicher (Gerät oder Supabase) ----------
let sb=null,user=null,memE=null;
const loadScript=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.append(s)});
async function initAuth(){const c=window.APP_CONFIG;if(!c||!c.supabaseUrl||!c.supabaseKey)return;
 try{await loadScript('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.119.2/dist/umd/supabase.js');
  sb=window.supabase.createClient(c.supabaseUrl,c.supabaseKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
  const {data}=await sb.auth.getSession();user=data.session?.user||null;
  sb.auth.onAuthStateChange((ev,ses)=>{const was=user;user=ses?.user||null;
   if(ev==='PASSWORD_RECOVERY'){lmode='newpw';location.hash='login';return}
   if(user&&!was)syncUp();updCount();renderToday();if(location.hash==='#profil')renderProfile()})}
 catch(e){sb=null}}
const uid=()=>crypto.randomUUID?crypto.randomUUID():'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,c=>(c^Math.random()*16>>c/4).toString(16));
const toRow=e=>({id:e.id,product_id:e.pid,name:e.name,brand:e.brand,cat:e.cat,image:e.img||null,nutr:e.n,liquid:!!e.liq,grams:e.g,score:e.s,gmo:e.gm||null,eaten_at:e.ts});
const fromRow=r=>({id:r.id,pid:r.product_id,name:r.name,brand:r.brand,cat:r.cat,img:r.image,n:r.nutr,liq:r.liquid,g:Number(r.grams),s:r.score,gm:r.gmo||'nodata',ts:r.eaten_at});
const localE={get(){const a=store('entries');return Array.isArray(a)?a:(memE||[])},set(a){memE=a;return store('entries',a)}};
async function listEntries(){const loc=localE.get();let a=loc;
 if(sb&&user){const {data,error}=await sb.from('entries').select('*').order('eaten_at',{ascending:false}).limit(2000);if(error)throw error;a=[...data.map(fromRow),...loc.filter(e=>e.demo)]}
 return [...a].sort((x,y)=>new Date(y.ts)-new Date(x.ts))}
function mkEntry(p,g,ts,demo){const e={id:uid(),pid:p.id,name:p.name,brand:p.brand,cat:p.cat,img:okImg(p.img)?p.img:'',n:p.n,liq:p.liq?1:0,g:Math.round(g),s:score(p),gm:gmoInfo(p).st,ts:ts||new Date().toISOString()};if(demo)e.demo=1;return e}
async function addEntry(p,g){const e=mkEntry(p,g);
 if(sb&&user){const {error}=await sb.from('entries').insert(toRow(e));if(error)throw error}else{const a=localE.get();a.unshift(e);localE.set(a)}
 afterChange();return e}
async function delEntry(e){if(e.demo||!(sb&&user))localE.set(localE.get().filter(x=>x.id!==e.id));else{const {error}=await sb.from('entries').delete().eq('id',e.id);if(error)throw error}afterChange()}
async function restoreEntry(e){if(e.demo||!(sb&&user)){const a=localE.get();a.push(e);localE.set(a)}else{const {error}=await sb.from('entries').insert(toRow(e));if(error)throw error}afterChange()}
async function syncUp(){if(!sb||!user)return;const loc=localE.get(),real=loc.filter(e=>!e.demo);if(!real.length)return;
 const {error}=await sb.from('entries').insert(real.map(toRow));if(!error){localE.set(loc.filter(e=>e.demo));toast(`${real.length} Einträge ins Konto übernommen`)}}
function afterChange(){updCount();renderToday();if($('#psheet').classList.contains('on'))renderProfile()}
async function updCount(){try{const a=await listEntries(),t0=today0(),n=a.filter(e=>new Date(e.ts).getTime()>=t0).length,el=$('#pcount');el.hidden=!n;el.textContent=n}catch(e){}
 const name=dispName();$('#meIni').innerHTML=name!=='Gast'?esc(initials(name)):'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.5 4.5-6.5 8-6.5s7 2 8 6.5"/></svg>'}
const dispName=()=>(user&&user.user_metadata&&user.user_metadata.name)||store('name')||(user&&user.email?user.email.split('@')[0]:'Gast');
const initials=n=>n.split(/[\s._-]+/).filter(Boolean).slice(0,2).map(w=>w[0].toUpperCase()).join('')||'G';

// ---------- Beispieldaten ----------
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function seedDemo(force){if(!force&&(store('seeded')||localE.get().length))return false;
 const R=rng(20261210),pick=a=>a[Math.floor(R()*a.length)],now=Date.now(),out=[];
 const B=[[['hafer',2],['milch',1],['banane',1]],[['brot',2],['gouda',1],['joghurt',1]],[['joghurt',1],['hafer',1],['apfel',1]],[['brot',2],['nutella',2],['milch',1]],[['eier',1],['brot',2]],[['hafer',2],['soja',1],['banane',1]]];
 const L=[[['linsen',1.5],['karotten',2],['brot',1]],[['lachs',1],['brokkoli',2],['brot',1]],[['brot',3],['salami',2],['karotten',1]],[['linsen',1.5],['brokkoli',1],['joghurt',1]],[['brot',2],['gouda',1],['brokkoli',1]]];
 const S=[['apfel',1],['walnuss',1],['chips',1],['almighurt',1],['banane',1],['cola',1]];
 const D=[[['brot',2],['gouda',2],['karotten',1]],[['brot',2],['salami',1],['gouda',1]],[['linsen',1],['brot',1],['brokkoli',1]],[['lachs',1],['karotten',2]],[['brot',2],['walnuss',1],['apfel',1]]];
 const GMO_DAYS={5:'popcorn',9:'riegel',12:'popcorn'};
 for(let d=13;d>=0;d--){const base=dayAt(-d);
  const add=(id,q,h,m)=>{const p=DEMO.find(x=>x.k===id||x.id===id),ts=base+h*36e5+m*6e4;if(p&&ts<now)out.push(mkEntry(p,(p.por||100)*q,new Date(ts).toISOString(),1))};
  for(const [id,q] of pick(B))add(id,q,7+Math.floor(R()*2),Math.floor(R()*55));
  add('wasser',2,10,Math.floor(R()*55));
  for(const [id,q] of pick(L))add(id,q,12+Math.floor(R()*2),Math.floor(R()*55));
  const s=pick(S);add(s[0],s[1],15+Math.floor(R()*2),Math.floor(R()*55));add('wasser',1,17,Math.floor(R()*55));
  for(const [id,q] of pick(D))add(id,q,18+Math.floor(R()*2),Math.floor(R()*55));
  if(GMO_DAYS[d])add(GMO_DAYS[d],1,20,10+Math.floor(R()*40));else if(R()<.45){const s2=pick(S);add(s2[0],s2[1],19+Math.floor(R()*2),Math.floor(R()*55))}}
 localE.set([...out.reverse(),...localE.get()]);store('seeded',true);store('demoV',DEMO_V);
 if(!(store('recentP')||[]).length)store('recentP',['riegel','soja','almighurt','eier'].map(k=>DEMO.find(p=>p.k===k)).filter(Boolean).map(p=>({...p,demo:1})));
 return true}
// v0.7.1: Beispielprodukte sind jetzt echte Produkte mit Barcode. Alte Beispieltage einmalig neu anlegen.
const DEMO_V=2,OLD_IDS=new Set(['haferflocken','vollkornbrot','vollmilch','joghurt','fruchtjoghurt','gouda','linsen','lachs','walnuss','chips','salami','eier','sojadrink','wasser']);
function migrateDemo(){if(store('demoV')===DEMO_V)return false;store('demoV',DEMO_V);
 const r=store('recentP');if(r&&r.length)store('recentP',r.filter(x=>!x.demo&&!OLD_IDS.has(x.id)));
 const old=localE.get();if(!old.some(e=>e.demo))return false;localE.set(old.filter(e=>!e.demo));return seedDemo(true)}
function removeDemo(){localE.set(localE.get().filter(e=>!e.demo));store('recentP',(store('recentP')||[]).filter(x=>!x.demo));store('seeded',true);afterChange();refresh(false)}

// ---------- Profil-Ansicht ----------
let period=[1,7,30].includes(store('period'))?store('period'):7,showAll=false;
const WD=['So','Mo','Di','Mi','Do','Fr','Sa'];
function dayLabel(t){const d=day0(t),t0=today0();return d===t0?'Heute':d===t0-DAY?'Gestern':new Date(t).toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'})}
function donut(parts,total){const R=46,C=2*Math.PI*R;let off=0;
 const segs=parts.filter(p=>p.v>0).map(p=>{const l=p.v/total*C,gap=parts.filter(x=>x.v>0).length>1?2:0;const s=`<circle cx="60" cy="60" r="${R}" fill="none" style="stroke:var(--${p.k})" stroke-width="13" stroke-dasharray="${Math.max(l-gap,.01).toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" transform="rotate(-90 60 60)"/>`;off+=l;return s}).join('');
 return `<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="${R}" fill="none" style="stroke:var(--line)" stroke-width="13"/>${segs}</svg>`}
async function renderProfile(){let all=[],err='';try{all=await listEntries()}catch(e){err='<p class="note">Profil konnte nicht geladen werden. Prüfe die Verbindung.</p>'}
 const t0=today0(),from=dayAt(1-period),list=all.filter(e=>new Date(e.ts).getTime()>=from),gl=list.filter(e=>e.cat!=='Wasser'),name=dispName(),hasDemo=all.some(e=>e.demo);
 const cnt=k=>gl.filter(e=>(e.gm||'nodata')===k).length,parts=['gmo','imp','feed','nodata','none','free'].map(k=>({k,v:cnt(k)})).filter(x=>x.k!=='imp'||x.v),g=cnt('gmo');
 const lastG=all.filter(e=>e.gm==='gmo').map(e=>new Date(e.ts).getTime()).sort((a,b)=>b-a)[0],since=lastG!=null?Math.round((t0-day0(lastG))/DAY):null;
 const streak=lastG==null?`<div class="streak"><b>0</b><span>Produkte mit Gentechnik erfasst, seit du die App nutzt.</span></div>`:since===0?`<div class="streak bad"><b>Heute</b><span>hast du ein Produkt mit Gentechnik erfasst.</span></div>`:`<div class="streak"><b>${since} ${since===1?'Tag':'Tage'}</b><span>ohne Gentechnik in Folge</span></div>`;
 const cal=Array.from({length:14},(_,i)=>{const d=dayAt(i-13),es=all.filter(e=>day0(new Date(e.ts).getTime())===d),c=!es.length?'':es.some(e=>e.gm==='gmo')?'bad':'ok';const dt=new Date(d);return `<div class="${c}${d===t0?' now':''}" title="${dt.toLocaleDateString('de-DE')}: ${es.length} Einträge"><span>${WD[dt.getDay()]}</span><b>${dt.getDate()}</b><i></i></div>`}).join('');
 const scored=list.filter(e=>e.s!=null&&e.cat!=='Wasser'),gs=scored.reduce((a,e)=>a+e.g,0),sc=gs?Math.round(scored.reduce((a,e)=>a+e.s*e.g,0)/gs):null,[bcl,blab]=band(sc);
 const days=new Set(list.map(e=>day0(new Date(e.ts).getTime()))).size||1,tot={fsug:0};
 for(const e of list){NK.forEach((k,i)=>{const v=e.n?.[i];if(v!=null)tot[k]=(tot[k]||0)+v*e.g/100});const p=cache.get(e.pid);tot.fsug+=(p?freeSugar(p):e.cat==='Obst & Gemüse'?0:e.n?.[4]||0)*e.g/100}
 const avg=k=>(tot[k]||0)/days,LIM=[['kcal','Energie',2000,' kcal',0],['fsug','Zuckerzusatz',50,' g',0],['sat','Ges. Fett',20,' g',0],['salt','Salz',6,' g',0],['fiber','Ballaststoffe',30,' g',1],['prot','Eiweiß',50,' g',1]];
 const bars=LIM.map(([k,l,ref,u,good])=>{const v=avg(k),pct=v/ref*100,w=Math.min(pct,150)/1.5,c=good?(pct>=67?'':pct>=33?'m':'r'):(pct>100?'r':pct>80?'m':'');return `<div class="mb"><span>${l}</span><span class="tr" title="${fmt(pct,0)} % von ${ref}${u}"><i class="${c}" style="width:${w.toFixed(1)}%"></i></span><span>${fmt(v,k==='kcal'?0:1)}${u}</span></div>`}).join('');
 const pc=k=>avg(k)/LIM.find(x=>x[0]===k)[2]*100,tips=[];
 if(list.length){if(g)tips.push(['',`${g} ${g===1?'Produkt':'Produkte'} mit Gentechnik. Achte auf das Siegel „Ohne GenTechnik“ oder Bio, besonders bei Snacks und Süßwaren aus dem Import.`]);
  if(cnt('feed')>gl.length/3)tips.push(['i','Viele tierische Produkte ohne Siegel. Bei Milch, Eiern und Fleisch mit „Ohne GenTechnik“ oder Bio ist auch das Futter ohne Gentechnik.']);
  if(cnt('imp'))tips.push(['i',`${cnt('imp')} ${cnt('imp')===1?'Importprodukt':'Importprodukte'} mit unklarer Gentechnik. Prüfe dort den deutschen Aufkleber auf „genetisch verändert“.`]);
  if(pc('fsug')>100)tips.push(['i',`Zugesetzter Zucker liegt bei ${fmt(pc('fsug'),0)} % der WHO-Obergrenze von 50 g. Am meisten bringt es, Süßgetränke und Süßes zu reduzieren.`]);
  if(pc('salt')>100)tips.push(['i',`Salz liegt bei ${fmt(pc('salt'),0)} % der Tagesgrenze von 6 g. Wurst, Käse und Chips lieber seltener essen.`]);
  if(pc('fiber')<50)tips.push(['i',`Ballaststoffe erreichen nur ${fmt(pc('fiber'),0)} % von 30 g. Mehr Vollkorn, Hülsenfrüchte, Gemüse und Obst helfen.`]);
  if(!tips.length)tips.push(['g','Weiter so: keine Gentechnik und alle Grenzwerte eingehalten.'])}
 const todayIds=new Set(all.filter(e=>new Date(e.ts).getTime()>=t0).map(e=>e.pid)),scanned=(store('recentP')||[]).slice(0,6);
 const groups=[];for(const e of list){const d=day0(new Date(e.ts).getTime());let gr=groups[groups.length-1];if(!gr||gr.d!==d)groups.push(gr={d,items:[]});gr.items.push(e)}
 $('#pwin').innerHTML=`<div class="pband">
  <div class="bt"><span class="grip"></span><button type="button" class="x" aria-label="Schließen">×</button></div>
  <div class="who"><span class="avatar">${esc(initials(name))}</span><div><h2 id="ptitle">${esc(name)}</h2><small>${user?'Angemeldet, auf allen Geräten gespeichert':'Nur auf diesem Gerät gespeichert'}</small></div>${user?'<button type="button" class="lbtn" id="logout">Abmelden</button>':'<a class="lbtn" href="#login">Anmelden</a>'}</div>
  <div class="seg" role="group" aria-label="Zeitraum">${[[1,'Heute'],[7,'7 Tage'],[30,'30 Tage']].map(([d,l])=>`<button type="button" data-d="${d}" aria-pressed="${d===period}">${l}</button>`).join('')}</div>
 </div>
 <div class="body">${err}
  ${hasDemo?`<div class="demo-b"><span><b>Beispieldaten.</b> So sieht ein gefülltes Profil aus.</span><button type="button" id="undemo">Entfernen</button></div>`:''}
  ${list.length?`<div class="sec"><h3>Gentechnik-Bilanz</h3><div class="bal"><div class="dn">${donut(parts,gl.length||1)}<div><b>${g}</b><small>${g===1?'Produkt':'Produkte'} mit<br>Gentechnik</small></div></div>
   <div class="leg">${parts.map(p=>`<div style="--c:var(--${p.k})"><i></i><span>${GST[p.k].name}</span><b>${p.v}</b></div>`).join('')}</div></div>${streak}</div>
  <div class="sec"><h3>Die letzten 14 Tage</h3><div class="cal">${cal}</div><div class="calleg"><span><i style="background:var(--free)"></i>ohne Gentechnik</span><span><i style="background:var(--gmo)"></i>mit Gentechnik</span><span><i style="border:2px solid var(--line)"></i>nichts erfasst</span></div></div>
  <div class="sec"><h3>Ernährung, Durchschnitt pro Tag</h3><div class="avg">${ring(sc,bcl)}<div><b>Ø ${esc(blab)}</b><p>${list.length} Einträge an ${days} ${days===1?'Tag':'Tagen'}</p></div></div>${bars}<p class="note">Strich = Referenzwert. Zuckerzusatz ohne den natürlichen Zucker aus Obst, Gemüse und Milch. Bei Ballaststoffen und Eiweiß ist mehr besser.</p></div>
  <div class="sec"><h3>Tipps</h3><ul class="wl">${tips.map(([c,t])=>`<li class="${c}">${esc(t)}</li>`).join('')}</ul></div>`
  :`<div class="sec empty">${period>1?'In diesem Zeitraum ist noch nichts im Profil.':'Heute ist noch nichts im Profil.'} Scanne ein Produkt und tippe auf „Ins Profil“.${all.length?'':'<br><button type="button" class="sbtn" id="redemo">Beispieldaten laden</button>'}</div>`}
  ${scanned.length?`<div class="sec"><h3>Zuletzt gescannt</h3>${scanned.map(p=>{const q=cache.get(p.id)||p;return `<div class="ent">${thumb(q)}<a href="#p-${esc(p.id)}"><b>${esc(q.name)}</b><small>${todayIds.has(p.id)?'<span class="chk">heute im Profil ✓</span>':esc(p.brand)}</small></a>${badge(gmoInfo(q).st,q)}<button type="button" class="ib add" data-add="${esc(p.id)}" aria-label="${esc(p.name)} ins Profil">+</button></div>`}).join('')}</div>`:''}
  ${groups.length?`<div class="sec"><h3>Gegessen</h3>${groups.slice(0,showAll?groups.length:3).map(gr=>`<p class="day"><span>${esc(dayLabel(gr.d))}</span><span>${gr.items.some(e=>e.gm==='gmo')?'<b>Gentechnik</b> · ':''}${fmt(gr.items.reduce((a,e)=>a+(e.n?.[0]||0)*e.g/100,0),0)} kcal</span></p>${gr.items.map(e=>{return `<div class="ent">${thumb(cache.get(e.pid)||{...e,id:e.pid})}<span><b>${esc(e.name)}</b><small>${new Date(e.ts).toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'})} Uhr · ${fmt(e.g,0)} ${e.liq?'ml':'g'}</small></span>${badge(e.gm,cache.get(e.pid))}<button type="button" class="ib" data-del="${esc(e.id)}" aria-label="${esc(e.name)} entfernen">×</button></div>`}).join('')}`).join('')}${!showAll&&groups.length>3?`<button type="button" class="sbtn more-days" id="alldays">Ältere Tage anzeigen (${groups.length-3})</button>`:''}</div>`:''}
  <p class="disc">Kein medizinischer Rat. Referenzwerte für Erwachsene (EU, WHO, DGE); dein persönlicher Bedarf kann abweichen.</p></div>`;
 $('#pwin .x').addEventListener('click',closeSheet);
 $('#pwin .seg').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(b){period=+b.dataset.d;showAll=false;store('period',period);renderProfile()}});
 $('#alldays')?.addEventListener('click',()=>{showAll=true;renderProfile()});
 $('#undemo')?.addEventListener('click',()=>{removeDemo();toast('Beispieldaten entfernt')});
 $('#redemo')?.addEventListener('click',()=>{seedDemo(true);afterChange();renderProfile()});
 $('#logout')?.addEventListener('click',async()=>{try{await sb.auth.signOut()}catch(e){}user=null;toast('Abgemeldet');renderProfile();updCount();renderToday()});
 $('#pwin .body').addEventListener('click',async e=>{const a=e.target.closest('[data-add]'),d=e.target.closest('[data-del]');
  try{if(a){const p=cache.get(a.dataset.add)||(store('recentP')||[]).find(x=>x.id===a.dataset.add);if(p){await addEntry(p,p.por||100);toast(`${p.name} gespeichert`)}}
   if(d){const en=all.find(x=>x.id===d.dataset.del);if(en){await delEntry(en);toast(`${en.name} entfernt`,'Rückgängig',()=>restoreEntry(en).catch(()=>toast('Das hat nicht geklappt')))}}}
  catch(err){toast('Das hat nicht geklappt')}})}

// ---------- Login ----------
let lmode='in',lmail='';
const LTXT={in:['Willkommen zurück','Melde dich an, dann siehst du dein Profil auf allen Geräten.','Anmelden'],
 up:['Konto erstellen','Mit Konto bleiben dein Profil und deine Gentechnik-Bilanz auf allen Geräten erhalten.','Konto erstellen'],
 link:['Anmelden per Link','Wir schicken dir einen Link per E-Mail. Ein Tipp darauf, und du bist angemeldet, ganz ohne Passwort.','Link senden'],
 reset:['Passwort vergessen','Gib deine E-Mail ein. Du bekommst einen Link, mit dem du ein neues Passwort festlegst.','Link zum Zurücksetzen senden'],
 newpw:['Neues Passwort','Lege jetzt dein neues Passwort fest.','Passwort speichern']};
function authMsg(e){const m=String(e&&e.message||e);
 return /invalid login/i.test(m)?'E-Mail oder Passwort stimmt nicht.':/not confirmed/i.test(m)?'Bitte bestätige zuerst den Link in deiner E-Mail.':/already registered|already exists/i.test(m)?'Diese E-Mail ist schon registriert. Melde dich an.':/at least|weak|short/i.test(m)?'Das Passwort ist zu kurz oder zu einfach.':/rate|security purposes|too many/i.test(m)?'Zu viele Versuche. Bitte warte kurz und versuche es dann erneut.':/fetch|network/i.test(m)?'Keine Verbindung. Prüfe dein Internet.':'Das hat nicht geklappt: '+m}
function renderLogin(msg='',kind=''){const [title,lead,cta]=LTXT[lmode],up=lmode==='up',pw=['in','up','newpw'].includes(lmode);
 $('#lwin').innerHTML=`<div class="lbar"><button type="button" class="x" aria-label="Schließen">×</button></div>
 <div class="lscroll"><div class="lhead"><span class="lring"><svg class="helix" viewBox="0 0 300 300" aria-hidden="true"></svg>${LOGO(54)}</span><h2 id="ltitle">${title}</h2><p>${lead}</p></div><div class="lin">
  ${sb?'':'<div class="lnote"><b>Der Login-Server ist noch nicht verbunden.</b> Bis dahin speichert die App dein Profil auf diesem Gerät. Alles, was du jetzt sammelst, wird beim ersten Anmelden ins Konto übernommen.</div>'}
  ${lmode==='in'||up?`<div class="seg2" role="tablist" aria-label="Anmelden oder registrieren"><button type="button" role="tab" data-m="in" aria-selected="${lmode==='in'}">Anmelden</button><button type="button" role="tab" data-m="up" aria-selected="${up}">Registrieren</button></div>`:lmode!=='newpw'?'<button type="button" class="lback" data-m="in">‹ Zurück zur Anmeldung</button>':''}
  <form id="lf" novalidate>
   ${up?'<label class="fl"><span>Vorname <em>(optional)</em></span><input id="ln" type="text" autocomplete="given-name" autocapitalize="words" enterkeyhint="next" maxlength="40"></label>':''}
   ${lmode!=='newpw'?`<label class="fl"><span>E-Mail</span><input id="le" type="email" inputmode="email" autocomplete="${up?'email':'username'}" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="${pw?'next':'send'}" required value="${esc(lmail)}" placeholder="name@beispiel.de"></label>`:''}
   ${pw?`<label class="fl"><span>${lmode==='newpw'?'Neues Passwort':'Passwort'}</span><span class="pwrap"><input id="lp" type="password" autocomplete="${lmode==='in'?'current-password':'new-password'}" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="go" required placeholder="${lmode==='in'?'Dein Passwort':'Mindestens 8 Zeichen'}"><button type="button" class="eye2" id="peek" aria-label="Passwort anzeigen" aria-pressed="false">${EYE}</button></span></label>`:''}
   <button class="cta" type="submit">${cta}</button>
   <p class="lmsg ${kind}" id="lm" role="alert">${esc(msg)}</p>
  </form>
  ${lmode==='in'?'<div class="alts"><button type="button" data-m="link">Login-Link per E-Mail</button><button type="button" data-m="reset">Passwort vergessen?</button></div>':''}
  ${lmode!=='newpw'?'<div class="or"><span>oder</span></div><button type="button" class="ghost" id="guest">Ohne Konto weiter</button>':''}
  <p class="fine">Gespeichert werden nur deine E-Mail und deine Profil-Einträge. Kein medizinischer Rat.</p>
 </div></div>`;
 drawHelix($('#lwin .helix'),{A:17,k:7,sw:8,rw:5});$('#lwin .x').addEventListener('click',closeSheet);
 $$('#lwin [data-m]').forEach(b=>b.addEventListener('click',()=>{lmail=$('#le')?.value.trim()||lmail;lmode=b.dataset.m;renderLogin()}));
 $('#peek')?.addEventListener('click',e=>{const b=e.currentTarget,i=$('#lp'),show=i.type==='password';i.type=show?'text':'password';b.setAttribute('aria-pressed',String(show));b.setAttribute('aria-label',show?'Passwort verbergen':'Passwort anzeigen');b.innerHTML=show?EYE_OFF:EYE;i.focus()});
 $('#lf').addEventListener('submit',e=>{e.preventDefault();doLogin()});
 $('#guest')?.addEventListener('click',()=>{closeSheet();toast('Dein Profil wird auf diesem Gerät gespeichert')});
 $$('#lwin input').forEach(i=>i.addEventListener('focus',()=>setTimeout(()=>i.scrollIntoView({block:'center',behavior:'smooth'}),300)))}
async function doLogin(){const em=$('#le')?.value.trim()||'',pw=$('#lp')?.value||'',nm=$('#ln')?.value.trim()||'',m=$('#lm');lmail=em||lmail;
 const say=(t,k='err')=>{m.textContent=t;m.className='lmsg '+k};
 if(lmode!=='newpw'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)){say('Bitte gib eine gültige E-Mail-Adresse ein.');$('#le').focus();return}
 if(lmode==='in'&&!pw){say('Bitte gib dein Passwort ein.');$('#lp').focus();return}
 if((lmode==='up'||lmode==='newpw')&&pw.length<8){say('Das Passwort braucht mindestens 8 Zeichen.');$('#lp').focus();return}
 if(!sb){if(nm)store('name',nm);say('Der Login-Server ist noch nicht verbunden. Dein Profil bleibt so lange auf diesem Gerät gespeichert.','info');return}
 const btn=$('#lf .cta');btn.disabled=true;btn.classList.add('busy');say('Einen Moment …','info');
 const here=location.origin+location.pathname;
 try{let r;
  if(lmode==='in')r=await sb.auth.signInWithPassword({email:em,password:pw});
  else if(lmode==='up')r=await sb.auth.signUp({email:em,password:pw,options:{data:nm?{name:nm}:{},emailRedirectTo:here}});
  else if(lmode==='link')r=await sb.auth.signInWithOtp({email:em,options:{emailRedirectTo:here}});
  else if(lmode==='reset')r=await sb.auth.resetPasswordForEmail(em,{redirectTo:here});
  else r=await sb.auth.updateUser({password:pw});
  if(r.error)throw r.error;
  if(nm)store('name',nm);
  if(lmode==='up'&&!r.data.session){say('Fast geschafft: Wir haben dir eine E-Mail geschickt. Tippe auf den Link darin, dann bist du angemeldet.','ok');return}
  if(lmode==='link'){say('Link verschickt. Öffne die E-Mail auf diesem Handy und tippe auf den Link.','ok');return}
  if(lmode==='reset'){say('E-Mail verschickt. Über den Link legst du ein neues Passwort fest.','ok');return}
  user=r.data.user||user;await syncUp();toast(lmode==='newpw'?'Passwort geändert':'Angemeldet');lmode='in';location.hash='profil'}
 catch(e){say(authMsg(e))}
 finally{btn.disabled=false;btn.classList.remove('busy')}}

// ---------- Navigation ----------
let ret='';
function hideSheets(){$$('.sheet').forEach(x=>x.classList.remove('on'))}
let kbd=false;addEventListener('keydown',e=>{if(e.key==='Tab')kbd=true},true);addEventListener('pointerdown',()=>{kbd=false},true);
function openSheet(id){hideSheets();$('#'+id).classList.add('on');document.body.style.overflow='hidden';setTimeout(()=>(kbd?$('#'+id+' .x'):$('#'+id+' .win'))?.focus({preventScroll:true}),40)}
function closeAll(){hideSheets();$('#gmo').hidden=true;gmoNext=null;document.body.style.overflow=''}
function closeSheet(){const r=ret;ret='';if(r){location.hash=r;return}if(location.hash.length>1)history.replaceState(null,'',location.pathname+location.search);closeAll();refresh(false)}
async function route(e){const h=decodeURIComponent(location.hash.slice(1));
 if(/access_token=|error_description=|refresh_token=/.test(h))return;
 const prev=e&&e.oldURL&&e.oldURL.includes('#')?decodeURIComponent(e.oldURL.split('#')[1]):'';
 if(h.startsWith('p-')){stopCam();const id=h.slice(2);let p=cache.get(id)||(store('recentP')||[]).find(x=>x.id===id)||null;
  if(!p&&id.startsWith('off-'))p=await lookup(id.slice(4));
  if(!p){closeAll();fmsg('Produkt nicht gefunden.');return}
  ret=prev==='profil'?'profil':prev.startsWith('p-')?ret:'';cache.set(p.id,p);rememberScan(p);renderProduct(p);
  if(gmoInfo(p).st==='gmo'){hideSheets();showGmo(p,()=>openSheet('sheet'))}else openSheet('sheet');return}
 if(h==='profil'){stopCam();ret='';await renderProfile();openSheet('psheet');return}
 if(h==='login'){stopCam();ret=prev==='profil'?'profil':'';renderLogin();openSheet('lsheet');return}
 closeAll()}
addEventListener('hashchange',route);
$$('.sheet').forEach(s=>s.addEventListener('click',e=>{if(e.target===s)closeSheet()}));
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#gmo').hidden&&$$('.sheet.on').length)closeSheet()});

// ---------- Start ----------
drawHelix($('#helix'));renderChips();$('#q').value=store('q')||'';
refresh(false);checkLive();
initAuth().finally(()=>{if(!user&&(migrateDemo()||seedDemo(false)))refresh(false);renderToday();updCount();route()});
}
