// Data Default Proyek
const initialProjects = [
  {
    id: "1",
    title: "CodeCraft IDE Web Extension",
    category: "CLI / Tools",
    author: "Rizky Ramadhan",
    description: "Ekstensi browser untuk merangkum dokumentasi kode dengan AI secara langsung di repositori GitHub.",
    techStack: ["JavaScript", "WebExtension", "Node.js"],
    likes: 342,
    views: 1250,
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=60",
    repoUrl: "https://github.com/search?q=CodeCraft+IDE+Web+Extension"
  },
  {
    id: "2",
    title: "NusaPay - Payment Gateway SDK",
    category: "Web App",
    author: "Siti Rahmawati",
    description: "SDK pembayaran sumber terbuka untuk integrasi dompet digital di Indonesia dengan dukungan Go & PHP.",
    techStack: ["Go", "PHP", "Docker"],
    likes: 512,
    views: 2300,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=60",
    repoUrl: "https://github.com/search?q=NusaPay+SDK"
  },
  {
    id: "3",
    title: "DevSpace Community Mobile",
    category: "Mobile App",
    author: "Budi Santoso",
    description: "Aplikasi mobile jaringan sosial khusus pengembang software berbasis Flutter dan Firebase backend.",
    techStack: ["Flutter", "Dart", "Firebase"],
    likes: 219,
    views: 980,
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&auto=format&fit=crop&q=60",
    repoUrl: "https://github.com/search?q=DevSpace+Community"
  }
];

function initStorage() {
  if (!localStorage.getItem("codecraft_projects")) {
    localStorage.setItem("codecraft_projects", JSON.stringify(initialProjects));
  }
}

function getProjects() {
  initStorage();
  return JSON.parse(localStorage.getItem("codecraft_projects"));
}

function saveProject(newProject) {
  const projects = getProjects();
  projects.unshift(newProject);
  localStorage.setItem("codecraft_projects", JSON.stringify(projects));
}

function updateAuthUI() {
  const authContainer = document.getElementById("nav-auth-container");
  if (!authContainer) return;

  const currentUser = localStorage.getItem("codecraft_user");
  if (currentUser) {
    authContainer.innerHTML = `
      <div class="dropdown">
        <button class="btn btn-outline-light btn-sm dropdown-toggle font-mono" type="button" data-bs-toggle="dropdown">
          <i class="bi bi-person-circle text-info me-1"></i> ${currentUser}
        </button>
        <ul class="dropdown-menu dropdown-menu-dark dropdown-menu-end">
          <li><a class="dropdown-item" href="unggah.html"><i class="bi bi-plus-circle me-2"></i>Unggah Proyek</a></li>
          <li><hr class="dropdown-divider"></li>
          <li><button class="dropdown-item text-danger" onclick="logoutUser()"><i class="bi bi-box-arrow-right me-2"></i>Keluar</button></li>
        </ul>
      </div>
    `;
  } else {
    authContainer.innerHTML = `
      <a href="masuk.html" class="btn btn-cyan btn-sm font-mono">
        <i class="bi bi-box-arrow-in-right me-1"></i> Masuk
      </a>
    `;
  }
}

function logoutUser() {
  localStorage.removeItem("codecraft_user");
  showNotification("Berhasil Keluar!", "info");
  setTimeout(() => {
    window.location.reload();
  }, 1000);
}

// Fungsi Notifikasi Sederhana
function showNotification(message, type = "success") {
  const toast = document.createElement("div");
  toast.className = `position-fixed bottom-0 end-0 p-3 style-toast`;
  toast.style.zIndex = "9999";
  
  const bgColor = type === "success" ? "bg-success" : "bg-info";
  
  toast.innerHTML = `
    <div class="toast show align-items-center text-white ${bgColor} border-0" role="alert">
      <div class="d-flex">
        <div class="toast-body font-mono">
          <i class="bi bi-check-circle-fill me-2"></i> ${message}
        </div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
      </div>
    </div>
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

document.addEventListener("DOMContentLoaded", () => {
  initStorage();
  updateAuthUI();
});