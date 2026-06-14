// ============================================================
//  Politécnico Nafoem — app.js
// ============================================================

// ─── Stat counter animation ──────────────────────────────────────────────────
function animateCounters() {
    document.querySelectorAll('.stat-counter').forEach(el => {
        const target   = parseInt(el.dataset.target, 10);
        const suffix   = el.dataset.suffix || '';
        const format   = el.dataset.format;
        const duration = 1800; // ms
        let start = null;

        const ease = t => 1 - Math.pow(1 - t, 3); // ease-out cubic

        const step = (timestamp) => {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / duration, 1);
            const value    = Math.round(ease(progress) * target);

            let display = format === 'thousands'
                ? value.toLocaleString('es-CO')
                : String(value);

            el.textContent = display + suffix;
            el.style.color = '';

            if (progress < 1) {
                el.dataset.animId = requestAnimationFrame(step);
            }
        };

        if (el.dataset.animId) cancelAnimationFrame(parseInt(el.dataset.animId, 10));
        el.dataset.animId = requestAnimationFrame(step);
    });
}

const programsData = {

    "recursos-humanos": {
        title: "Técnico Laboral por Competencias en Auxiliar de Recurso Humano y Riesgo Laboral",
        profile: ["Auxiliar de contratación", "Auxiliar personal", "Auxiliar recursos humanos", "Auxiliar relaciones laborales", "Asistentes administrativos"],
        requirements: ["Diligenciar el Formulario", "Dos fotos 3*4 fondo blanco", "Dos fotocopias del documento de identidad", "Fotocopia de certificado de (noveno) o ultimo grado realizado o fotocopia del acta de grado", "Asistir a la entrevista"],
        modules: ["Informática I", "Informática II", "Emprendimiento", "Técnicas de Estudio", "Servicio al Cliente", "Organización de Archivos", "Gestión de Residuos Solidos", "Implementación de Sistemas de Gestión I", "Implementación de Sistemas de Gestión II", "Higiene Industrial I", "Higiene Industrial II", "Nomina"],
        modulesTitle: "Módulos del Programa"
    },
    "turismo": {
        title: "Organización y Comercialización, Productos y Servicios Turísticos",
        profile: ["Agente de Viajes y turismo, amplia cobertura en las ofertas laborales.", "Asistentes administrativos con competencias específicas en turismo."],
        requirements: ["Diligenciar el Formulario", "Dos fotos 3*4 fondo blanco", "Dos fotocopias del documento de identidad", "Fotocopia de certificado de (noveno) o ultimo grado", "Asistir a la entrevista"],
        modules: ["Informática I", "Informática II", "Emprendimiento", "Técnicas de Estudio", "Venta de Productos y Servicios Turísticos", "Control de calidad en ventas", "Técnicas de Reserva", "Diseño de Paquetes Turísticos", "Fideliza tu viaje", "Competencias comunicativas", "Contexto social, Natural y civismo", "Matemáticas Básica"],
        modulesTitle: "Módulos del Programa"
    },
    "contable": {
        title: "Auxiliar Contable y Financiero",
        profile: ["Realiza actividades administrativas de archivo", "Control y elaboración de correspondencia", "Digitar y registrar transacciones contables", "Elaborar nómina y liquidación de seguridad social"],
        requirements: ["Diligenciar el Formulario", "Dos fotos 3*4 fondo blanco", "Dos fotocopias del documento de identidad", "Fotocopia de certificado de (noveno) o ultimo grado", "Asistir a la entrevista"],
        modules: ["Informática I", "Informática II", "Emprendimiento", "Recurso Financiero", "Informe Financiero I", "Informe Financiero II", "Costos de Operaciones", "Gestión Documental", "Recuperación de Cartera", "Técnicas de Estudio", "Procesos Contables y Financieros", "Nomina"],
        modulesTitle: "Módulos del Programa"
    },
    "administrativo": {
        title: "Auxiliar Administrativo",
        profile: ["Realiza actividades administrativas de archivo", "Control y elaboración de correspondencia", "Procesamiento y digitación de información", "Gestión de recursos monetarios"],
        requirements: ["Diligenciar el Formulario", "Dos fotos 3*4 fondo blanco", "Dos fotocopias del documento de identidad", "Fotocopia de certificado de (noveno) o ultimo grado", "Asistir a la entrevista"],
        modules: ["Informática I", "Informática II", "Emprendimiento", "Control de Recurso Monetario", "Informe Financiero I", "Informe Financiero II", "Procesamiento de Datos", "Gestión Documental", "Recurso Financiero", "Técnicas de Estudio", "Planeación de Reuniones", "Nomina"],
        modulesTitle: "Módulos del Programa"
    },
    "primera-infancia": {
        title: "Auxiliar de Educación para la Primera Infancia",
        profile: ["Prestar servicios de cuidado en centros infantiles", "Auxiliar docente en preescolar", "Tallerista de creatividad infantil", "Asistente en instituciones de educación preescolar"],
        requirements: ["Diligenciar el Formulario", "Dos fotos 3*4 fondo blanco", "Dos fotocopias del documento de identidad", "Fotocopia de certificado de (noveno) o ultimo grado", "Asistir a la entrevista"],
        modules: ["Informática I", "Informática II", "Emprendimiento", "Técnicas de Estudio", "Promoción derechos", "Promoción de la salud I", "Promoción Salud II", "Acompañamiento I", "Acompañamiento II", "Promoción de lectura y Escritura", "Cuidado infantil"],
        modulesTitle: "Módulos del Programa"
    },
    "ventas": {
        title: "Agente de Ventas",
        profile: ["Supervisores y empleados de servicio al cliente", "Supervisores de ventas", "Vendedores", "Mercaderistas e impulsadores"],
        requirements: ["Diligenciar el Formulario", "Dos fotos 3*4 fondo blanco", "Dos fotocopias del documento de identidad", "Fotocopia de certificado de (noveno) o ultimo grado", "Asistir a la entrevista"],
        modules: ["Informática I", "Informática II", "Emprendimiento", "Técnicas de Estudio", "Legislación Laboral", "Servicio al cliente", "Organización administrativa", "Prospección del cliente", "Costos de Operaciones", "Mercadeo", "Negociación de ventas", "Administrar clientes"],
        modulesTitle: "Módulos del Programa"
    },
    "judicial": {
        title: "Investigador Judicial",
        profile: ["Peritos judiciales", "Técnicos investigadores criminalísticas y judiciales", "Técnico investigador privado"],
        requirements: ["Diligenciar el Formulario", "Dos fotos 3*4 fondo blanco", "Dos fotocopias del documento de identidad", "Fotocopia de certificado de (noveno) o ultimo grado", "Asistir a la entrevista"],
        modules: ["Inducción a la institución", "Técnicas de estudio", "Tecnologías de la información I", "Tecnologías de la información II", "Inspección del lugar de los hechos I", "Inspección del lugar de los hechos II", "Registro de información", "Grafología y Documentología I", "Grafología y Documentología II", "Estructuración de los hechos", "Sustento de informe Parcial"],
        modulesTitle: "Módulos del Programa"
    },
    "logistica": {
        title: "Auxiliar de Logística en Centros de Distribución",
        profile: ["Auxiliar bodega", "Auxiliar de almacén", "Auxiliar de cargue y descargue", "Auxiliar de despacho", "Recepción de mercancía"],
        requirements: ["Diligenciar el Formulario", "Dos fotos 3*4 fondo blanco", "Dos fotocopias del documento de identidad", "Fotocopia de certificado de (noveno) o ultimo grado", "Asistir a la entrevista"],
        modules: ["Inducción", "Técnicas de Estudio", "Tecnologías de información", "Despacho de Mercancías I", "Despacho de Mercancías II", "Almacenamiento I", "Almacenamiento II", "Recepción de Mercancías I", "Recepción de Mercancías II", "Programación de rutas I", "Programación de rutas II", "Preparación de la carga"],
        modulesTitle: "Módulos del Programa"
    },
    "sistemas": {
        title: "Auxiliar en Sistemas Informáticos",
        profile: ["Atender requerimientos técnicos de usuarios", "Instalar, mantener y reparar equipos de cómputo", "Manejo de herramientas informáticas", "Desarrollo y planeación de proyectos de software"],
        requirements: ["Diligenciar el Formulario", "Dos fotos 3*4 fondo blanco", "Dos fotocopias del documento de identidad", "Fotocopia de certificado de (noveno) o ultimo grado", "Asistir a la entrevista"],
        modules: ["Herramientas ofimáticas I", "Herramientas ofimáticas II", "Emprendimiento", "Técnicas de estudio", "Procesamiento de datos", "Arquitectura y mantenimiento de equipos I", "Arquitectura y mantenimiento de equipos II", "Clasificación de información", "Corrección de fallas de hardware I", "Corrección de fallas de hardware II", "Planeación de proyectos de software I", "Planeación de proyectos de software II"],
        modulesTitle: "Módulos del Programa"
    },
    "ingles": {
        title: "Inglés",
        profile: ["Nivel A1 del M.C.E.R", "Nivel A2 del M.C.E.R", "Nivel B1 del M.C.E.R", "Nivel B2 del M.C.E.R"],
        requirements: ["Diligenciar el Formulario", "Dos fotos 3*4 fondo blanco", "Dos fotocopias del documento de identidad", "Fotocopia de certificado de (noveno) o ultimo grado", "Asistir a la entrevista"],
        modules: ["Habilidad oral", "Habilidad auditiva", "Habilidad escrita", "Habilidad lectora"],
        modulesTitle: "Habilidades que Construye"
    }
};

// ─── Helper: Open / Close any modal ────────────────────────────────────────────
function openAnyModal(modalEl, backdropEl, contentEl) {
    modalEl.classList.remove('hidden');
    setTimeout(() => {
        backdropEl.classList.remove('opacity-0');
        backdropEl.classList.add('opacity-100');
        contentEl.classList.remove('opacity-0', 'scale-95');
        contentEl.classList.add('opacity-100', 'scale-100');
    }, 10);
    document.body.style.overflow = 'hidden';
}

function closeAnyModal(modalEl, backdropEl, contentEl, cb) {
    backdropEl.classList.remove('opacity-100');
    backdropEl.classList.add('opacity-0');
    contentEl.classList.remove('opacity-100', 'scale-100');
    contentEl.classList.add('opacity-0', 'scale-95');
    setTimeout(() => {
        modalEl.classList.add('hidden');
        document.body.style.overflow = '';
        if (cb) cb();
    }, 300);
}

// ─── Send form data via mailto ──────────────────────────────────────────────────
function sendViaMailto(form, targetEmail, subject) {
    const data = new FormData(form);
    let body = '';
    data.forEach((val, key) => { body += `${key}: ${val}\n`; });
    const mailto = `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
}

document.addEventListener('DOMContentLoaded', () => {

    // ── 1. Mobile Menu Toggle ────────────────────────────────────────────────────
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileIcon = mobileBtn ? mobileBtn.querySelector('span') : null;

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.contains('hidden');
            mobileMenu.classList.toggle('hidden', !isHidden);
            if (mobileIcon) mobileIcon.textContent = isHidden ? 'close' : 'menu';
        });
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                if (mobileIcon) mobileIcon.textContent = 'menu';
            });
        });
    }

    // ── 2. Intersection Observer — fade-in-up & step animations ────────────────
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in-up').forEach(el => fadeObserver.observe(el));

    // Stats counter animation observer
    const statsSection = document.getElementById('hero-stats');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Reset counters to 0 to restart animation every time
                    document.querySelectorAll('.stat-counter').forEach(el => el.textContent = '0');
                    animateCounters();
                }
            });
        }, { threshold: 0.5 });
        statsObserver.observe(statsSection);
    }

    // Staggered admission steps
    const stepObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const step = entry.target;
            if (entry.isIntersecting) {
                const delay = parseInt(step.dataset.step || 0) * 180;
                step.dataset.timeoutId = setTimeout(() => {
                    step.classList.remove('opacity-0', '-translate-x-16');
                    step.classList.add('opacity-100', 'translate-x-0');
                }, delay);
            } else {
                if (step.dataset.timeoutId) {
                    clearTimeout(parseInt(step.dataset.timeoutId, 10));
                }
                step.classList.add('opacity-0', '-translate-x-16');
                step.classList.remove('opacity-100', 'translate-x-0');
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.admission-step').forEach(el => stepObserver.observe(el));

    // ── 3. Header shadow on scroll & parallax shapes ─────────────────────────────
    const header = document.querySelector('header');
    const parallaxShapes = document.querySelectorAll('.mix-blend-multiply');
    window.addEventListener('scroll', () => {
        if (header) header.classList.toggle('shadow-md', window.scrollY > 50);
        parallaxShapes.forEach((shape, i) => {
            shape.style.transform = `translateY(${window.scrollY * (i === 0 ? 0.3 : 0.5)}px)`;
        });
    });

    // ── 4. Program Modal ─────────────────────────────────────────────────────────
    const progModal    = document.getElementById('program-modal');
    const progBackdrop = document.getElementById('modal-backdrop');
    const progContent  = document.getElementById('modal-content');
    const progClose    = document.getElementById('modal-close');

    const openProgramModal = (programId) => {
        const data = programsData[programId];
        if (!data) return;
        document.getElementById('modal-title').textContent = data.title;
        document.getElementById('modal-profile').innerHTML = data.profile.map(i => `<li><i class="fa-solid fa-check text-primary-container/70 mr-2"></i>${i}</li>`).join('');
        document.getElementById('modal-requirements').innerHTML = data.requirements.map(i => `<li><i class="fa-solid fa-check text-primary-container/70 mr-2"></i>${i}</li>`).join('');
        document.getElementById('modal-modules-title').innerHTML = `<i class="fa-solid fa-book text-primary-container/70"></i> ${data.modulesTitle}`;
        document.getElementById('modal-modules').innerHTML = data.modules.map(i => `<li>${i}</li>`).join('');
        openAnyModal(progModal, progBackdrop, progContent);
    };

    document.querySelectorAll('.program-card').forEach(card => {
        card.addEventListener('click', () => openProgramModal(card.dataset.programId));
    });
    if (progClose) progClose.addEventListener('click', () => closeAnyModal(progModal, progBackdrop, progContent));
    if (progBackdrop) progBackdrop.addEventListener('click', () => closeAnyModal(progModal, progBackdrop, progContent));


    // ── 6. Contact Form ──────────────────────────────────────────────────────────
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const dept = contactForm.querySelector('[name="department"]').value;
            const target = dept || 'secretaria@politecniconafoem.edu.co';
            sendViaMailto(contactForm, target, 'Mensaje desde el sitio web — Politécnico Nafoem');
        });
    }

    // ── 7. Testimonial Carousel ──────────────────────────────────────────────────
    const track  = document.getElementById('testimonial-track');
    const dots   = document.querySelectorAll('.carousel-dot');
    const btnPrev = document.getElementById('carousel-prev');
    const btnNext = document.getElementById('carousel-next');
    let current = 0;
    const total = dots.length;

    const goTo = (idx) => {
        current = (idx + total) % total;
        track.style.transform = `translateX(-${current * 100}%)`;
        dots.forEach((d, i) => {
            d.classList.toggle('bg-secondary', i === current);
            d.classList.toggle('bg-gray-300', i !== current);
            d.classList.toggle('w-6', i === current);
            d.classList.toggle('w-3', i !== current);
        });
    };

    if (btnPrev) btnPrev.addEventListener('click', () => goTo(current - 1));
    if (btnNext) btnNext.addEventListener('click', () => goTo(current + 1));
    dots.forEach(d => d.addEventListener('click', () => goTo(parseInt(d.dataset.index))));

    // Auto-advance every 6 s
    if (total > 0) setInterval(() => goTo(current + 1), 6000);

    // Touch/swipe support
    if (track) {
        let startX = 0;
        track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
        track.addEventListener('touchend', e => {
            const diff = startX - e.changedTouches[0].clientX;
            if (Math.abs(diff) > 50) goTo(diff > 0 ? current + 1 : current - 1);
        });
    }
});
