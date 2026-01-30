/* script.js - búsqueda básica y resaltado */
const pagesIndex = [
  { title: "Inicio", url: "index.html", text: "Bienvenido a Good Player Aquí encontrarás mis videos de gameplays, links de juegos y mi historia en YouTube" },
  { title: "Videos", url: "videos.html", text: "Gameplays, videos, partidas y análisis" },
  { title: "Juegos", url: "juegos.html", text: "Links de juegos mi colección y descargas" },
  { title: "Sobre Mi", url: "info.html", text: "Mi historia, cómo empecé el canal y mis metas" },
];

function searchPages(query) {
  const q = query.toLowerCase();
  return pagesIndex.filter(p => (p.title + " " + p.text).toLowerCase().includes(q));
}

/* evento submit del formulario */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("searchForm");
  const input = document.getElementById("searchInput");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = input.value.trim();
      if (!q) return;
      const results = searchPages(q);
      if (results.length > 0) {
        // redirige a la primera página encontrada y pasa query para resaltar
        window.location.href = results[0].url + "?q=" + encodeURIComponent(q);
      } else {
        alert(`No se encontraron resultados para "${q}". Intenta otra palabra.`);
      }
    });
  }

  // si la página recibió ?q=xxx en la URL, resaltar términos
  highlightQueryFromURL();
});

/* resaltar texto en la página actual si viene ?q= */
function highlightQueryFromURL() {
  const params = new URLSearchParams(window.location.search);
  const q = params.get("q");
  if (!q) return;
  const safe = escapeRegExp(q);
  const re = new RegExp("(" + safe + ")", "ig");
  // establecer valor del input si existe
  const input = document.getElementById("searchInput");
  if (input) input.value = q;

  // elementos a buscar
  const elements = document.querySelectorAll("h1,h2,h3,p,li");
  elements.forEach(el => {
    // evita re-escribir si ya tiene marcas
    if (el.dataset.original === undefined) el.dataset.original = el.innerHTML;
    el.innerHTML = el.dataset.original.replace(re, '<mark class="search-hit">$1</mark>');
  });

  // desplazar hasta el primer resultado si existe
  const firstMark = document.querySelector("mark.search-hit");
  if (firstMark) firstMark.scrollIntoView({ behavior: "smooth", block: "center"});
}

function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
// FILTRO DE VIDEOS (incluye botón "Todos" y marcado activo)
document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".video-filters button");
  const videoCards = document.querySelectorAll(".video-card");

  function applyFilter(filter) {
    videoCards.forEach(card => {
      // muestra todos o solo los que tengan la clase del filtro
      if (filter === 'todos' || card.classList.contains(filter)) {
        card.style.display = ""; // valor por defecto (block)
      } else {
        card.style.display = "none";
      }
    });

    // actualizar apariencia y aria-pressed
    filterButtons.forEach(btn => {
      const isActive = btn.getAttribute("data-filter") === filter;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
  }

  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      applyFilter(btn.getAttribute("data-filter"));
    });
  });

  // Mostrar todos por defecto al cargar la página
  applyFilter('todos');
});

 // Reproductor de musica

function seleccionarMusica() {
  const input = document.getElementById("archivoMusica");
  if (input) input.click();
}

document.addEventListener("change", function (e) {
  if (e.target && e.target.id === "archivoMusica") {
    const archivo = e.target.files[0];
    if (!archivo) return;

    const audio = document.getElementById("musicaFondo");
    if (!audio) return;

    const url = URL.createObjectURL(archivo);
    audio.src = url;
    audio.volume = 0.5;
    audio.play();
  }
});

function toggleMusica() {
  const audio = document.getElementById("musicaFondo");
  if (!audio || !audio.src) {
    alert("Primero selecciona una música 🎵");
    return;
  }

  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
}

// ===== NOTIFICACIONES =====

// Activar
function activarNotificaciones() {
  localStorage.setItem("notificaciones", "on");
  agregarNotificacion("🔔 Notificaciones activadas");
  alert("Notificaciones activadas");
  actualizarCampana();
}

// Desactivar
function desactivarNotificaciones() {
  localStorage.setItem("notificaciones", "off");
  agregarNotificacion("🔕 Notificaciones desactivadas");
  alert("Notificaciones desactivadas");
  actualizarCampana();
}

// Guardar notificación
function agregarNotificacion(texto) {
  let lista = JSON.parse(localStorage.getItem("listaNotificaciones")) || [];
  const fecha = new Date().toLocaleString();
  lista.unshift(`${texto} (${fecha})`);
  localStorage.setItem("listaNotificaciones", JSON.stringify(lista));
  mostrarNotificaciones();
}

// Mostrar lista
function mostrarNotificaciones() {
  const ul = document.getElementById("listaNotificaciones");
  if (!ul) return;

  const lista = JSON.parse(localStorage.getItem("listaNotificaciones")) || [];
  ul.innerHTML = "";

  if (lista.length === 0) {
    ul.innerHTML = "<li>No hay notificaciones aún</li>";
    return;
  }

  lista.forEach(n => {
    const li = document.createElement("li");
    li.textContent = n;
    ul.appendChild(li);
  });
}

// Campana (index)
function actualizarCampana() {
  const estado = localStorage.getItem("notificaciones");
  const campana = document.getElementById("campana");
  if (!campana) return;

  if (estado === "off") {
    campana.textContent = "🔕";
    campana.classList.add("apagada");
  } else {
    campana.textContent = "🔔";
    campana.classList.remove("apagada");
  }
}

document.addEventListener("DOMContentLoaded", actualizarCampana);

// ===== PERFIL DEL USUARIO =====

function guardarPerfil() {
  const nombre = document.getElementById("nombreInput").value;
  const color = document.getElementById("colorInput").value;
  const avatarInput = document.getElementById("avatarInput");

  if (nombre) {
    localStorage.setItem("nombreJugador", nombre);
  }

  if (color) {
    localStorage.setItem("colorNombre", color);
  }

  if (avatarInput.files[0]) {
    const reader = new FileReader();
    reader.onload = function () {
      localStorage.setItem("avatarJugador", reader.result);
      alert("Perfil guardado correctamente");
    };
    reader.readAsDataURL(avatarInput.files[0]);
  } else {
    alert("Perfil guardado correctamente");
  }
}

// Cargar perfil en todas las páginas
function cargarPerfil() {
  const nombre = localStorage.getItem("nombreJugador");
  const color = localStorage.getItem("colorNombre");
  const avatar = localStorage.getItem("avatarJugador");

  const nombrePerfil = document.getElementById("nombrePerfil");
  const avatarPerfil = document.getElementById("avatarPerfil");

  if (nombrePerfil && nombre) {
    nombrePerfil.textContent = nombre;
    if (color) nombrePerfil.style.color = color;
  }

  if (avatarPerfil && avatar) {
    avatarPerfil.src = avatar;
  }
}

document.addEventListener("DOMContentLoaded", cargarPerfil);

// Rango del Jugador
function obtenerRangoImagen(nivel) {
  if (nivel >= 16) return "rangos/rango7.png";
  if (nivel >= 13) return "rangos/rango6.png";
  if (nivel >= 10) return "rangos/rango5.png";
  if (nivel >= 7) return "rangos/rango4.png";
  if (nivel >= 5) return "rangos/rango3.png";
  if (nivel >= 3) return "rangos/rango2.png";
  return "rangos/rango1.png";
}

function cargarNivel() {
  let nivel = parseInt(localStorage.getItem("nivelJugador")) || 1;
  let xp = parseInt(localStorage.getItem("xpJugador")) || 0;
  let xpNecesaria = nivel * 100;

  // Icono rango
  const rangoIcono = document.getElementById("rangoIcono");
  if (rangoIcono) {
    rangoIcono.src = obtenerRangoImagen(nivel);
    rangoIcono.title = `Nivel ${nivel}`;
  }

  // Barra XP (perfil completo)
  const barra = document.getElementById("xpProgreso");
  const texto = document.getElementById("xpTexto");

  if (barra) barra.style.width = `${(xp / xpNecesaria) * 100}%`;
  if (texto) texto.textContent = `XP ${xp} / ${xpNecesaria}`;
}

document.addEventListener("DOMContentLoaded", () => {
  cargarNivel();
});
