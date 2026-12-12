// ===== 1. PROJECT LIST — replace with your own work =====
const projects = [
  { title:"Flower Shop Website", cat:"Web", desc:"A responsive landing page for a local flower shop.", tags:["HTML","CSS"], link:"#" },
  { title:"To-Do App", cat:"App", desc:"A daily task manager with local storage.", tags:["JavaScript"], link:"#" },
  { title:"Spring Poster", cat:"Design", desc:"A digital illustration with a garden and pond theme.", tags:["Figma"], link:"#" },
  { title:"Personal Blog", cat:"Web", desc:"A simple blog with a pastel theme.", tags:["HTML","CSS","JS"], link:"#" },
  { title:"Weather App", cat:"App", desc:"Shows weather forecasts from a public API.", tags:["API","JS"], link:"#" },
  { title:"Lotus Pond Logo", cat:"Design", desc:"Visual identity for a nature-themed café.", tags:["Branding"], link:"#" }
];
const grads = [
  "linear-gradient(135deg,#f9c6dc,#c9b6ee)","linear-gradient(135deg,#b9dcf5,#d8c8f0)",
  "linear-gradient(135deg,#bfe3c4,#cfe4f7)","linear-gradient(135deg,#f6e2a8,#f4bcd3)",
  "linear-gradient(135deg,#c8d4f6,#bfe3d0)","linear-gradient(135deg,#e5c8ef,#aed3ee)"
];

// ===== 2. Render cards + filters =====
const grid = document.getElementById("grid");
const filters = document.getElementById("filters");
const cats = ["All", ...new Set(projects.map(p => p.cat))];
function render(cat="All"){
  grid.innerHTML = projects.map((p,i)=>({p,i})).filter(({p})=>cat==="All"||p.cat===cat).map(({p,i})=>`
    <article class="card">
      <div class="thumb" style="--g:${grads[i%grads.length]}"><span>${p.cat}</span></div>
      <div class="body">
        <h3>${p.title}</h3><p>${p.desc}</p>
        <div class="tags">${p.tags.map(t=>`<i>${t}</i>`).join("")}</div>
        <a href="${p.link}" target="_blank" rel="noopener">View project</a>
      </div>
    </article>`).join("");
}
filters.innerHTML = cats.map((c,i)=>`<button class="${i?"":"on"}">${c}</button>`).join("");
filters.addEventListener("click", e=>{
  if(e.target.tagName!=="BUTTON") return;
  filters.querySelectorAll("button").forEach(b=>b.classList.remove("on"));
  e.target.classList.add("on"); render(e.target.textContent);
});
render();
document.getElementById("yr").textContent = new Date().getFullYear();

// ===== 3. Lily pads on the pond =====
const pads = document.getElementById("pads");
const lily = (flower)=>`<svg viewBox="0 0 100 50"><ellipse cx="50" cy="32" rx="46" ry="15" fill="#8fc39a"/><ellipse cx="50" cy="30" rx="40" ry="11" fill="#a9d6b0"/><path d="M50 32 L94 28" stroke="#fff" stroke-opacity=".4"/>${flower?`<g transform="translate(50 22)"><ellipse rx="6" ry="14" fill="#f7bcd6" transform="rotate(-50)"/><ellipse rx="6" ry="14" fill="#f7bcd6" transform="rotate(50)"/><ellipse rx="6" ry="15" fill="#fbd3e5"/><circle r="3" cy="-2" fill="#fbe7a0"/></g>`:""}</svg>`;
for(let i=0;i<9;i++){
  const d=document.createElement("div");
  d.className="pad";
  d.style.cssText=`left:${5+i*11+Math.random()*4}%;bottom:${4+Math.random()*60}%;--s:${70+Math.random()*60}px;--d:${3+Math.random()*3}s`;
  d.innerHTML=lily(Math.random()>.4);
  pads.appendChild(d);
}

// ===== 4. Water ripple on click =====
document.addEventListener("click", e=>{
  const r=document.createElement("div");
  r.className="ripple"; r.style.left=e.clientX+"px"; r.style.top=e.clientY+"px";
  document.body.appendChild(r); setTimeout(()=>r.remove(),1600);
});

// ===== 5. Fairy cursor =====
const fairy=document.getElementById("fairy");
if(matchMedia("(hover:hover) and (pointer:fine)").matches){
  addEventListener("pointermove", e=>{
    // 28 = half the fairy size (56px), so its center sits on the pointer
    fairy.style.transform=`translate(${e.clientX-28}px,${e.clientY-28}px)`;
    fairy.classList.toggle("link", !!e.target.closest("a,button"));
    document.documentElement.classList.add("fairy-on");
  });
  document.documentElement.addEventListener("mouseleave", ()=>document.documentElement.classList.remove("fairy-on"));
}

// ===== 6. Floating sparkles and petals =====
const cv=document.getElementById("sparkles"), cx=cv.getContext("2d");
let W,H; const fit=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight}; fit(); addEventListener("resize",fit);
const cols=["255,255,255","247,198,221","207,228,255","230,217,255","247,227,165"];
const mk=()=>({x:Math.random()*W,y:Math.random()*H,r:1+Math.random()*3,v:.15+Math.random()*.5,s:Math.random()*6,c:cols[Math.floor(Math.random()*cols.length)],petal:Math.random()>.7});
const ps=Array.from({length:70},mk);
(function draw(){
  cx.clearRect(0,0,W,H);
  ps.forEach(p=>{
    p.y+=p.v; p.s+=.02; p.x+=Math.sin(p.s)*.5;
    if(p.y>H+10){Object.assign(p,mk(),{y:-10})}
    const a=.45+Math.sin(p.s*3)*.35;
    cx.fillStyle=`rgba(${p.c},${a})`; cx.shadowColor=`rgba(${p.c},.9)`; cx.shadowBlur=10;
    cx.beginPath();
    p.petal ? cx.ellipse(p.x,p.y,p.r*2.2,p.r,p.s,0,7) : cx.arc(p.x,p.y,p.r,0,7);
    cx.fill();
  });
  requestAnimationFrame(draw);
})();
