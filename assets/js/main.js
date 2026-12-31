/* =============================================
   IDDP Pan de Vida — JS principal (index.html)
   ============================================= */

      // CONFIGURA AQUÍ TU NÚMERO DE WHATSAPP (código de país + número, sin + ni espacios)
      const WHATSAPP_NUMBER = "51991315024";

      // Año
      document.getElementById("year").textContent = new Date().getFullYear();

      // Teléfono/WhatsApp dinámico
      const phoneLink = document.getElementById("phoneLink");
      const pretty =
        "+" +
        WHATSAPP_NUMBER.replace(/(\d{2})(\d{3})(\d{3})(\d{3})/, "$1 $2 $3 $4");
      phoneLink.href = "https://wa.me/" + WHATSAPP_NUMBER;
      phoneLink.textContent = pretty;

      // Menú móvil
      const menuBtn = document.getElementById("menuBtn");
      const mobileMenu = document.getElementById("mobileMenu");
      const menuIcon = document.getElementById("menuIcon");
      function setMenu(open) {
        menuBtn.setAttribute("aria-expanded", String(open));
        mobileMenu.classList.toggle("hidden", !open);
        menuIcon.innerHTML = open
          ? '<path stroke-linecap="round" d="M6 6l12 12M18 6 6 18"/>'
          : '<path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16"/>';
      }
      menuBtn.addEventListener("click", () =>
        setMenu(menuBtn.getAttribute("aria-expanded") !== "true"),
      );
      document
        .querySelectorAll(".mobile-link")
        .forEach((a) => a.addEventListener("click", () => setMenu(false)));

      // Sombra del header al hacer scroll
      const header = document.getElementById("site-header");
      const onScroll = () =>
        header.classList.toggle("shadow-md", window.scrollY > 10);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();

      // Reveal al hacer scroll
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (!prefersReduced && "IntersectionObserver" in window) {
        const io = new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => {
              if (e.isIntersecting) {
                e.target.classList.add("visible");
                io.unobserve(e.target);
              }
            });
          },
          { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
        );
        document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
      } else {
        document
          .querySelectorAll(".reveal")
          .forEach((el) => el.classList.add("visible"));
      }

      // Formulario -> WhatsApp
      document
        .getElementById("contactForm")
        .addEventListener("submit", function (e) {
          e.preventDefault();
          const nombre = document.getElementById("nombre").value.trim();
          const telefono = document.getElementById("telefono").value.trim();
          const motivo = document.getElementById("motivo").value;
          const mensaje = document.getElementById("mensaje").value.trim();
          const text =
            "Hola, bendiciones. Mi nombre es " +
            nombre +
            ".\n" +
            (telefono ? "Mi teléfono: " + telefono + "\n" : "") +
            "Motivo: " +
            motivo +
            "\n" +
            "Mensaje: " +
            mensaje;
          const url =
            "https://wa.me/" +
            WHATSAPP_NUMBER +
            "?text=" +
            encodeURIComponent(text);
          const note = document.getElementById("formNote");
          note.textContent = "Abriendo WhatsApp con tu mensaje...";
          note.classList.remove("hidden");
          window.open(url, "_blank", "noopener");
          this.reset();
        });

      // ====== DATOS: AVISOS Y ACTIVIDADES ======
      const DEFAULT_DATA = {
        avisos: [
          {
            id: "a1",
            tipo: "Evento",
            titulo: "Culto especial de aniversario",
            fecha: "2026-06-15",
            descripcion:
              "Acompáñanos a celebrar un año más de la fidelidad de Dios en nuestra iglesia. ¡Trae a tu familia!",
            destacado: true,
          },
          {
            id: "a2",
            tipo: "Aviso",
            titulo: "Escuela bíblica para niños",
            fecha: "2026-04-20",
            descripcion:
              "Inscripciones abiertas para la escuela bíblica dominical. Un espacio seguro y divertido para los más pequeños.",
            destacado: false,
          },
          {
            id: "a3",
            tipo: "Oración",
            titulo: "Cadena de oración de la semana",
            fecha: "2026-04-13",
            descripcion:
              "Nos unimos en oración por las familias de Manantay. Envíanos tu pedido de oración por WhatsApp.",
            destacado: false,
          },
        ],
        actividades: [
          {
            id: "g1",
            tipo: "foto",
            titulo: "Aniversario de la iglesia",
            fecha: "2025-06-01",
            src: "assets/images/aniv.jpg",
          },
          {
            id: "g2",
            tipo: "foto",
            titulo: "Celebración congregacional",
            fecha: "2025-06-01",
            src: "assets/images/aniv_1.jpg",
          },
          {
            id: "g3",
            tipo: "foto",
            titulo: "Aniversario 25",
            fecha: "2025-06-01",
            src: "assets/images/aniv2.jpg",
          },
          {
            id: "g4",
            tipo: "foto",
            titulo: "Alabanza y adoración",
            fecha: "2025-06-01",
            src: "assets/images/aniv3.jpg",
          },
          {
            id: "g5",
            tipo: "foto",
            titulo: "Reunión de la congregación",
            fecha: "2025-06-01",
            src: "assets/images/aniv4.jpg",
          },
          {
            id: "g6",
            tipo: "foto",
            titulo: "Familia en Cristo",
            fecha: "2025-06-01",
            src: "assets/images/aniv5.jpg",
          },
          {
            id: "g7",
            tipo: "foto",
            titulo: "Familia Pan de Vida",
            fecha: "2025-06-01",
            src: "assets/images/aniv6.jpg",
          },
          {
            id: "g8",
            tipo: "foto",
            titulo: "Celebración",
            fecha: "2025-06-01",
            src: "assets/images/aniv7.jpg",
          },
          {
            id: "g9",
            tipo: "foto",
            titulo: "Juntos en fe",
            fecha: "2025-06-01",
            src: "assets/images/aniv8.jpg",
          },
          {
            id: "g10",
            tipo: "foto",
            titulo: "Comunidad",
            fecha: "2025-06-01",
            src: "assets/images/aniv9.jpg",
          },
          {
            id: "g11",
            tipo: "foto",
            titulo: "Aniversario",
            fecha: "2025-06-01",
            src: "assets/images/aniv10.jpg",
          },
          {
            id: "n1",
            tipo: "foto",
            titulo: "Ministerio de niños",
            fecha: "2025-08-01",
            src: "assets/images/nin\u00f1os.jpg",
          },
          {
            id: "n2",
            tipo: "foto",
            titulo: "Ministerio de niños",
            fecha: "2025-08-01",
            src: "assets/images/ni\u00f13.jpg",
          },
          {
            id: "n3",
            tipo: "foto",
            titulo: "Ministerio de niños",
            fecha: "2025-08-01",
            src: "assets/images/ni\u00f14.jpg",
          },
          {
            id: "n4",
            tipo: "foto",
            titulo: "Ministerio de niños",
            fecha: "2025-08-01",
            src: "assets/images/no\u00f12.jpg",
          },
        ],
        cumpleanos: [
          { id: "c1", mes: 1, dia: 5, nombre: "David Mendoza" },
          { id: "c2", mes: 1, dia: 12, nombre: "Rosa Quispe" },
          { id: "c3", mes: 1, dia: 18, nombre: "Pedro Huamán" },
          { id: "c4", mes: 1, dia: 25, nombre: "Lucía Vargas" },
          { id: "c5", mes: 2, dia: 2, nombre: "Mateo Flores" },
          { id: "c6", mes: 2, dia: 14, nombre: "Elena Condori" },
          { id: "c7", mes: 2, dia: 20, nombre: "José Ramos" },
          { id: "c8", mes: 2, dia: 28, nombre: "Carmen Salazar" },
          { id: "c9", mes: 3, dia: 8, nombre: "Samuel Rojas" },
          { id: "c10", mes: 3, dia: 15, nombre: "Islabel Torres" },
          { id: "c11", mes: 3, dia: 22, nombre: "Andrés Medina" },
          { id: "c12", mes: 3, dia: 30, nombre: "Sofía Castillo" },
          { id: "c13", mes: 4, dia: 3, nombre: "Daniel Paredes" },
          { id: "c14", mes: 4, dia: 11, nombre: "Valeria Ríos" },
          { id: "c15", mes: 4, dia: 19, nombre: "Gabriel Chávez" },
          { id: "c16", mes: 4, dia: 27, nombre: "Camila Ortega" },
          { id: "c17", mes: 5, dia: 6, nombre: "Lucas Silva" },
          { id: "c18", mes: 5, dia: 14, nombre: "Victoria Morales" },
          { id: "c19", mes: 5, dia: 21, nombre: "Nicolás Guerrero" },
          { id: "c20", mes: 5, dia: 29, nombre: "Mariana Vega" },
          { id: "c21", mes: 6, dia: 1, nombre: "Sebastián Cruz" },
          { id: "c22", mes: 6, dia: 10, nombre: "Renata Delgado" },
          { id: "c23", mes: 6, dia: 17, nombre: "Leonardo Herrera" },
          { id: "c24", mes: 6, dia: 24, nombre: "Valentina Núñez" },
          { id: "c25", mes: 7, dia: 4, nombre: "Alejandro Acosta" },
          { id: "c26", mes: 7, dia: 13, nombre: "Antonella Pineda" },
          { id: "c27", mes: 7, dia: 20, nombre: "Diego Molina" },
          { id: "c28", mes: 7, dia: 27, nombre: "Isabella Soto" },
          { id: "c29", mes: 8, dia: 7, nombre: "Martín Cabrera" },
          { id: "c30", mes: 8, dia: 16, nombre: "Emilia Aguilar" },
          { id: "c31", mes: 8, dia: 23, nombre: "Tomás Espinoza" },
          { id: "c32", mes: 8, dia: 31, nombre: "Paula Mendoza" },
          { id: "c33", mes: 9, dia: 5, nombre: "Felipe Contreras" },
          { id: "c34", mes: 9, dia: 12, nombre: "Natalia Farfán" },
          { id: "c35", mes: 9, dia: 19, nombre: "Ignacio Bravo" },
          { id: "c36", mes: 9, dia: 26, nombre: "Juliana Rojas" },
          { id: "c37", mes: 10, dia: 9, nombre: "Ricardo Villanueva" },
          { id: "c38", mes: 10, dia: 18, nombre: "Daniela Montoya" },
          { id: "c39", mes: 10, dia: 25, nombre: "Fernando Ocampo" },
          { id: "c40", mes: 10, dia: 30, nombre: "Gabriela Paz" },
          { id: "c41", mes: 11, dia: 2, nombre: "Mauricio León" },
          { id: "c42", mes: 11, dia: 11, nombre: "Andrea Guzmán" },
          { id: "c43", mes: 11, dia: 19, nombre: "Víctor Campos" },
          { id: "c44", mes: 11, dia: 28, nombre: "Beatriz Sandoval" },
          { id: "c45", mes: 12, dia: 6, nombre: "Raúl Fuentes" },
          { id: "c46", mes: 12, dia: 15, nombre: "Claudia Mejía" },
          { id: "c47", mes: 12, dia: 22, nombre: "Héctor Navarro" },
          { id: "c48", mes: 12, dia: 31, nombre: "Patricia Rubio" },
        ],
        semanario: {
          semana: "Semana actual",
          nota: "Las responsabilidades se actualizan cada semana desde el panel de administración.",
          cultos: [
            {
              id: "v1",
              dia: "Martes",
              hora: "7:30 PM",
              nombre: "Culto de oración",
              dirigir: "Por asignar",
              predicar: "Por asignar",
              detalle: "",
            },
            {
              id: "v2",
              dia: "Jueves",
              hora: "7:30 PM",
              nombre: "Culto familiar",
              dirigir: "Por asignar",
              predicar: "Por asignar",
              detalle: "",
            },
            {
              id: "v3",
              dia: "Sábado",
              hora: "7:30 PM",
              nombre: "Culto de juvenil",
              dirigir: "Por asignar",
              predicar: "Por asignar",
              detalle: "",
            },
            {
              id: "v4",
              dia: "Domingo",
              hora: "7:30 PM",
              nombre: "Culto familiar y evangelístico",
              dirigir: "Por asignar",
              predicar: "Por asignar",
              detalle: "",
            },
            {
              id: "v5",
              dia: "Según se convoque",
              hora: "7:30 PM",
              nombre: "Ayunos y vigilias",
              dirigir: "Por asignar",
              predicar: "Por asignar",
              detalle: "Se programan según la agenda de la iglesia",
            },
          ],
          roles: [
            {
              id: "r1",
              cargo: "Escuela dominical",
              personas: "Por asignar",
              detalle: "Clases de niños, jóvenes y adultos · Domingos 9:00 AM",
            },
            {
              id: "r4",
              cargo: "Alabanza y adoración",
              personas: "Por asignar",
              detalle: "Equipo de alabanza",
            },
            {
              id: "r5",
              cargo: "Oración",
              personas: "Por asignar",
              detalle: "Intercesión por la congregación",
            },
          ],
          limpieza: [
            {
              id: "l1",
              dia: "Lunes",
              personas: "Por asignar",
              detalle: "Santuario y escaleras",
            },
            {
              id: "l2",
              dia: "Martes",
              personas: "Por asignar",
              detalle: "Salones de la escuela dominical",
            },
            {
              id: "l3",
              dia: "Miércoles",
              personas: "Por asignar",
              detalle: "Santuario y baños",
            },
            {
              id: "l4",
              dia: "Jueves",
              personas: "Por asignar",
              detalle: "Patios y entradas",
            },
            {
              id: "l5",
              dia: "Viernes",
              personas: "Por asignar",
              detalle: "Preparación para el culto",
            },
            {
              id: "l6",
              dia: "Sábado",
              personas: "Por asignar",
              detalle: "Arreglo final del santuario",
            },
          ],
        },
      };

      const STORAGE_KEY = "pdv_datos";
      function imageSrc(src) {
        const s = String(src || "").trim();
        if (!s || /^(https?:|data:|\/|assets\/)/i.test(s)) return s;
        return "assets/images/" + s;
      }
      function normalizeActividades(items) {
        (items || []).forEach((a) => {
          if (a.tipo !== "video") a.src = imageSrc(a.src);
        });
      }
      async function loadData() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (raw) {
            const obj = JSON.parse(raw);
            if (
              obj &&
              Array.isArray(obj.avisos) &&
              Array.isArray(obj.actividades)
            ) {
              if (!Array.isArray(obj.cumpleanos))
                obj.cumpleanos = JSON.parse(
                  JSON.stringify(DEFAULT_DATA.cumpleanos),
                );
              if (!obj.semanario)
                obj.semanario = JSON.parse(
                  JSON.stringify(DEFAULT_DATA.semanario),
                );
              if (!Array.isArray(obj.semanario.cultos))
                obj.semanario.cultos = JSON.parse(
                  JSON.stringify(DEFAULT_DATA.semanario.cultos),
                );
              obj.semanario.cultos.forEach((c) => {
                if (!c.hora) c.hora = "7:30 PM";
              });
              normalizeActividades(obj.actividades);
              return obj;
            }
          }
        } catch (e) {}
        // Si no hay localStorage o no es válido, intenta cargar desde el servidor
        try {
          const res = await fetch("assets/data/datos.json", { cache: "no-store" });
          if (res.ok) {
            const data = await res.json();
            if (
              Array.isArray(data.cumpleanos)
            ) {
              return data;
            }
          }
        } catch (e) {}
        // Último recurso: datos por defecto
        return DEFAULT_DATA;
      }
      function escapeHtml(s) {
        return String(s || "").replace(
          /[&<>"']/g,
          (m) =>
            ({
              "&": "&amp;",
              "<": "&lt;",
              ">": "&gt;",
              '"': "&quot;",
              "'": "&#39;",
            })[m],
        );
      }
      function fmtDate(iso) {
        if (!iso) return "";
        const d = new Date(iso + "T00:00:00");
        return isNaN(d)
          ? iso
          : d.toLocaleDateString("es-PE", {
              day: "numeric",
              month: "long",
              year: "numeric",
            });
      }
      function tipoBadge(tipo) {
        const t = String(tipo || "Aviso");
        const styles = {
          Evento: "bg-brand-50 text-brand-900",
          Aviso: "bg-gold-100 text-brand-900",
          Oración: "bg-brand-100 text-brand-900",
          Urgente: "bg-red-100 text-red-800",
        };
        return `<span class="inline-block px-2.5 py-1 rounded-full text-xs font-bold ${styles[t] || styles.Aviso}">${escapeHtml(t)}</span>`;
      }
      function renderAvisos(data) {
        const grid = document.getElementById("avisosGrid");
        const empty = document.getElementById("avisosEmpty");
        const items = (data.avisos || [])
          .slice()
          .sort((a, b) => (b.fecha || "").localeCompare(a.fecha || ""));
        if (!items.length) {
          grid.innerHTML = "";
          empty.classList.remove("hidden");
          return;
        }
        empty.classList.add("hidden");
        grid.innerHTML = items
          .map(
            (a) => `
        <article class="notice-card bg-white border border-slate-200 rounded-2xl p-6 flex flex-col ${a.destacado ? "ring-2 ring-gold-300/70" : ""}">
          <div class="flex items-center gap-2 flex-wrap mb-3">
            ${tipoBadge(a.tipo)}
            ${a.destacado ? '<span class="px-2.5 py-1 rounded-full bg-gold-100 text-brand-900 text-xs font-bold">Destacado</span>' : ""}
            <span class="text-xs text-slate-500">${fmtDate(a.fecha)}</span>
          </div>
          <h3 class="font-serif text-xl font-bold text-brand-900 leading-snug">${escapeHtml(a.titulo)}</h3>
          <p class="text-slate-600 text-sm mt-2 leading-relaxed flex-1">${escapeHtml(a.descripcion)}</p>
        </article>`,
          )
          .join("");
      }

      const ORDEN_DIAS = [
        "Lunes",
        "Martes",
        "Miércoles",
        "Jueves",
        "Viernes",
        "Sábado",
        "Domingo",
      ];
      function renderSemanario(data) {
        const sem = data.semanario || {};
        document.getElementById("semanaLabel").textContent =
          sem.semana || "Semana actual";
        document.getElementById("semanarioNota").textContent = sem.nota || "";
        const cultos = Array.isArray(sem.cultos) ? sem.cultos : [];
        document.getElementById("semanarioCultos").innerHTML = cultos.length
          ? cultos
              .map(
                (c) => `
        <article class="sem-role bg-white/10 border border-white/15 border-t-2 border-t-gold-400 rounded-2xl p-5">
          <div class="flex items-center gap-2 flex-wrap mb-2">
            <span class="px-2.5 py-1 rounded-full bg-gold-400 text-brand-950 text-xs font-bold uppercase tracking-wider">${escapeHtml(c.dia)}</span>
            ${c.hora ? `<span class="px-2.5 py-1 rounded-full bg-white/10 border border-white/20 text-gold-400 text-xs font-bold">${escapeHtml(c.hora)}</span>` : ""}
          </div>
          <h4 class="font-serif text-lg font-bold text-white">${escapeHtml(c.nombre)}</h4>
          <div class="mt-4 space-y-2 text-sm">
            <p class="flex items-baseline gap-2"><span class="text-gold-400 font-semibold min-w-[4.5rem]">Dirige:</span><span class="text-white font-semibold">${escapeHtml(c.dirigir || "Por asignar")}</span></p>
            <p class="flex items-baseline gap-2"><span class="text-gold-400 font-semibold min-w-[4.5rem]">Predica:</span><span class="text-white font-semibold">${escapeHtml(c.predicar || "Por asignar")}</span></p>
          </div>
          ${c.detalle ? `<p class="text-xs text-blue-100/70 mt-3 leading-snug">${escapeHtml(c.detalle)}</p>` : ""}
        </article>`,
              )
              .join("")
          : '<p class="text-blue-200/70 text-sm">Sin cultos registrados.</p>';
        const roles = Array.isArray(sem.roles) ? sem.roles : [];
        document.getElementById("semanarioRoles").innerHTML = roles.length
          ? roles
              .map(
                (r) => `
        <article class="sem-role bg-white/10 border border-white/15 rounded-2xl p-5">
          <p class="text-gold-400 text-xs font-bold uppercase tracking-[.14em]">${escapeHtml(r.cargo)}</p>
          <p class="font-serif text-xl font-bold text-white mt-2">${escapeHtml(r.personas)}</p>
          ${r.detalle ? `<p class="text-sm text-blue-100/75 mt-2 leading-snug">${escapeHtml(r.detalle)}</p>` : ""}
        </article>`,
              )
              .join("")
          : '<p class="text-blue-200/70 text-sm">Sin responsabilidades registradas.</p>';
        const limp = (Array.isArray(sem.limpieza) ? sem.limpieza : [])
          .slice()
          .sort(
            (a, b) => ORDEN_DIAS.indexOf(a.dia) - ORDEN_DIAS.indexOf(b.dia),
          );
        document.getElementById("semanarioLimpieza").innerHTML = limp.length
          ? limp
              .map(
                (l) => `
        <article class="sem-day bg-white/10 border border-white/15 rounded-xl px-5 py-4 flex items-center gap-4">
          <div class="min-w-[6.5rem]">
            <p class="font-serif text-lg font-bold text-gold-400">${escapeHtml(l.dia)}</p>
          </div>
          <div class="flex-1 min-w-0">
            <p class="font-semibold text-white">${escapeHtml(l.personas)}</p>
            ${l.detalle ? `<p class="text-xs text-blue-100/75 mt-0.5">${escapeHtml(l.detalle)}</p>` : ""}
          </div>
        </article>`,
              )
              .join("")
          : '<p class="text-blue-200/70 text-sm">Sin limpieza asignada.</p>';
      }

      const MESES = [
        "Enero",
        "Febrero",
        "Marzo",
        "Abril",
        "Mayo",
        "Junio",
        "Julio",
        "Agosto",
        "Septiembre",
        "Octubre",
        "Noviembre",
        "Diciembre",
      ];
      function renderCumpleanos(data) {
        const grid = document.getElementById("cumpleanosGrid");
        const list = Array.isArray(data.cumpleanos) ? data.cumpleanos : [];
        grid.innerHTML = MESES.map((mes, i) => {
          const items = list
            .filter((c) => Number(c.mes) === i + 1)
            .sort(
              (a, b) =>
                Number(a.dia) - Number(b.dia) ||
                String(a.nombre).localeCompare(String(b.nombre)),
            );
          return `<div>
          <h4 class="bd-month">${mes}</h4>
          ${items.length ? items.map((c) => `<div class="bd-row"><span class="bd-day">${String(c.dia).padStart(2, "0")}</span><span>${escapeHtml(c.nombre)}</span></div>`).join("") : '<p class="text-xs text-slate-400 py-2">Sin cumpleaños registrados</p>'}
        </div>`;
        }).join("");
      }

      let galleryItems = [];
      let galleryFiltered = [];
      let currentLightbox = 0;
      function renderGaleria(data) {
        galleryItems = (data.actividades || [])
          .slice()
          .sort((a, b) => (b.fecha || "").localeCompare(a.fecha || ""));
        applyFilter("todos");
      }
      function applyFilter(filter) {
        document.querySelectorAll(".filter-btn").forEach((b) => {
          const active = b.dataset.filter === filter;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        galleryFiltered =
          filter === "todos"
            ? galleryItems
            : galleryItems.filter((i) => i.tipo === filter);
        const grid = document.getElementById("galeriaGrid");
        const empty = document.getElementById("galeriaEmpty");
        if (!galleryFiltered.length) {
          grid.innerHTML = "";
          empty.classList.remove("hidden");
          return;
        }
        empty.classList.add("hidden");
        grid.innerHTML = galleryFiltered
          .map((item, idx) => {
            const isVideo = item.tipo === "video";
            const thumb = isVideo ? videoThumb(item.src) : imageSrc(item.src);
            const safeTitle = escapeHtml(item.titulo || "Actividad");
            const safeDate = fmtDate(item.fecha);
            const media = isVideo
              ? `<div class="relative aspect-video bg-slate-900">
               ${thumb ? `<img src="${escapeHtml(thumb)}" alt="${safeTitle}" class="img-cover absolute inset-0" loading="lazy" decoding="async">` : `<div class="absolute inset-0 flex items-center justify-center text-white/60"><svg width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path d="m8 5 11 7-11 7V5Z"/></svg></div>`}
               <div class="absolute inset-0 flex items-center justify-center"><span class="w-14 h-14 rounded-full bg-white/90 text-brand-900 flex items-center justify-center shadow-lg"><svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="m8 5 11 7-11 7V5Z"/></svg></span></div>
             </div>`
              : `<img src="${escapeHtml(imageSrc(item.src))}" alt="${safeTitle}" class="w-full h-auto block" loading="lazy" decoding="async">`;
            return `
        <button class="gallery-item block w-full text-left relative group" data-gindex="${idx}" aria-label="Ver: ${safeTitle}">
          ${media}
          <div class="g-overlay absolute inset-0 bg-gradient-to-t from-brand-950/75 via-brand-950/10 to-transparent flex items-end p-4">
            <div class="text-white">
              <p class="font-semibold text-sm leading-snug">${safeTitle}</p>
              <p class="text-xs text-blue-100/90 mt-1">${safeDate}</p>
            </div>
          </div>
        </button>`;
          })
          .join("");
        grid
          .querySelectorAll("[data-gindex]")
          .forEach((btn) =>
            btn.addEventListener("click", () =>
              openLightbox(Number(btn.dataset.gindex)),
            ),
          );
      }
      function videoThumb(url) {
        const yt = (url || "").match(
          /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/,
        );
        if (yt) return "https://img.youtube.com/vi/" + yt[1] + "/hqdefault.jpg";
        return "";
      }
      function videoEmbed(url) {
        const yt = (url || "").match(
          /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/,
        );
        if (yt)
          return "https://www.youtube.com/embed/" + yt[1] + "?autoplay=1&rel=0";
        const vimeo = (url || "").match(/vimeo\.com\/(\d+)/);
        if (vimeo)
          return "https://player.vimeo.com/video/" + vimeo[1] + "?autoplay=1";
        return "";
      }
      function openLightbox(index) {
        currentLightbox = index;
        const item = galleryFiltered[index];
        if (!item) return;
        const lb = document.getElementById("lightbox");
        const media = document.getElementById("lightboxMedia");
        const cap = document.getElementById("lightboxCaption");
        if (item.tipo === "video") {
          const embed = videoEmbed(item.src);
          media.innerHTML = embed
            ? `<iframe src="${embed}" class="w-[min(100vw-4rem,1000px)] aspect-video" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="${escapeHtml(item.titulo || "Video")}"></iframe>`
            : `<video src="${escapeHtml(item.src)}" controls autoplay class="max-h-[82vh] max-w-full rounded-xl"></video>`;
        } else {
          media.innerHTML = `<img src="${escapeHtml(imageSrc(item.src))}" alt="${escapeHtml(item.titulo || "Foto")}" class="max-h-[82vh] max-w-full rounded-xl">`;
        }
        cap.textContent =
          (item.titulo || "") + (item.fecha ? " · " + fmtDate(item.fecha) : "");
        lb.classList.remove("hidden");
        lb.classList.add("open");
        lb.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
      }
      function closeLightbox() {
        const lb = document.getElementById("lightbox");
        lb.classList.remove("open");
        lb.classList.add("hidden");
        lb.setAttribute("aria-hidden", "true");
        document.getElementById("lightboxMedia").innerHTML = "";
        document.body.style.overflow = "";
      }
      function navLightbox(dir) {
        if (!galleryFiltered.length) return;
        currentLightbox =
          (currentLightbox + dir + galleryFiltered.length) %
          galleryFiltered.length;
        openLightbox(currentLightbox);
      }
      document
        .getElementById("lightboxClose")
        .addEventListener("click", closeLightbox);
      document
        .getElementById("lightboxPrev")
        .addEventListener("click", () => navLightbox(-1));
      document
        .getElementById("lightboxNext")
        .addEventListener("click", () => navLightbox(1));
      document.getElementById("lightbox").addEventListener("click", (e) => {
        if (e.target.id === "lightbox") closeLightbox();
      });
      document.addEventListener("keydown", (e) => {
        const lb = document.getElementById("lightbox");
        if (!lb.classList.contains("open")) return;
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") navLightbox(-1);
        if (e.key === "ArrowRight") navLightbox(1);
      });
      document
        .querySelectorAll(".filter-btn")
        .forEach((btn) =>
          btn.addEventListener("click", () => applyFilter(btn.dataset.filter)),
        );

async function initData() {
        let data = await loadData();
        if (!data) {
          try {
            const res = await fetch("assets/data/datos.json", { cache: "no-store" });
            if (res.ok) data = await res.json();
          } catch (e) {}
        }
        if (!data) data = DEFAULT_DATA;
        if (!Array.isArray(data.cumpleanos))
          data.cumpleanos = JSON.parse(JSON.stringify(DEFAULT_DATA.cumpleanos));
        if (!data.semanario)
          data.semanario = JSON.parse(JSON.stringify(DEFAULT_DATA.semanario));
        if (!Array.isArray(data.semanario.cultos))
          data.semanario.cultos = JSON.parse(
            JSON.stringify(DEFAULT_DATA.semanario.cultos),
          );
        data.semanario.cultos.forEach((c) => {
          if (!c.hora) c.hora = "7:30 PM";
        });
        normalizeActividades(data.actividades);
        renderAvisos(data);
        renderGaleria(data);
        renderCumpleanos(data);
        renderSemanario(data);
      }
      initData();
    

