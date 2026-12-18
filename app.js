const toggle = document.getElementById("toggle");
const menuSn = document.getElementById("menuSn");
const tabBtn = document.querySelectorAll(".tab-btn");

menuSn.classList.add('hidden')
toggle.addEventListener("click",() => menuSn.classList.toggle("hidden"));

tabBtn.forEach((tab)=>{
 tab.addEventListener("click",() => {
  tabBtn.forEach((t)=>{
   t.classList.remove("bg-primary", "text-white");
  });

  tab.classList.add("bg-primary","text-white");
 } )
})
