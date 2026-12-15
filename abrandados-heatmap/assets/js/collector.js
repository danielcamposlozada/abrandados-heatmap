/* Abrandados Heatmap - recolector v0.3
 * Privacidad: nunca se lee lo que escribe el usuario ni el contenido de la pagina.
 * Solo posiciones, un selector estructural y tiempos de visibilidad por seccion. */
(function (w, d) {
	'use strict';
	var cfg = w.ABHM;
	if (!cfg || !cfg.endpoint || !w.navigator.sendBeacon) { return; }
	if (cfg.sample < 100 && Math.random() * 100 >= cfg.sample) { return; }

	var MAX_EVENTS = 80, FLUSH_MS = 10000, RAGE_MS = 700, RAGE_PX = 30, DEAD_MS = 600, MOVE_MS = 150;
	var queue = [], sent = 0, maxDepth = 0, lastClicks = [], moves = {}, lastMove = 0, secs = [], secsDone = {};

	function sid() {
		try {
			var s = w.sessionStorage.getItem('abhm_s');
			if (!s) { s = Math.random().toString(36).slice(2) + Date.now().toString(36); w.sessionStorage.setItem('abhm_s', s); }
			return s;
		} catch (e) { return 'na' + Math.random().toString(36).slice(2); }
	}
	var SID = sid();

	/*SEC-BEGIN*/
	function cls(el) {
		var c = el.className;
		if (typeof c !== 'string' || !c) { return ''; }
		return c.trim().split(/\s+/).filter(function (x) { return !/^(is|has|js|active|current|open|show|loaded|lazy|vs-actual)|\d{3,}|^(in|out)$/.test(x); }).slice(0, 2).join('.').replace(/[^\w.\-]/g, '');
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
	function secKey(el) {
		var k = el.getAttribute('data-abhm');
		if (k) { return String(k).replace(/[^\w\-]/g, '').slice(0, 60); }
		var s = selector(el), i = 0, p = el.previousElementSibling;
		while (p) { if (p.tagName === el.tagName && cls(p) === cls(el)) { i++; } p = p.previousElementSibling; }
		return (i ? s + '~' + i : s).slice(-120);
	}
	function big(el) { var r = el.getBoundingClientRect(), dw = el.ownerDocument.documentElement.clientWidth; return r.height >= 60 && r.width >= 200 && r.right > 0 && r.left < dw; }
	function isFixed(e) { try { return !/^(HEADER|NAV)$/.test(e.tagName) && e.ownerDocument.defaultView.getComputedStyle(e).position === 'fixed'; } catch (er) { return false; } }
	function kidsOf(el) { return [].filter.call(el.children, function (e) { return !/^(SCRIPT|STYLE|LINK|NOSCRIPT|IFRAME|TEMPLATE)$/.test(e.tagName) && e.offsetHeight > 0 && !isFixed(e); }); }
	function sections(doc) {
		var out = [];
		function add(el) { if (out.indexOf(el) < 0 && big(el)) { out.push(el); } }
		function walk(el, depth) {
			var k = kidsOf(el);
			if (depth < 7 && el.offsetHeight > 1400 && k.length >= 1) { k.forEach(function (c) { walk(c, depth + 1); }); } else { add(el); }
		}
		[].forEach.call(doc.querySelectorAll('[data-abhm]'), add);
		if (out.length < 2) { kidsOf(doc.body).forEach(function (c) { walk(c, 0); }); }
		return out.slice(0, 30);
	}
	/*SEC-END*/

	function secOf(el) {
		while (el && el !== d.body) { for (var i = 0; i < secs.length; i++) { if (secs[i].el === el) { return secs[i].key; } } el = el.parentElement; }
		return '';
	}
	function device() { var x = w.innerWidth; return x < 768 ? 1 : (x < 1024 ? 2 : 0); }
	function push(t, x, y, sel, c, n) {
		if (sent + queue.length >= MAX_EVENTS) { return; }
		var e = { t: t, x: x, y: y, s: sel || '' };
		if (c) { e.c = c; } if (n && n > 1) { e.n = n; }
		queue.push(e);
	}
	function docW() { return Math.max(d.documentElement.scrollWidth, d.documentElement.clientWidth, 1); }
	var INTER = 'a,button,input,select,textarea,summary,label,[role=button],[role=link],[onclick],[tabindex]';

	d.addEventListener('click', function (e) {
		var el = e.target;
		if (!el || el.nodeType !== 1) { return; }
		var px = Math.round(e.pageX), py = Math.round(e.pageY);
		var x = Math.min(1000, Math.round(px / docW() * 1000)), sel = selector(el), sc = secOf(el);
		push(1, x, py, sel, sc);
		var now = Date.now();
		lastClicks = lastClicks.filter(function (c) { return now - c.t < RAGE_MS; });
		lastClicks.push({ t: now, x: px, y: py });
		if (lastClicks.length >= 3) {
			var a = lastClicks[0];
			if (lastClicks.every(function (c) { return Math.abs(c.x - a.x) < RAGE_PX && Math.abs(c.y - a.y) < RAGE_PX; })) { push(2, x, py, sel, sc); lastClicks = []; }
		}
		// clic muerto: elemento sin interaccion y la pagina no cambia
		var inter = el.closest && el.closest(INTER), ptr = false;
		try { ptr = w.getComputedStyle(el).cursor === 'pointer'; } catch (er) { /* sin estilo */ }
		if (!inter && !ptr && w.MutationObserver) {
			var changed = false, mo = new w.MutationObserver(function () { changed = true; });
			mo.observe(d.body, { subtree: true, childList: true, attributes: true });
			w.setTimeout(function () { mo.disconnect(); if (!changed) { push(4, x, py, sel, sc); } }, DEAD_MS);
		}
	}, true);

	d.addEventListener('mousemove', function (e) {
		var t = Date.now(); if (t - lastMove < MOVE_MS) { return; } lastMove = t;
		var k = Math.min(99, Math.floor(e.pageX / docW() * 100)) + '_' + Math.floor(e.pageY / 20);
		moves[k] = (moves[k] || 0) + 1;
	}, { passive: true });

	function onScroll() {
		var h = Math.max(d.documentElement.scrollHeight, 1);
		var depth = Math.min(100, Math.round((w.pageYOffset + w.innerHeight) / h * 100));
		if (depth > maxDepth) { maxDepth = depth; }
	}
	w.addEventListener('scroll', onScroll, { passive: true });
	onScroll();

	/* Tiempo visible por seccion */
	function startSections() {
		var list = [];
		try { list = sections(d); } catch (e) { return; }
		list.forEach(function (el) { secs.push({ el: el, key: secKey(el), ms: 0, since: 0, sent: 0, seen: false }); });
		if (!w.IntersectionObserver) { return; }
		var io = new w.IntersectionObserver(function (entries) {
			entries.forEach(function (en) {
				var s = secs.filter(function (x) { return x.el === en.target; })[0]; if (!s) { return; }
				var vis = en.intersectionRatio >= 0.5 || en.intersectionRect.height >= w.innerHeight * 0.5;
				s.vis = vis;
				if (vis && !s.since && d.visibilityState === 'visible') { s.since = Date.now(); }
				if (!vis && s.since) { s.ms += Date.now() - s.since; s.since = 0; }
			});
		}, { threshold: [0, 0.25, 0.5, 0.75, 1] });
		secs.forEach(function (s) { io.observe(s.el); });
	}
	w.setTimeout(startSections, 1500);

	function closeSecs(final) {
		var now = Date.now();
		secs.forEach(function (s) {
			if (s.since) { s.ms += now - s.since; s.since = final ? 0 : now; }
			var delta = s.ms - s.sent;
			if (final && delta >= 300) { push(s.seen ? 7 : 5, 0, Math.round(delta), '', s.key); s.sent = s.ms; s.seen = true; }
		});
	}

	function flush(final) {
		if (final) {
			closeSecs(true);
			if (maxDepth > 0) { push(3, maxDepth, 0, ''); maxDepth = 0; }
			var ks = Object.keys(moves).sort(function (a, b) { return moves[b] - moves[a]; }).slice(0, 25);
			ks.forEach(function (k) { var p = k.split('_'); push(6, +p[0] * 10 + 5, +p[1] * 20 + 10, '', '', Math.min(moves[k], 60000)); });
			moves = {};
		}
		if (!queue.length) { return; }
		var batch = queue.splice(0, queue.length); sent += batch.length;
		var body = JSON.stringify({ sid: SID, path: w.location.pathname, v: cfg.layout, dv: device(), ev: batch });
		w.navigator.sendBeacon(cfg.endpoint, new Blob([body], { type: 'text/plain' }));
	}
	var timer = w.setInterval(function () { flush(false); }, FLUSH_MS);
	d.addEventListener('visibilitychange', function () {
		if (d.visibilityState === 'hidden') { flush(true); }
		else { secs.forEach(function (s) { if (s.vis && !s.since) { s.since = Date.now(); } }); }
	});
	w.addEventListener('pagehide', function () { w.clearInterval(timer); flush(true); });
})(window, document);
