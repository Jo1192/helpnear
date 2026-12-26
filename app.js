"use strict";
const CATEGORIES = ["all","food","health","shelter","education","disability","disaster"];
const LABELS = {all:"All",food:"Food",health:"Health",shelter:"Shelter",education:"Education",disability:"Disability support",disaster:"Disaster relief"};
const SEED = [
 {id:"s1",name:"Community Kitchen (example)",category:"food",area:"Boyolali",note:"Free meals, no documents needed",hours:"Fri 10:00-13:00",access:"Step-free entrance"},
 {id:"s2",name:"Village Health Post (example)",category:"health",area:"Karanggeneng",note:"Free basic check-ups and maternal care",hours:"Mon-Sat 08:00-12:00",access:"Wheelchair ramp"},
 {id:"s3",name:"Community Learning Room (example)",category:"education",area:"Boyolali",note:"Free reading, homework help and digital literacy",hours:"Daily 15:00-19:00",access:"Large-print books"},
 {id:"s4",name:"Disability Support Circle (example)",category:"disability",area:"Solo Raya",note:"Peer support, assistive-device repair referrals",hours:"Sat 09:00-12:00",access:"Sign-language volunteer on Saturdays"},
 {id:"s5",name:"Emergency Shelter Point (example)",category:"shelter",area:"Boyolali",note:"Temporary shelter during floods",hours:"Open during declared emergencies",access:"Ground-floor beds"},
 {id:"s6",name:"Disaster Relief Post (example)",category:"disaster",area:"Central Java",note:"Clean water, blankets and first aid",hours:"24h during response",access:"Priority queue for elderly and disabled people"}
];
const CHECKS = ["Water for 3 days","Torch and batteries","Medicines and prescriptions","Important documents in a waterproof bag","Phone charger / power bank","Cash in small notes","Food that needs no cooking","Whistle and basic first aid"];

function filterListings(listings, category, query){
  const q = (query||"").trim().toLowerCase();
  return listings.filter(l =>
    (category==="all" || l.category===category) &&
    (!q || [l.name,l.area,l.note,LABELS[l.category]||""].join(" ").toLowerCase().includes(q)));
}
function load(key, fallback){
  try{ const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }catch(e){ return fallback; }
}
function save(key, value){ try{ localStorage.setItem(key, JSON.stringify(value)); }catch(e){} }

if (typeof document !== "undefined"){
  let category = "all";
  const extra = load("helpnear-extra", []);
  const listings = SEED.concat(extra);
  const catsEl = document.getElementById("cats");
  const resultsEl = document.getElementById("results");
  const countEl = document.getElementById("count");
  const emptyEl = document.getElementById("empty");
  const qEl = document.getElementById("q");

  CATEGORIES.forEach(c=>{
    const b=document.createElement("button"); b.type="button"; b.textContent=LABELS[c];
    b.setAttribute("aria-pressed", c==="all" ? "true":"false");
    b.addEventListener("click",()=>{ category=c;
      catsEl.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed", x===b?"true":"false"));
      render(); });
    catsEl.appendChild(b);
  });

  function render(){
    const rows = filterListings(listings, category, qEl.value);
    countEl.textContent = "("+rows.length+")";
    emptyEl.hidden = rows.length>0;
    resultsEl.innerHTML = "";
    rows.forEach(l=>{
      const li=document.createElement("li"); li.className="card";
      const h=document.createElement("h3"); h.textContent=l.name;
      const p=document.createElement("p");
      p.textContent = LABELS[l.category]+" · "+l.area+" — "+l.note;
      const m=document.createElement("p"); m.className="meta";
      m.textContent = [l.hours,l.access].filter(Boolean).join(" · ");
      li.append(h,p,m); resultsEl.appendChild(li);
    });
  }
  qEl.addEventListener("input", render); render();

  const done = new Set(load("helpnear-checks", []));
  const listEl = document.getElementById("checklist");
  CHECKS.forEach((item,i)=>{
    const li=document.createElement("li");
    const label=document.createElement("label");
    const box=document.createElement("input"); box.type="checkbox"; box.checked=done.has(i);
    box.addEventListener("change",()=>{ box.checked?done.add(i):done.delete(i); save("helpnear-checks",[...done]); });
    label.append(box, document.createTextNode(" "+item)); li.appendChild(label); listEl.appendChild(li);
  });
  document.getElementById("printBtn").addEventListener("click",()=>window.print());

  const fontBtn=document.getElementById("fontBtn"), contrastBtn=document.getElementById("contrastBtn");
  fontBtn.addEventListener("click",()=>{ const on=document.body.classList.toggle("big");
    fontBtn.setAttribute("aria-pressed", String(on)); });
  contrastBtn.addEventListener("click",()=>{ const on=document.body.classList.toggle("contrast");
    contrastBtn.setAttribute("aria-pressed", String(on)); });
  document.getElementById("langBtn").addEventListener("click",e=>{
    const id = document.documentElement.lang!=="id";
    document.documentElement.lang = id?"id":"en";
    document.getElementById("searchH").textContent = id?"Apa yang Anda butuhkan?":"What do you need?";
    document.getElementById("checkH").textContent = id?"Daftar kesiapsiagaan darurat":"Emergency checklist";
    e.target.textContent = id?"English":"Bahasa Indonesia";
  });

  document.getElementById("addForm").addEventListener("submit",e=>{
    e.preventDefault();
    const f=new FormData(e.target);
    const item={id:"u"+Date.now(),name:String(f.get("name")).trim(),category:String(f.get("category")),
      area:String(f.get("area")).trim(),note:String(f.get("note")).trim(),hours:"To be verified",access:"To be verified"};
    if(!item.name||!item.area||!item.note) return;
    extra.push(item); listings.push(item); save("helpnear-extra",extra); render(); e.target.reset();
    document.getElementById("addMsg").textContent="Saved on this device. It will appear in results above; share it with a community worker for verification.";
  });

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")){
    navigator.serviceWorker.register("sw.js").catch(()=>{});
  }
}
if (typeof module !== "undefined") module.exports = {filterListings, SEED, CATEGORIES, CHECKS};
