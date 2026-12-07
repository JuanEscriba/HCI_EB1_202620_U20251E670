/* =========================================================
   CONECTA EMPLEO - Interactividad y simulaciones de IA
   Cubre las 3 vistas:
   1. index.html (Estudiantes y recién egresados - Móvil)
   2. profesionales.html (Profesionales con experiencia - Desktop)
   3. accesible.html (Reconversión y accesibilidad - Desktop)
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initPantalla1();
  initPantalla2();
  initPantalla3();
});

/* ---------------------------------------------------------
   PANTALLA 1: ESTUDIANTES Y RECIÉN EGRESADOS (MÓVIL)
   --------------------------------------------------------- */
function initPantalla1() {
  const btnNotif = document.getElementById("btnNotif");
  const notifDrawer = document.getElementById("notifDrawer");
  const notifCount = document.getElementById("notifCount");

  if (btnNotif && notifDrawer) {
    btnNotif.addEventListener("click", () => {
      notifDrawer.classList.toggle("hidden");
      if (!notifDrawer.classList.contains("hidden") && notifCount) {
        notifCount.textContent = "0";
      }
    });
  }

  // Simulación de micrófono (IA Copiloto de Ruta)
  const btnMicP1 = document.getElementById("btnMicP1");
  const vozFeedbackP1 = document.getElementById("vozFeedbackP1");

  if (btnMicP1 && vozFeedbackP1) {
    btnMicP1.addEventListener("click", () => {
      const activo = btnMicP1.classList.toggle("listening");
      vozFeedbackP1.classList.toggle("hidden", !activo);
    });
  }

  // Botones "Ver cursos" y "Editar metas"
  const btnVerCursos = document.getElementById("btnVerCursos");
  const btnEditarMetas = document.getElementById("btnEditarMetas");
  const panelCursos = document.getElementById("panelCursos");
  const panelMetas = document.getElementById("panelMetas");

  if (btnVerCursos && panelCursos) {
    btnVerCursos.addEventListener("click", () => {
      panelCursos.classList.toggle("hidden");
      if (panelMetas) panelMetas.classList.add("hidden");
    });
  }

  if (btnEditarMetas && panelMetas) {
    btnEditarMetas.addEventListener("click", () => {
      panelMetas.classList.toggle("hidden");
      if (panelCursos) panelCursos.classList.add("hidden");
    });
  }

  // Control del usuario: actualizar meta profesional
  const btnGuardarMeta = document.getElementById("btnGuardarMeta");
  const selectMeta = document.getElementById("selectMeta");
  const iaBrechaTexto = document.getElementById("iaBrechaTexto");
  const tituloVacante = document.getElementById("tituloVacante");

  const metasConfig = {
    ux: {
      brecha: "Faltan 2 habilidades: <strong>SQL</strong> y <strong>Power BI</strong>",
      vacante: "Practicante UX/UI"
    },
    dev: {
      brecha: "Faltan 2 habilidades: <strong>Git</strong> y <strong>APIs REST</strong>",
      vacante: "Desarrollador Web Jr."
    },
    data: {
      brecha: "Faltan 2 habilidades: <strong>Python</strong> y <strong>Estadística</strong>",
      vacante: "Analista de Datos Jr."
    }
  };

  if (btnGuardarMeta && selectMeta && iaBrechaTexto) {
    btnGuardarMeta.addEventListener("click", () => {
      const seleccion = metasConfig[selectMeta.value];
      if (seleccion) {
        iaBrechaTexto.innerHTML = seleccion.brecha;
        if (tituloVacante) tituloVacante.textContent = seleccion.vacante;
        if (panelMetas) panelMetas.classList.add("hidden");
      }
    });
  }

  // Postulación en 1 clic (Prevención de duplicados + Confirmación #402)
  const btnPostular1Clic = document.getElementById("btnPostular1Clic");
  const bannerConfirmacion = document.getElementById("bannerConfirmacion");

  if (btnPostular1Clic && bannerConfirmacion) {
    btnPostular1Clic.addEventListener("click", () => {
      btnPostular1Clic.disabled = true;
      btnPostular1Clic.textContent = "✓ Postulación enviada";
      bannerConfirmacion.classList.remove("hidden");
    });
  }

  // Navegación inferior móvil (4 pestañas)
  const navItems = document.querySelectorAll(".bottom-nav__item");
  const tabStatusP1 = document.getElementById("tabStatusP1");

  if (navItems.length > 0 && tabStatusP1) {
    const mensajesTab = {
      Inicio: "",
      "Mi Ruta": "🗺️ Estás viendo tu ruta sugerida: 2 cursos activos para completar tu perfil.",
      Guardados: "🔖 Tienes 1 vacante guardada próxima a vencer (Practicante UX/UI · 2 días).",
      Perfil: "👤 Perfil académico precargado al 92%. Autocompletado listo para postular en 1 clic."
    };

    navItems.forEach((item) => {
      item.addEventListener("click", () => {
        navItems.forEach((btn) => btn.classList.remove("active"));
        item.classList.add("active");
        const tab = item.dataset.tab;
        if (tab === "Inicio") {
          tabStatusP1.classList.add("hidden");
        } else {
          tabStatusP1.textContent = mensajesTab[tab] || "";
          tabStatusP1.classList.remove("hidden");
        }
      });
    });
  }
}

/* ---------------------------------------------------------
   PANTALLA 2: PROFESIONALES CON EXPERIENCIA (DESKTOP)
   --------------------------------------------------------- */
function initPantalla2() {
  // Pestañas superiores del panel profesional
  const proTabs = document.querySelectorAll(".sub-tab");
  if (proTabs.length > 0) {
    proTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        proTabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");

        const targetMap = {
          empleos: "cardOferta1",
          comparador: "seccionComparador",
          postulaciones: "panelDerechoPro",
          privacidad: "tituloPrivacidad"
        };
        const targetEl = document.getElementById(targetMap[tab.dataset.proTab]);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    });
  }

  // Filtros interactivos de Salario y Ubicación + Control de IA
  const rangeSalario = document.getElementById("rangeSalario");
  const valSalario = document.getElementById("valSalario");
  const rangeUbicacion = document.getElementById("rangeUbicacion");
  const valUbicacion = document.getElementById("valUbicacion");
  const toggleIA = document.getElementById("toggleIA");
  const iaStatusNote = document.getElementById("iaStatusNote");
  const badgeMatch1 = document.getElementById("badgeMatch1");
  const badgeMatch2 = document.getElementById("badgeMatch2");

  function actualizarEstadoIA() {
    if (!toggleIA || !badgeMatch1 || !badgeMatch2) return;

    const salario = rangeSalario ? Number(rangeSalario.value) : 6500;
    const ubicacion = rangeUbicacion ? Number(rangeUbicacion.value) : 15;

    if (valSalario) valSalario.textContent = `S/ ${salario.toLocaleString("es-PE")}`;
    if (valUbicacion) valUbicacion.textContent = `${ubicacion} km`;

    if (toggleIA.checked) {
      // Simulación de recálculo de afinidad según filtros
      let afinidad = 94;
      if (salario > 9500) afinidad = 82;
      else if (salario < 5500) afinidad = 97;
      if (ubicacion < 10) afinidad -= 3;

      badgeMatch1.className = "status-ok";
      badgeMatch1.textContent = `✓ ${afinidad}% Compatible - Cumples requisitos`;
      badgeMatch2.className = "status-warn";
      badgeMatch2.textContent = "⚠ Falta requisito indispensable";

      if (iaStatusNote) {
        iaStatusNote.textContent = "Ordenando por afinidad con tu CV y verificando requisitos obligatorios.";
      }
    } else {
      badgeMatch1.className = "badge-ia";
      badgeMatch1.textContent = "Listado cronológico (IA pausada)";
      badgeMatch2.className = "badge-ia";
      badgeMatch2.textContent = "Verificación automática pausada";

      if (iaStatusNote) {
        iaStatusNote.textContent = "IA desactivada por el usuario. Mostrando ofertas sin filtrado inteligente.";
      }
    }
  }

  if (rangeSalario) rangeSalario.addEventListener("input", actualizarEstadoIA);
  if (rangeUbicacion) rangeUbicacion.addEventListener("input", actualizarEstadoIA);
  if (toggleIA) toggleIA.addEventListener("change", actualizarEstadoIA);

  // Casillas "Comparar" conectadas a la tabla Comparador
  const compareChecks = document.querySelectorAll(".compare-checkbox");
  const compareCount = document.getElementById("compareCount");
  const tablaComparador = document.getElementById("tablaComparador");
  const comparadorEmptyMsg = document.getElementById("comparadorEmptyMsg");

  function actualizarComparador() {
    if (!tablaComparador) return;
    let activos = 0;

    compareChecks.forEach((chk) => {
      const offerKey = chk.dataset.offer;
      const celdas = tablaComparador.querySelectorAll(`[data-col="${offerKey}"]`);
      celdas.forEach((celda) => {
        celda.classList.toggle("hidden", !chk.checked);
      });
      if (chk.checked) activos++;
    });

    if (compareCount) compareCount.textContent = String(activos);
    tablaComparador.classList.toggle("hidden", activos === 0);
    if (comparadorEmptyMsg) {
      comparadorEmptyMsg.classList.toggle("hidden", activos > 0);
    }
  }

  compareChecks.forEach((chk) => chk.addEventListener("change", actualizarComparador));

  // Botón Postular (actualiza estado en panel derecho)
  const btnPostularPro = document.getElementById("btnPostularPro");
  const msgPostularPro = document.getElementById("msgPostularPro");
  const timelineEstado = document.getElementById("timelineEstado");

  if (btnPostularPro) {
    btnPostularPro.addEventListener("click", () => {
      btnPostularPro.disabled = true;
      btnPostularPro.textContent = "✓ Postulado";
      if (msgPostularPro) msgPostularPro.classList.remove("hidden");
      if (timelineEstado) {
        const pasos = timelineEstado.querySelectorAll("li");
        if (pasos[0]) pasos[0].className = "done";
        if (pasos[1]) pasos[1].className = "done";
        if (pasos[2]) {
          pasos[2].className = "current";
          pasos[2].innerHTML = 'Entrevista <small style="display:block; font-weight:400; color:var(--color-texto-suave);">Confirmación recibida · Próxima fecha</small>';
        }
      }
    });
  }

  // Interruptores de Privacidad de CV
  const privVerificadas = document.getElementById("privVerificadas");
  const privOcultarDatos = document.getElementById("privOcultarDatos");
  const privFeedback = document.getElementById("privFeedback");

  function actualizarPrivacidad() {
    if (!privFeedback || !privVerificadas || !privOcultarDatos) return;
    const soloVerif = privVerificadas.checked;
    const ocultarSens = privOcultarDatos.checked;

    if (soloVerif && ocultarSens) {
      privFeedback.textContent = "🔒 Máxima privacidad: CV visible solo para empresas verificadas y sin datos sensibles.";
    } else if (soloVerif) {
      privFeedback.textContent = "🔒 CV visible solo para empresas verificadas (datos de contacto habilitados).";
    } else if (ocultarSens) {
      privFeedback.textContent = "🛡️ CV público con datos sensibles ocultos hasta que aceptes una entrevista.";
    } else {
      privFeedback.textContent = "🌐 CV público visible para todos los reclutadores registrados.";
    }
  }

  if (privVerificadas) privVerificadas.addEventListener("change", actualizarPrivacidad);
  if (privOcultarDatos) privOcultarDatos.addEventListener("change", actualizarPrivacidad);
}

/* ---------------------------------------------------------
   PANTALLA 3: RECONVERSIÓN Y ACCESIBILIDAD (DESKTOP)
   --------------------------------------------------------- */
function initPantalla3() {
  // 1. Control de tamaño de fuente (A- / A+)
  const btnFontDec = document.getElementById("btnFontDec");
  const btnFontInc = document.getElementById("btnFontInc");
  let fontSizePx = 16;

  if (btnFontDec) {
    btnFontDec.addEventListener("click", () => {
      fontSizePx = Math.max(14, fontSizePx - 2);
      document.documentElement.style.fontSize = `${fontSizePx}px`;
    });
  }

  if (btnFontInc) {
    btnFontInc.addEventListener("click", () => {
      fontSizePx = Math.min(22, fontSizePx + 2);
      document.documentElement.style.fontSize = `${fontSizePx}px`;
    });
  }

  // 2. Modo Alto Contraste
  const btnContrast = document.getElementById("btnContrast");
  if (btnContrast) {
    btnContrast.addEventListener("click", () => {
      const activo = document.body.classList.toggle("high-contrast");
      btnContrast.setAttribute("aria-pressed", String(activo));
      btnContrast.textContent = activo ? "Contraste Normal" : "Alto Contraste";
    });
  }

  // 3. Lectura en voz alta (Web Speech API)
  const btnReadAloud = document.getElementById("btnReadAloud");
  if (btnReadAloud) {
    btnReadAloud.addEventListener("click", () => {
      if (!("speechSynthesis" in window)) {
        alert("Tu navegador no soporta la lectura en voz alta.");
        return;
      }

      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        btnReadAloud.textContent = "🔊 Leer en voz alta";
        btnReadAloud.setAttribute("aria-pressed", "false");
        return;
      }

      const textoLectura =
        "Conecta Empleo, Paso 2 de 3. Asistente de inteligencia artificial de reconversión. " +
        "Puesto recomendado: Coordinador de Operaciones. Supervisa el ingreso y salida de productos, " +
        "coordina entregas con clientes y registra existencias usando un sistema ERP. " +
        "Glosario sencillo: Programa para organizar inventarios, pedidos y tareas diarias.";

      const utterance = new SpeechSynthesisUtterance(textoLectura);
      utterance.lang = "es-ES";
      utterance.rate = 0.95;

      utterance.onend = () => {
        btnReadAloud.textContent = "🔊 Leer en voz alta";
        btnReadAloud.setAttribute("aria-pressed", "false");
      };

      btnReadAloud.textContent = "⏹ Detener lectura";
      btnReadAloud.setAttribute("aria-pressed", "true");
      window.speechSynthesis.speak(utterance);
    });
  }

  // 4. Botón "Hablar" (Simulación de asistente IA por voz)
  const btnMicP3 = document.getElementById("btnMicP3");
  const vozFeedbackP3 = document.getElementById("vozFeedbackP3");

  if (btnMicP3 && vozFeedbackP3) {
    btnMicP3.addEventListener("click", () => {
      const activo = vozFeedbackP3.classList.toggle("hidden");
      btnMicP3.textContent = activo ? "🎤 Hablar" : "🎤 Escuchando...";
    });
  }

  // 5. Etiquetas editables con botón × y opción de restaurar
  const skillTagsContainer = document.getElementById("skillTagsContainer");
  const skillsFeedback = document.getElementById("skillsFeedback");
  const btnRestoreSkills = document.getElementById("btnRestoreSkills");

  function actualizarConteoHabilidades() {
    if (!skillTagsContainer || !skillsFeedback) return;
    const visibles = skillTagsContainer.querySelectorAll(".skill-tag:not(.hidden)").length;
    const total = skillTagsContainer.querySelectorAll(".skill-tag").length;

    if (visibles === 0) {
      skillsFeedback.textContent = "No hay habilidades seleccionadas. Puedes restaurarlas o dictar nuevas con 'Hablar'.";
    } else {
      skillsFeedback.textContent = `Mostrando puestos compatibles con ${visibles} ${visibles === 1 ? "habilidad transferible" : "habilidades transferibles"}.`;
    }

    if (btnRestoreSkills) {
      btnRestoreSkills.classList.toggle("hidden", visibles === total);
    }
  }

  if (skillTagsContainer) {
    skillTagsContainer.addEventListener("click", (e) => {
      if (e.target.classList.contains("remove-skill")) {
        const tag = e.target.closest(".skill-tag");
        if (tag) {
          tag.classList.add("hidden");
          actualizarConteoHabilidades();
        }
      }
    });
  }

  if (btnRestoreSkills && skillTagsContainer) {
    btnRestoreSkills.addEventListener("click", () => {
      skillTagsContainer.querySelectorAll(".skill-tag").forEach((tag) => {
        tag.classList.remove("hidden");
      });
      actualizarConteoHabilidades();
    });
  }

  // 6. Glosario sencillo ERP (?) y Ver texto original
  const btnGlossaryERP = document.getElementById("btnGlossaryERP");
  const glossaryBoxERP = document.getElementById("glossaryBoxERP");

  if (btnGlossaryERP && glossaryBoxERP) {
    btnGlossaryERP.addEventListener("click", () => {
      const oculto = glossaryBoxERP.classList.toggle("hidden");
      btnGlossaryERP.setAttribute("aria-expanded", String(!oculto));
    });
  }

  const btnVerOriginal = document.getElementById("btnVerOriginal");
  const textoOriginalBox = document.getElementById("textoOriginalBox");

  if (btnVerOriginal && textoOriginalBox) {
    btnVerOriginal.addEventListener("click", () => {
      const oculto = textoOriginalBox.classList.toggle("hidden");
      btnVerOriginal.setAttribute("aria-expanded", String(!oculto));
      btnVerOriginal.textContent = oculto ? "Ver texto original" : "Ocultar texto original";
    });
  }

  // 7. Botones inferiores: Anterior y Postular con ayuda
  const btnAnteriorP3 = document.getElementById("btnAnteriorP3");
  const btnPostularAyuda = document.getElementById("btnPostularAyuda");
  const stepText = document.getElementById("stepText");
  const barStep2 = document.getElementById("barStep2");
  const barStep3 = document.getElementById("barStep3");
  const bannerAyudaP3 = document.getElementById("bannerAyudaP3");

  if (btnPostularAyuda && bannerAyudaP3) {
    btnPostularAyuda.addEventListener("click", () => {
      bannerAyudaP3.classList.remove("hidden");
      if (stepText) stepText.textContent = "Paso 3 de 3";
      if (barStep2) barStep2.classList.add("filled");
      if (barStep3) barStep3.classList.add("filled");
      btnPostularAyuda.disabled = true;
      btnPostularAyuda.textContent = "✓ Ayuda activada";
    });
  }

  if (btnAnteriorP3) {
    btnAnteriorP3.addEventListener("click", () => {
      if (bannerAyudaP3) bannerAyudaP3.classList.add("hidden");
      if (stepText) stepText.textContent = "Paso 2 de 3";
      if (barStep3) barStep3.classList.remove("filled");
      if (btnPostularAyuda) {
        btnPostularAyuda.disabled = false;
        btnPostularAyuda.textContent = "Postular con ayuda →";
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}