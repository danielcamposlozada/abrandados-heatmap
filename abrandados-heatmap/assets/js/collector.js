/* Abrandados Heatmap - recolector v0.2
 * Privacidad: nunca se lee lo que escribe el usuario ni el contenido de la pagina.
 * Solo se guarda la posicion y un selector estructural (tag#id.clase). */
(function (w, d) {
	'use strict';
	var cfg = w.ABHM;
	if (!cfg || !cfg.endpoint || !w.navigator.sendBeacon) { return; }
	if (cfg.sample < 100 && Math.random() * 100 >= cfg.sample) { return; }

	var MAX_EVENTS = 50, FLUSH_MS = 10000, RAGE_MS = 700, RAGE_PX = 30;
	var queue = [], sent = 0, maxDepth = 0, lastClicks = [];

	function sid() {
		try {
			var s = w.sessionStorage.getItem('abhm_s');
			if (!s) { s = Math.random().toString(36).slice(2) + Date.now().toString(36); w.sessionStorage.setItem('abhm_s', s); }
			return s;
		} catch (e) { return 'na' + Math.random().toString(36).slice(2); }
	}
	var SID = sid();

	function cls(el) {
		var c = el.className;
		if (typeof c !== 'string' || !c) { return ''; }
		return c.trim().split(/\s+/).slice(0, 2).join('.').replace(/[^\w.\-]/g, '');
	}
	function selector(el) {
		var parts = [], n = 0;
		while (el && el.nodeType === 1 && el !== d.body && n < 4) {
			var p = el.tagName.toLowerCase();
			if (el.id) { p += '#' + String(el.id).replace(/[^\w\-]/g, ''); }
			var c = cls(el);
			if (c) { p += '.' + c; }
			parts.unshift(p); el = el.parentElement; n++;
		}
		return parts.join('>').slice(0, 190);
	}
	function device() { var x = w.innerWidth; return x < 768 ? 1 : (x < 1024 ? 2 : 0); }
	function push(t, x, y, sel) {
		if (sent + queue.length >= MAX_EVENTS) { return; }
		queue.push({ t: t, x: x, y: y, s: sel || '' });
	}
	function docW() { return Math.max(d.documentElement.scrollWidth, d.documentElement.clientWidth, 1); }

	d.addEventListener('click', function (e) {
		var el = e.target;
		if (!el || el.nodeType !== 1) { return; }
		var px = Math.round(e.pageX), py = Math.round(e.pageY);
		var x = Math.min(1000, Math.round(px / docW() * 1000)), sel = selector(el);
		push(1, x, py, sel);
		var now = Date.now();
		lastClicks = lastClicks.filter(function (c) { return now - c.t < RAGE_MS; });
		lastClicks.push({ t: now, x: px, y: py });
		if (lastClicks.length >= 3) {
			var a = lastClicks[0];
			if (lastClicks.every(function (c) { return Math.abs(c.x - a.x) < RAGE_PX && Math.abs(c.y - a.y) < RAGE_PX; })) {
				push(2, x, py, sel); lastClicks = [];
			}
		}
	}, true);

	function onScroll() {
		var h = Math.max(d.documentElement.scrollHeight, 1);
		var depth = Math.min(100, Math.round((w.pageYOffset + w.innerHeight) / h * 100));
		if (depth > maxDepth) { maxDepth = depth; }
	}
	w.addEventListener('scroll', onScroll, { passive: true });
	onScroll();

	function flush(final) {
		if (final && maxDepth > 0) { push(3, maxDepth, 0, ''); maxDepth = 0; }
		if (!queue.length) { return; }
		var batch = queue.splice(0, queue.length); sent += batch.length;
		var body = JSON.stringify({ sid: SID, path: w.location.pathname, v: cfg.layout, dv: device(), ev: batch });
		w.navigator.sendBeacon(cfg.endpoint, new Blob([body], { type: 'text/plain' }));
	}
	var timer = w.setInterval(function () { flush(false); }, FLUSH_MS);
	d.addEventListener('visibilitychange', function () { if (d.visibilityState === 'hidden') { flush(true); } });
	w.addEventListener('pagehide', function () { w.clearInterval(timer); flush(true); });
})(window, document);
