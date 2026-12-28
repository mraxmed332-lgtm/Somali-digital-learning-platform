const menuBtn=document.getElementById("menuBtn");
const navigation=document.getElementById("navigation");
menuBtn?.addEventListener("click",()=>{const open=navigation.classList.toggle("active");menuBtn.textContent=open?"✕":"☰";menuBtn.setAttribute("aria-expanded",String(open));});
navigation?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{navigation.classList.remove("active");menuBtn.textContent="☰";menuBtn.setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear();
