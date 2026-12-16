/* Datos de demostracion SOLO para previsualizar el panel (no se incluye en el plugin). */
(function (w) {
	'use strict';
	var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
	function gauss() { return (rnd() + rnd() + rnd() + rnd() - 2) / 2; }
	var MULT = { hour: .04, day: .5, week: 3.5, month: 15, semester: 90, year: 180 };
	var PAGES = [['/', 4820, 7210, 176, 58, 41, 12, 90], ['/tienda/', 3105, 5120, 63, 49, 33, 7, 30], ['/producto/notebook-gamer-15/', 2210, 3890, 142, 71, 56, 21, 55], ['/categoria/placas-de-video/', 1760, 2980, 38, 46, 28, 5, 12], ['/contacto/', 540, 410, 4, 82, 74, 61, 0], ['/ofertas/', 1295, 2750, 97, 54, 39, 14, 21]];
	function key(i) { return ('0123456789abcdef'.repeat(2)).slice(i, i + 32).padEnd(32, 'a'); }
	var CSS = '*{box-sizing:border-box}body{margin:0;font-family:Arial,sans-serif;color:#1c1c1c;background:#fff}header{height:78px;display:flex;align-items:center;gap:26px;padding:0 5%;border-bottom:1px solid #eee}header b{font-size:22px}nav{display:flex;gap:22px;flex:1;font-size:15px}.s{background:#f1f1f1;padding:9px 40px 9px 14px;border-radius:20px;font-size:13px;color:#888}.ct{background:#111;color:#fff;padding:9px 16px;border-radius:4px;font-size:13px;text-decoration:none}.hero{height:430px;background:#173b4f;color:#fff;padding:90px 5%}.hero h1{font-size:46px;margin:0 0 12px;max-width:640px;line-height:1.1}.hero p{font-size:17px;max-width:520px;color:#cfe0e8}.btn{text-decoration:none;display:inline-block;background:#f59b23;color:#111;font-weight:700;padding:15px 28px;border-radius:4px;margin-top:20px}.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;padding:50px 5%}.p{border:1px solid #eee;padding:14px}.p i{display:block;height:130px;background:#f0f0ee;margin-bottom:10px}.p b{display:block;font-size:14px}.p span{color:#c70507;font-weight:700}.band{background:#f6f6f4;padding:60px 5%;text-align:center;font-size:20px}.band small{display:block;margin-top:14px;font-size:11px;color:#c9c9c4}.foot{background:#111;color:#999;padding:50px 5%;height:250px;font-size:13px}.foot a{color:#777;font-size:10px;margin-right:10px}@media(max-width:600px){nav,.s{display:none}.hero{height:360px;padding:50px 24px}.hero h1{font-size:30px}.grid{grid-template-columns:1fr 1fr}}';
	function html(v) {
		return '<!doctype html><html><head><meta charset="utf-8"><style>' + CSS + '</style></head><body>' +
			'<header class="site-header"><b>TIENDA</b><nav><span data-hot="3">Notebooks</span><span data-hot="2">Componentes</span><span data-hot="1.4">Monitores</span><span data-hot="1.2">Ofertas</span></nav><span class="s" data-hot="2.2">Buscar productos…</span><a href="#" class="ct" data-hot="2.6">Carrito</a></header>' +
			'<section class="hero"><h1 data-dead="3">' + (v ? 'Armá tu PC con cuotas' : 'Armá tu PC con cuotas fijas') + '</h1><p>Envíos a todo el país. Las cuotas tienen recargo, consultá el detalle.</p><a href="#" class="btn" data-hot="' + (v ? 6 : 9) + '">Ver ofertas</a></section>' +
			'<section class="grid"><div class="p" data-hot="' + (v ? 3 : 5) + '"><i data-dead="1.5"></i><b>Notebook Gamer 15"</b><span>$1.499.999</span></div><div class="p" data-hot="3.6"><i></i><b>Placa de video 8GB</b><span>$899.900</span></div><div class="p" data-hot="2.1"><i></i><b>Monitor 27" 144Hz</b><span>$412.300</span></div><div class="p" data-hot=".9"><i></i><b>Teclado mecánico</b><span>$98.700</span></div><div class="p" data-hot="1.3"><i></i><b>Mouse inalámbrico</b><span>$41.200</span></div><div class="p" data-hot=".7"><i></i><b>Auriculares</b><span>$77.000</span></div><div class="p" data-hot=".5"><i></i><b>Silla gamer</b><span>$289.000</span></div><div class="p" data-hot=".4"><i></i><b>Webcam HD</b><span>$52.400</span></div></section>' +
			'<section class="band">Envío gratis desde $150.000 · Garantía oficial · Retiro en sucursal<small>Consultá condiciones y medios de pago en cada producto.</small></section><footer class="foot"><a href="#">Contacto</a><a href="#">Políticas</a><a href="#">Redes</a><a href="#">Medios de pago</a></footer></body></html>';
	}
	var ghost = null;
	function ensureGhost() { if (ghost || !document.body) { return; } ghost = document.createElement('iframe'); ghost.setAttribute('aria-hidden', 'true'); ghost.style.cssText = 'position:fixed;left:-9999px;top:0;width:1280px;height:900px;border:0'; ghost.srcdoc = html(false); ghost.onload = function () { ghost.style.height = ghost.contentDocument.documentElement.scrollHeight + 'px'; }; document.body.appendChild(ghost); }
	document.addEventListener('DOMContentLoaded', ensureGhost);
	function frameDoc() { var f = document.querySelector('.abhm-view iframe'); if (f && f.contentDocument) { return f.contentDocument; } ensureGhost(); return ghost && ghost.contentDocument && ghost.contentDocument.body && ghost.contentDocument.body.children.length ? ghost.contentDocument : null; }
	function cellsFor(doc, W, H, m, dv, variant) {
		seed = 7 + (variant || 0); var cells = {}, base = 60 * m;
		function add(t, x, y, h) { var cx = Math.max(0, Math.min(99, Math.floor(x / W * 100))), cy = Math.max(0, Math.floor(y / 20)), k = t + '_' + cx + '_' + cy; if (!cells[k]) { cells[k] = [t, cx, cy, 0]; } cells[k][3] += h; }
		[].forEach.call(doc.querySelectorAll('[data-hot]'), function (el) {
			var r = el.getBoundingClientRect(), wgt = parseFloat(el.getAttribute('data-hot')), n = Math.round(wgt * base * dv);
			for (var i = 0; i < n; i++) { add(1, r.left + r.width / 2 + gauss() * r.width * .45, r.top + r.height / 2 + gauss() * r.height * .45, 1); }
			for (var j = 0; j < n * .5; j++) { add(6, r.left + r.width / 2 + gauss() * r.width, r.top + r.height / 2 + gauss() * r.height, 1); }
			if (wgt > 2.5) { for (var q = 0; q < n * .05; q++) { add(2, r.left + r.width / 2 + gauss() * 10, r.top + r.height / 2 + gauss() * 6, 1); } }
		});
		[].forEach.call(doc.querySelectorAll('[data-dead]'), function (el) { var r = el.getBoundingClientRect(), n = Math.round(parseFloat(el.getAttribute('data-dead')) * base * .5 * dv); for (var i = 0; i < n; i++) { add(4, r.left + r.width / 2 + gauss() * r.width * .4, r.top + r.height / 2 + gauss() * r.height * .4, 1); } });
		for (var s = 0; s < 400 * m * dv; s++) { add(1, rnd() * W, rnd() * H * .7, 1); }
		for (var v = 0; v < 900 * m * dv; v++) { var dpt = Math.min(10, Math.floor(Math.max(0, 5.2 + gauss() * 8))); add(3, dpt * W / 10 + 1, 0, 1); }
		return Object.keys(cells).map(function (k) { return cells[k]; }).map(function (c) { if (c[0] === 3) { c[1] = Math.min(10, Math.round(c[1] / 10)); } return c; });
	}
	function series(m, off) {
		var n = 14, out = [], t0 = Date.now() / 1000 - 14 * 86400 * (off ? 2 : 1);
		for (var i = 0; i < n; i++) { var s = 1 + Math.sin(i / 2) * .2 + i * .02 - (off ? .1 : 0), dt = new Date((t0 + i * 86400) * 1000).toISOString().slice(0, 10); out.push({ t: dt, ts: t0 + i * 86400, views: Math.round(5200 * s), clicks: Math.round(8100 * s * (1 + Math.cos(i) * .06)), rage: Math.round(180 * s) }); }
		return out;
	}
	var NOTES = [{ ts: Date.now() / 1000 - 9 * 86400, text: 'Nuevo banner de ofertas' }, { ts: Date.now() / 1000 - 4 * 86400, text: 'Campaña Meta Ads (Cyber)' }];
	var ALERTS = [{ id: 'a1', ts: Date.now() / 1000 - 7200, level: 'bad', text: 'La tasa de clics en vano subió un 41% en las últimas 24 h frente al promedio de los 7 días anteriores.', seen: false }, { id: 'a2', ts: Date.now() / 1000 - 86400, level: 'good', text: 'Los clics por visita subieron un 34% en las últimas 24 h frente al promedio de los 7 días anteriores.', seen: true }];
	var SNAPS = [0, 1, 7, 30, 190].map(function (d, i) { return { id: i + 1, page_key: key(0), path: '/', ts: Date.now() / 1000 - d * 86400 - 3600, bytes: 31000 + i * 900 }; });
	w.ABHM_DEMO = {
		pageHtml: function () { return html(false); },
		api: function (path, opt, S) {
			var q = {}; (path.split('?')[1] || '').split('&').forEach(function (p) { var kv = p.split('='); q[kv[0]] = decodeURIComponent(kv[1] || ''); });
			var ep = path.split('?')[0], off = +q.offset || 0, m = (MULT[S.range] || 3.5) * (off ? .88 : 1), dvc = q.device !== undefined ? q.device : S.device, dv = dvc === '1' ? .55 : (dvc === '2' ? .2 : (dvc === '0' ? 1.1 : 1));
			if (ep === 'settings') { S.settings = Object.assign({}, S.settings, JSON.parse((opt && opt.body) || '{}')); return S.settings; }
			if (ep === 'alerts') { return ALERTS.slice(); } if (ep === 'alerts/seen') { ALERTS.forEach(function (a) { a.seen = true; }); return ALERTS.slice(); }
			if (ep === 'notes') { if (opt && opt.method === 'POST') { var b = JSON.parse(opt.body); NOTES.push({ ts: Date.now() / 1000, text: b.text }); } return NOTES.slice().reverse(); }
			if (ep === 'snaps') { return SNAPS; }
			if (ep === 'snap') { if (opt && opt.method === 'POST') { return { id: 9, same: false }; } return { id: +q.id, created_at: '', html: html(+q.id > 1) }; }
			if (ep === 'funnel') { var f = Math.round(17000 * m * dv * (off ? .9 : 1)); return { views: f, categories: Math.round(f * .21), products: Math.round(f * .34), add_to_cart: Math.round(f * .034), orders: Math.round(f * .0081) }; }
			var doc = frameDoc();
			if (ep === 'elements') {
				var rows = [], tot = 0; if (doc) { var SEC = w.ABHM_SEC; [].forEach.call(doc.querySelectorAll('[data-hot],[data-dead]'), function (el) { var hot = parseFloat(el.getAttribute('data-hot') || 0), dd = parseFloat(el.getAttribute('data-dead') || 0), c = Math.round((hot + dd * .4) * 60 * m * dv); rows.push({ page_key: key(0), path: '/', selector: SEC.selector(el), clicks: c, rage: Math.round(c * (hot > 2.5 ? .05 : .01)), dead: Math.round(dd * 60 * m * .5 * dv) }); tot += c; }); }
				rows.sort(function (a, b) { return b.clicks - a.clicks; }); return { elements: rows, total_clicks: tot * 2 };
			}
			if (ep === 'sections') {
				var list = doc ? w.ABHM_SEC.sections(doc) : [], pv = Math.round(16870 * m / 3.5 * dv), out = [];
				var seen = [1, .97, .86, .62, .41, .22];
				list.forEach(function (el, i) { var hot = 0, dead = 0; [].forEach.call(el.querySelectorAll('[data-hot]'), function (e) { hot += parseFloat(e.getAttribute('data-hot')); }); [].forEach.call(el.querySelectorAll('[data-dead]'), function (e) { dead += parseFloat(e.getAttribute('data-dead')); }); var v = Math.round(pv * (seen[i] || .2)); out.push({ sec: w.ABHM_SEC.secKey(el), views: v, dwell: Math.round(v * (i === 1 ? 5200 : (i === 2 ? 2900 : (i === 3 ? 900 : 1800)))), clicks: Math.round(hot * 60 * m * dv), rage: Math.round(hot * 60 * m * dv * (i === 1 ? .06 : .01)), dead: Math.round(dead * 60 * m * .5 * dv + (i === 1 ? 40 : 0)) }); });
				return { sections: out, page_views: pv };
			}
			if (ep === 'data') {
				var pages = PAGES.map(function (p, i) { var v = Math.round(p[1] * m * dv); return { key: key(i), path: p[0], views: v, clicks: Math.round(p[2] * m * dv), rage: Math.round(p[3] * m * dv), dead: Math.round(p[7] * m * dv), scroll: p[4], r50: p[5], r90: p[6] }; });
				var res = { pages: pages, series: series(m, off), layout: 1, since: '2026-12-01 00:00:00', until: '2026-12-15 00:00:00', notes: off ? [] : NOTES };
				if (q.page && doc) { var fr = document.querySelector('.abhm-view iframe') || ghost; res.cells = cellsFor(doc, fr.clientWidth, doc.documentElement.scrollHeight, m, dv, off ? 31 : 0); }
				return res;
			}
			return {};
		}
	};
})(window);
