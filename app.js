const executioners=[
{name:"Jeff",role:"Executioner",accent:"#582a36",story:"A classic Executioner with a direct melee kit.",abilities:["Slash","Slice","Stab","Execute"],skins:["Original","Killer Kyle","Elite","Chainsawed","Stabber (Halloween)","Hatred I","Hatred II","Hatred III","Hatred IV"],hatred:true,image:"images/jeffrender.png"},{name:"Ex",role:"Executioner",accent:"#5a344b",story:"A melee-focused Executioner. Her Wraith Ex event skin depicts a ghost transformed by a mysterious crystal.",abilities:["Cut"],detail:"Additional melee abilities to be confirmed.",skins:["Recognized","Wraith Ex (event)","Hatred I","Hatred II","Hatred III","Hatred IV"],hatred:true},
{name:"Coolki",role:"Executioner",accent:"#4d2639",story:"A character connected to the Banlands and a mysterious C00LGUI panel. Lore rewrite in progress.",abilities:["Impulsing Stab","Fling","Burn","Grab"],detail:"Can revive defeated Thrivers as minions."},
{name:"Doombringer",role:"Executioner",accent:"#55352b",story:"A hammer-wielding Executioner with a Rage form that swaps his entire kit.",abilities:["Hammer swing"],rage:["Pounce","Trample","Maul"]},
{name:"Guest 666",role:"Upcoming Executioner",accent:"#6d1b31",story:"Guest 666 is still in development and is not yet playable.",abilities:["Bludgeon","Heavy Bludgeon","Damned Charge","Stalk"],detail:"Stalk includes wall climbing, heartbeat vision and a leap worth 66 damage."},
{name:"Headless Horseman",role:"Halloween event unlock",accent:"#774728",story:"An NPC who broke free from his code and became an Executioner.",abilities:["Cleave","Pumpkin Toss","Headless Charge","Harvest's End"]},
{name:"Krampus",role:"Christmas event · Tier 20",accent:"#364e3f",story:"The final Christmas reward-track character, scheduled to unlock December 30, 2026. Ability animations are still in development.",abilities:["Birch Switch","Chain Pull","Naughty List","Sack Snatch"]}
];
const thrivers=[
{name:"Noob",role:"Thriver",accent:"#534b29",story:"A resourceful Thriver equipped with a lantern and Bloxy Cola.",abilities:["Lantern","Bloxy Cola"],skins:["Elite","Hallowed (Halloween)","Hatred I","Hatred II","Hatred III","Hatred IV"],hatred:true},
{name:"Bacon",role:"Thriver",accent:"#483c32",story:"A Professional Boxer who was beat one day.",abilities:["Eat Hair","Block","Dash Parry","Uppercut"],skins:["Frankenstein (Halloween)"]},
{name:"Medic",role:"Thriver",accent:"#243f40",story:"A trail medic whose encounter in the darkness ended with the unexpected discovery of a friend.",abilities:["Switch","Medkit","Sword","Flashlight"],detail:"The Sword can deflect attacks and stun Executioners."}
];
const profile=document.querySelector("#profile"), content=document.querySelector("#profile-content");
let priorFocus=null;
const portrait = c => `
    <div class="portrait" style="--accent:${c.accent}">
        ${c.image
            ? `<img src="${c.image}" alt="${c.name}">`
            : `<span class="placeholder">RENDER PLACEHOLDER</span>`
        }
    </div>
`;function showProfile(c){
 priorFocus=document.activeElement;
 content.innerHTML=portrait(c)+`<div class="profile-body"><span class="eyebrow">${c.role}</span><h2>${c.name}</h2><p>${c.story}</p><h3>Known abilities</h3><div class="ability-list">${c.abilities.map(a=>`<span>${a}</span>`).join("")}</div>${c.detail?`<p>${c.detail}</p>`:""}${c.rage?`<h3>Rage form</h3><div class="ability-list">${c.rage.map(a=>`<span>${a}</span>`).join("")}</div>`:""}${c.skins?`<h3>Known skins</h3><div class="ability-list">${c.skins.map(a=>`<span>${a}</span>`).join("")}</div>`:""}${c.hatred?`<h3>Hatred Levels</h3><p>Cosmetic progression · Hatred I–IV</p><div class="hatred">${["I","II","III","IV"].map((n,i)=>`<button type="button" data-level="${i}" aria-pressed="${i===0}">H${n}</button>`).join("")}</div><p id="level-description" aria-live="polite">Hatred I · Render placeholder</p>`:""}</div>`;
 content.querySelectorAll("[data-level]").forEach(b=>b.addEventListener("click",()=>{content.querySelectorAll("[data-level]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));content.querySelector("#level-description").textContent="Hatred "+["I","II","III","IV"][Number(b.dataset.level)]+" · Render placeholder";}));
 profile.showModal();
}
profile.querySelector(".close").addEventListener("click",()=>profile.close());
profile.addEventListener("click",e=>{if(e.target===profile){const r=profile.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)profile.close();}});
profile.addEventListener("close",()=>priorFocus?.focus());
function renderRoster(characters,id,query=""){
 const node=document.getElementById(id);node.replaceChildren();
 const filtered=characters.filter(c=>(c.name+" "+c.role).toLowerCase().includes(query.trim().toLowerCase()));
 if(!filtered.length){const p=document.createElement("p");p.className="empty";p.textContent="No matching characters.";node.append(p);return;}
 filtered.forEach(c=>{const b=document.createElement("button");b.type="button";b.className="character";b.setAttribute("aria-label","View "+c.name+" profile");b.innerHTML=portrait(c)+`<div class="character-body"><h3>${c.name}</h3><p>${c.role}</p><span class="profile-link">View profile</span></div>`;b.addEventListener("click",()=>showProfile(c));node.append(b);});
}
renderRoster(executioners,"executioner-roster");renderRoster(thrivers,"thriver-roster");
document.querySelector("#executioner-search").addEventListener("input",e=>renderRoster(executioners,"executioner-roster",e.target.value));
document.querySelector("#thriver-search").addEventListener("input",e=>renderRoster(thrivers,"thriver-roster",e.target.value));
const menu=document.querySelector(".menu"),nav=document.querySelector("#navlinks");
menu.addEventListener("click",()=>{const opened=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(opened));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");}));
function setActive(){let current="home";document.querySelectorAll("main section[id]").forEach(s=>{if(s.getBoundingClientRect().top<200)current=s.id;});nav.querySelectorAll("a").forEach(a=>{const active=a.getAttribute("href")==="#"+current;a.classList.toggle("active",active);if(active)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current");});}
window.addEventListener("scroll",setActive,{passive:true});setActive();
const skins=document.getElementById("skin-roster");
[...executioners,...thrivers].filter(c=>c.skins).forEach(c=>{
 const a=document.createElement("article");
 a.innerHTML=`<h3>${c.name}</h3><div class="ability-list">${c.skins.map(s=>`<span>${s}</span>`).join("")}</div><button type="button" class="skin-button">View character</button>`;
 a.querySelector("button").addEventListener("click",()=>showProfile(c));skins.append(a);
});
