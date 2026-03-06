// ================= DATA LAYANAN =================

const services = {

Instagram: {

"Followers Tidak bergaransi": [

{ name:"Followers Low Quality Super Murah | Maks: 100M - Superinstan (Rp. 7 per 1)", price:7 },
{ name:"Followers Old Quality | Maks: 100K | PROVIDER | Instan (Rp. 18 per 1)", price:18 },
{ name:"Followers High Quality | Maks: 5M | Less drop | SuperFast (Rp. 29 per 1)", price:29 },
{ name:"Followers High Quality | Maks: 1M | +Post | Low Drop | PROVIDER (Rp. 30 per 1)", price:30 },
{ name:"Followers High Quality | Maks: 10M | +Post | 70% Akun Real | PROVIDER | SuperFast (Rp. 36 per 1)", price:36 }

],

"Followers bergaransi":[

{ name:"Followers Medium Quality | Maks: 100K | R30 | Fast (Rp. 13 per 1)", price:13 },
{ name:"Followers Medium Quality S-2 | Maks: 100K | R360 | SuperFast (Rp. 16 per 1)", price:16 },
{ name:"Followers old Quality | PROVIDER | +Post | Maks: 5M | NR | Superinstan | 88% Awet | RECOMMENDED | TERLARIS (Rp. 27 per 1)", price:27 },
{ name:"Followers Real quality | Maks: 10M | RECOMMENDED | 55% Acc Real | R30 | Superinstan (Rp. 29 per 1)", price:29 },
{ name:"Followers High Quality | Maks: 1M | old acc + post | LessDrop | Superinstan (Rp. 30 per 1)", price:30 },
{ name:"Followers Super High Quality | Non Drop | Maks: 1M | old acc + 70% Real | Fast (Rp. 32 per 1)", price:32 },
{ name:"Followers Indonesia | Maks: 1K | Quality: Mixed | PROVIDER | UltraInstan | R3 (Rp. 65 per 1)", price:65},
{ name:"Followers Indonesia | High Quality | Maks: 30K | R10 | SuperFast (Rp. 110 per 1)", price:110},
{ name:"Followers Indonesia Super High Quality | Maks: 15K | R20 | SuperInstan (Rp. 126 per 1)", price:126},
{ name:"Followers Indonesia PREMIUM QUALITY | Maks: 50K | R30 | PROVIDER (Rp. 450 per 1)", price:450}

]

},

TikTok: {

"Followers Always Working":[

{ name:"Followers Super High Quality | ALWAYS WORKING | Maks: 25K | NR (Rp. 56 per 1)", price:56 },
{ name:"Followers High Quality | ALWAYS WORKING | Maks: 200K | NR (Rp. 35 per 1)", price:35 },
{ name:"Followers Good Quality | ALWAYS WORKING | NR | Maks: 100K (Rp. 33 per 1)", price:33 },
{ name:"Followers Indonesia | High Quality | Maks: 5M | R30 (Rp. 105 per 1)", price:105 },
{ name:"Followers Indonesia SUPER HIGH QUALITY | PROVIDER | Maks: 1K | R30 (Rp. 110 per 1)", price:110 }

]

}

};

// ================= ELEMENT =================

const platform = document.getElementById("platform");
const category = document.getElementById("category");
const service = document.getElementById("service");
const quantity = document.getElementById("quantity");
const totalPrice = document.getElementById("totalPrice");
const username = document.getElementById("username");

const orderButton = document.getElementById("orderButton");
const modal = document.getElementById("orderModal");
const backBtn = document.getElementById("backBtn");
const confirmBtn = document.getElementById("confirmBtn");

let currentPrice = 0;


// ================= ICON PLATFORM =================

function getPlatformIcon(name){

if(!name) return "";

if(name.toLowerCase().includes("instagram")) return "instagram.png";
if(name.toLowerCase().includes("tiktok")) return "tiktok.png";

if(platform.value === "Instagram") return "instagram.png";
if(platform.value === "TikTok") return "tiktok.png";

return "";

}


// ================= RESET SERVICE =================

function resetService(){

service.innerHTML = '<option value="">Pilih Layanan</option>';
quantity.value = "";
totalPrice.value = "";
currentPrice = 0;

refreshCustomSelect();

}


// ================= PLATFORM CHANGE =================

platform.addEventListener("change", ()=>{

category.innerHTML = '<option value="">Pilih Kategori</option>';
resetService();
username.value = "";

const selectedPlatform = platform.value;

if(!selectedPlatform){
refreshCustomSelect();
return;
}

const categories = Object.keys(services[selectedPlatform]);

categories.forEach(cat=>{

const option = document.createElement("option");
option.value = cat;
option.textContent = cat;

category.appendChild(option);

});

refreshCustomSelect();

});


// ================= CATEGORY CHANGE =================

category.addEventListener("change", ()=>{

resetService();

const selectedPlatform = platform.value;
const selectedCategory = category.value;

if(!selectedCategory) return;

const serviceList = services[selectedPlatform][selectedCategory];

serviceList.forEach((srv,index)=>{

const option = document.createElement("option");
option.value = index;
option.textContent = srv.name;

service.appendChild(option);

});

refreshCustomSelect();

});


// ================= SERVICE CHANGE =================

service.addEventListener("change", ()=>{

quantity.value = "";
totalPrice.value = "";

const selectedPlatform = platform.value;
const selectedCategory = category.value;
const index = service.value;

if(index===""){
currentPrice = 0;
return;
}

currentPrice = services[selectedPlatform][selectedCategory][index].price;

});


// ================= QUANTITY INPUT =================

quantity.addEventListener("input", calculateTotal);


// ================= HITUNG TOTAL =================

function calculateTotal(){

const qty = quantity.value;

if(!qty || currentPrice===0){
totalPrice.value = "";
return;
}

const total = qty * currentPrice;

totalPrice.value = "Rp " + total.toLocaleString();

}


// ================= VALIDASI PESANAN =================

orderButton.addEventListener("click", ()=>{

if(!platform.value || !category.value || !service.value || !username.value || !quantity.value){
alert("Lengkapi data pesanan terlebih dahulu");
return;
}

document.getElementById("vPlatform").innerText = platform.value;
document.getElementById("vCategory").innerText = category.value;
document.getElementById("vService").innerText = service.options[service.selectedIndex].text;
document.getElementById("vUsername").innerText = username.value;
document.getElementById("vQuantity").innerText = quantity.value;
document.getElementById("vPrice").innerText = totalPrice.value;

modal.classList.add("active");
document.body.classList.add("modal-active");

});


// ================= BACK BUTTON =================

backBtn.addEventListener("click", ()=>{

modal.classList.remove("active");
document.body.classList.remove("modal-active");

});


// ================= CONFIRM ORDER =================

confirmBtn.addEventListener("click", ()=>{

if(!platform.value || !category.value || !service.value || !username.value || !quantity.value){
alert("Lengkapi data pesanan terlebih dahulu");
return;
}

const orderData = {

platform: platform.value,
category: category.value,
service: service.options[service.selectedIndex].text,
username: username.value,
quantity: quantity.value,
total: totalPrice.value

};

localStorage.setItem("orderData", JSON.stringify(orderData));

modal.classList.remove("active");
document.body.classList.remove("modal-active");

platform.value="";
category.innerHTML='<option value="">Pilih Kategori</option>';

resetService();

username.value="";

refreshCustomSelect();

window.location.href="pembayaran.html";

});


// ================= CUSTOM DROPDOWN =================

document.querySelectorAll("select").forEach(select=>{

const wrapper = document.createElement("div");
wrapper.classList.add("custom-select");

select.parentNode.insertBefore(wrapper, select);
wrapper.appendChild(select);

const selectedDiv = document.createElement("div");
selectedDiv.classList.add("select-selected");

wrapper.appendChild(selectedDiv);

const optionsContainer = document.createElement("div");
optionsContainer.classList.add("select-options");

wrapper.appendChild(optionsContainer);

select.style.display="none";

selectedDiv.addEventListener("click",(e)=>{

e.stopPropagation();
closeAllSelect();
optionsContainer.classList.toggle("active");

});

});


// ================= REFRESH CUSTOM =================

function refreshCustomSelect(){

document.querySelectorAll(".custom-select").forEach(wrapper=>{

const select = wrapper.querySelector("select");
const selectedDiv = wrapper.querySelector(".select-selected");
const optionsContainer = wrapper.querySelector(".select-options");

optionsContainer.innerHTML="";

for(let i=0;i<select.options.length;i++){

const opt = document.createElement("div");
opt.classList.add("option-item");

const icon = getPlatformIcon(select.options[i].text);

if(icon){
opt.innerHTML = `<img src="${icon}" class="option-icon"><span>${select.options[i].text}</span>`;
}else{
opt.innerHTML = `<span>${select.options[i].text}</span>`;
}

opt.addEventListener("click",(e)=>{

e.stopPropagation();

select.selectedIndex=i;

const icon2 = getPlatformIcon(select.options[i].text);

if(icon2){
selectedDiv.innerHTML = `<img src="${icon2}" class="option-icon"><span>${select.options[i].text}</span>`;
}else{
selectedDiv.innerText = select.options[i].text;
}

optionsContainer.classList.remove("active");

select.dispatchEvent(new Event("change"));

});

optionsContainer.appendChild(opt);

}

const icon = getPlatformIcon(select.options[select.selectedIndex]?.text);

if(icon){
selectedDiv.innerHTML = `<img src="${icon}" class="option-icon"><span>${select.options[select.selectedIndex].text}</span>`;
}else{
selectedDiv.innerText = select.options[select.selectedIndex]?.text || "";
}

});

}


// ================= CLOSE DROPDOWN =================

function closeAllSelect(){
document.querySelectorAll(".select-options").forEach(box=>{
box.classList.remove("active");
});
}


// ================= CLICK OUTSIDE =================

document.addEventListener("click",(e)=>{

const custom = e.target.closest(".custom-select");

if(!custom){
closeAllSelect();
}

});


// ================= INIT =================

refreshCustomSelect();


// ================= FORCE LIGHT MODE =================

function forceLightMode(){

document.documentElement.style.colorScheme="light";

let meta=document.querySelector("meta[name='color-scheme']");

if(!meta){

meta=document.createElement("meta");
meta.name="color-scheme";
document.head.appendChild(meta);

}

meta.content="light";

document.body.style.backgroundColor="#ffffff";

}


// ================= FORCE MOBILE =================

function forceMobileView(){

const mobileWidth=420;

if(window.innerWidth>mobileWidth){

document.body.style.maxWidth=mobileWidth+"px";
document.body.style.margin="0 auto";
document.body.style.borderLeft="1px solid #ddd";
document.body.style.borderRight="1px solid #ddd";
document.body.style.minHeight="100vh";
document.body.style.background="#ffffff";

}

}


// ================= RUN =================

document.addEventListener("DOMContentLoaded",()=>{

forceLightMode();
forceMobileView();

});


// ================= RESIZE =================

window.addEventListener("resize",()=>{

forceMobileView();

});
