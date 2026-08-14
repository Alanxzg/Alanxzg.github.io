/* ===================================================================
   NETCATÁLOGO — Lógica de la aplicación
   Sin librerías externas · Sin base de datos · 100 % local
   =================================================================== */
(function () {
  'use strict';

  /* ---------- Utilidades ---------- */
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  const esc = (t) => String(t)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  /** Quita acentos y pasa a minúsculas para comparar textos */
  const RE_ACENTOS = new RegExp('[\u0300-\u036f]', 'g');
  const norm = (t) => String(t).toLowerCase()
    .normalize('NFD').replace(RE_ACENTOS, '');

  const debounce = (fn, ms = 180) => {
    let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
  };

  /* ---------- Estado ---------- */
  const estado = {
    busqueda: '',
    categoria: 'todas',
    orden: 'cat',
    vista: 'grid',
    soloFav: false,
    favoritos: cargarFav(),
    comparar: [],
    listaVisible: [],
    abierto: null
  };

  const MAX_CMP = 3;

  function cargarFav() {
    try {
      const g = localStorage.getItem('netcatalogo_favoritos');
      return g ? JSON.parse(g) : [];
    } catch (e) { return []; }
  }
  function guardarFav() {
    try { localStorage.setItem('netcatalogo_favoritos', JSON.stringify(estado.favoritos)); }
    catch (e) { /* almacenamiento no disponible */ }
  }

  /* ===================================================================
     1. PANTALLA DE BIENVENIDA
     =================================================================== */
  function iniciarBienvenida() {
    const cap    = $('#bienvenida');
    const barra  = $('#bvProgreso');
    const estadoT= $('#bvEstado');
    const btn    = $('#btnEntrar');
    if (!cap) return;

    const pasos = [
      { p: 22,  t: 'Cargando fichas técnicas…' },
      { p: 48,  t: 'Preparando 40 elementos…' },
      { p: 72,  t: 'Organizando categorías…' },
      { p: 91,  t: 'Optimizando imágenes…' },
      { p: 100, t: 'Catálogo listo' }
    ];

    let i = 0;
    const avanzar = () => {
      if (i >= pasos.length) {
        btn.classList.add('lista');
        return;
      }
      barra.style.width = pasos[i].p + '%';
      estadoT.textContent = pasos[i].t;
      i++;
      setTimeout(avanzar, 320 + Math.random() * 190);
    };
    setTimeout(avanzar, 420);

    const entrar = () => {
      cap.classList.add('oculta');
      document.body.classList.remove('bloqueado');
      setTimeout(() => { cap.remove(); revisarReveal(); }, 850);
    };

    btn.addEventListener('click', entrar);
    document.addEventListener('keydown', function unaVez(e) {
      if ((e.key === 'Enter' || e.key === 'Escape') && document.body.contains(cap)) {
        entrar();
        document.removeEventListener('keydown', unaVez);
      }
    });

    document.body.classList.add('bloqueado');
  }

  /* ===================================================================
     2. NAVEGACIÓN, PROGRESO Y SCROLLSPY
     =================================================================== */
  function iniciarNav() {
    const nav      = $('#nav');
    const barra    = $('#barraProgreso');
    const btnSubir = $('#btnSubir');
    const links    = $$('.nav-link');
    const secciones= links.map(a => $(a.getAttribute('href'))).filter(Boolean);

    let ticking = false;
    const alScroll = () => {
      const y = window.scrollY;
      const alto = document.documentElement.scrollHeight - window.innerHeight;

      nav.classList.toggle('solido', y > 30);
      barra.style.width = (alto > 0 ? (y / alto) * 100 : 0) + '%';
      btnSubir.hidden = y < 620;

      // Scrollspy
      let actual = secciones[0];
      const linea = y + window.innerHeight * 0.32;
      secciones.forEach(s => { if (s.offsetTop <= linea) actual = s; });
      links.forEach(a => a.classList.toggle('activo', a.getAttribute('href') === '#' + actual.id));

      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) { requestAnimationFrame(alScroll); ticking = true; }
    }, { passive: true });
    alScroll();

    btnSubir.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // Menú móvil
    const btnMenu = $('#btnMenu');
    const menu    = $('#navLinks');
    btnMenu.addEventListener('click', () => {
      const abierto = menu.classList.toggle('abierto');
      btnMenu.setAttribute('aria-expanded', abierto);
    });
    links.forEach(a => a.addEventListener('click', () => {
      menu.classList.remove('abierto');
      btnMenu.setAttribute('aria-expanded', 'false');
    }));

    // Accesos rápidos de la barra
    $('#btnBuscarNav').addEventListener('click', () => {
      $('#catalogo').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => $('#inputBuscar').focus(), 620);
    });
    $('#btnFavNav').addEventListener('click', () => {
      if (!estado.favoritos.length) {
        aviso('Aún no has marcado ningún favorito');
        return;
      }
      estado.soloFav = true;
      $('#btnSoloFav').setAttribute('aria-pressed', 'true');
      estado.categoria = 'todas';
      sincronizarChips();
      pintar();
      $('#catalogo').scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ===================================================================
     3. ANIMACIÓN DE APARICIÓN Y CONTADORES
     =================================================================== */
  let observador;

  /** Muestra todo el contenido de golpe, sin animación de entrada */
  function mostrarTodo() {
    if (observador) { observador.disconnect(); observador = null; }
    $$('.rev').forEach(e => { e.style.transitionDelay = '0ms'; e.classList.add('visible'); });
    const stats = $('.portada-stats');
    if (stats && !stats.dataset.contado) { stats.dataset.contado = '1'; animarContadores(stats); }
  }

  /**
   * Red de seguridad: el contenido de la página empieza en opacity:0 y solo
   * se muestra cuando el observador lo detecta. Si por cualquier motivo el
   * IntersectionObserver no llega a funcionar, la página quedaría en blanco;
   * estas dos comprobaciones garantizan que eso nunca ocurra.
   */
  function redDeSeguridad() {
    setTimeout(() => { if (!$('.rev.visible')) mostrarTodo(); }, 3000);

    const alDesplazar = () => {
      if (window.scrollY > 300 && !$('.rev.visible')) {
        mostrarTodo();
        window.removeEventListener('scroll', alDesplazar);
      }
    };
    window.addEventListener('scroll', alDesplazar, { passive: true });
  }

  function iniciarReveal() {
    if (!('IntersectionObserver' in window)) { mostrarTodo(); return; }

    observador = new IntersectionObserver((entradas) => {
      entradas.forEach(en => {
        if (!en.isIntersecting) return;
        en.target.classList.add('visible');
        observador.unobserve(en.target);
        if (en.target.classList.contains('portada-stats') && !en.target.dataset.contado) {
          en.target.dataset.contado = '1';
          animarContadores(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    revisarReveal();
    redDeSeguridad();
  }
  function revisarReveal() {
    if (!observador) return;
    $$('.rev:not(.visible)').forEach((el, i) => {
      el.style.transitionDelay = Math.min(i % 8, 7) * 60 + 'ms';
      observador.observe(el);
    });
  }

  function animarContadores(cont) {
    $$('.contador', cont).forEach(el => {
      const fin = +el.dataset.hasta;
      const dur = 1300;
      const t0  = performance.now();
      const paso = (t) => {
        const p = Math.min((t - t0) / dur, 1);
        el.textContent = Math.round(fin * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(paso);
      };
      requestAnimationFrame(paso);
    });
  }

  /* ===================================================================
     4. ÍNDICE DE CATEGORÍAS Y BIBLIOGRAFÍA
     =================================================================== */
  function pintarIndice() {
    const cont = $('#indiceCats');
    cont.innerHTML = Object.values(CATEGORIAS).map(c => {
      const n = PRODUCTOS.filter(p => p.cat === c.id).length;
      return `
      <button class="cat-card rev" data-cat="${c.id}" style="--c:${c.color};--c-rgb:${c.rgb}">
        <span class="cat-ico">${c.icono}</span>
        <span class="cat-info">
          <span class="cat-letra">Categoría ${c.id}</span>
          <h4>${esc(c.nombre)}</h4>
          <p>${esc(c.desc)}</p>
        </span>
        <span class="cat-cant">${n}<small>ítems</small></span>
      </button>`;
    }).join('');

    $$('.cat-card', cont).forEach(b => b.addEventListener('click', () => {
      estado.categoria = b.dataset.cat;
      estado.soloFav = false;
      estado.busqueda = '';
      $('#inputBuscar').value = '';
      $('#btnLimpiar').hidden = true;
      $('#btnSoloFav').setAttribute('aria-pressed', 'false');
      sincronizarChips();
      pintar();
      $('#catalogo').scrollIntoView({ behavior: 'smooth' });
    }));
  }

  function pintarBibliografia() {
    $('#biblio').innerHTML = BIBLIOGRAFIA.map((b, i) => `
      <li class="rev">
        <span class="bn">[${String(i + 1).padStart(2, '0')}]</span>
        <span class="bt"><b>${esc(b.autor)}</b> (${esc(b.anio)}). <i>${esc(b.titulo)}</i>. ${esc(b.edicion)}. ${esc(b.editorial)}.</span>
      </li>`).join('');
  }

  /* ===================================================================
     5. FILTROS
     =================================================================== */
  function pintarFiltros() {
    const cont = $('#filtros');
    let html = `<button class="chip activo" data-cat="todas" style="--c:#22d3ee;--c-rgb:34,211,238">
        <span class="pt"></span>Todos<span class="n">${PRODUCTOS.length}</span></button>`;

    html += Object.values(CATEGORIAS).map(c => {
      const n = PRODUCTOS.filter(p => p.cat === c.id).length;
      return `<button class="chip" data-cat="${c.id}" style="--c:${c.color};--c-rgb:${c.rgb}">
        <span class="pt"></span>${esc(c.nombre)}<span class="n">${n}</span></button>`;
    }).join('');

    cont.innerHTML = html;
    $$('.chip', cont).forEach(b => b.addEventListener('click', () => {
      estado.categoria = b.dataset.cat;
      sincronizarChips();
      pintar();
    }));
  }
  function sincronizarChips() {
    $$('#filtros .chip').forEach(b => b.classList.toggle('activo', b.dataset.cat === estado.categoria));
  }

  /* ===================================================================
     6. FILTRADO, ORDEN Y PINTADO DE LA REJILLA
     =================================================================== */
  function filtrar() {
    const q = norm(estado.busqueda.trim());
    let lista = PRODUCTOS.slice();

    if (estado.categoria !== 'todas') lista = lista.filter(p => p.cat === estado.categoria);
    if (estado.soloFav) lista = lista.filter(p => estado.favoritos.includes(p.id));

    if (q) {
      const palabras = q.split(/\s+/).filter(Boolean);
      lista = lista.filter(p => {
        const blob = norm([
          p.nombre, p.resumen, p.definicion, p.funcion,
          p.clasificacion, p.caracteristicas.join(' '),
          p.tags.join(' '), CATEGORIAS[p.cat].nombre
        ].join(' '));
        return palabras.every(w => blob.includes(w));
      });
      // Prioriza coincidencias en el nombre
      lista.sort((a, b) => {
        const ia = norm(a.nombre).includes(q) ? 0 : 1;
        const ib = norm(b.nombre).includes(q) ? 0 : 1;
        return ia - ib;
      });
    }

    if (estado.orden === 'az') lista.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
    else if (estado.orden === 'za') lista.sort((a, b) => b.nombre.localeCompare(a.nombre, 'es'));
    else if (!q) lista.sort((a, b) => a.id - b.id);

    return lista;
  }

  /** Resalta el término buscado dentro de un texto ya escapado */
  function resaltar(texto, q) {
    const seguro = esc(texto);
    if (!q) return seguro;
    const palabras = norm(q).split(/\s+/).filter(w => w.length > 1);
    if (!palabras.length) return seguro;

    const base = norm(seguro);
    const marcas = [];
    palabras.forEach(w => {
      let desde = 0, i;
      while ((i = base.indexOf(w, desde)) !== -1) {
        marcas.push([i, i + w.length]);
        desde = i + w.length;
      }
    });
    if (!marcas.length) return seguro;

    marcas.sort((a, b) => a[0] - b[0]);
    const unidas = [];
    marcas.forEach(m => {
      const u = unidas[unidas.length - 1];
      if (u && m[0] <= u[1]) u[1] = Math.max(u[1], m[1]);
      else unidas.push(m.slice());
    });

    let out = '', pos = 0;
    unidas.forEach(([a, b]) => {
      out += seguro.slice(pos, a) + '<mark class="marca-busca">' + seguro.slice(a, b) + '</mark>';
      pos = b;
    });
    return out + seguro.slice(pos);
  }

  function pintar() {
    const rejilla = $('#rejilla');
    const lista   = filtrar();
    estado.listaVisible = lista;

    const q = estado.busqueda.trim();
    const hayFiltro = q || estado.categoria !== 'todas' || estado.soloFav;

    $('#contadorRes').textContent = `Mostrando ${lista.length} de ${PRODUCTOS.length} elementos`;
    $('#btnReset').hidden = !hayFiltro;

    if (!lista.length) {
      rejilla.innerHTML = '';
      $('#vacio').hidden = false;
      $('#vacioTxt').textContent = estado.soloFav
        ? 'No hay elementos marcados como favoritos con este filtro.'
        : `No se encontró ningún elemento que coincida con "${q}".`;
      return;
    }
    $('#vacio').hidden = true;

    rejilla.innerHTML = lista.map((p, i) => {
      const c = CATEGORIAS[p.cat];
      const fav = estado.favoritos.includes(p.id);
      return `
      <article class="ficha" data-id="${p.id}" style="--c:${c.color};--c-rgb:${c.rgb};animation-delay:${Math.min(i, 14) * 35}ms">
        <div class="ficha-escena">
          <span class="ficha-tag">${esc(c.nombre)}</span>
          <span class="ficha-num">${String(p.id).padStart(2, '0')}</span>
          <img src="${p.img}" alt="${esc(p.nombre)}" loading="lazy" decoding="async">
          <button class="ficha-fav ${fav ? 'act' : ''}" data-fav="${p.id}"
                  title="${fav ? 'Quitar de favoritos' : 'Añadir a favoritos'}"
                  aria-label="${fav ? 'Quitar de favoritos' : 'Añadir a favoritos'}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7.5-4.7-9.4-9.2A5.4 5.4 0 0 1 12 6.3a5.4 5.4 0 0 1 9.4 5.5C19.5 16.3 12 21 12 21z"/></svg>
          </button>
        </div>
        <div class="ficha-cuerpo">
          <h3>${resaltar(p.nombre, q)}</h3>
          <p>${resaltar(p.resumen, q)}</p>
          <div class="ficha-pie">
            <span class="ficha-clase">${esc(p.clasificacion.split('.')[0])}</span>
            <span class="ficha-ver">Ver ficha
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </span>
          </div>
        </div>
      </article>`;
    }).join('');

    // Eventos de cada ficha
    $$('.ficha', rejilla).forEach(f => {
      f.addEventListener('click', (e) => {
        if (e.target.closest('[data-fav]')) return;
        abrirModal(+f.dataset.id);
      });
    });
    $$('[data-fav]', rejilla).forEach(b => {
      b.addEventListener('click', (e) => { e.stopPropagation(); alternarFav(+b.dataset.fav); });
    });
  }

  /* ===================================================================
     7. CONTROLES DEL CATÁLOGO
     =================================================================== */
  function iniciarControles() {
    const input = $('#inputBuscar');
    const limpiar = $('#btnLimpiar');

    const buscar = debounce(() => { pintar(); }, 170);
    input.addEventListener('input', () => {
      estado.busqueda = input.value;
      limpiar.hidden = !input.value;
      buscar();
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { input.value = ''; estado.busqueda = ''; limpiar.hidden = true; pintar(); input.blur(); }
    });
    limpiar.addEventListener('click', () => {
      input.value = ''; estado.busqueda = ''; limpiar.hidden = true; pintar(); input.focus();
    });

    // Atajo de teclado "/"
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)
          && $('#modal').hidden && $('#modalComparar').hidden) {
        e.preventDefault();
        $('#catalogo').scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => input.focus(), 560);
      }
    });

    $('#selOrden').addEventListener('change', (e) => { estado.orden = e.target.value; pintar(); });

    $('#btnSoloFav').addEventListener('click', (e) => {
      const b = e.currentTarget;
      estado.soloFav = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', estado.soloFav);
      if (estado.soloFav && !estado.favoritos.length) aviso('Aún no has marcado ningún favorito');
      pintar();
    });

    const rejilla = $('#rejilla');
    $('#btnGrid').addEventListener('click', () => {
      estado.vista = 'grid';
      rejilla.classList.remove('lista');
      $('#btnGrid').classList.add('activo'); $('#btnLista').classList.remove('activo');
    });
    $('#btnLista').addEventListener('click', () => {
      estado.vista = 'lista';
      rejilla.classList.add('lista');
      $('#btnLista').classList.add('activo'); $('#btnGrid').classList.remove('activo');
    });

    const reset = () => {
      estado.busqueda = ''; estado.categoria = 'todas'; estado.soloFav = false;
      input.value = ''; limpiar.hidden = true;
      $('#btnSoloFav').setAttribute('aria-pressed', 'false');
      sincronizarChips(); pintar();
    };
    $('#btnReset').addEventListener('click', reset);
    $('#btnVacioReset').addEventListener('click', reset);
  }

  /* ===================================================================
     8. FAVORITOS
     =================================================================== */
  function alternarFav(id) {
    const i = estado.favoritos.indexOf(id);
    const p = PRODUCTOS.find(x => x.id === id);

    if (i === -1) { estado.favoritos.push(id); aviso(`"${p.nombre}" añadido a favoritos`); }
    else { estado.favoritos.splice(i, 1); aviso(`"${p.nombre}" quitado de favoritos`); }

    guardarFav();
    actualizarBadgeFav();

    // Refresca la tarjeta afectada sin repintar todo
    const btn = $(`[data-fav="${id}"]`);
    if (btn) {
      const act = estado.favoritos.includes(id);
      btn.classList.toggle('act', act);
      btn.title = act ? 'Quitar de favoritos' : 'Añadir a favoritos';
    }
    if (estado.abierto === id) sincronizarBotonesModal(id);
    if (estado.soloFav) pintar();
  }

  function actualizarBadgeFav() {
    const b = $('#badgeFav');
    const n = estado.favoritos.length;
    b.textContent = n;
    b.hidden = n === 0;
    $('#btnFavNav').classList.toggle('act', n > 0);
  }

  /* ===================================================================
     9. MODAL DE DETALLE
     =================================================================== */
  function abrirModal(id) {
    const p = PRODUCTOS.find(x => x.id === id);
    if (!p) return;
    const c = CATEGORIAS[p.cat];
    const modal = $('#modal');

    estado.abierto = id;

    $('#modal .modal-caja').style.setProperty('--c', c.color);
    $('#modal .modal-caja').style.setProperty('--c-rgb', c.rgb);

    $('#mImg').src = p.img;
    $('#mImg').alt = p.nombre;
    $('#mCat').textContent = `Categoría ${p.cat} · ${c.nombre}`;
    $('#mId').textContent = `Ficha ${String(p.id).padStart(2, '0')} / 40`;
    $('#mTitulo').textContent = p.nombre;
    $('#mDef').textContent = p.definicion;
    $('#mFun').textContent = p.funcion;
    $('#mCla').textContent = p.clasificacion;
    $('#mDato').textContent = p.dato;
    $('#mCar').innerHTML = p.caracteristicas.map(x => `<li>${esc(x)}</li>`).join('');

    // Vuelve siempre a la primera pestaña
    $$('.mtab').forEach(t => t.classList.toggle('activo', t.dataset.tab === 'def'));
    $$('.mpanel').forEach(t => t.classList.toggle('activo', t.dataset.panel === 'def'));
    $('.modal-der').scrollTop = 0;

    sincronizarBotonesModal(id);

    // Flechas: solo si el elemento está en la lista visible
    const idx = estado.listaVisible.findIndex(x => x.id === id);
    const hayLista = idx !== -1 && estado.listaVisible.length > 1;
    $('#mPrev').style.display = hayLista ? '' : 'none';
    $('#mNext').style.display = hayLista ? '' : 'none';

    modal.hidden = false;
    document.body.classList.add('bloqueado');
    $('.modal-cerrar', modal).focus();
  }

  function sincronizarBotonesModal(id) {
    const fav = estado.favoritos.includes(id);
    const cmp = estado.comparar.includes(id);
    const bF = $('#mFav'), bC = $('#mComparar');
    bF.classList.toggle('act', fav);
    $('span', bF).textContent = fav ? 'En favoritos' : 'Favorito';
    bC.classList.toggle('act-cmp', cmp);
    $('span', bC).textContent = cmp ? 'Comparando' : 'Comparar';
  }

  function cerrarModal() {
    $('#modal').hidden = true;
    estado.abierto = null;
    if ($('#modalComparar').hidden) document.body.classList.remove('bloqueado');
  }

  function moverModal(dir) {
    const lista = estado.listaVisible;
    if (!lista.length) return;
    let i = lista.findIndex(x => x.id === estado.abierto);
    if (i === -1) return;
    i = (i + dir + lista.length) % lista.length;
    abrirModal(lista[i].id);
  }

  function iniciarModal() {
    $$('[data-cerrar]').forEach(b => b.addEventListener('click', cerrarModal));
    $('#mPrev').addEventListener('click', () => moverModal(-1));
    $('#mNext').addEventListener('click', () => moverModal(1));

    $$('.mtab').forEach(t => t.addEventListener('click', () => {
      $$('.mtab').forEach(x => x.classList.remove('activo'));
      $$('.mpanel').forEach(x => x.classList.remove('activo'));
      t.classList.add('activo');
      $(`.mpanel[data-panel="${t.dataset.tab}"]`).classList.add('activo');
    }));

    $('#mFav').addEventListener('click', () => { if (estado.abierto) alternarFav(estado.abierto); });
    $('#mComparar').addEventListener('click', () => { if (estado.abierto) alternarComparar(estado.abierto); });
    $('#mCopiar').addEventListener('click', copiarFicha);

    // Lightbox
    const lb = $('#lightbox');
    $('#btnZoom').addEventListener('click', () => {
      $('#lbImg').src = $('#mImg').src;
      $('#lbImg').alt = $('#mImg').alt;
      lb.hidden = false;
    });
    $('.lb-cerrar', lb).addEventListener('click', () => lb.hidden = true);
    lb.addEventListener('click', (e) => { if (e.target === lb || e.target.classList.contains('lb-marco')) lb.hidden = true; });

    // Teclado
    document.addEventListener('keydown', (e) => {
      if (!lb.hidden) {
        if (e.key === 'Escape') lb.hidden = true;
        return;
      }
      if (!$('#modalComparar').hidden && e.key === 'Escape') { cerrarComparador(); return; }
      if ($('#modal').hidden) return;
      if (e.key === 'Escape') cerrarModal();
      else if (e.key === 'ArrowLeft') moverModal(-1);
      else if (e.key === 'ArrowRight') moverModal(1);
    });
  }

  function copiarFicha() {
    const p = PRODUCTOS.find(x => x.id === estado.abierto);
    if (!p) return;
    const c = CATEGORIAS[p.cat];
    const txt =
`${p.nombre.toUpperCase()}
Categoría: ${c.nombre}

DEFINICIÓN: ${p.definicion}

FUNCIÓN: ${p.funcion}

CARACTERÍSTICAS:
${p.caracteristicas.map(x => '- ' + x).join('\n')}

CLASIFICACIÓN: ${p.clasificacion}`;

    const ok = () => aviso('Ficha copiada al portapapeles');
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(txt).then(ok).catch(() => respaldoCopiar(txt, ok));
    } else respaldoCopiar(txt, ok);
  }
  function respaldoCopiar(txt, ok) {
    const ta = document.createElement('textarea');
    ta.value = txt;
    ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); ok(); } catch (e) { aviso('No se pudo copiar la ficha'); }
    document.body.removeChild(ta);
  }

  /* ===================================================================
     10. COMPARADOR
     =================================================================== */
  function alternarComparar(id) {
    const i = estado.comparar.indexOf(id);
    const p = PRODUCTOS.find(x => x.id === id);

    if (i !== -1) {
      estado.comparar.splice(i, 1);
    } else {
      if (estado.comparar.length >= MAX_CMP) { aviso(`Solo puedes comparar ${MAX_CMP} elementos a la vez`); return; }
      estado.comparar.push(id);
      aviso(`"${p.nombre}" añadido al comparador`);
    }
    pintarBarraComparar();
    if (estado.abierto === id) sincronizarBotonesModal(id);
  }

  function pintarBarraComparar() {
    const barra = $('#barraComparar');
    const items = $('#bcItems');
    const n = estado.comparar.length;

    barra.hidden = n === 0;
    document.body.classList.toggle('comparando', n > 0);
    if (!n) return;

    let html = estado.comparar.map(id => {
      const p = PRODUCTOS.find(x => x.id === id);
      return `<div class="bc-item">
        <span class="bci-img"><img src="${p.img}" alt=""></span>
        <span>${esc(p.nombre)}</span>
        <button data-quitar="${id}" aria-label="Quitar ${esc(p.nombre)} del comparador">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
      </div>`;
    }).join('');

    for (let i = n; i < MAX_CMP; i++) html += `<div class="bc-vacio">Ranura ${i + 1} libre</div>`;

    items.innerHTML = html;
    $('#bcInfo').textContent = `${n} de ${MAX_CMP} seleccionados`;
    $('#btnVerComparar').disabled = n < 2;
    $('#btnVerComparar').style.opacity = n < 2 ? '.5' : '1';

    $$('[data-quitar]', items).forEach(b => b.addEventListener('click', () => alternarComparar(+b.dataset.quitar)));
  }

  function abrirComparador() {
    if (estado.comparar.length < 2) { aviso('Selecciona al menos dos elementos'); return; }
    const prods = estado.comparar.map(id => PRODUCTOS.find(x => x.id === id));

    const filas = [
      ['Definición',      p => esc(p.definicion)],
      ['Función',         p => esc(p.funcion)],
      ['Características', p => '<ul>' + p.caracteristicas.map(x => `<li>${esc(x)}</li>`).join('') + '</ul>'],
      ['Clasificación',   p => esc(p.clasificacion)]
    ];

    $('#cmpTabla').innerHTML = `
      <table class="cmp-tabla">
        <thead>
          <tr>
            <th class="fila-lbl"></th>
            ${prods.map(p => {
              const c = CATEGORIAS[p.cat];
              return `<th class="cmp-prod">
                <span class="cp-img"><img src="${p.img}" alt="${esc(p.nombre)}"></span>
                <h4>${esc(p.nombre)}</h4>
                <span class="cp-cat" style="color:${c.color}">${esc(c.nombre)}</span>
              </th>`;
            }).join('')}
          </tr>
        </thead>
        <tbody>
          ${filas.map(([lbl, fn]) => `<tr>
            <td class="fila-lbl">${lbl}</td>
            ${prods.map(p => `<td>${fn(p)}</td>`).join('')}
          </tr>`).join('')}
        </tbody>
      </table>`;

    $('#modalComparar').hidden = false;
    document.body.classList.add('bloqueado');
  }
  function cerrarComparador() {
    $('#modalComparar').hidden = true;
    if ($('#modal').hidden) document.body.classList.remove('bloqueado');
  }

  function iniciarComparador() {
    $('#btnVerComparar').addEventListener('click', abrirComparador);
    $('#btnLimpiarComparar').addEventListener('click', () => {
      estado.comparar = [];
      pintarBarraComparar();
      if (estado.abierto) sincronizarBotonesModal(estado.abierto);
      aviso('Comparador vaciado');
    });
    $$('[data-cerrar-cmp]').forEach(b => b.addEventListener('click', cerrarComparador));
  }

  /* ===================================================================
     11. AVISOS (TOAST)
     =================================================================== */
  let tToast;
  function aviso(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('ver');
    clearTimeout(tToast);
    tToast = setTimeout(() => t.classList.remove('ver'), 2600);
  }

  /* ===================================================================
     12. ARRANQUE
     =================================================================== */
  function iniciar() {
    iniciarBienvenida();
    iniciarNav();
    pintarIndice();
    pintarBibliografia();
    pintarFiltros();
    iniciarControles();
    iniciarModal();
    iniciarComparador();
    pintar();
    actualizarBadgeFav();
    pintarBarraComparar();
    iniciarReveal();

    // Vuelve a observar los elementos generados dinámicamente
    setTimeout(revisarReveal, 100);

    console.log('%cNetCatálogo listo · ' + PRODUCTOS.length + ' elementos cargados',
      'color:#22d3ee;font-weight:bold;font-family:monospace');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
