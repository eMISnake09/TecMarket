/* FORCE LOGIN */

localStorage.removeItem("logged");

/* DATA */

const careers = [
"Ingeniería en Sistemas",
"Ingeniería Industrial",
"Ingeniería Mecatrónica",
"Ingeniería en Desarrollo de Software",
"Mercadotecnia",
"Diseño Gráfico",
"Negocios Internacionales",
"Finanzas",
"Administración Empresarial",
"Psicología Organizacional"
];

const documentTypes = [
"PDF",
"WORD",
"PNG"
];

const titles = [
"Apuntes avanzados",
"Resumen profesional",
"Guía definitiva",
"Presentación completa",
"Examen resuelto",
"Proyecto final",
"Manual universitario",
"Investigación académica",
"Laboratorio práctico",
"Plantilla premium",
"Actividad colaborativa",
"Mapa conceptual",
"Ejercicios resueltos",
"Framework educativo",
"Análisis profesional",
"Documento técnico",
"Reporte ejecutivo",
"Clase grabada",
"Práctica integral",
"Evaluación parcial",
"Simulación empresarial",
"Notas universitarias",
"Apoyo visual",
"Compendio estudiantil",
"Tutorial académico"
];

const subjects = [
"Álgebra",
"Cálculo",
"Base de Datos",
"Programación Web",
"DevOps",
"Machine Learning",
"Probabilidad",
"Finanzas",
"Marketing",
"Photoshop",
"Redes",
"Cloud Computing",
"UX/UI",
"Python",
"Java",
"Ciberseguridad",
"Economía",
"Administración",
"Física",
"Química",
"NodeJS",
"React",
"Linux",
"Inteligencia Artificial",
"Data Science"
];

const products = [];

let counter = 1;

careers.forEach(career=>{

subjects.forEach(subject=>{

const type =
documentTypes[
Math.floor(Math.random()*documentTypes.length)
];

products.push({

id:counter++,

title:`${titles[Math.floor(Math.random()*titles.length)]} de ${subject} ${career}`,

career,

subject,

type,

size:
(Math.random()*15).toFixed(1)+" MB"

});

});

});

const downloads = [];
const historyItems = [];
const savedItems = [];

/* LOGIN */

const loginScreen =
document.getElementById("loginScreen");

const appContainer =
document.getElementById("appContainer");

function showLogin(){

loginScreen.classList.remove("hidden");

appContainer.classList.add("hidden");

}

function showApp(){

loginScreen.classList.add("hidden");

appContainer.classList.remove("hidden");

}

showLogin();

document.getElementById("loginBtn")
.addEventListener("click",()=>{

const email =
document.getElementById("email").value;

const password =
document.getElementById("password").value;

if(email==="" || password===""){

alert("Completa todos los campos");

return;

}

showApp();

});

/* PRODUCTS */

const container =
document.getElementById("productsContainer");

function getIcon(type){

if(type==="PDF") return "📄";
if(type==="WORD") return "📝";
if(type==="PNG") return "🖼";

}

function renderProducts(items){

container.innerHTML="";

items.forEach(product=>{

const card =
document.createElement("div");

card.classList.add("card");

card.innerHTML=`

<div class="card-content">

<div class="document-type">
${getIcon(product.type)}
</div>

<h3>
${product.title}
</h3>

<p>
${product.career}
</p>

<small>
${product.subject} • ${product.type}
</small>

<div class="price">
📦 ${product.size}
</div>

<div class="card-buttons">

<button class="buy-btn">
Descargar
</button>

<button class="fav-btn">
❤
</button>

</div>

</div>

`;

const buyBtn =
card.querySelector(".buy-btn");

buyBtn.addEventListener("click",()=>{

downloads.push({
title:product.title,
date:new Date().toLocaleString()
});

historyItems.push({
action:"Descargaste",
title:product.title,
date:new Date().toLocaleString()
});

document.getElementById("cartCount")
.textContent = downloads.length;

alert("Archivo descargado");

renderQuickDownloads();

});

const favBtn =
card.querySelector(".fav-btn");

favBtn.addEventListener("click",()=>{

savedItems.push(product);

historyItems.push({
action:"Guardaste",
title:product.title,
date:new Date().toLocaleString()
});

favBtn.textContent="⭐";

});

container.appendChild(card);

});

}

renderProducts(products);

/* FILTER */

const careerFilter =
document.getElementById("careerFilter");

const careerSelect =
document.getElementById("careerSelect");

careers.forEach(career=>{

const option =
document.createElement("option");

option.value = career;

option.textContent = career;

careerFilter.appendChild(option);

const option2 =
document.createElement("option");

option2.value = career;

option2.textContent = career;

careerSelect.appendChild(option2);

});

careerFilter.addEventListener("change",(e)=>{

const value = e.target.value;

if(value==="Todos"){

renderProducts(products);

return;

}

const filtered =
products.filter(product=>
product.career===value
);

renderProducts(filtered);

});

/* SEARCH */

document.getElementById("searchInput")
.addEventListener("input",(e)=>{

const value =
e.target.value.toLowerCase();

const filtered =
products.filter(product=>

product.title
.toLowerCase()
.includes(value)

);

renderProducts(filtered);

});

/* DARK MODE */

document.getElementById("darkModeBtn")
.addEventListener("click",()=>{

document.body.classList.toggle("dark");

});

/* MODAL */

const uploadModal =
document.getElementById("uploadModal");

document.getElementById("uploadOpenBtn")
.addEventListener("click",()=>{

uploadModal.classList.remove("hidden");

});

document.getElementById("closeModal")
.addEventListener("click",()=>{

uploadModal.classList.add("hidden");

});

/* UPLOAD */

document.getElementById("uploadBtn")
.addEventListener("click",()=>{

const title =
document.getElementById("titleInput").value;

const career =
document.getElementById("careerSelect").value;

const file =
document.getElementById("fileInput").files[0];

if(title==="" || career==="" || !file){

alert("Completa todos los campos");

return;

}

products.unshift({

id:counter++,
title,
career,
subject:"Documento subido",
type:"PDF",
size:
(Math.random()*10).toFixed(1)+" MB"

});

renderProducts(products);

uploadModal.classList.add("hidden");

alert("Documento publicado");

});

/* SIDEBAR */

const sidebar =
document.getElementById("sidebar");

let sidebarOpen = false;

document.getElementById("menuBtn")
.addEventListener("click",(e)=>{

e.stopPropagation();

sidebarOpen = !sidebarOpen;

if(sidebarOpen){

sidebar.classList.remove("hidden");

}else{

sidebar.classList.add("hidden");

}

});

document.addEventListener("click",(e)=>{

if(
sidebarOpen &&
!sidebar.contains(e.target)
){

sidebar.classList.add("hidden");

sidebarOpen = false;

}

});

/* QUICK DOWNLOAD PANEL */

const cartPanel =
document.getElementById("cartPanel");

let cartOpen = false;

document.getElementById("cartBtn")
.addEventListener("click",(e)=>{

e.stopPropagation();

cartOpen = !cartOpen;

if(cartOpen){

cartPanel.classList.remove("hidden");

}else{

cartPanel.classList.add("hidden");

}

renderQuickDownloads();

});

document.addEventListener("click",(e)=>{

if(
cartOpen &&
!cartPanel.contains(e.target)
){

cartPanel.classList.add("hidden");

cartOpen = false;

}

});

function renderQuickDownloads(){

const cartItems =
document.getElementById("cartItems");

if(downloads.length===0){

cartItems.innerHTML=`

<div class="empty-state">

Sin descargas

</div>

`;

return;

}

cartItems.innerHTML="";

downloads.forEach(item=>{

cartItems.innerHTML += `

<div class="cart-item">

<h4>
${item.title}
</h4>

<p>
${item.date}
</p>

</div>

`;

});

}

/* PAGES */

const dynamicPage =
document.getElementById("dynamicPage");

const pageTitle =
document.getElementById("pageTitle");

const pageContent =
document.getElementById("pageContent");

const mainContent =
document.getElementById("mainContent");

const heroSection =
document.getElementById("heroSection");

function openPage(title){

dynamicPage.classList.remove("hidden");

mainContent.classList.add("hidden");

heroSection.classList.add("hidden");

pageTitle.textContent = title;

}

function backHome(){

dynamicPage.classList.add("hidden");

mainContent.classList.remove("hidden");

heroSection.classList.remove("hidden");

}

/* HOME */

document.getElementById("homeBtn")
.addEventListener("click",()=>{

backHome();

});

/* ACCOUNT */

document.getElementById("accountBtn")
.addEventListener("click",()=>{

openPage("Mi cuenta");

pageContent.innerHTML=`

<div class="dynamic-card">
<h3>👤 Usuario</h3>
<p>Alumno TecMilenio</p>
</div>

`;

});

/* DOWNLOADS */

document.getElementById("downloadsBtn")
.addEventListener("click",()=>{

openPage("Descargas");

if(downloads.length===0){

pageContent.innerHTML=`

<div class="empty-state">

Aún no hay descargas 📥

</div>

`;

return;

}

pageContent.innerHTML="";

downloads.forEach(item=>{

pageContent.innerHTML += `

<div class="dynamic-card">

<h3>
${item.title}
</h3>

<p>
${item.date}
</p>

</div>

`;

});

});

/* HISTORY */

document.getElementById("historyBtn")
.addEventListener("click",()=>{

openPage("Historial");

if(historyItems.length===0){

pageContent.innerHTML=`

<div class="empty-state">

Sin historial

</div>

`;

return;

}

pageContent.innerHTML="";

historyItems.forEach(item=>{

pageContent.innerHTML += `

<div class="dynamic-card">

<h3>
${item.action}
</h3>

<p>
${item.title}
</p>

<small>
${item.date}
</small>

</div>

`;

});

});

/* SAVED */

document.getElementById("savedBtn")
.addEventListener("click",()=>{

openPage("Guardados");

if(savedItems.length===0){

pageContent.innerHTML=`

<div class="empty-state">

No tienes guardados ⭐

</div>

`;

return;

}

pageContent.innerHTML="";

savedItems.forEach(item=>{

pageContent.innerHTML += `

<div class="dynamic-card">

<h3>
${item.title}
</h3>

<p>
${item.career}
</p>

</div>

`;

});

});

/* SETTINGS */

document.getElementById("settingsBtn")
.addEventListener("click",()=>{

openPage("Configuración");

pageContent.innerHTML=`

<div class="dynamic-card">

<h3>
🌙 Tema
</h3>

<p>
Modo claro / oscuro
</p>

</div>

`;

});

/* CHECKOUT */

document.getElementById("checkoutBtn")
.addEventListener("click",()=>{

alert("Descarga iniciada");

});

/* LOGOUT */

document.getElementById("logoutBtn")
.addEventListener("click",()=>{

showLogin();

});

/* PWA */

if("serviceWorker" in navigator){

window.addEventListener("load",()=>{

navigator.serviceWorker
.register("./service-worker.js")
.then(()=>{

console.log("PWA lista");

});

});

}
