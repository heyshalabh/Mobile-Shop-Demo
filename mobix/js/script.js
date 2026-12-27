const $=(s)=>document.querySelector(s), $$=(s)=>document.querySelectorAll(s);
const DEFAULT_MSG=`Hi ${CONFIG.store}! I found your website and would like to enquire about your products and services.`;
const waURL=(t)=>`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t||DEFAULT_MSG)}`;
const money=(p)=>p?"₹"+Number(p).toLocaleString("en-IN"):"Ask for price";
const pic=(f,a)=>`<img src="assets/images/${f}" alt="${a}" loading="lazy">`;
const btn=(t,l="Enquire on WhatsApp")=>`<a class="btn" data-wa="${t}">${l}</a>`;

/* Render products */
function phones(brand="All"){
  $("#phones").innerHTML=PHONES.filter(p=>brand=="All"||p[0]==brand).map(([b,m,d,pr,f,av])=>
  `<article class="card">${pic(f,b+" "+m)}<small>${b}</small><h3>${m}</h3><p>${d}</p><p class="price">${money(pr)}</p><p>${av||"Availability: please confirm"}</p>${btn(`Hi! Is the ${b} ${m} available?`,"Enquire Now")} <a class="link" data-wa="Hi! What is the price of ${b} ${m}?">WhatsApp</a></article>`).join("");
  links();
}
$(".filters").innerHTML=["All",...new Set(PHONES.map(p=>p[0]))].map(b=>`<button>${b}</button>`).join("");
$$(".filters button").forEach((b,i)=>{if(!i)b.className="on";b.onclick=()=>{$$(".filters button").forEach(x=>x.className="");b.className="on";phones(b.textContent)}});
$("#usedList").innerHTML=USED.map(([m,s,c,bh,p,f])=>`<article class="card rv">${pic(f,"Pre-owned "+m)}<h3>${m}</h3><p>Storage: ${s}<br>Condition: ${c}<br>Battery health: ${bh}</p><p class="price">${money(p)}</p>${btn(`Hi! I'm interested in the pre-owned ${m}.`,"Enquire")}</article>`).join("");
$("#accList").innerHTML=ACCESSORIES.map(([n,d,p,f])=>`<article class="card rv">${pic(f,n)}<h3>${n}</h3><p>${d}</p><p class="price">${money(p)}</p>${btn(`Hi! I'm looking for ${n}.`,"Enquire")}</article>`).join("");
$("#tick").textContent=(ACCESSORIES.map(a=>a[0]).join("  •  ")+"  •  ").repeat(2);

/* Business details and links */
function links(){
  $$("[data-wa]").forEach(a=>{a.href=waURL(a.dataset.wa);a.target="_blank";a.rel="noopener"});
}
phones();
$$("[data-c]").forEach(e=>e.textContent=CONFIG[e.dataset.c]);
$$("[data-link]").forEach(a=>a.href=CONFIG[a.dataset.link]);
$$("[data-tel]").forEach(a=>a.href="tel:"+CONFIG.phone.replace(/\s/g,""));
$$("[data-mail]").forEach(a=>a.href="mailto:"+CONFIG.email);
$$("[data-dir]").forEach(a=>{a.href="https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(CONFIG.mapQuery);a.target="_blank";a.rel="noopener"});
$("#map").src=CONFIG.mapEmbed||"https://www.google.com/maps?output=embed&q="+encodeURIComponent(CONFIG.mapQuery);

/* Fallback for missing images */
const fallback=(i)=>{i.onerror=null;i.src="assets/images/fallback.svg"};
$$("img").forEach(i=>{i.onerror=()=>fallback(i);if(i.complete&&i.src&&!i.naturalWidth)fallback(i)});
document.addEventListener("error",e=>{if(e.target.tagName=="IMG"&&!e.target.src.endsWith("fallback.svg"))fallback(e.target)},true);
$("#ownerImg").src=CONFIG.ownerPhoto;

/* Menu, reveal, active link */
const menu=$("#menu"),burger=$("#burger");
burger.onclick=()=>burger.setAttribute("aria-expanded",menu.classList.toggle("open"));
menu.onclick=e=>{if(e.target.tagName=="A"){menu.classList.remove("open");burger.setAttribute("aria-expanded",false)}};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}));
$$(".rv").forEach((e,i)=>{e.style.transitionDelay=(i%4)*80+"ms";io.observe(e)});
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$("#menu a[href^='#']:not(.btn)").forEach(a=>a.classList.toggle("on",a.hash=="#"+e.target.id))}),{rootMargin:"-45% 0px -50%"});
$$("main section").forEach(s=>spy.observe(s));

/* Enquiry form */
$("#form").onsubmit=async e=>{
  e.preventDefault();const f=e.target,s=$("#status"),b=f.querySelector("button");
  if(!f.checkValidity()){s.textContent="Enter your name, a valid 10-digit mobile number and a message.";f.reportValidity();return}
  if(!CONFIG.formspree){s.textContent="Not sent: the online form is not set up yet. Please use WhatsApp.";return}
  b.disabled=true;s.textContent="Sending…";
  try{const r=await fetch(CONFIG.formspree,{method:"POST",body:new FormData(f),headers:{Accept:"application/json"}});
    if(!r.ok)throw 0;f.reset();s.textContent="Enquiry sent. We'll contact you soon."}
  catch{s.textContent="Could not send. Please try again or use WhatsApp."}
  b.disabled=false;
};
