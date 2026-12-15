/* Abrandados Heatmap - panel. Render sin dependencias. */
(function (w, d) {
	'use strict';
	var A = w.ABHM_ADMIN || {};
	var root = d.getElementById('abhm-app');
	if (!root) { return; }
	var S = { tab: 'summary', range: 'week', device: '', type: 1, page: '', data: null, settings: A.settings || {} };
	var RANGES = [['hour', 'Hora'], ['day', 'Día'], ['week', 'Semana'], ['month', 'Mes'], ['semester', 'Semestre'], ['year', 'Año']];
	var DEV = [['', 'Todos'], ['0', 'Escritorio'], ['2', 'Tablet'], ['1', 'Móvil']];
	var WIDTH = { '': 1280, '0': 1280, '2': 820, '1': 390 };
	var PAL = [[0, [43, 81, 102]], [.2, [2, 191, 206]], [.4, [126, 248, 97]], [.62, [244, 224, 77]], [.82, [245, 155, 35]], [1, [199, 5, 7]]];

	function esc(s) { var e = d.createElement('i'); e.textContent = String(s); return e.innerHTML; }
	function num(n) { return Number(n).toLocaleString('es-AR'); }
	function api(path, opt) {
		if (A.demo) { return w.ABHM_DEMO.api(path, opt, S); }
		opt = opt || {}; opt.headers = { 'X-WP-Nonce': A.nonce, 'Content-Type': 'application/json' };
		return fetch(A.api + path, opt).then(function (r) { return r.json(); });
	}
	function seg(items, cur, attr) {
		return '<div class="abhm-seg">' + items.map(function (i) { return '<button data-' + attr + '="' + i[0] + '" class="' + (String(cur) === String(i[0]) ? 'on' : '') + '">' + i[1] + '</button>'; }).join('') + '</div>';
	}
	function q() { return 'data?range=' + S.range + '&device=' + S.device + (S.tab === 'map' && S.page ? '&page=' + S.page : ''); }

	function shell(body, title, kick) {
		var tabs = [['summary', 'Resumen'], ['map', 'Mapas de calor'], ['settings', 'Ajustes']];
		root.innerHTML = '<aside class="abhm-side"><div class="abhm-logo">ABRAND<b>A</b>DOS</div><div class="abhm-sub">Heatmap</div><nav class="abhm-nav">' +
			tabs.map(function (t) { return '<button data-tab="' + t[0] + '" class="' + (S.tab === t[0] ? 'on' : '') + '">' + t[1] + '</button>'; }).join('') +
			'</nav><div class="abhm-status"><span class="abhm-dot ' + (S.settings.enabled && !S.settings.killed ? 'on' : '') + '"></span>' + (S.settings.killed ? 'Apagado (wp-config)' : (S.settings.enabled ? 'Midiendo' : 'En pausa')) + '</div></aside>' +
			'<main class="abhm-main"><div class="abhm-top"><div><span class="abhm-kick">' + kick + '</span><h1>' + title + '</h1></div><div class="abhm-bar" style="margin:0">' + (S.tab !== 'settings' ? seg(RANGES, S.range, 'range') + seg(DEV, S.device, 'device') : '') + '</div></div>' + body + '</main>';
	}

	function viewSummary() {
		var p = S.data.pages, t = p.reduce(function (a, x) { a.v += x.views; a.c += x.clicks; a.r += x.rage; a.s += x.scroll * x.views; return a; }, { v: 0, c: 0, r: 0, s: 0 });
		var max = Math.max.apply(null, p.map(function (x) { return x.views; }).concat([1]));
		var kp = '<div class="abhm-kpis">' +
			'<div class="abhm-kpi first"><div class="l">Vistas medidas</div><div class="v">' + num(t.v) + '</div><div class="n">visitas con scroll registrado</div></div>' +
			'<div class="abhm-kpi c2"><div class="l">Clics</div><div class="v">' + num(t.c) + '</div><div class="n">' + (t.v ? (t.c / t.v).toFixed(1) : 0) + ' por vista</div></div>' +
			'<div class="abhm-kpi c3"><div class="l">Clics en vano</div><div class="v">' + num(t.r) + '</div><div class="n">' + (t.c ? (t.r / t.c * 100).toFixed(1) : 0) + '% de los clics</div></div>' +
			'<div class="abhm-kpi"><div class="l">Scroll medio</div><div class="v">' + (t.v ? Math.round(t.s / t.v) : 0) + '%</div><div class="n">de la página recorrida</div></div></div>';
		var rows = p.map(function (x) {
			var rr = x.clicks ? x.rage / x.clicks * 100 : 0, pill = rr > 4 ? '<span class="pill">Revisar</span>' : (rr > 2 ? '<span class="pill warn">Atención</span>' : '<span class="pill ok">Bien</span>');
			return '<tr class="link" data-open="' + x.key + '"><td><b>' + esc(x.path) + '</b></td><td>' + num(x.views) + '<div class="bar"><i style="width:' + Math.round(x.views / max * 100) + '%"></i></div></td><td>' + num(x.clicks) + '</td><td>' + rr.toFixed(1) + '%</td><td>' + x.scroll + '%</td><td>' + x.r50 + '% / ' + x.r90 + '%</td><td>' + pill + '</td></tr>';
		}).join('');
		return kp + '<div class="abhm-card"><h2>Páginas</h2>' + (p.length ? '<table><tr><th>Página</th><th>Vistas</th><th>Clics</th><th>En vano</th><th>Scroll medio</th><th>Llega al 50% / 90%</th><th>Estado</th></tr>' + rows + '</table>' : '<div class="abhm-empty">Todavía no hay datos en este período.</div>') + '</div>';
	}

	function insights(c, frameH) {
		var by = {}; c.forEach(function (x) { by[x[0]] = by[x[0]] || []; by[x[0]].push(x); });
		var out = [], clicks = by[1] || [], tot = clicks.reduce(function (a, x) { return a + x[3]; }, 0), rage = (by[2] || []).reduce(function (a, x) { return a + x[3]; }, 0);
		if (tot) {
			var top = clicks.slice().sort(function (a, b) { return b[3] - a[3]; })[0];
			out.push(['Zona más caliente', 'A ' + (top[2] * 20) + ' px desde el inicio de la página está el punto con más clics (' + num(top[3]) + ').']);
			var cold = Math.round((1 - new Set(clicks.map(function (x) { return x[1] + ',' + Math.floor(x[2] / 4); })).size / (100 * Math.ceil(frameH / 80))) * 100);
			out.push(['Zonas muertas', cold + '% del área de la página no recibió clics: revisá si ese espacio aporta.']);
		}
		if (rage) { out.push(['Clics en vano', num(rage) + ' ráfagas de clics repetidos: hay algo que parece interactivo y no responde.']); }
		var sc = by[3] || [], st = sc.reduce(function (a, x) { return a + x[3]; }, 0);
		if (st) { var r50 = sc.filter(function (x) { return x[1] >= 5; }).reduce(function (a, x) { return a + x[3]; }, 0); out.push(['Scroll', Math.round(r50 / st * 100) + '% llega a la mitad de la página.']); }
		return out.length ? '<ul class="abhm-ins">' + out.map(function (o) { return '<li><b>' + o[0] + '</b>' + esc(o[1]) + '</li>'; }).join('') + '</ul>' : '<div class="abhm-empty">Sin datos para este tipo de mapa.</div>';
	}

	function viewMap() {
		var p = S.data.pages;
		if (!S.page && p.length) { S.page = p[0].key; }
		var sel = '<select data-page>' + p.map(function (x) { return '<option value="' + x.key + '"' + (x.key === S.page ? ' selected' : '') + '>' + esc(x.path) + ' · ' + num(x.views) + ' vistas</option>'; }).join('') + '</select>';
		var types = seg([[1, 'Clics'], [2, 'Clics en vano'], [3, 'Scroll']], S.type, 'type');
		return '<div class="abhm-bar">' + sel + types + '</div><div class="abhm-stage"><div class="abhm-view" id="abhm-view"></div><div><div class="abhm-card abhm-legend"><h2>Escala</h2><div class="grad"></div><div class="lb"><span>Frío</span><span>Tibio</span><span>Caliente</span></div><p>Escala fija en todas las tiendas. Pasá de azul (casi sin interacción) a rojo (máxima interacción).</p></div><div class="abhm-card"><h2>Lectura</h2><div id="abhm-ins"></div></div></div></div>';
	}

	function lut() {
		var c = d.createElement('canvas'); c.width = 256; c.height = 1; var x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 256, 0);
		PAL.forEach(function (s) { g.addColorStop(s[0], 'rgb(' + s[1].join(',') + ')'); }); x.fillStyle = g; x.fillRect(0, 0, 256, 1); return x.getImageData(0, 0, 256, 1).data;
	}
	function draw(cv, cells, W, H) {
		cv.width = W; cv.height = H; var ctx = cv.getContext('2d'); ctx.clearRect(0, 0, W, H);
		var max = 1; cells.forEach(function (x) { if (x[3] > max) { max = x[3]; } });
		var scrollMode = S.type === 3;
		if (scrollMode) { // scroll: degradado vertical por % de gente que llega
			var tot = cells.reduce(function (a, x) { return a + x[3]; }, 0) || 1, reach = []; for (var i = 0; i <= 10; i++) { reach[i] = 0; }
			cells.forEach(function (x) { for (var k = 0; k <= x[1] && k <= 10; k++) { reach[k] += x[3]; } });
			var data = ctx.createImageData(1, 1); var L = lut();
			for (var b = 0; b < 10; b++) { var v = reach[b] / tot, idx = Math.min(255, Math.round(v * 255)); ctx.fillStyle = 'rgba(' + L[idx * 4] + ',' + L[idx * 4 + 1] + ',' + L[idx * 4 + 2] + ',.55)'; ctx.fillRect(0, H * b / 10, W, H / 10 + 1); }
			return;
		}
		var off = d.createElement('canvas'); off.width = W; off.height = H; var o = off.getContext('2d'), r = Math.max(26, W * .035);
		cells.forEach(function (x) {
			var cx = (x[1] + .5) / 100 * W, cy = (x[2] + .5) * 20, a = Math.min(1, x[3] / max * 1.6 + .04);
			var g = o.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, 'rgba(0,0,0,' + a + ')'); g.addColorStop(1, 'rgba(0,0,0,0)'); o.fillStyle = g; o.fillRect(cx - r, cy - r, r * 2, r * 2);
		});
		var im = o.getImageData(0, 0, W, H), px = im.data, L2 = lut();
		for (var i2 = 0; i2 < px.length; i2 += 4) { var al = px[i2 + 3]; if (al) { var k2 = al * 4; px[i2] = L2[k2]; px[i2 + 1] = L2[k2 + 1]; px[i2 + 2] = L2[k2 + 2]; px[i2 + 3] = Math.min(235, al * 1.15 + 30); } }
		ctx.putImageData(im, 0, 0);
	}
	function mountFrame() {
		var host = d.getElementById('abhm-view'); if (!host) { return; }
		var W = WIDTH[S.device] || 1280, pg = (S.data.pages.filter(function (x) { return x.key === S.page; })[0]) || {};
		var wrap = d.createElement('div'); wrap.className = 'abhm-wrap'; wrap.style.width = W + 'px';
		var fr = d.createElement('iframe'); fr.style.width = W + 'px'; fr.style.height = '900px';
		var cv = d.createElement('canvas'); wrap.appendChild(fr); wrap.appendChild(cv); host.innerHTML = ''; host.appendChild(wrap);
		fr.onload = function () {
			var H = Math.max(600, fr.contentDocument.documentElement.scrollHeight); fr.style.height = H + 'px';
			var sc = host.clientWidth / W; wrap.style.transform = 'scale(' + sc + ')'; host.style.height = (H * sc) + 'px';
			api('data?range=' + S.range + '&device=' + S.device + '&page=' + S.page).then(function (res) {
				var cells = (res.cells || []).filter(function (x) { return x[0] === S.type; });
				draw(cv, cells, W, H); var ins = d.getElementById('abhm-ins'); if (ins) { ins.innerHTML = insights(res.cells || [], H); }
			});
		};
		if (A.demo) { fr.srcdoc = w.ABHM_DEMO.pageHtml(); } else { fr.src = (A.home || '/').replace(/\/$/, '') + (pg.path || '/') + (String(pg.path || '/').indexOf('?') < 0 ? '?abhm_view=1' : '&abhm_view=1'); }
	}

	function viewSettings() {
		var s = S.settings;
		return '<div class="abhm-card abhm-form" style="max-width:720px"><h2>Medición</h2>' +
			'<label><span>Medir visitas<small>Apagado por defecto. Se puede cortar al instante con ABHM_DISABLED en wp-config.php.</small></span><button class="abhm-sw ' + (s.enabled ? 'on' : '') + '" data-sw="enabled"></button></label>' +
			'<label><span>Muestreo (%)<small>Porcentaje de visitas que se miden. Bajalo si el sitio tiene mucho tráfico.</small></span><input type="number" min="1" max="100" value="' + s.sample + '" data-num="sample"></label>' +
			'<label><span>Días que se guardan los datos crudos<small>Los agregados del mapa de calor se conservan siempre.</small></span><input type="number" min="7" max="365" value="' + s.raw_days + '" data-num="raw_days"></label>' +
			'<label><span>Versión de diseño: ' + s.layout + '<small>Si cambiaste el diseño, abrí una versión nueva: el mapa anterior queda guardado para comparar.</small></span><button class="abhm-btn" data-newlayout>Nueva versión</button></label></div>' +
			'<div class="abhm-card" style="max-width:720px"><h2>Privacidad (no configurable)</h2><ul class="ex"><li>No se lee lo que escriben las personas ni ningún texto de la página.</li><li>Carrito, checkout, mi cuenta y accesos nunca se miden.</li><li>No se guarda la IP ni se usan cookies; la sesión se guarda como un código irreconocible.</li><li>Administradores y bots quedan fuera.</li></ul></div>';
	}

	function render() {
		if (S.tab === 'settings') { shell(viewSettings(), 'Ajustes', 'Configuración'); return; }
		api(q()).then(function (res) {
			S.data = res;
			if (S.tab === 'summary') { shell(viewSummary(), 'Resumen', 'Visión general'); } else { shell(viewMap(), 'Mapas de calor', 'Dónde hace clic la gente'); mountFrame(); }
		});
	}
	function save(p) { return api('settings', { method: 'POST', body: JSON.stringify(p) }).then(function (s) { S.settings = s; render(); }); }

	root.addEventListener('click', function (e) {
		var t = e.target.closest('[data-tab],[data-range],[data-device],[data-type],[data-open],[data-sw],[data-newlayout]'); if (!t) { return; }
		var a = t.dataset;
		if (a.tab) { S.tab = a.tab; location.hash = 'tab=' + a.tab; }
		else if (a.range) { S.range = a.range; }
		else if (a.device !== undefined) { S.device = a.device; }
		else if (a.type) { S.type = +a.type; }
		else if (a.open) { S.page = a.open; S.tab = 'map'; }
		else if (a.sw) { return save({ enabled: !S.settings.enabled }); }
		else if (a.newlayout !== undefined) { return save({ new_layout: 1 }); }
		render();
	});
	root.addEventListener('change', function (e) {
		var t = e.target;
		if (t.dataset.page !== undefined) { S.page = t.value; render(); }
		else if (t.dataset.num) { var p = {}; p[t.dataset.num] = +t.value; save(p); }
	});
	var h = /tab=(summary|map|settings)/.exec(location.hash); if (h) { S.tab = h[1]; }
	var o = /type=(\d)/.exec(location.hash); if (o) { S.type = +o[1]; }
	render();
})(window, document);
