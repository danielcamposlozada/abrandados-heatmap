/* Datos de demostracion SOLO para previsualizar el panel (no se incluye en el plugin). */
(function (w) {
	'use strict';
	var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
	function gauss() { return (rnd() + rnd() + rnd() + rnd() - 2) / 2; }
	var MULT = { hour: .04, day: .5, week: 3.5, month: 15, semester: 90, year: 180 };
	var PAGES = [['/', 4820, 7210, 176, 58, 41, 12], ['/tienda/', 3105, 5120, 63, 49, 33, 7], ['/producto/notebook-gamer-15/', 2210, 3890, 142, 71, 56, 21], ['/categoria/placas-de-video/', 1760, 2980, 38, 46, 28, 5], ['/contacto/', 540, 410, 4, 82, 74, 61], ['/ofertas/', 1295, 2750, 97, 54, 39, 14]];
	function key(i) { return ('0123456789abcdef'.repeat(2)).slice(i, i + 32).padEnd(32, 'a'); }
	var HTML = '<!doctype html><html><head><meta charset="utf-8"><style>*{box-sizing:border-box}body{margin:0;font-family:Arial,sans-serif;color:#1c1c1c;background:#fff}header{height:78px;display:flex;align-items:center;gap:26px;padding:0 5%;border-bottom:1px solid #eee}header b{font-size:22px}nav{display:flex;gap:22px;flex:1;font-size:15px}.s{background:#f1f1f1;padding:9px 40px 9px 14px;border-radius:20px;font-size:13px;color:#888}.ct{background:#111;color:#fff;padding:9px 16px;border-radius:4px;font-size:13px}.hero{height:430px;background:#173b4f;color:#fff;padding:90px 5%}.hero h1{font-size:46px;margin:0 0 12px;max-width:640px;line-height:1.1}.hero p{font-size:17px;max-width:520px;color:#cfe0e8}.btn{text-decoration:none;display:inline-block;background:#f59b23;color:#111;font-weight:700;padding:15px 28px;border-radius:4px;margin-top:20px}.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;padding:50px 5%}.p{border:1px solid #eee;padding:14px}.p i{display:block;height:130px;background:#f0f0ee;margin-bottom:10px}.p b{display:block;font-size:14px}.p span{color:#c70507;font-weight:700}.band{background:#f6f6f4;padding:60px 5%;text-align:center;font-size:20px}.foot{background:#111;color:#999;padding:50px 5%;height:250px;font-size:13px}@media(max-width:600px){nav,.s{display:none}.hero{height:360px;padding:50px 24px}.hero h1{font-size:30px}.grid{grid-template-columns:1fr 1fr}}</style></head><body>' +
		'<header><b>TIENDA</b><nav><span data-hot="3">Notebooks</span><span data-hot="2">Componentes</span><span data-hot="1.4">Monitores</span><span data-hot="1.2">Ofertas</span></nav><span class="s" data-hot="2.2">Buscar productos…</span><a href="#" class="ct" data-hot="2.6">Carrito</a></header>' +
		'<section class="hero"><h1>Armá tu PC con cuotas fijas</h1><p>Envíos a todo el país. Las cuotas tienen recargo, consultá el detalle.</p><a href="#" class="btn" data-hot="9">Ver ofertas</a></section>' +
		'<section class="grid"><div class="p" data-hot="5"><i></i><b>Notebook Gamer 15"</b><span>$1.499.999</span></div><div class="p" data-hot="3.6"><i></i><b>Placa de video 8GB</b><span>$899.900</span></div><div class="p" data-hot="2.1"><i></i><b>Monitor 27" 144Hz</b><span>$412.300</span></div><div class="p" data-hot=".9"><i></i><b>Teclado mecánico</b><span>$98.700</span></div><div class="p" data-hot="1.3"><i></i><b>Mouse inalámbrico</b><span>$41.200</span></div><div class="p" data-hot=".7"><i></i><b>Auriculares</b><span>$77.000</span></div><div class="p" data-hot=".5"><i></i><b>Silla gamer</b><span>$289.000</span></div><div class="p" data-hot=".4"><i></i><b>Webcam HD</b><span>$52.400</span></div></section>' +
		'<section class="band">Envío gratis desde $150.000 · Garantía oficial · Retiro en sucursal</section><section class="foot">Contacto · Políticas · Redes · Medios de pago</section></body></html>';
	w.ABHM_DEMO = {
		pageHtml: function () { return HTML; },
		api: function (path, opt, S) {
			if (path.indexOf('settings') === 0) { S.settings = Object.assign({}, S.settings, JSON.parse((opt && opt.body) || '{}')); return Promise.resolve(S.settings); }
			var m = MULT[S.range] || 3.5, dv = S.device === '1' ? .55 : 1;
			var pages = PAGES.map(function (p, i) { var v = Math.round(p[1] * m * dv); return { key: key(i), path: p[0], views: v, clicks: Math.round(p[2] * m * dv), rage: Math.round(p[3] * m * dv), scroll: p[4], r50: p[5], r90: p[6] }; });
			var out = { pages: pages, layout: 1 };
			if (path.indexOf('page=') > -1) {
				seed = 7; var fr = document.querySelector('#abhm-view iframe'), doc = fr.contentDocument, W = fr.clientWidth, H = doc.documentElement.scrollHeight, cells = {}, base = 60 * m;
				function add(t, x, y, h) { var cx = Math.max(0, Math.min(99, Math.floor(x / W * 100))), cy = Math.max(0, Math.floor(y / 20)), k = t + '_' + cx + '_' + cy; if (!cells[k]) { cells[k] = [t, cx, cy, 0]; } cells[k][3] += h; }
				[].forEach.call(doc.querySelectorAll('[data-hot]'), function (el) {
					var r = el.getBoundingClientRect(), wgt = parseFloat(el.getAttribute('data-hot')), n = Math.round(wgt * base * dv);
					for (var i = 0; i < n; i++) { add(1, r.left + r.width / 2 + gauss() * r.width * .45, r.top + r.height / 2 + gauss() * r.height * .45, 1); }
					if (wgt > 2.5) { for (var j = 0; j < n * .05; j++) { add(2, r.left + r.width / 2 + gauss() * 10, r.top + r.height / 2 + gauss() * 6, 1); } }
				});
				for (var s = 0; s < 400 * m * dv; s++) { add(1, rnd() * W, rnd() * H * .7, 1); }
				for (var v = 0; v < 900 * m * dv; v++) { var dpt = Math.min(10, Math.floor(Math.max(0, 5.2 + gauss() * 8)) ); add(3, dpt * W / 10 + 1, 0, 1); }
				out.cells = Object.keys(cells).map(function (k) { return cells[k]; }).map(function (c) { if (c[0] === 3) { c[1] = Math.min(10, Math.round(c[1] / 10)); } return c; });
			}
			return Promise.resolve(out);
		}
	};
})(window);
