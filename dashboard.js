const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");
menuToggle?.addEventListener("click", () => sidebar.classList.toggle("open"));

const savedName = localStorage.getItem("sdlpStudentName") || "Ahmed";
document.getElementById("welcomeName").textContent = savedName.split(" ")[0];
document.getElementById("topName").textContent = savedName;
document.getElementById("todayDate").textContent = new Intl.DateTimeFormat("en", {
  weekday: "short", month: "short", day: "numeric"
}).format(new Date());
document.getElementById("year").textContent = new Date().getFullYear();

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-link").forEach(item => item.classList.remove("active"));
    link.classList.add("active");
    sidebar.classList.remove("open");
  });
});

document.getElementById("logoutBtn").addEventListener("click", () => {
  const confirmLogout = confirm("Do you want to leave the student dashboard demo?");
  if (confirmLogout) {
    alert("This is a frontend demo. Connect authentication in the backend to enable real logout.");
  }
});
