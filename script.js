const data=[
["Fleur d’amandier","Florale",12,"bougie-amande-vegetale-600x600.png","Best-seller","Une senteur douce et délicatement poudrée, florale et légèrement gourmande, inspirée des premières floraisons du printemps."],
["Patchouli","Boisée",12,"bougies-parfumees-cire-olive.jpg","","Un parfum enveloppant aux accents boisés et chaleureux."],
["Bergamote","Fruitée",12,"bougies-parfumees-cire-olive.jpg","","Une fragrance fraîche et pétillante aux notes d’agrumes."],
["Frangipanier et jasmin","Florale",12,"bougie-amande-vegetale-600x600.png","Coup de cœur","Un bouquet floral solaire et élégant."],
["Éclats d’amande","Gourmande",12,"bougie-amande-vegetale-600x600.png","","Une senteur douce et gourmande, délicatement sucrée."],
["Figue","Fruitée",12,"bougies-parfumees-cire-olive.jpg","","Des notes fraîches et fruitées, gorgées de soleil."],
["Fleur d’Oranger","Florale",12,"bougie-amande-vegetale-600x600.png","","Une senteur lumineuse qui rappelle les jardins d’orangers."],
["Lavande","Florale",12,"bougies-parfumees-cire-olive.jpg","","Le parfum emblématique de la Provence, aromatique et apaisant."],
["Coquelicot","Florale",12,"bougies-parfumees-cire-olive.jpg","","Une senteur florale idéale pour une atmosphère fraîche et apaisante."],
["Bois d’Olivier","Boisée",12,"bougies-parfumees-cire-olive.jpg","","Une fragrance boisée inspirée par l’olivier, emblème de la Provence."],
["Garrigue","Boisée",12,"bougies-parfumees-cire-olive.jpg","","Une escapade sensorielle au cœur du maquis méditerranéen."],
["Miel","Gourmande",12,"bougie-amande-vegetale-600x600.png","","Une senteur douce et généreuse aux accents de miel."]
];
const root="https://www.coeurdecigale.com/wp-content/uploads/2026/02/";
const oliveImg="https://www.coeurdecigale.com/wp-content/uploads/2024/06/bougies-parfumees-cire-olive.jpg";
let category="Tout",term="",cart=[];
const eur=n=>new Intl.NumberFormat("fr-FR",{style:"currency",currency:"EUR"}).format(n);
function imageFor(p){return p[3].includes("2026")?p[3]:p[3]==="bougie-amande-vegetale-600x600.png"?root+p[3]:oliveImg}
function render(){
 const list=data.filter(p=>(category==="Tout"||p[1]===category)&&p[0].toLowerCase().includes(term.toLowerCase()));
 document.querySelector("#products").innerHTML=list.map((p,i)=>`<article class="product"><div class="productPhoto"><img src="${imageFor(p)}" alt="Bougie parfumée ${p[0]}" loading="lazy">${p[4]?`<span class="tag">${p[4]}</span>`:""}<button class="quick" data-add="${data.indexOf(p)}">Ajouter au panier +</button></div><div class="productInfo"><h3>Bougie parfumée ${p[0]}</h3><div class="productSub">Cire d’olive · fabrication artisanale</div><div class="productPrice">${eur(12)} – ${eur(52)}</div><button class="add" data-add="${data.indexOf(p)}">Choisir le format ↗</button></div></article>`).join("");
 document.querySelector("#noresults").hidden=list.length>0;
}
function notify(t){let el=document.querySelector("#toast");el.textContent=t;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2100)}
function add(i){let p=data[i];let found=cart.find(x=>x.id===i);found?found.qty++:cart.push({id:i,name:p[0],price:12,img:imageFor(p),qty:1});drawCart();notify(p[0]+" ajouté au panier")}
function drawCart(){let n=cart.reduce((s,x)=>s+x.qty,0),sum=cart.reduce((s,x)=>s+x.qty*x.price,0);document.querySelector("#count").textContent=n;document.querySelector("#cartNum").textContent="("+n+")";document.querySelector("#cartLines").innerHTML=cart.map(x=>`<div class="cartLine"><img src="${x.img}" alt=""><div><h4>${x.name}</h4><small>${eur(x.price)}</small><div class="qty"><button data-qty="${x.id}" data-d="-1">−</button><span>${x.qty}</span><button data-qty="${x.id}" data-d="1">+</button></div></div><button class="remove" data-remove="${x.id}">Retirer</button></div>`).join("");document.querySelector("#cartEmpty").style.display=n?"none":"block";document.querySelector("#cartFoot").hidden=!n;document.querySelector("#total").textContent=eur(sum)}
function openCart(){document.querySelector("#cart").classList.add("open");document.querySelector("#shade").classList.add("on");document.body.style.overflow="hidden"}
function closeCart(){document.querySelector("#cart").classList.remove("open");document.querySelector("#shade").classList.remove("on");document.body.style.overflow=""}
document.querySelector("#products").addEventListener("click",e=>{let b=e.target.closest("[data-add]");if(b)add(+b.dataset.add)});
document.querySelector("#filters").addEventListener("click",e=>{let b=e.target.closest("[data-filter]");if(!b)return;category=b.dataset.filter;document.querySelectorAll("[data-filter]").forEach(x=>x.classList.toggle("selected",x===b));render()});
document.querySelector("#all").addEventListener("click",()=>{category="Tout";term="";document.querySelector("#searchInput").value="";document.querySelectorAll("[data-filter]").forEach(x=>x.classList.toggle("selected",x.dataset.filter==="Tout"));render()});
document.querySelector("#searchBtn").addEventListener("click",()=>{document.querySelector("#search").classList.toggle("open");document.querySelector("#searchInput").focus()});
document.querySelector("#closeSearch").addEventListener("click",()=>{document.querySelector("#search").classList.remove("open");document.querySelector("#searchInput").value="";term="";render()});
document.querySelector("#searchInput").addEventListener("input",e=>{term=e.target.value;render()});
document.querySelector("#cartBtn").addEventListener("click",openCart);document.querySelector("#cartClose").addEventListener("click",closeCart);document.querySelector("#shade").addEventListener("click",closeCart);
document.querySelector("#cartLines").addEventListener("click",e=>{let q=e.target.closest("[data-qty]"),r=e.target.closest("[data-remove]");if(q){let p=cart.find(x=>x.id===+q.dataset.qty);p.qty+=+q.dataset.d;if(p.qty<=0)cart=cart.filter(x=>x!==p);drawCart()}if(r){cart=cart.filter(x=>x.id!==+r.dataset.remove);drawCart()}});
document.querySelector("#fakeCheckout").addEventListener("click",()=>notify("Maquette statique : aucune commande ni aucun paiement."));
document.querySelector("#hamb").addEventListener("click",()=>document.querySelector("#nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector("#nav").classList.remove("open")));
document.querySelector("#newsletter").addEventListener("submit",e=>{e.preventDefault();document.querySelector("#newsletterMsg").textContent="Merci ! Aucune donnée n’a été envoyée ni conservée.";e.target.reset()});
render();drawCart();

// RECRUTEMENT DES EMBALLEURS
const recruitPopup=document.getElementById("recruitPopup");
const recruitPage=document.getElementById("recruitPage");
const dismissRecruitment=()=>{recruitPopup.style.display="none";};
document.getElementById("notInterested").addEventListener("click",dismissRecruitment);
document.getElementById("closeRecruit").addEventListener("click",dismissRecruitment);
document.getElementById("interested").addEventListener("click",()=>{dismissRecruitment();recruitPage.classList.add("active");recruitPage.scrollTop=0;document.body.style.overflow="hidden";});
document.getElementById("backToShop").addEventListener("click",()=>{recruitPage.classList.remove("active");document.body.style.overflow="";});
document.addEventListener("keydown",event=>{if(event.key==="Escape"){dismissRecruitment();recruitPage.classList.remove("active");document.body.style.overflow="";}});
