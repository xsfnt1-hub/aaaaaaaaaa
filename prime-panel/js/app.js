
const API = "http://143.14.44.47:3000/panel";
const SECRET = "PRIME_TOWN_2025";


// تسجيل دخول
function login(){
 fetch("users.json").then(r=>r.json()).then(users=>{
  let u = user.value, p = pass.value;
  if(users[u] && users[u].password == p){
    localStorage.name = users[u].name;
    location.href = "index.html";
  } else msg.innerText = "بيانات الدخول غير صحيحة";
 });
}
function logout(){ localStorage.clear(); location.href="login.html"; }

// تحميل الطابور
async function loadQueue(){
 let r = await fetch(API+"/queue",{headers:{"x-secret":SECRET}});
 let data = await r.json();

 document.getElementById("queueCount").innerText = data.length;
 document.getElementById("lastUpdate").innerText = new Date().toLocaleTimeString();

 let box = document.getElementById("players");
 box.innerHTML = "";

 data.forEach(p=>{
  box.innerHTML += `
   <div class="player">
     <img src="${p.avatar || 'images/logo.png'}">
     <b>${p.name}</b>
     <span>(${p.priority})</span>
     <button class="btn" onclick="forceJoin(${p.id})">إدخال</button>
     <button class="btn k" onclick="kick(${p.id})">طرد</button>
   </div>`;
 });
}

// تحكم
function forceJoin(id){
 fetch(API+"/force",{method:"POST",body:id,headers:{"x-secret":SECRET}});
}
function kick(id){
 fetch(API+"/kick",{method:"POST",body:id,headers:{"x-secret":SECRET}});
}

// تحديث تلقائي
setInterval(loadQueue,3000);
loadQueue();
