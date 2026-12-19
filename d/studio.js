/* Sets by Claire: design-your-own-nails studio. No libraries. */
(function(){
const $=s=>document.querySelector(s);
const NS="http://www.w3.org/2000/svg";

const COLORS=[["Milky pink","#F6D5DC"],["Nude","#E6C2A6"],["Baby pink","#FFB3CF"],["Hot pink","#FF3E8E"],["Cherry","#C8102E"],["Burgundy","#6E1028"],
 ["Lilac","#C3A8F0"],["Baby blue","#9FD3F5"],["Mint","#A6EBC9"],["Matcha","#7FAE4E"],["Evergreen","#1F4D36"],["Butter","#FFE27A"],
 ["White","#FFFFFF"],["Black","#1B1418"],["Silver","#C9CDD4"],["Gold","#D9B45A"]];
const ACCENTS=[["White","#FFFFFF"],["Black","#1B1418"],["Cherry","#C8102E"],["Hot pink","#FF3E8E"],["Lilac","#9B7BE0"],["Baby blue","#6FBDEB"],["Mint","#7FDDB0"],["Gold","#D9B45A"],["Silver","#B9BEC7"]];
const SKINS=[["Light","#F7DCC8"],["Light-medium","#EBC3A2"],["Medium","#D4A07A"],["Tan","#B57A52"],["Deep","#8A5536"],["Rich","#5E3A26"]];
const ARTS=[["none","No art"],["dots","Tiny dots"],["polka","Polka dots"],["hearts","Hearts"],["stars","Stars"],["stripes","Stripes"],
 ["cow","Cow print"],["leopard","Leopard"],["cherries","Cherries"],["flowers","Flowers"],["glitter","Glitter"]];
const FINISHES=[["gloss","Glossy"],["chrome","Chrome"],["jelly","Jelly"],["matte","Matte"]];
const SHAPES=[["almond","Almond"],["square","Square"],["coffin","Coffin"],["stiletto","Stiletto"],["round","Round"]];
const LENGTHS=[["short","Short",8],["medium","Medium",24],["long","Long",42]];
const PRICE={short:20,medium:25,long:30}, ART_ADD=5;
const NAMES=["pinky","ring finger","middle finger","pointer finger","thumb"];

/* fingers: x center, top, bottom, width, tilt (degrees, around the base) */
const F=[{cx:118,top:172,bot:330,w:56,r:-12},{cx:176,top:98,bot:320,w:62,r:-4},{cx:238,top:72,bot:320,w:64,r:1},
         {cx:298,top:102,bot:320,w:60,r:7},{cx:322,top:244,bot:410,w:64,r:34}];

const nail=()=>({color:"#F6D5DC",art:"none",accent:"#FFFFFF",french:false,finish:"gloss"});
const S={skin:"#EBC3A2",shape:"almond",len:"medium",mode:"all",sel:2,nails:[0,1,2,3,4].map(nail),tab:"color"};
const EMPTY=JSON.stringify(S),history=[],STORAGE="claire-nail-design-v1";
let engaged=false,previous=JSON.stringify(S),restoring=false;
const historyBar=document.createElement("div");historyBar.className="studio-history";
historyBar.innerHTML='<button type="button" id="studio-undo" disabled>Undo</button><button type="button" id="studio-reset">Start fresh</button><small id="studio-saved" role="status">Your design stays on this device.</small>';
$(".tools").prepend(historyBar);
function remember(){
  const next=JSON.stringify(S);
  if(engaged&&next!==previous&&!restoring){history.push(previous);if(history.length>30)history.shift()}
  previous=next;$("#studio-undo").disabled=!history.length;
  if(engaged){try{localStorage.setItem(STORAGE,next);$("#studio-saved").textContent="Design saved on this device."}catch{$("#studio-saved").textContent="Use Save picture to keep your design."}}
}
$("#studio-undo").onclick=()=>{if(!history.length)return;restoring=true;Object.assign(S,JSON.parse(history.pop()));render();restoring=false;tip("Back one step. Keep creating!")};
$("#studio-reset").onclick=()=>{Object.assign(S,JSON.parse(EMPTY));render();tip("A fresh canvas. Make it yours!")};

const PRESETS=[
 ["Cow print + cherry",()=>({shape:"almond",len:"medium",nails:[
   {color:"#C8102E",finish:"gloss"},{color:"#FFFFFF",art:"cow",accent:"#1B1418"},{color:"#C8102E"},{color:"#FFFFFF",art:"cow",accent:"#1B1418"},{color:"#C8102E"}]})],
 ["Matcha polka dots",()=>({shape:"almond",len:"medium",nails:Array(5).fill({color:"#7FAE4E",art:"polka",accent:"#FFFFFF"})})],
 ["Classic French",()=>({shape:"almond",len:"long",nails:Array(5).fill({color:"#F6D5DC",french:true,accent:"#FFFFFF"})})],
 ["Candy stripes",()=>({shape:"almond",len:"medium",nails:[
   {color:"#F6D5DC",french:true,accent:"#FF3E8E"},{color:"#FFE27A",art:"dots",accent:"#C8102E"},{color:"#F6D5DC",art:"stripes",accent:"#FF3E8E"},
   {color:"#A6EBC9",french:true,accent:"#7FDDB0"},{color:"#F6D5DC",art:"stripes",accent:"#6FBDEB"}]})],
 ["Holiday sparkle",()=>({shape:"almond",len:"medium",nails:[
   {color:"#6E1028"},{color:"#6E1028"},{color:"#FFFFFF",art:"glitter",accent:"#D9B45A"},{color:"#6E1028"},{color:"#1F4D36",art:"stars",accent:"#D9B45A"}]})],
 ["Chrome dream",()=>({shape:"stiletto",len:"long",nails:Array(5).fill({color:"#C9CDD4",finish:"chrome"})})]
];

/* ---------- nail geometry ---------- */
function nailPath(shape,w,L){
  const h=w/2,b=w*.2;
  switch(shape){
    case "square":{const r=w*.12;return `M${-h},0 L${-h},${-L+r} Q${-h},${-L} ${-h+r},${-L} L${h-r},${-L} Q${h},${-L} ${h},${-L+r} L${h},0 Q0,${b} ${-h},0Z`}
    case "round": return `M${-h},0 L${-h},${-L+h} A${h},${h} 0 0 1 ${h},${-L+h} L${h},0 Q0,${b} ${-h},0Z`;
    case "coffin": return `M${-h},0 C${-h},${-L*.4} ${-h*.7},${-L*.86} ${-h*.52},${-L} L${h*.52},${-L} C${h*.7},${-L*.86} ${h},${-L*.4} ${h},0 Q0,${b} ${-h},0Z`;
    case "stiletto": return `M${-h},0 C${-h},${-L*.42} ${-h*.14},${-L*.9} 0,${-L} C${h*.14},${-L*.9} ${h},${-L*.42} ${h},0 Q0,${b} ${-h},0Z`;
    default: return `M${-h},0 C${-h},${-L*.56} ${-h*.5},${-L} 0,${-L} C${h*.5},${-L} ${h},${-L*.56} ${h},0 Q0,${b} ${-h},0Z`;
  }
}
function star(cx,cy,R,r){let p="";for(let i=0;i<10;i++){const a=Math.PI/5*i-Math.PI/2,rad=i%2?r:R;p+=(i?"L":"M")+(cx+rad*Math.cos(a)).toFixed(1)+","+(cy+rad*Math.sin(a)).toFixed(1)}return p+"Z"}
function pattern(art,a){
  switch(art){
    case "dots": return [12,12,`<circle cx="6" cy="6" r="2.2" fill="${a}"/>`];
    case "polka": return [20,20,`<circle cx="5" cy="5" r="4" fill="${a}"/><circle cx="15" cy="15" r="4" fill="${a}"/>`];
    case "hearts": return [20,22,`<path d="M10 16C4 11 3.5 6 7.2 5.4 8.8 5.2 9.7 6.4 10 7.3 10.3 6.4 11.2 5.2 12.8 5.4 16.5 6 16 11 10 16Z" fill="${a}"/>`];
    case "stars": return [22,22,`<path d="${star(11,11,5.5,2.3)}" fill="${a}"/>`];
    case "stripes": return [10,10,`<rect width="4" height="10" fill="${a}"/>`,"rotate(35)"];
    case "cow": return [44,46,`<path d="M3 5c7-5 15 0 13 7s-11 7-14 2-3-7 1-9zM27 22c7-4 16 1 13 9s-13 7-15 1-3-8 2-10zM8 33c4-2 10 1 9 5s-8 4-10 1-2-5 1-6zM33 2c3-1 6 1 5 3s-5 2-6 0z" fill="${a}"/>`];
    case "leopard": return [30,30,`<g fill="none" stroke="#2B1A10" stroke-width="2.2" stroke-linecap="round"><path d="M4 9c2-4 8-4 9 0M6 13c2 2 6 2 7-1"/><path d="M19 23c2-4 8-4 9 0M21 27c2 2 6 2 7-1"/></g><circle cx="8.8" cy="10.6" r="2.4" fill="#9A6A3A"/><circle cx="23.8" cy="24.6" r="2.4" fill="#9A6A3A"/>`];
    case "cherries": return [26,28,`<path d="M9 9Q12 3 17 4M17 4Q15.5 10 18 14" stroke="#2F7D32" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="9" cy="15" r="3.8" fill="#C8102E"/><circle cx="18" cy="17" r="3.8" fill="#C8102E"/><circle cx="7.8" cy="13.8" r="1" fill="#fff" opacity=".8"/>`];
    case "flowers": {let p="";for(let i=0;i<5;i++){const t=i*72*Math.PI/180;p+=`<circle cx="${(12+4.2*Math.cos(t)).toFixed(1)}" cy="${(12+4.2*Math.sin(t)).toFixed(1)}" r="3.2" fill="${a}"/>`}return [24,24,p+`<circle cx="12" cy="12" r="2.4" fill="#FFD23F"/>`]}
    case "glitter": return [14,14,`<circle cx="2" cy="3" r="1.1" fill="${a}"/><circle cx="9" cy="2" r=".7" fill="${a}"/><circle cx="6" cy="8" r="1.3" fill="${a}" opacity=".85"/><circle cx="12" cy="10" r=".8" fill="${a}"/><circle cx="3" cy="12" r=".9" fill="${a}" opacity=".7"/><circle cx="11" cy="5.5" r=".6" fill="#fff"/>`];
    default: return null;
  }
}

/* ---------- render ---------- */
const svg=$("#hand");
function el(tag,attrs,html){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(html)e.innerHTML=html;return e}
function fingerShape(f){return `<rect x="${f.cx-f.w/2}" y="${f.top}" width="${f.w}" height="${f.bot-f.top}" rx="${f.w/2}"/>`}
function render(){
  const ext=LENGTHS.find(l=>l[0]===S.len)[2];
  const skinLine="rgba(70,35,20,.28)";
  let defs=`<linearGradient id="chromeG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".35" stop-color="#fff" stop-opacity=".05"/><stop offset=".6" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>`;
  defs+=`<linearGradient id="skinShade" x1="0" y1="0" x2="1" y2=".15"><stop stop-color="#422617" stop-opacity=".16"/><stop offset=".26" stop-color="#fff" stop-opacity=".17"/><stop offset=".65" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#422617" stop-opacity=".15"/></linearGradient>`;
  const handParts=`<rect x="88" y="250" width="250" height="290" rx="88"/>`+F.map(f=>`<g transform="rotate(${f.r} ${f.cx} ${f.bot})">${fingerShape(f)}</g>`).join("");
  let body=`<g fill="${skinLine}" stroke="${skinLine}" stroke-width="7" stroke-linejoin="round">${handParts}</g><g fill="${S.skin}">${handParts}</g>`;
  defs+=`<mask id="handSilhouette"><g fill="#fff">${handParts}</g></mask>`;
  body+=`<rect width="460" height="550" fill="url(#skinShade)" mask="url(#handSilhouette)"/>`;
  // knuckle creases
  body+=F.slice(0,4).map(f=>{const y=f.top+(f.bot-f.top)*.5;return `<g transform="rotate(${f.r} ${f.cx} ${f.bot})"><path d="M${f.cx-f.w*.2},${y} Q${f.cx},${y+5} ${f.cx+f.w*.2},${y}" stroke="${skinLine}" stroke-width="2" fill="none" stroke-linecap="round"/></g>`}).join("");
  let nails="";
  F.forEach((f,i)=>{
    const n=S.nails[i], w=f.w*.74, bed=w*1.1, L=bed+ext, by=f.top+bed+2, d=nailPath(S.shape,w,L);
    const pat=pattern(n.art,n.accent);
    defs+=`<clipPath id="cl${i}"><path d="${d}"/></clipPath>`;
    if(pat)defs+=`<pattern id="pt${i}" patternUnits="userSpaceOnUse" width="${pat[0]}" height="${pat[1]}"${pat[3]?` patternTransform="${pat[3]}"`:""}>${pat[2]}</pattern>`;
    const fd=ext+12, french=n.french?`<path d="M-40,${-L-6} L40,${-L-6} L40,${-L+fd+9} Q0,${-L+fd-12} -40,${-L+fd+9}Z" fill="${n.accent}"/>`:"";
    const shine=n.finish==="matte"?"":`<path d="M${-w*.22},${-L*.3} Q${-w*.28},${-L*.6} ${-w*.08},${-L*.82}" stroke="#fff" stroke-opacity="${n.finish==="chrome"?.9:.55}" stroke-width="${w*.11}" fill="none" stroke-linecap="round"/>`;
    const chrome=n.finish==="chrome"?`<rect x="-40" y="${-L-10}" width="80" height="${L+20}" fill="url(#chromeG)"/>`:"";
    const sel=S.mode==="one"&&S.sel===i;
    nails+=`<g class="nail" data-i="${i}" tabindex="0" role="button" aria-pressed="${sel}" aria-label="Paint the ${NAMES[i]} nail" transform="rotate(${f.r} ${f.cx} ${f.bot}) translate(${f.cx} ${by})">
      <path d="${d}" fill="rgba(70,35,20,.18)" transform="translate(0 2.5)"/>
      <g class="pnt" clip-path="url(#cl${i})"><path d="${d}" fill="${n.color}" fill-opacity="${n.finish==="jelly"?.62:1}"/>${pat?`<rect x="-40" y="${-L-10}" width="80" height="${L+20}" fill="url(#pt${i})"/>`:""}${french}${chrome}${shine}</g>
      <path d="${d}" fill="none" stroke="rgba(40,20,25,.35)" stroke-width="1.4"/>
      <path class="ring" d="${d}" fill="none" stroke="${sel?"#FF6FAE":"transparent"}" stroke-width="${sel?4:10}" ${sel?'stroke-dasharray="5 4"':''}/>
    </g>`;
  });
  svg.innerHTML=`<defs>${defs}</defs>${body}${nails}`;
  svg.classList.remove("pop");if(S.pop){void svg.getBoundingClientRect();svg.classList.add("pop");S.pop=false}
  syncUI();price();remember();
}

/* ---------- UI ---------- */
function swatches(id,list,get,set){
  const box=$(id);box.innerHTML=list.map(([n,c])=>`<button type="button" class="sw" style="background:${c}" data-c="${c}" aria-label="${n}" title="${n}"></button>`).join("");
  box.onclick=e=>{const b=e.target.closest(".sw");if(!b)return;set(b.dataset.c);render()};box._get=get;
}
function chips(id,list,get,set,cls){
  const box=$(id);box.innerHTML=list.map(([v,l])=>`<button type="button" class="chip sm" data-v="${v}">${l}</button>`).join("");
  box.onclick=e=>{const b=e.target.closest(".chip");if(!b)return;set(b.dataset.v);render()};box._get=get;
}
const targets=()=>S.mode==="all"?[0,1,2,3,4]:[S.sel];
const cur=()=>S.nails[S.mode==="all"?2:S.sel];
function paint(key,val){targets().forEach(i=>S.nails[i]={...S.nails[i],[key]:val})}
swatches("#sw-color",COLORS,()=>cur().color,c=>paint("color",c));
swatches("#sw-accent",ACCENTS,()=>cur().accent,c=>{paint("accent",c);if(cur().art==="none"&&!cur().french)paint("art","dots")});
swatches("#sw-skin",SKINS,()=>S.skin,c=>S.skin=c);
chips("#c-art",ARTS,()=>cur().art,v=>{paint("art",v);if(v!=="none"&&["#FFFFFF"].includes(cur().color)&&cur().accent==="#FFFFFF")paint("accent","#1B1418")});
chips("#c-finish",FINISHES,()=>cur().finish,v=>paint("finish",v));
chips("#c-french",[["no","No tip"],["yes","French tip"]],()=>cur().french?"yes":"no",v=>paint("french",v==="yes"));
chips("#c-shape",SHAPES,()=>S.shape,v=>S.shape=v);
chips("#c-len",LENGTHS.map(l=>[l[0],l[1]]),()=>S.len,v=>S.len=v);
$("#c-preset").innerHTML=PRESETS.map(([n],i)=>`<button type="button" class="chip sm" data-p="${i}">${n}</button>`).join("")+`<button type="button" class="chip sm" data-p="r">Surprise me ✨</button>`;
$("#c-preset").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;
  if(b.dataset.p==="r"){surprise()}else{const p=PRESETS[+b.dataset.p][1]();S.shape=p.shape;S.len=p.len;S.nails=p.nails.map(x=>({...nail(),...x}))}
  S.mode="all";S.pop=true;tip(b.dataset.p==="r"?"Ooh, I'd wear that!":"One of my real sets! Tap a nail to change it.");render()};
function surprise(){const pick=a=>a[Math.floor(Math.random()*a.length)];
  const base=pick(COLORS)[1],acc=pick(ACCENTS)[1],art=pick(ARTS.slice(1))[0],feature=Math.floor(Math.random()*5);
  S.shape=pick(SHAPES)[0];S.len=pick(LENGTHS)[0];
  S.nails=[0,1,2,3,4].map(i=>({...nail(),color:base,finish:Math.random()<.2?"chrome":"gloss",...(i===feature||i===(feature+2)%5?{art,accent:acc===base?"#FFFFFF":acc}:{}),french:Math.random()<.25,accent:acc===base?"#FFFFFF":acc}))}
function syncUI(){
  document.querySelectorAll(".swatches,.chips").forEach(box=>{if(!box._get)return;const v=String(box._get());
    box.querySelectorAll("[data-c],[data-v]").forEach(b=>b.setAttribute("aria-pressed",(b.dataset.c||b.dataset.v)===v))});
  document.querySelectorAll("[data-mode]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.mode===S.mode));
}
function tip(t){$("#tipline").textContent=t}
document.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>{S.mode=b.dataset.mode;tip(S.mode==="all"?"Painting all 5 nails.":`Painting your ${NAMES[S.sel]} nail.`);render()});
document.querySelectorAll("[role=tab]").forEach(t=>t.onclick=()=>{document.querySelectorAll("[role=tab]").forEach(x=>x.setAttribute("aria-selected",x===t));
  document.querySelectorAll(".tabpanel").forEach(p=>p.hidden=p.dataset.panel!==t.dataset.tab)});
function pickNail(g){S.mode="one";S.sel=+g.dataset.i;tip(`Painting your ${NAMES[S.sel]} nail. Pick a color or some art!`);render()}
svg.addEventListener("click",e=>{const g=e.target.closest(".nail");if(g)pickNail(g)});
svg.addEventListener("keydown",e=>{const g=e.target.closest(".nail");if(g&&(e.key==="Enter"||e.key===" ")){e.preventDefault();pickNail(g);svg.querySelector(`.nail[data-i="${S.sel}"]`).focus()}});

/* ---------- price + summary ---------- */
const nameOf=(list,c)=>(list.find(x=>x[1]===c)||["custom"])[0].toLowerCase();
function hasArt(){return S.nails.some(n=>n.art!=="none"||n.french||n.finish==="chrome")}
function price(){const n=PRICE[S.len]+(hasArt()?ART_ADD:0);
  $("#t-amt").textContent="$"+n;$("#t-what").textContent=`${LENGTHS.find(l=>l[0]===S.len)[1]} ${S.shape}${hasArt()?", with art":""}`;return n}
function summary(){
  const lines=S.nails.map((n,i)=>{let s=`${NAMES[i]}: ${nameOf(COLORS,n.color)}`;if(n.finish!=="gloss")s+=` ${n.finish}`;
    if(n.art!=="none")s+=`, ${ARTS.find(a=>a[0]===n.art)[1].toLowerCase()} in ${nameOf(ACCENTS,n.accent)}`;if(n.french)s+=`, ${nameOf(ACCENTS,n.accent)} French tip`;return s});
  const same=lines.every(l=>l.split(": ")[1]===lines[0].split(": ")[1]);
  return `My design: ${LENGTHS.find(l=>l[0]===S.len)[1].toLowerCase()} ${S.shape}. `+(same?`All nails: ${lines[0].split(": ")[1]}.`:lines.join("; ")+".")+` ($${price()} as press-ons)`;
}

/* ---------- picture ---------- */
function toPNG(cb){
  const clone=svg.cloneNode(true);clone.setAttribute("xmlns",NS);clone.setAttribute("width","800");clone.setAttribute("height","960");
  clone.querySelectorAll(".ring").forEach(r=>r.setAttribute("stroke","transparent"));
  const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(clone)],{type:"image/svg+xml"}));
  const img=new Image();img.onload=()=>{const c=document.createElement("canvas");c.width=800;c.height=1060;const x=c.getContext("2d");
    const g=x.createRadialGradient(400,380,60,400,420,620);g.addColorStop(0,"#ffffff");g.addColorStop(1,"#fbdfee");x.fillStyle=g;x.fillRect(0,0,800,1040);
    x.drawImage(img,0,0,800,960);URL.revokeObjectURL(url);
    const logo=new Image();logo.onload=()=>{x.save();x.translate(400,975);x.rotate(-.04);x.drawImage(logo,-120,-73,240,146);x.restore();cb(c)};
    logo.onerror=()=>cb(c);logo.src="../brand/logo-sticker.png"};img.src=url;
}
$("#t-save").onclick=()=>toPNG(c=>c.toBlob(async b=>{const f=new File([b],"my-sets-by-claire-design.png",{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:"My Sets by Claire design"});return}catch(e){if(e.name==="AbortError")return}}const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=f.name;document.body.appendChild(a);a.click();a.remove()}));
$("#t-go").onclick=()=>toPNG(c=>{
  $("#design-img").src=c.toDataURL("image/png");$("#design-thumb").classList.add("on");
  $("#f-set").value="press";$("#f-idea").value=summary();
  $("#ask").scrollIntoView();setTimeout(()=>$("#f-name").focus({preventScroll:true}),450);
});

render();
/* attract mode: the hand paints itself until someone touches the studio */
const DEMO=[...PRESETS,"r","r"];
const LINES=["Cow print and cherry, one of my real sets!","Matcha polka dots!","A classic French.","Candy stripes, every nail different!","Holiday sparkle!","Chrome dream.","Or something totally new...","Surprise!"];
const LK=document.documentElement.dataset.look;let di=LK==="cherry"?0:LK==="lilac"?5:3,demo=null;const st=$("#studio");
function demoStep(){const k=DEMO[di%DEMO.length];if(k==="r")surprise();else{const p=k[1]();S.shape=p.shape;S.len=p.len;S.nails=p.nails.map(x=>({...nail(),...x}))}
  S.mode="all";S.pop=true;tip(LINES[di%LINES.length]+" Tap any nail to try it.");di++;render()}
function stopDemo(){if(!demo)return;clearInterval(demo);demo=null;st.classList.remove("demo");tip("Your turn! Tap a nail, or pick a color.")}
if(!matchMedia("(prefers-reduced-motion: reduce)").matches){demoStep();demo=setInterval(demoStep,2300);st.classList.add("demo");
  ["pointerdown","keydown"].forEach(ev=>st.addEventListener(ev,stopDemo,true))}
for(const ev of ["pointerdown","keydown"])st.addEventListener(ev,()=>{engaged=true},true);
// Only restore settings produced by this studio; never store booking/contact fields.
try{const saved=JSON.parse(localStorage.getItem(STORAGE));
  const valid=saved&&SKINS.some(x=>x[1]===saved.skin)&&SHAPES.some(x=>x[0]===saved.shape)&&LENGTHS.some(x=>x[0]===saved.len)&&["one","all"].includes(saved.mode)&&Number.isInteger(saved.sel)&&saved.sel>=0&&saved.sel<5&&Array.isArray(saved.nails)&&saved.nails.length===5&&saved.nails.every(n=>COLORS.some(x=>x[1]===n.color)&&ARTS.some(x=>x[0]===n.art)&&ACCENTS.some(x=>x[1]===n.accent)&&FINISHES.some(x=>x[0]===n.finish)&&typeof n.french==="boolean");
  if(valid){stopDemo();Object.assign(S,saved);previous=JSON.stringify(S);engaged=true;render();tip("Your saved design is back. Pick up where you left off!")}
}catch{/* Private browsing or unavailable storage leaves the studio usable. */}
})();
