/* Hot Finger - panel v0.2. Render sin dependencias. */
(function (w, d) {
	'use strict';
	var A = w.ABHM_ADMIN || {};
	var root = d.getElementById('abhm-app');
	if (!root) { return; }
	var HF_MARK = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" aria-hidden="true" focusable="false"><rect width="512" height="512" rx="96" fill="#000"/><g fill="#1f3fe0"><rect x="88" y="88" width="104" height="104"/><rect x="204" y="88" width="104" height="104" opacity=".55"/><rect x="320" y="88" width="104" height="104" opacity=".25"/><rect x="88" y="204" width="104" height="104" opacity=".55"/><rect x="88" y="320" width="104" height="104" opacity=".25"/></g><rect x="204" y="204" width="104" height="104" fill="#dcdcd7"/><rect x="320" y="204" width="104" height="104" fill="#1f3fe0"/><rect x="204" y="320" width="104" height="104" fill="#1f3fe0"/><rect x="320" y="320" width="104" height="104" fill="#e8231a"/></svg>';
	function hfLock() { return '<span class="hfm">' + HF_MARK + '</span><span class="hft"><b><em>Hot</em> Finger</b><i>mapa de calor</i></span>'; }
	var LOGO = "<svg role=\"img\" aria-label=\"Abrandados, Brand Growth Company\" viewBox=\"0 0 220 38\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M37.254 31.1699L35.5618 26.7392L32.72 19.3245L29.4131 10.7086L28.8447 9.23599L25.3828 0.193762C23.794 0.0904223 22.2051 0.0129175 20.5905 0C20.1771 0 19.7637 0 19.3375 0C18.9112 0 18.5107 0 18.0845 0C16.4827 0.025835 14.8809 0.0904223 13.2921 0.193762L9.8302 9.23599L9.26183 10.7086L5.95496 19.3245L3.11311 26.7392L1.42092 31.1699L0 34.8772C0.710461 35.0451 1.43384 35.1872 2.15722 35.3422C6.79459 36.2723 11.5611 36.8277 16.431 36.9956C16.9736 36.2981 17.3998 35.5231 17.7099 34.6705C14.5322 33.2883 12.1683 28.1988 12.1683 24.8016C12.1683 24.4657 12.1941 24.1428 12.2328 23.8198C12.2587 23.6002 12.3104 23.3677 12.362 23.161C13.0983 20.0221 15.9143 17.6711 19.2729 17.6453C19.2987 17.6453 19.3116 17.6453 19.3375 17.6453C19.3633 17.6453 19.3762 17.6453 19.402 17.6453C22.7606 17.6711 25.5766 20.0221 26.3129 23.161C26.3646 23.3806 26.4033 23.6002 26.4421 23.8198C26.4808 24.1428 26.5067 24.4657 26.5067 24.8016C26.5067 26.3904 25.99 28.3539 25.1116 30.1365V30.1623C25.047 30.2656 24.9953 30.369 24.9307 30.4852V30.5111C23.9232 32.3841 22.541 33.9859 20.9651 34.6834C20.4484 34.9159 19.8929 35.0451 19.3375 35.0451C19.7379 35.3293 20.5646 35.6264 21.3784 35.6522C21.6239 36.1302 21.908 36.5823 22.231 37.0086C27.1009 36.8536 31.8674 36.2852 36.5048 35.3551C37.2282 35.213 37.9386 35.058 38.662 34.8901L37.2411 31.1828L37.254 31.1699ZM19.3375 14.6226C18.9758 12.7625 17.9036 11.1478 16.4052 10.1015C17.9036 9.05515 18.9887 7.44047 19.3375 5.58035C19.6992 7.44047 20.7713 9.05515 22.2697 10.1015C20.7713 11.1478 19.6862 12.7625 19.3375 14.6226Z\" fill=\"currentColor\"></path><path d=\"M20.9129 29.3225C21.7138 29.6325 22.8763 28.3795 23.5351 26.8036C23.7676 26.2352 23.8451 25.6539 23.7806 25.176C23.703 24.6205 23.4318 24.1813 23.0055 24.0134C22.2046 23.7034 21.1583 24.388 20.6545 25.6927C20.0474 27.2686 20.1249 28.9479 20.887 29.2967C20.887 29.2967 20.9129 29.3096 20.9258 29.3096L20.9129 29.3225Z\" fill=\"currentColor\"></path><path d=\"M15.6948 24.0134C15.2685 24.1814 14.9972 24.6206 14.9197 25.176C14.8551 25.654 14.9197 26.2352 15.1651 26.8036C15.8239 28.3795 16.9865 29.6196 17.7874 29.3225C17.7874 29.3225 17.8132 29.3096 17.8261 29.3096C18.5883 28.9608 18.6529 27.2816 18.0587 25.7056C17.5549 24.401 16.4956 23.7163 15.7077 24.0263L15.6948 24.0134Z\" fill=\"currentColor\"></path><path d=\"M82.4643 12.7034C82.2318 12.3159 81.9476 11.9542 81.6376 11.6184C81.3147 11.2825 80.9659 11.0112 80.5913 10.7916C81.1855 10.2749 81.6247 9.68074 81.9476 8.98319C82.2706 8.28565 82.4127 7.57519 82.4127 6.83889C82.4127 6.20594 82.2964 5.57298 82.0768 4.96586C81.8572 4.35874 81.5085 3.80328 81.0693 3.31242C80.8238 3.02824 80.5396 2.76989 80.2038 2.53737C79.8679 2.30486 79.5062 2.1111 79.1187 1.94317C78.7312 1.77524 78.3308 1.64607 77.9303 1.54273C77.5169 1.43939 77.1294 1.40063 76.7548 1.40063H68.6814V20.6218H77.6461C78.4212 20.6218 79.1575 20.4797 79.8292 20.1826C80.5009 19.8855 81.0951 19.498 81.6118 19.0201C82.1285 18.5292 82.516 17.9608 82.8002 17.302C83.0844 16.6433 83.2265 15.9457 83.2265 15.2094C83.2265 14.809 83.1619 14.3827 83.0456 13.9435C82.9294 13.5043 82.7485 13.1039 82.516 12.7034H82.4643ZM74.2488 5.50839H75.3597C75.8635 5.50839 76.2898 5.67632 76.6644 6.01217C77.0261 6.34803 77.2069 6.74847 77.2069 7.22642C77.2069 7.70436 77.0261 8.10481 76.6644 8.45358C76.3027 8.80235 75.8635 8.97028 75.3597 8.97028H74.2488V7.05849C73.6934 5.92175 72.9183 5.50839 72.9183 5.50839H74.2488ZM76.9744 15.9328C76.574 16.3074 76.096 16.5012 75.5147 16.5012H74.0809V13.9048C73.5513 13.0005 72.9054 12.6518 72.9054 12.6518H75.5018C76.0702 12.6518 76.5611 12.8455 76.9615 13.2201C77.3619 13.5947 77.5557 14.0468 77.5557 14.5765C77.5557 15.1061 77.3619 15.5582 76.9615 15.9328H76.9744Z\" fill=\"currentColor\"></path><path d=\"M128.877 8.93099L125.609 1.37427H120.442V20.6084H125.506V13.6588L129.213 20.6084H134.406V1.37427H128.877V8.93099Z\" fill=\"currentColor\"></path><path d=\"M202.571 3.91935C201.693 3.01513 200.659 2.30467 199.471 1.78797C198.283 1.27127 197.017 1 195.66 1C194.304 1 193.038 1.25835 191.85 1.78797C190.661 2.30467 189.628 3.02804 188.75 3.91935C187.871 4.81066 187.174 5.88281 186.657 7.09705C186.14 8.31129 185.895 9.60304 185.895 10.9852C185.895 12.3674 186.153 13.6591 186.657 14.8734C187.174 16.0876 187.858 17.1468 188.75 18.0511C189.641 18.9553 190.661 19.6658 191.85 20.1825C193.038 20.6992 194.304 20.9704 195.66 20.9704C197.017 20.9704 198.283 20.7121 199.471 20.1825C200.659 19.6658 201.693 18.9424 202.571 18.0511C203.45 17.1598 204.147 16.0876 204.664 14.8734C205.181 13.6591 205.426 12.3674 205.426 10.9852C205.426 9.60304 205.168 8.31129 204.664 7.09705C204.147 5.88281 203.463 4.82357 202.571 3.91935ZM199.523 12.5999C199.303 13.1166 199.019 13.5558 198.657 13.9433C198.296 14.3179 197.856 14.6279 197.353 14.8475C196.849 15.0671 196.319 15.1834 195.738 15.1834C195.157 15.1834 194.627 15.0671 194.123 14.8475C193.619 14.6279 193.18 14.3308 192.806 13.9433C192.431 13.5687 192.134 13.1166 191.927 12.5999C191.708 12.0832 191.604 11.5407 191.604 10.9594C191.604 10.3781 191.708 9.82264 191.927 9.31885C192.147 8.80216 192.444 8.36296 192.806 7.98835C193.18 7.61375 193.619 7.31665 194.123 7.09705C194.627 6.87745 195.157 6.76119 195.738 6.76119C196.319 6.76119 196.849 6.87745 197.353 7.09705C197.856 7.31665 198.283 7.61375 198.657 7.98835C199.032 8.36296 199.316 8.80216 199.523 9.31885C199.742 9.83555 199.846 10.3781 199.846 10.9594C199.846 11.5407 199.742 12.0961 199.523 12.5999Z\" fill=\"currentColor\"></path><path d=\"M97.8883 11.463C98.2629 10.5459 98.4567 9.62876 98.4696 8.68578C98.4825 7.74281 98.3275 6.82566 97.9916 5.92144C97.6558 5.01722 97.1391 4.21633 96.4415 3.50587C95.8473 2.88583 95.1498 2.36914 94.3489 1.96869C93.548 1.56825 92.7213 1.36157 91.8946 1.36157H84.7512V20.6086H90.2024V15.5062H91.0937L94.5039 20.6086H100.368L96.2607 13.9174C96.9582 13.194 97.4879 12.3802 97.8625 11.463H97.8883ZM92.6825 9.75793C92.3338 10.1196 91.9075 10.3005 91.4037 10.3005H90.1636V7.92365C89.6082 6.95484 88.7686 6.60607 88.7686 6.60607H91.4037C91.9075 6.60607 92.3338 6.78691 92.6825 7.13568C93.0313 7.48445 93.1993 7.92365 93.1993 8.44035C93.1993 8.95705 93.0313 9.39624 92.6825 9.75793V9.75793Z\" fill=\"currentColor\"></path><path d=\"M219.08 12.3542C218.86 11.7858 218.563 11.2691 218.188 10.8041C217.814 10.3391 217.362 9.9257 216.832 9.56401C216.315 9.21524 215.747 8.93106 215.114 8.73729L212.84 7.98808C211.6 7.58764 211.678 6.24422 213.202 6.2313C213.331 6.2313 213.473 6.2313 213.615 6.24422C214.223 6.33464 214.894 6.47673 215.618 6.6705C216.341 6.86426 216.987 7.08386 217.542 7.30345V1.91687C216.677 1.61976 215.824 1.41308 214.985 1.30974C214.08 1.19349 213.163 1.15473 212.246 1.19349C211.536 1.19349 210.787 1.29683 210.011 1.51642C209.301 1.69727 208.694 1.95562 208.177 2.30439C207.66 2.65316 207.247 3.0536 206.898 3.4928C206.562 3.94491 206.317 4.43577 206.162 4.96539C206.007 5.49501 205.93 6.05046 205.93 6.60591C205.93 7.29054 206.072 7.98808 206.356 8.67271C206.64 9.35733 207.028 10.0032 207.518 10.5974C208.009 11.1916 208.591 11.7083 209.275 12.1604C209.947 12.6125 210.696 12.9355 211.51 13.1292C211.704 13.1809 211.897 13.2455 212.104 13.323C212.311 13.4005 212.505 13.5038 212.685 13.6201C212.866 13.7364 213.021 13.8785 213.137 14.0464C213.254 14.2143 213.318 14.4081 213.318 14.6147C213.28 14.9118 213.176 15.1185 212.982 15.2348C212.789 15.351 212.556 15.4156 212.285 15.4285C211.833 15.4285 211.419 15.364 211.019 15.2219C210.632 15.0798 210.231 14.9248 209.844 14.7698L208.629 14.3176C208.371 14.2143 208.113 14.111 207.854 14.0076C207.596 13.9043 207.338 13.8139 207.079 13.7234L205.839 19.433C206.614 19.7301 207.26 19.9626 207.751 20.1176C208.242 20.2726 208.72 20.4147 209.198 20.518C209.598 20.6085 210.037 20.673 210.528 20.6989C211.019 20.7376 211.51 20.7376 212.04 20.7247C212.311 20.7247 212.582 20.7247 212.815 20.7118C213.06 20.7118 213.241 20.686 213.357 20.673C214.235 20.5697 215.062 20.3372 215.811 20.0013C216.561 19.6655 217.206 19.2004 217.749 18.645C218.292 18.0895 218.705 17.4308 219.002 16.6815C219.299 15.9323 219.441 15.0798 219.428 14.1497C219.428 13.5168 219.325 12.9096 219.105 12.3413L219.08 12.3542Z\" fill=\"currentColor\"></path><path d=\"M55.1827 1.37427L49.3699 20.6213H54.821L55.1052 19.4975C54.7177 18.7095 54.0072 18.3349 54.0072 18.3349H61.086L61.6802 20.6213H67.1314L61.3185 1.37427H55.1957H55.1827ZM57.1591 12.9483L58.2442 8.51763L59.3034 12.9483H57.1462H57.1591Z\" fill=\"currentColor\"></path><path d=\"M106.969 1.37427L101.156 20.6213H106.608L106.892 19.4975C106.504 18.7095 105.794 18.3349 105.794 18.3349H112.873L113.467 20.6213H118.918L113.105 1.37427H106.982H106.969ZM108.946 12.9483L110.031 8.51763L111.09 12.9483H108.933H108.946Z\" fill=\"currentColor\"></path><path d=\"M156.198 1.37427L150.385 20.6213H155.836L156.12 19.4975C155.733 18.7095 155.022 18.3349 155.022 18.3349H162.101L162.695 20.6213H168.146L162.333 1.37427H156.211H156.198ZM158.174 12.9483L159.259 8.51763L160.318 12.9483H158.161H158.174Z\" fill=\"currentColor\"></path><path d=\"M181.749 4.1905C180.896 3.31211 179.902 2.62748 178.765 2.1237C177.628 1.61992 176.401 1.36157 175.109 1.36157H169.658V20.6086H175.109C176.414 20.6086 177.628 20.3503 178.765 19.8465C179.902 19.3427 180.909 18.6581 181.749 17.7797C182.601 16.9013 183.273 15.8808 183.764 14.7182C184.255 13.5557 184.5 12.3027 184.5 10.9722C184.5 9.64167 184.255 8.4016 183.764 7.23902C183.273 6.07645 182.601 5.06889 181.749 4.1905V4.1905ZM178.816 12.5352C178.61 13.0261 178.326 13.4652 177.964 13.8269C177.602 14.1886 177.176 14.4728 176.672 14.6795C176.181 14.8862 175.652 14.9895 175.096 14.9895V8.22075C174.902 7.87198 174.67 7.61363 174.45 7.40695C174.05 7.04526 173.701 6.90317 173.701 6.90317H175.096C175.096 6.90317 175.161 6.90317 175.2 6.90317H175.303C175.781 6.929 176.233 7.03234 176.672 7.21319C177.163 7.41987 177.589 7.71697 177.964 8.07866C178.326 8.44035 178.61 8.86663 178.816 9.37041C179.023 9.86127 179.126 10.3909 179.126 10.9593C179.126 11.5276 179.023 12.0572 178.816 12.5481V12.5352Z\" fill=\"currentColor\"></path><path d=\"M151.34 10.9722C151.34 9.64167 151.095 8.4016 150.604 7.23902C150.113 6.07645 149.442 5.06889 148.589 4.1905C147.736 3.31211 146.742 2.62748 145.605 2.1237C144.468 1.61992 143.241 1.36157 141.949 1.36157H136.498V20.6086H141.949C143.254 20.6086 144.468 20.3503 145.605 19.8465C146.742 19.3427 147.749 18.6581 148.589 17.7797C149.442 16.9013 150.113 15.8808 150.604 14.7182C151.095 13.5557 151.34 12.3027 151.34 10.9722V10.9722ZM145.657 12.5352C145.45 13.0261 145.166 13.4652 144.804 13.8269C144.443 14.1886 144.016 14.4728 143.512 14.6795C143.022 14.8862 142.492 14.9895 141.937 14.9895V8.22075C141.381 7.25194 140.541 6.90317 140.541 6.90317H141.937C142.492 6.90317 143.009 7.00651 143.512 7.22611C144.003 7.43279 144.43 7.72989 144.804 8.09158C145.166 8.45327 145.45 8.87954 145.657 9.38332C145.863 9.87419 145.967 10.4038 145.967 10.9722C145.967 11.5405 145.863 12.0702 145.657 12.561V12.5352Z\" fill=\"currentColor\"></path><text x=\"49\" y=\"31.5\" textLength=\"170\" lengthAdjust=\"spacing\" fill=\"currentColor\" font-family=\"Geist, 'Geist Fallback', Arial, sans-serif\" font-size=\"7.4\" font-weight=\"700\" letter-spacing=\"0.4\">BRAND GROWTH COMPANY</text></svg>";

	/* ---------- Deteccion de secciones: MISMO codigo que el recolector (tests/dom-sync.sh lo verifica) ---------- */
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
	w.ABHM_SEC = { sections: sections, secKey: secKey, cls: cls, selector: selector };

	/* ---------- Estado ---------- */
	var RANGES = [['hour', 'Hora'], ['day', 'Día'], ['week', 'Semana'], ['month', 'Mes'], ['semester', 'Semestre'], ['year', 'Año']];
	var DEV = [['', 'Todos'], ['0', 'Escritorio'], ['2', 'Tablet'], ['1', 'Móvil']];
	var WIDTH = { '': 1280, '0': 1280, '2': 820, '1': 390 };
	var LAYERS = [[1, 'Clics'], [2, 'En vano'], [4, 'Muertos'], [6, 'Movimiento'], [3, 'Scroll']];
	var TABS = [['summary', 'Resumen'], ['map', 'Mapas de calor'], ['sections', 'Secciones'], ['elements', 'Elementos'], ['funnel', 'Embudo'], ['captures', 'Capturas'], ['report', 'Informe'], ['alerts', 'Alertas'], ['settings', 'Ajustes']];
	var NOFILTER = { settings: 1, alerts: 1, captures: 1 };
	var PAL = [[0, [43, 81, 102]], [.2, [2, 191, 206]], [.4, [126, 248, 97]], [.62, [244, 224, 77]], [.82, [245, 155, 35]], [1, [199, 5, 7]]];
	var MIN_VIEWS = 100;
	var THEMES = [['noamdan', 'Noamdan', 'La identidad de noamdan.com: hueso, negro y cobalto, con Heebo y IBM Plex Mono.', ['#141413', '#1f3fe0', '#DCDCD7']], ['abrandados', 'Abrandados', 'Verde, tinta y sombra dura. El tema base.', ['#00241B', '#7EF861', '#F1F1EF']], ['electropc', 'ElectroPC', 'Violeta y azul, tipografía Tilt Neon.', ['#0F1629', '#B010E0', '#0064FF']], ['compumar', 'Compumar', 'Azul noche, azul eléctrico y rojo.', ['#091639', '#133FE1', '#D20C19']], ['compumax', 'Compumax', 'Negro y rojo, tipografía Saira.', ['#15151D', '#E10A14', '#0073AA']], ['multiplo', 'Múltiplo', 'Noche con cian y degradé de color.', ['#080B14', '#22D3EE', '#8B5CF6']], ['hardmaster', 'Hardmaster', 'Azul eléctrico, Barlow Condensed.', ['#0B1222', '#0064FF', '#3B82F6']], ['astrohard', 'Astrohard', 'Azul espacial, Chakra Petch.', ['#0B1222', '#2563EB', '#1976D2']]];
	function applyTheme() { root.setAttribute('data-theme', (S.settings && S.settings.theme) || 'noamdan'); }
	var S = { tab: 'summary', range: 'week', device: '', type: 1, page: '', snap: 'live', cmp: false, heat: true, inten: 1, veil: .5, q: '', kind: '', hl: '', sec: '', problems: false, data: null, prev: null, alerts: [], notes: [], settings: A.settings || {}, unseen: 0 };

	function saveState() {
		var o = { tab: S.tab, range: S.range, device: S.device, type: S.type, page: S.page, snap: S.snap, cmp: S.cmp ? 1 : 0, inten: S.inten, veil: S.veil };
		try { w.localStorage.setItem('abhm_view', JSON.stringify(o)); } catch (e) { /* sin storage */ }
		var h = Object.keys(o).map(function (k) { return k + '=' + encodeURIComponent(o[k]); }).join('&');
		try { w.history.replaceState(null, '', '#' + h); } catch (e) { w.location.hash = h; }
	}
	function loadState() {
		var o = {};
		try { o = JSON.parse(w.localStorage.getItem('abhm_view') || '{}'); } catch (e) { o = {}; }
		(w.location.hash || '').replace(/^#/, '').split('&').forEach(function (p) { var kv = p.split('='); if (kv[0]) { o[kv[0]] = decodeURIComponent(kv[1] || ''); } });
		if (o.tab && TABS.some(function (t) { return t[0] === o.tab; })) { S.tab = o.tab; }
		if (o.range && RANGES.some(function (r) { return r[0] === o.range; })) { S.range = o.range; }
		if (o.device !== undefined && /^[0-2]?$/.test(o.device)) { S.device = o.device; }
		if (o.type && /^[1-6]$/.test(String(o.type))) { S.type = +o.type; }
		if (o.page && /^[a-f0-9]{32}$/.test(o.page)) { S.page = o.page; }
		if (o.snap) { S.snap = o.snap === 'live' ? 'live' : String(+o.snap || 'live'); }
		S.cmp = String(o.cmp) === '1'; if (o.inten) { S.inten = Math.max(.4, Math.min(2, +o.inten || 1)); } if (o.veil !== undefined && o.veil !== '') { S.veil = Math.max(0, Math.min(.85, +o.veil)); }
	}

	/* ---------- Utilidades ---------- */
	function esc(s) { var e = d.createElement('i'); e.textContent = String(s); return e.innerHTML; }
	function num(n) { return Number(n || 0).toLocaleString('es-AR'); }
	function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }
	function secs(ms) { return ms >= 60000 ? (ms / 60000).toFixed(1).replace('.', ',') + ' min' : (ms / 1000).toFixed(1).replace('.', ',') + ' s'; }
	function dateTxt(ts) { var x = new Date(ts * 1000); return x.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit' }) + ' ' + x.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' }); }
	function api(path, opt) {
		if (A.demo) { return Promise.resolve(w.ABHM_DEMO.api(path, opt, S)).then(function (r) { return JSON.parse(JSON.stringify(r)); }); }
		opt = opt || {}; opt.headers = { 'X-WP-Nonce': A.nonce, 'Content-Type': 'application/json' };
		return fetch(A.api + path, opt).then(function (r) { return r.json(); }).then(function (j) { if (j && j.code && j.message) { throw new Error(j.message); } return j; });
	}
	function qs(extra) { return 'range=' + S.range + '&device=' + S.device + (extra || ''); }
	function seg(items, cur, attr, cls2) {
		return '<div class="abhm-seg ' + (cls2 || '') + '">' + items.map(function (i) { return '<button type="button" data-' + attr + '="' + i[0] + '" aria-pressed="' + (String(cur) === String(i[0])) + '" class="' + (String(cur) === String(i[0]) ? 'on' : '') + '">' + i[1] + '</button>'; }).join('') + '</div>';
	}
	function delta(a, b, invert) {
		if (!b) { return ''; }
		var c = (a - b) / b * 100; if (!isFinite(c) || Math.abs(c) < 1) { return '<span class="dl">=</span>'; }
		var good = invert ? c < 0 : c > 0;
		return '<span class="dl ' + (good ? 'up' : 'dn') + '">' + (c > 0 ? '▲' : '▼') + ' ' + Math.abs(Math.round(c)) + '%</span>';
	}
	function spark(arr, color) {
		if (!arr || arr.length < 2) { return ''; }
		var mx = Math.max.apply(null, arr), mn = Math.min.apply(null, arr), W = 120, H = 30, rg = (mx - mn) || 1;
		var pts = arr.map(function (v, i) { return (i / (arr.length - 1) * W).toFixed(1) + ',' + (H - 3 - (v - mn) / rg * (H - 6)).toFixed(1); }).join(' ');
		return '<svg class="sp" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none"><polyline class="dr" pathLength="1" points="' + pts + '" fill="none" style="stroke:' + (color || 'var(--ink)') + '" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>';
	}
	function pageKind(p) { return p === '/' ? 'home' : (/\/(producto|product)\//.test(p) ? 'producto' : (/\/(categoria|categorias|category|tienda|componentes|pc-)/.test(p) ? 'categoria' : 'otra')); }
	function skel() { return '<div class="abhm-sk"><i></i><i></i><i></i><i></i></div><div class="abhm-sk big"><i></i></div>'; }
	function pageObj() { var p = S.data && S.data.pages ? S.data.pages.filter(function (x) { return x.key === S.page; })[0] : null; return p || {}; }

	/* ---------- Estructura ---------- */
	var IC = { summary: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>', map: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.2 2-4 0 2 1 3 2 3 0-3-1-6 1-9z"/>', sections: '<path d="M12 3 3 8l9 5 9-5-9-5z"/><path d="m3 13 9 5 9-5"/>', elements: '<path d="M5 3l14 7-6 2-2 6z"/>', funnel: '<path d="M3 4h18l-7 8v7l-4 2v-9z"/>', captures: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>', report: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h6"/>', alerts: '<path d="M6 17v-6a6 6 0 0 1 12 0v6l2 2H4z"/><path d="M10 21h4"/>', settings: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>' };
	var GROUPS = [['Análisis', ['summary', 'map', 'sections', 'elements', 'funnel']], ['Historial', ['captures', 'report', 'alerts']], ['Sistema', ['settings']]];
	function navHtml() {
		var by = {}; TABS.forEach(function (t) { by[t[0]] = t[1]; });
		return GROUPS.map(function (g) {
			return '<div class="grp">' + g[0] + '</div>' + g[1].map(function (k) {
				var badge = k === 'alerts' && S.unseen ? '<span class="bdg">' + S.unseen + '</span>' : '';
				return '<button type="button" title="' + by[k] + '" data-tab="' + k + '" class="' + (S.tab === k ? 'on' : '') + '"' + (S.tab === k ? ' aria-current="page"' : '') + '><svg viewBox="0 0 24 24" aria-hidden="true">' + IC[k] + '</svg><span>' + by[k] + '</span>' + badge + '</button>';
			}).join('');
		}).join('');
	}
	var SITE_URL = 'https://abrandados.com/?utm_source=plugin&utm_medium=hot-finger-footer&utm_campaign=hot-finger', NOAM_URL = 'https://noamdan.com/hot-finger?utm_source=plugin&utm_medium=footer&utm_campaign=hot-finger';
	function footHtml() { return '<footer class="abhm-foot"><span>Hot Finger' + (A.version ? ' v' + esc(A.version) : '') + '</span><span aria-hidden="true">·</span><span>Creado por <a href="' + NOAM_URL + '" target="_blank" rel="noopener">Daniel Campos Lozada</a></span><span aria-hidden="true">·</span><span>Con <a href="' + SITE_URL + '" target="_blank" rel="noopener">Abrandados</a></span><span aria-hidden="true">·</span><a href="#" data-credits>Créditos</a></footer>'; }
	function shell(title, kick) {
		applyTheme();
		root.innerHTML = '<aside class="abhm-side"><a class="abhm-logo abhm-hf" href="' + NOAM_URL + '" target="_blank" rel="noopener" aria-label="Hot Finger, por Noamdan">' + hfLock() + '</a><div class="abhm-prod">Heatmap gratis</div><nav class="abhm-nav" aria-label="Secciones del panel">' + navHtml() +
			'</nav><div class="abhm-grow"></div><div class="abhm-status"><span class="abhm-dot ' + (S.settings.enabled && !S.settings.killed ? 'on' : '') + '"></span><span>' + (S.settings.killed ? 'Apagado (wp-config)' : (S.settings.enabled ? 'Midiendo' : 'En pausa')) + '</span></div><a class="abhm-by" href="' + SITE_URL + '" target="_blank" rel="noopener"><span>Con</span>' + LOGO + '</a></aside>' +
			'<main class="abhm-main"><header class="abhm-top"><div><span class="abhm-kick">' + kick + '</span><h1>' + title + '</h1></div><div class="abhm-filters">' + (NOFILTER[S.tab] ? '' : seg(RANGES, S.range, 'range') + seg(DEV, S.device, 'device')) + '</div></header><div id="abhm-body">' + skel() + '</div>' + footHtml() + '</main>';
	}
	var REDUCED = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches;
	function animate(body) {
		if (REDUCED) { return; }
		[].forEach.call(body.querySelectorAll('.abhm-kpi .v'), function (el) {
			var raw = el.textContent.trim(), m = /^([\d.]+)(%?)$/.exec(raw); if (!m) { return; }
			var to = parseInt(m[1].replace(/\./g, ''), 10), t0 = null; if (!isFinite(to) || to < 10) { return; }
			function step(t) { if (t0 === null) { t0 = t; } var k = Math.min(1, (t - t0) / 650), e = 1 - Math.pow(1 - k, 3); el.textContent = num(Math.round(to * e)) + m[2]; if (k < 1) { w.requestAnimationFrame(step); } else { el.textContent = raw; } }
			w.requestAnimationFrame(step);
		});
	}
	var VIEWS = {};
	function render() {
		saveState();
		var v = VIEWS[S.tab] || VIEWS.summary;
		shell(v.title, v.kick);
		var body = d.getElementById('abhm-body');
		Promise.resolve(v.load ? v.load() : null).then(function (x) { body.innerHTML = v.html(x); body.className = 'abhm-in'; animate(body); if (v.after) { v.after(x); } }).catch(function (err) {
			body.innerHTML = '<div class="abhm-card"><h2>No se pudieron cargar los datos</h2><p>' + esc(err && err.message ? err.message : err) + '</p><p>Recargá la página. Si sigue igual, avisale a quien administra el sitio.</p></div>';
		});
	}
	function loadData(extra) {
		return Promise.all([api('data?' + qs(extra)), api('data?' + qs('&offset=1' + (extra || '')))]).then(function (r) {
			if (!r[0] || !r[0].pages) { throw new Error((r[0] && r[0].message) || 'La API no devolvió datos'); }
			S.data = r[0]; S.prev = r[1] && r[1].pages ? r[1] : null;
			if (!S.page && S.data.pages.length) { S.page = S.data.pages[0].key; }
			return S.data;
		});
	}
	function refreshAlerts() { return api('alerts').then(function (a) { S.alerts = a || []; S.unseen = S.alerts.filter(function (x) { return !x.seen; }).length; }).catch(function () { /* opcional */ }); }
	function save(p) { return api('settings', { method: 'POST', body: JSON.stringify(p) }).then(function (s) { S.settings = s; render(); }); }

	/* ---------- Resumen ---------- */
	function totals(data) { return (data ? data.pages : []).reduce(function (a, x) { a.v += x.views; a.c += x.clicks; a.r += x.rage; a.dd += x.dead || 0; a.s += x.scroll * x.views; return a; }, { v: 0, c: 0, r: 0, dd: 0, s: 0 }); }
	function chart(series, notes) {
		if (!series || series.length < 2) { return '<div class="abhm-empty">Todavía no hay suficientes datos para ver la tendencia.</div>'; }
		var W = 760, H = 170, P = 8, mx = Math.max.apply(null, series.map(function (s) { return Math.max(s.views, s.clicks); }).concat([1]));
		function line(f, col) { return '<polyline class="dr" pathLength="1" fill="none" style="stroke:' + col + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" points="' + series.map(function (s, i) { return (P + i / (series.length - 1) * (W - 2 * P)).toFixed(1) + ',' + (H - 18 - s[f] / mx * (H - 34)).toFixed(1); }).join(' ') + '"/>'; }
		var marks = (notes || []).map(function (n) { return '<g><title>' + esc(dateTxt(n.ts) + ' · ' + n.text) + '</title><line x1="X" x2="X" y1="6" y2="' + (H - 18) + '" stroke="#C70507" stroke-dasharray="3 3"/><circle cx="X" cy="' + (H - 10) + '" r="4.5" fill="#C70507"/></g>'; });
		var first = series[0].ts || 0, last = series[series.length - 1].ts || 0;
		marks = (notes || []).map(function (n, i) {
			var x = last > first ? P + (n.ts - first) / (last - first) * (W - 2 * P) : P; x = Math.max(P, Math.min(W - P, x));
			return '<g><title>' + esc(dateTxt(n.ts) + ' · ' + n.text) + '</title><line x1="' + x + '" x2="' + x + '" y1="6" y2="' + (H - 18) + '" stroke="#C70507" stroke-dasharray="3 3"/><circle cx="' + x + '" cy="' + (H - 10) + '" r="4.5" fill="#C70507"/></g>';
		}).join('');
		return '<svg class="abhm-chart" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none">' + line('clicks', 'var(--cyan)') + line('views', 'var(--ink)') + marks + '</svg><div class="abhm-chart-lg"><span><i style="background:var(--ink)"></i>Vistas</span><span><i style="background:var(--cyan)"></i>Clics</span><span><i style="background:#C70507"></i>Notas y cambios</span><span class="mut">' + esc(series[0].t) + ' → ' + esc(series[series.length - 1].t) + '</span></div>';
	}
	VIEWS.summary = {
		title: 'Resumen', kick: 'Visión general',
		load: function () { return Promise.all([loadData(), refreshAlerts()]); },
		html: function () {
			var t = totals(S.data), p = totals(S.prev), sr = S.data.series;
			var unseen = S.alerts.filter(function (x) { return !x.seen; })[0];
			var ban = unseen ? '<div class="abhm-card abhm-alert ' + unseen.level + '" data-tab="alerts"><b>Alerta:</b> ' + esc(unseen.text) + ' <u>Ver todas</u></div>' : '';
			function kpi(cls2, l, v, n, f, col, dl) { return '<div class="abhm-kpi ' + cls2 + '"><div class="l">' + l + '</div><div class="v">' + v + '</div><div class="n">' + n + ' ' + (dl || '') + '</div>' + spark(sr.map(function (x) { return x[f]; }), col) + '</div>'; }
			var sc = t.v ? Math.round(t.s / t.v) : 0, scp = p.v ? Math.round(p.s / p.v) : 0;
			var kp = '<div class="abhm-kpis k5">' +
				kpi('first', 'Vistas medidas', num(t.v), 'visitas con scroll', 'views', 'var(--acc-lt)', delta(t.v, p.v)) +
				kpi('c2', 'Clics', num(t.c), (t.v ? (t.c / t.v).toFixed(1) : 0) + ' por vista', 'clicks', 'var(--cyan)', delta(t.c, p.c)) +
				kpi('c3', 'Clics en vano', num(t.r), (t.c ? (t.r / t.c * 100).toFixed(1) : 0) + '% de los clics', 'rage', 'var(--red)', delta(t.r, p.r, true)) +
				kpi('', 'Clics muertos', num(t.dd), 'sin respuesta de la página', 'rage', '#B25E0A', delta(t.dd, p.dd, true)) +
				'<div class="abhm-kpi"><div class="l">Scroll medio</div><div class="v">' + sc + '%</div><div class="n">de la página recorrida ' + delta(sc, scp) + '</div></div></div>';
			var tl = '<div class="abhm-card"><div class="abhm-row"><h2>Tendencia</h2><button class="abhm-btn sm" data-note>Anotar un cambio</button></div><div id="abhm-noteform"></div>' + chart(sr, S.data.notes) + '</div>';
			return ban + kp + tl + '<div class="abhm-card"><div class="abhm-row"><h2>Páginas</h2><div class="abhm-bar" style="margin:0"><input type="search" class="abhm-q" placeholder="Buscar página…" value="' + esc(S.q) + '" data-q>' + seg([['', 'Todas'], ['home', 'Inicio'], ['producto', 'Productos'], ['categoria', 'Categorías'], ['otra', 'Otras']], S.kind, 'kind') + '</div></div><div id="abhm-pages">' + pagesTable() + '</div></div>';
		}
	};
	function pagesTable() {
		var list = S.data.pages.filter(function (x) { return (!S.q || x.path.toLowerCase().indexOf(S.q.toLowerCase()) >= 0) && (!S.kind || pageKind(x.path) === S.kind); });
		var max = Math.max.apply(null, list.map(function (x) { return x.views; }).concat([1]));
		var rows = list.slice(0, 60).map(function (x) {
			var rr = x.clicks ? x.rage / x.clicks * 100 : 0, pill = rr > 4 ? '<span class="pill">Revisar</span>' : (rr > 2 ? '<span class="pill warn">Atención</span>' : '<span class="pill ok">Bien</span>');
			return '<tr class="link" data-open="' + x.key + '"><td><b>' + esc(x.path) + '</b></td><td>' + num(x.views) + '<div class="bar"><i style="width:' + Math.round(x.views / max * 100) + '%"></i></div></td><td>' + num(x.clicks) + '</td><td>' + rr.toFixed(1) + '%</td><td>' + num(x.dead || 0) + '</td><td>' + x.scroll + '%</td><td>' + x.r50 + '% / ' + x.r90 + '%</td><td>' + pill + '</td></tr>';
		}).join('');
		return list.length ? '<table><tr><th>Página</th><th>Vistas</th><th>Clics</th><th>En vano</th><th>Muertos</th><th>Scroll medio</th><th>Llega al 50% / 90%</th><th>Estado</th></tr>' + rows + '</table>' + (list.length > 60 ? '<p class="mut">Mostrando 60 de ' + list.length + '. Usá el buscador.</p>' : '') : '<div class="abhm-empty">No hay páginas con ese filtro en este período.</div>';
	}

	/* ---------- Mapa de calor ---------- */
	function lut() {
		var c = d.createElement('canvas'); c.width = 256; c.height = 1; var x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 256, 0);
		PAL.forEach(function (s) { g.addColorStop(s[0], 'rgb(' + s[1].join(',') + ')'); }); x.fillStyle = g; x.fillRect(0, 0, 256, 1); return x.getImageData(0, 0, 256, 1).data;
	}
	var LUT = null;
	function drawHeat(cv, cells, W, H, type) {
		var K = Math.min(1, 12000 / H, Math.sqrt(36e6 / (W * H))), W0 = W, H0 = H; W = Math.round(W * K); H = Math.round(H * K);
		cv.width = W; cv.height = H; cv.style.width = W0 + 'px'; cv.style.height = H0 + 'px'; var ctx = cv.getContext('2d'); ctx.clearRect(0, 0, W, H);
		LUT = LUT || lut();
		var max = 1; cells.forEach(function (x) { if (x[3] > max) { max = x[3]; } });
		if (type === 3) {
			var tot = cells.reduce(function (a, x) { return a + x[3]; }, 0) || 1, reach = []; for (var i = 0; i <= 10; i++) { reach[i] = 0; }
			cells.forEach(function (x) { for (var k = 0; k <= x[1] && k <= 10; k++) { reach[k] += x[3]; } });
			for (var b = 0; b < 10; b++) { var idx = Math.min(255, Math.round(reach[b] / tot * 255)); ctx.fillStyle = 'rgba(' + LUT[idx * 4] + ',' + LUT[idx * 4 + 1] + ',' + LUT[idx * 4 + 2] + ',' + Math.min(.8, .55 * S.inten) + ')'; ctx.fillRect(0, H * b / 10, W, H / 10 + 1); }
			return;
		}
		var off = d.createElement('canvas'); off.width = W; off.height = H; var o = off.getContext('2d'), r = Math.max(26 * K, W * .035) * (type === 6 ? 1.2 : 1), k2 = type === 6 ? 1.1 : 1.6;
		cells.forEach(function (x) {
			var cx = (x[1] + .5) / 100 * W, cy = (x[2] + .5) * 20 * K, a = Math.min(1, (x[3] / max * k2 + .04) * S.inten);
			var g = o.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, 'rgba(0,0,0,' + a + ')'); g.addColorStop(1, 'rgba(0,0,0,0)'); o.fillStyle = g; o.fillRect(cx - r, cy - r, r * 2, r * 2);
		});
		var im = o.getImageData(0, 0, W, H), px = im.data;
		for (var i2 = 0; i2 < px.length; i2 += 4) { var al = px[i2 + 3]; if (al) { var q = al * 4; px[i2] = LUT[q]; px[i2 + 1] = LUT[q + 1]; px[i2 + 2] = LUT[q + 2]; px[i2 + 3] = Math.min(235, al * 1.15 + 30); } }
		ctx.putImageData(im, 0, 0);
	}
	function drawDiff(cv, cur, prev, W, H) {
		var K = Math.min(1, 12000 / H, Math.sqrt(36e6 / (W * H))), W0 = W, H0 = H; W = Math.round(W * K); H = Math.round(H * K);
		cv.width = W; cv.height = H; cv.style.width = W0 + 'px'; cv.style.height = H0 + 'px'; var ctx = cv.getContext('2d'); ctx.clearRect(0, 0, W, H);
		var ta = cur.reduce(function (a, x) { return a + x[3]; }, 0) || 1, tb = prev.reduce(function (a, x) { return a + x[3]; }, 0) || 1, m = {};
		cur.forEach(function (x) { m[x[1] + '_' + x[2]] = (m[x[1] + '_' + x[2]] || 0) + x[3] / ta; });
		prev.forEach(function (x) { m[x[1] + '_' + x[2]] = (m[x[1] + '_' + x[2]] || 0) - x[3] / tb; });
		var mx = 0; Object.keys(m).forEach(function (k) { mx = Math.max(mx, Math.abs(m[k])); }); mx = mx || 1;
		var r = Math.max(26 * K, W * .035);
		Object.keys(m).forEach(function (k) {
			var p = k.split('_'), v = m[k], a = Math.min(.85, Math.abs(v) / mx * 1.4 * S.inten), cx = (+p[0] + .5) / 100 * W, cy = (+p[1] + .5) * 20 * K;
			if (a < .05) { return; }
			var col = v > 0 ? '199,5,7' : '2,191,206', g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, 'rgba(' + col + ',' + a + ')'); g.addColorStop(1, 'rgba(' + col + ',0)'); ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
		});
	}
	function mountFrame(host, ready, key) {
		var W = WIDTH[S.device] || 1280;
		host.classList.toggle('phone', S.device === '1');
		var wrap = d.createElement('div'); wrap.className = 'abhm-wrap'; wrap.style.width = W + 'px';
		var fr = d.createElement('iframe'); fr.style.width = W + 'px'; fr.style.height = '900px'; fr.setAttribute('tabindex', '-1');
		var cv = d.createElement('canvas'), hl = d.createElement('div'), vl = d.createElement('div'); hl.className = 'abhm-hlbox'; vl.className = 'abhm-veil'; vl.style.opacity = (key || (S.tab === 'map' && S.heat)) ? S.veil : 0;
		wrap.appendChild(fr); wrap.appendChild(vl); wrap.appendChild(cv); wrap.appendChild(hl); host.innerHTML = ''; host.appendChild(wrap);
		var pg = key ? (S.data.pages.filter(function (x) { return x.key === key; })[0] || {}) : pageObj(), done = false;
		function fit() { var doc = fr.contentDocument, H = Math.max(600, doc.documentElement.scrollHeight), sc = host.clientWidth / W; fr.style.height = H + 'px'; wrap.style.transform = 'scale(' + sc + ')'; host.style.height = (H * sc) + 'px'; return { fr: fr, doc: doc, W: W, H: H, sc: sc, wrap: wrap, cv: cv, hl: hl, host: host }; }
		/* El alto de la página debe ser el que vio la gente: se fijan las unidades vh (si no, crecen al agrandar el iframe) y se cargan las imágenes diferidas. */
		function freeze(doc) {
			var vh = S.device === '1' ? 780 : 900;
			function conv(v) { return v.replace(/(-?\d*\.?\d+)\s*[sld]?vh\b/g, function (m, n) { return (parseFloat(n) * vh / 100).toFixed(1) + 'px'; }); }
			function walk(rs) { [].forEach.call(rs, function (r) { if (r.style) { for (var i = 0; i < r.style.length; i++) { var p = r.style[i], v = r.style.getPropertyValue(p); if (/vh\b/.test(v)) { r.style.setProperty(p, conv(v), r.style.getPropertyPriority(p)); } } } else if (r.cssRules) { walk(r.cssRules); } }); }
			try { [].forEach.call(doc.styleSheets, function (ss) { try { walk(ss.cssRules); } catch (e) { /* hoja externa */ } }); [].forEach.call(doc.querySelectorAll('[style*="vh"]'), function (el) { el.setAttribute('style', conv(el.getAttribute('style'))); }); [].forEach.call(doc.querySelectorAll('img[loading=lazy]'), function (i) { i.loading = 'eager'; }); } catch (e) { /* sin acceso */ }
		}
		fr.onload = function () {
			if (done) { return; } done = true; freeze(fr.contentDocument);
			var last = 0, tries = 0;
			(function settle() { var c = fit(); tries++; if (tries < 6 && Math.abs(c.H - last) > 8) { last = c.H; w.setTimeout(settle, 650); return; } ready(c); })();
		};
		if (!key && S.snap !== 'live') { api('snap?id=' + S.snap).then(function (r) { fr.srcdoc = r.html || '<p>La captura no tiene contenido.</p>'; }).catch(function () { S.snap = 'live'; fr.src = frameUrl(pg); }); }
		else if (A.demo) { fr.srcdoc = w.ABHM_DEMO.pageHtml(); } else { fr.src = frameUrl(pg); }
	}
	function frameUrl(pg) { var p = pg.path || '/'; return (A.home || '/').replace(/\/$/, '') + p + (p.indexOf('?') < 0 ? '?abhm_view=1' : '&abhm_view=1'); }
	/* Cajas de sección numeradas y con el color de su estado; `only` deja marcada una sola. */
	function drawSecBoxes(c, list, only) {
		c.hl.innerHTML = list.filter(function (m) { return only === undefined || m.i === only; }).map(function (m) { return '<i class="' + m.label + (only === m.i ? ' on' : '') + '" data-i="' + m.i + '" style="left:0;top:' + m.top + 'px;width:' + c.W + 'px;height:' + m.h + 'px"><em>' + (m.i + 1) + '</em></i>'; }).join('');
		c.hl.className = 'abhm-hlbox all';
	}
	function showBack(on) { var b = d.getElementById('abhm-backall'); if (b) { b.hidden = !on; } }
	function drawHl(c, sel) {
		c.hl.innerHTML = ''; if (!sel) { return; }
		var els = []; try { els = [].slice.call(c.doc.querySelectorAll(sel), 0, 40); } catch (e) { return; }
		els.forEach(function (el) { var r = el.getBoundingClientRect(); if (r.width < 2) { return; } var b = d.createElement('i'); b.style.cssText = 'left:' + r.left + 'px;top:' + (r.top + (c.doc.defaultView.pageYOffset || 0)) + 'px;width:' + r.width + 'px;height:' + r.height + 'px'; c.hl.appendChild(b); });
		if (els[0]) { var y = els[0].getBoundingClientRect().top * c.sc; try { c.host.scrollIntoView({ block: 'start' }); w.scrollBy(0, y - 120); } catch (e) { /* sin scroll */ } }
	}

	/* ---- Globo informativo ---- */
	var TEMPS = [[.8, 'Muy caliente', '#C70507'], [.5, 'Caliente', '#F59B23'], [.25, 'Tibio', '#7EF861'], [.0001, 'Frío', '#02BFCE'], [0, 'Sin actividad', '#9aa19a']];
	var KNAME = { 1: 'clics', 2: 'clics en vano', 4: 'clics muertos', 6: 'movimiento del cursor' };
	function initTip(c, all, prevAll) {
		var host = c.host, W = c.W, H = c.H, sc = c.sc, fr = c.fr;
		[].forEach.call(host.querySelectorAll('.abhm-tip,.abhm-ring'), function (n) { n.remove(); });
		var tip = d.createElement('div'); tip.className = 'abhm-tip'; var ring = d.createElement('div'); ring.className = 'abhm-ring'; host.appendChild(ring); host.appendChild(tip);
		function grid(arr) { var g = {}, tot = {}, sH = [], sT = 0; arr.forEach(function (x) { g[x[0] + '_' + x[1] + '_' + x[2]] = x[3]; tot[x[0]] = (tot[x[0]] || 0) + x[3]; if (x[0] === 3) { sT += x[3]; sH[x[1]] = (sH[x[1]] || 0) + x[3]; } }); return { g: g, tot: tot, sH: sH, sT: sT }; }
		var A1 = grid(all), B1 = grid(prevAll || []), RX = Math.max(2, Math.round(40 / (W / 100))), RY = 2;
		function zone(G, type, cx, cy) { var t = 0; for (var i = -RX; i <= RX; i++) { for (var j = -RY; j <= RY; j++) { t += G.g[type + '_' + (cx + i) + '_' + (cy + j)] || 0; } } return t; }
		var maxZ = {}; function maxZone(type) { if (maxZ[type]) { return maxZ[type]; } var m = 1; all.forEach(function (x) { if (x[0] === type) { var z = zone(A1, type, x[1], x[2]); if (z > m) { m = z; } } }); maxZ[type] = m; return m; }
		function reach(G, pc) { if (!G.sT) { return null; } var b = Math.floor(pc / 10), t = 0; Object.keys(G.sH).forEach(function (k) { if (+k >= b) { t += G.sH[k]; } }); return Math.round(t / G.sT * 100); }
		function kind(el) {
			var it = el.closest ? el.closest('a,button,input,select,textarea,summary,label,[role=button],[onclick]') : null;
			if (it) { var tg = it.tagName.toLowerCase(); return [tg === 'a' ? 'Enlace' : (tg === 'button' || it.getAttribute('role') === 'button' ? 'Botón' : (/^(input|select|textarea)$/.test(tg) ? 'Campo' : 'Elemento interactivo')), it, true]; }
			var t2 = el.tagName.toLowerCase();
			if (/^(img|picture|svg|video)$/.test(t2)) { return [t2 === 'video' ? 'Video' : 'Imagen', el, false]; }
			if (/^h[1-6]$/.test(t2)) { return ['Título', el, false]; }
			if (el.childElementCount === 0 && (el.textContent || '').trim()) { return ['Texto', el, false]; }
			return ['Bloque', el, false];
		}
		function label(el) { var t = (el.getAttribute && (el.getAttribute('aria-label') || el.getAttribute('alt'))) || el.textContent || ''; t = t.replace(/\s+/g, ' ').trim(); return t.length > 38 ? t.slice(0, 36) + '…' : t; }
		function hide() { tip.classList.remove('on'); ring.classList.remove('on'); }
		function move(e) {
			var r = host.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top, x = px / sc, y = py / sc;
			if (x < 0 || y < 0 || x > W || y > H) { hide(); return; }
			var doc = fr.contentDocument, el = doc && doc.elementFromPoint(x, y), cx = Math.min(99, Math.floor(x / W * 100)), cy = Math.floor(y / 20), T = S.type;
			var kd = el ? kind(el) : ['Bloque', null, false], depth = Math.min(100, Math.round(y / H * 100)), rc = reach(A1, depth), rows = '', head, adv = '';
			function row(a, b) { rows += '<div class="t-row"><span>' + a + '</span><b>' + b + '</b></div>'; }
			if (T === 3) {
				row('Profundidad', depth + '% de la página'); row('Llegan hasta acá', rc === null ? 's/d' : rc + '% de las visitas');
				head = '<span class="t-temp" style="background:#2B5166">Scroll</span>';
				adv = rc !== null && rc < 30 ? 'Solo lo ve el ' + rc + '%: si hay algo clave acá, subilo.' : (rc !== null && rc > 70 ? 'Casi todos llegan hasta acá: buen lugar para un mensaje importante.' : '');
			} else {
				var z = zone(A1, T, cx, cy), zp = zone(B1, T, cx, cy), tot = A1.tot[T] || 0, totp = B1.tot[T] || 0;
				if (!S.cmp && z === 0) { hide(); return; } // sin calor: sin globo
				if (S.cmp && z === 0 && zp === 0) { hide(); return; }
				var rel = z / maxZone(T), tp = TEMPS.filter(function (t) { return rel >= t[0]; })[0], zr = zone(A1, 2, cx, cy), zd = zone(A1, 4, cx, cy);
				head = '<span class="t-temp" style="background:' + tp[2] + (tp[2] === '#7EF861' || tp[2] === '#F59B23' ? ';color:#090C08' : '') + '">' + tp[1] + '</span>';
				row(KNAME[T].charAt(0).toUpperCase() + KNAME[T].slice(1) + ' en la zona', num(z) + (tot ? ' · ' + (z / tot * 100).toFixed(1) + '% del total' : ''));
				if (S.cmp) { var sa = tot ? z / tot * 100 : 0, sb = totp ? zp / totp * 100 : 0; row('Antes', sb.toFixed(1) + '% del total'); row('Cambio', (sa - sb >= 0 ? '+' : '') + (sa - sb).toFixed(1) + ' puntos'); }
				if (T === 1) { row('Clics en vano', num(zr)); row('Clics muertos', num(zd)); }
				row('Lo ve', rc === null ? 's/d' : rc + '% de las visitas');
				if (T === 1 || T === 2 || T === 4) {
					if (zd > 0 && zd >= z * .15) { adv = 'Clics muertos: la gente toca algo que no responde. Si es un texto o imagen, convertilo en enlace o botón.'; }
					else if (zr > 0 && zr >= z * .08) { adv = 'Clics repetidos: algo acá parece interactivo y no responde, o tarda.'; }
					else if (kd[2] && rel >= .5) { adv = 'Es un punto fuerte: mantenelo visible y probá variantes de texto o color.'; }
					else if (kd[2] && rel < .1 && rc !== null && rc > 50) { adv = 'Lo ve mucha gente pero casi nadie lo usa: revisá el texto, el color o la posición.'; }
					else if (!kd[2] && rel >= .4) { adv = 'La gente hace clic acá pero no es clicable: convertilo en enlace o botón.'; }
				} else if (T === 6) { adv = rel >= .5 ? 'El cursor pasa mucho por acá: es una zona de atención aunque no se haga clic.' : ''; }
			}
			var cs = el && kd[1] ? w.getComputedStyle(kd[1]) : null;
			if (cs && /^(Botón|Enlace|Texto|Título|Campo|Elemento interactivo)$/.test(kd[0])) { row('Tipografía', Math.round(parseFloat(cs.fontSize)) + ' px · peso ' + cs.fontWeight); }
			if (kd[1] && kd[1].getBoundingClientRect) { var b = kd[1].getBoundingClientRect(); row('Tamaño', Math.round(b.width) + ' × ' + Math.round(b.height) + ' px'); }
			var lb = el ? label(kd[1]) : '';
			tip.innerHTML = head + '<div class="t-title">' + esc(kd[0]) + (lb ? ' · “' + esc(lb) + '”' : '') + '</div>' + rows + (adv ? '<div class="t-adv"><b>Sugerencia</b>' + esc(adv) + '</div>' : '');
			ring.style.left = px + 'px'; ring.style.top = py + 'px'; ring.classList.add('on'); tip.classList.add('on');
			var tw = tip.offsetWidth, th = tip.offsetHeight, left = px + 18, top = py + 14;
			if (left + tw > host.clientWidth - 6) { left = px - tw - 18; } if (left < 6) { left = 6; }
			if (top + th > host.clientHeight - 6) { top = host.clientHeight - th - 6; } if (top < 6) { top = 6; }
			tip.style.left = left + 'px'; tip.style.top = top + 'px';
		}
		host.onmousemove = move; host.onmouseleave = hide;
	}

	/* ---- Lectura (panel lateral) ---- */
	function insights(c, frameH, prev) {
		var by = {}; c.forEach(function (x) { by[x[0]] = by[x[0]] || []; by[x[0]].push(x); });
		var out = [], clicks = by[1] || [], tot = clicks.reduce(function (a, x) { return a + x[3]; }, 0), rage = (by[2] || []).reduce(function (a, x) { return a + x[3]; }, 0), dead = (by[4] || []).reduce(function (a, x) { return a + x[3]; }, 0);
		if (tot) {
			var top = clicks.slice().sort(function (a, b) { return b[3] - a[3]; })[0];
			out.push(['Zona más caliente', 'A ' + (top[2] * 20) + ' px desde el inicio de la página está el punto con más clics (' + num(top[3]) + ').']);
			var cold = Math.round((1 - new Set(clicks.map(function (x) { return x[1] + ',' + Math.floor(x[2] / 4); })).size / (100 * Math.ceil(frameH / 80))) * 100);
			out.push(['Zonas muertas', cold + '% del área de la página no recibió clics: revisá si ese espacio aporta.']);
		}
		if (rage) { out.push(['Clics en vano', num(rage) + ' ráfagas de clics repetidos: hay algo que parece interactivo y no responde.']); }
		if (dead) { out.push(['Clics muertos', num(dead) + ' clics sobre elementos que no responden. Mirá el mapa de "Muertos" para ver cuáles son.']); }
		var sc = by[3] || [], st = sc.reduce(function (a, x) { return a + x[3]; }, 0);
		if (st) { var r50 = sc.filter(function (x) { return x[1] >= 5; }).reduce(function (a, x) { return a + x[3]; }, 0); out.push(['Scroll', pct(r50, st) + '% llega a la mitad de la página.']); }
		if (prev && prev.length) { var pt = prev.filter(function (x) { return x[0] === 1; }).reduce(function (a, x) { return a + x[3]; }, 0); if (pt && tot) { out.push(['Frente al período anterior', 'Los clics ' + (tot >= pt ? 'subieron' : 'bajaron') + ' un ' + Math.abs(Math.round((tot - pt) / pt * 100)) + '%.']); } }
		return out.length ? '<ul class="abhm-ins">' + out.map(function (o) { return '<li><b>' + o[0] + '</b>' + esc(o[1]) + '</li>'; }).join('') + '</ul>' : '<div class="abhm-empty">Sin datos para este tipo de mapa.</div>';
	}

	VIEWS.map = {
		title: 'Mapas de calor', kick: 'Dónde hace clic la gente',
		load: function () {
			return api('data?' + qs()).then(function (res) {
				if (!res || !res.pages) { throw new Error((res && res.message) || 'La API no devolvió datos'); }
				S.data = res; if (!S.page && res.pages.length) { S.page = res.pages[0].key; }
				return api('snaps?page=' + S.page).catch(function () { return []; });
			});
		},
		html: function (snaps) {
			S.snaps = snaps || [];
			var ver = '<select data-snap><option value="live"' + (S.snap === 'live' ? ' selected' : '') + '>Página actual (en vivo)</option>' + S.snaps.map(function (x) { return '<option value="' + x.id + '"' + (String(S.snap) === String(x.id) ? ' selected' : '') + '>Captura ' + dateTxt(x.ts) + '</option>'; }).join('') + '</select>';
			var canCmp = S.type !== 3;
			return '<div class="abhm-tools"><input type="search" class="abhm-q" aria-label="Buscar" data-pq placeholder="Buscar página…" value="' + esc(S.pq || '') + '"><select data-page>' + pageOpts() + '</select>' + ver + '</div>' +
				'<div class="abhm-tools">' + seg(LAYERS, S.type, 'type', 'wide') +
				'<label class="chk' + (canCmp ? '' : ' off') + '"><input type="checkbox" data-cmp ' + (S.cmp && canCmp ? 'checked' : '') + (canCmp ? '' : ' disabled') + '> Comparar con el período anterior</label>' +
				'<label class="chk"><input type="checkbox" data-heat ' + (S.heat ? 'checked' : '') + '> Mapa visible</label>' +
				'<label class="chk">Intensidad <input type="range" min="0.4" max="2" step="0.1" value="' + S.inten + '" data-inten></label>' +
				'<label class="chk">Velo oscuro <input type="range" min="0" max="0.85" step="0.05" value="' + S.veil + '" data-veil aria-label="Velo oscuro sobre la página"></label></div>' +
				'<div class="abhm-stage"><div class="abhm-view" id="abhm-view"></div><div><div class="abhm-card abhm-legend"><h2>Escala</h2>' + (S.cmp && canCmp ? '<div class="grad dv"></div><div class="lb"><span>Menos clics que antes</span><span>Más clics que antes</span></div><p>Compara la participación de cada zona sobre el total de clics, así importa la proporción y no el volumen de visitas.</p>' : '<div class="grad"></div><div class="lb"><span>Frío</span><span>Tibio</span><span>Caliente</span></div><p>Escala fija en todas las tiendas: de azul (poca interacción) a rojo (máxima).</p>') + '<p><b>Pasá el cursor por el mapa</b> para ver qué elemento es, cuánta gente lo usa y una sugerencia.</p></div><div class="abhm-card abhm-sideinsp"><div class="abhm-itabs" role="tablist"><button type="button" class="on" data-itab="ins">Lectura</button><button type="button" data-itab="plan">Plan</button><button type="button" data-itab="sec">Sección</button></div><div class="ip" id="abhm-ins"></div><div class="ip" id="abhm-iplan" hidden><p class="mut">Cargando…</p></div><div class="ip" id="abhm-isec" hidden><p class="mut">Hacé clic en una sección del mapa para ver sus componentes.</p></div></div></div></div><div id="abhm-insp"></div>';
		},
		after: function () {
			var host = d.getElementById('abhm-view'); if (!host) { return; }
			mountFrame(host, function (c) {
				var q1 = api('data?' + qs('&page=' + S.page)), q2 = S.cmp && S.type !== 3 ? api('data?' + qs('&page=' + S.page + '&offset=1')) : Promise.resolve(null);
				Promise.all([q1, q2]).then(function (r) {
					var all = r[0].cells || [], prevAll = r[1] ? (r[1].cells || []) : null;
					c.cv.style.opacity = S.heat ? '' : '0';
					if (prevAll && S.cmp) { drawDiff(c.cv, all.filter(function (x) { return x[0] === S.type; }), prevAll.filter(function (x) { return x[0] === S.type; }), c.W, c.H); }
					else { drawHeat(c.cv, all.filter(function (x) { return x[0] === S.type; }), c.W, c.H, S.type); }
					initTip(c, all, prevAll); drawHl(c, S.hl);
					var ins = d.getElementById('abhm-ins'); if (ins) { ins.innerHTML = insights(all, c.H, prevAll); }
					S.secCtx = { c: c, elems: [], pv: 0, mobile: S.device === '1' };
					Promise.all([api('sections?' + qs('&page=' + S.page)), api('elements?' + qs('&page=' + S.page))]).then(function (z) {
						var box = d.getElementById('abhm-insp'); if (!box) { return; }
						var pv = z[0].page_views || 0, I = mapInspect(c, all, z[1].elements || [], z[0].sections || [], pv, S.device === '1');
						var cx = S.secCtx; cx.elems = z[1].elements || []; cx.pv = pv; cx.mobile = S.device === '1'; S.secs = I.ms;
						box.innerHTML = '<div class="abhm-insbar"><button type="button" class="abhm-btn sm" data-allsecs>Ver todas las secciones numeradas</button><button type="button" class="abhm-btn sm" data-clearhl>Quitar marcas del mapa</button></div>' + I.html;
						var isec = d.getElementById('abhm-isec'), iplan = d.getElementById('abhm-iplan'), tabs = root.querySelector('.abhm-itabs'), EMPTY = '<p class="mut">Hacé clic en una sección del mapa para ver sus componentes.</p>';
						if (iplan) { iplan.innerHTML = I.planInner; }
						function setTab(n) { [].forEach.call(tabs.querySelectorAll('button'), function (b) { b.classList.toggle('on', b.getAttribute('data-itab') === n); }); d.getElementById('abhm-ins').hidden = n !== 'ins'; iplan.hidden = n !== 'plan'; isec.hidden = n !== 'sec'; }
						function toAll() { isec.innerHTML = EMPTY; drawSecBoxes(c, I.ms); setTab('ins'); }
						function openSec(i, scroll) {
							var m = I.ms[i]; if (!m) { return; }
							isec.innerHTML = '<button type="button" class="abhm-btn sm" data-back>← Todas las secciones</button><div class="sh"><span class="n">' + (m.i + 1) + '</span><div class="mn"><h3>' + esc(m.name) + '</h3></div><span class="pill ' + m.label + '">Puntaje ' + m.score + '</span></div><ul class="fb">' + m.fb.map(function (f) { return '<li class="' + f[0] + '">' + esc(f[1]) + '</li>'; }).join('') + '</ul><h3>Componentes</h3>' + compsHtml(m, cx.elems, pv, cx.mobile);
							drawSecBoxes(c, I.ms, m.i); setTab('sec'); if (scroll) { try { c.host.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (er) { /* sin scroll */ } }
						}
						if (tabs) { tabs.onclick = function (e) { var b = e.target.closest ? e.target.closest('[data-itab]') : null; if (b) { setTab(b.getAttribute('data-itab')); } }; }
						isec.onclick = function (e) { if (e.target.closest && e.target.closest('[data-back]')) { toAll(); } };
						c.host.onclick = function (e) {
							var r = c.host.getBoundingClientRect(), y = (e.clientY - r.top) / c.sc, hit = I.ms.filter(function (m) { return y >= m.top && y < m.top + m.h; }).sort(function (a, b) { return a.h - b.h; })[0];
							if (hit) { openSec(hit.i, false); }
						};
						if (!S.hl) { drawSecBoxes(c, I.ms); }
						box.onclick = function (e) {
							var t = e.target.closest ? e.target.closest('[data-ms],[data-mi],[data-allsecs],[data-clearhl]') : null; if (!t) { return; }
							if (t.hasAttribute('data-allsecs')) { toAll(); }
							else if (t.hasAttribute('data-clearhl')) { c.hl.innerHTML = ''; c.hl.className = 'abhm-hlbox'; }
							else if (t.hasAttribute('data-mi')) { var o = I.rows[+t.getAttribute('data-mi')]; if (o && o.x) { drawHl(c, o.x.selector); c.hl.className = 'abhm-hlbox'; } }
							else { openSec(+t.getAttribute('data-ms'), true); }
						};
					}).catch(function () { /* el inspector es un extra: si falla, el mapa sigue funcionando */ });
				});
			});
		}
	};
	function pageOpts() {
		var q = (S.pq || '').toLowerCase();
		return (S.data.pages || []).filter(function (x) { return !q || x.path.toLowerCase().indexOf(q) >= 0 || x.key === S.page; }).map(function (x) { return '<option value="' + x.key + '"' + (x.key === S.page ? ' selected' : '') + '>' + esc(x.path) + ' · ' + num(x.views) + ' vistas</option>'; }).join('');
	}

	/* ---------- Secciones y componentes ---------- */
	function rgbOf(s) { var m = /rgba?\(([^)]+)\)/.exec(s || ''); if (!m) { return null; } var p = m[1].split(/[ ,\/]+/).map(parseFloat); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 && !isNaN(p[3]) ? p[3] : 1 }; }
	function lum(c) { function f(v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); } return .2126 * f(c.r) + .7152 * f(c.g) + .0722 * f(c.b); }
	function ratioOf(a, b) { var x = lum(a) + .05, y = lum(b) + .05; return x > y ? x / y : y / x; }
	function bgOf(el) {
		var win = el.ownerDocument.defaultView;
		while (el && el.nodeType === 1) {
			var cs = win.getComputedStyle(el); if (cs.backgroundImage && cs.backgroundImage !== 'none') { return null; }
			var c = rgbOf(cs.backgroundColor); if (c && c.a > .5) { return c; } el = el.parentElement;
		}
		return { r: 255, g: 255, b: 255, a: 1 };
	}
	function segOf(el) { var p = el.tagName.toLowerCase(); if (el.id) { p += '#' + String(el.id).replace(/[^\w\-]/g, ''); } var c = cls(el); return c ? p + '.' + c : p; }
	function lbl(el) { var t = (el.getAttribute && (el.getAttribute('aria-label') || el.getAttribute('alt'))) || el.textContent || ''; t = t.replace(/\s+/g, ' ').trim(); return t.length > 40 ? t.slice(0, 38) + '…' : t; }
	function humanName(el, i) {
		var m = el.getAttribute('data-abhm'); if (m) { return m.replace(/[-_]/g, ' '); }
		var h = el.querySelector('h1,h2,h3,h4'); if (h && lbl(h)) { return lbl(h); }
		var a = el.getAttribute('aria-label'); if (a) { return a; }
		var tg = el.tagName.toLowerCase(), map = { header: 'Cabecera', footer: 'Pie de página', nav: 'Menú', aside: 'Lateral' };
		if (map[tg]) { return map[tg]; }
		var c = cls(el).split('.')[0].replace(/[-_]/g, ' ');
		if (!c || /^(grid|band|wrap|wrapper|container|row|section|inner|content|block|box|elementor|e con|vc row|wp block)\b/i.test(c)) {
			var tx = [].filter.call(el.querySelectorAll('h1,h2,h3,h4,h5,h6,button,a[href],img[alt],p,span'), function (q) { return q.childElementCount === 0 && lbl(q).length > 3; })[0];
			if (tx) { return 'Sección «' + lbl(tx) + '»'; }
			return 'Sección ' + (i + 1);
		}
		return c;
	}
	function isInter(e) { return e.matches && e.matches('a[href],button,input:not([type=hidden]),select,textarea,summary,[role=button]'); }
	function visible(e) { var r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1; }
	function audit(el, mobile) {
		var win = el.ownerDocument.defaultView, out = { font: { min: 99, n: 0 }, contrast: { n: 0, t: 0, worst: 99 }, tap: { n: 0, t: 0 }, ctas: 0, occ: 0, chars: 0, heads: el.querySelectorAll('h1,h2,h3,h4').length };
		var minF = mobile ? 14 : 12, txt = [].slice.call(el.querySelectorAll('a,p,span,li,button,label,h1,h2,h3,h4,h5,small,td,div'), 0, 400).filter(function (e) { return e.childElementCount === 0 && (e.textContent || '').trim().length > 2 && visible(e); });
		out.chars = (el.textContent || '').replace(/\s+/g, ' ').trim().length;
		txt.slice(0, 120).forEach(function (e) {
			var cs = win.getComputedStyle(e), fs = parseFloat(cs.fontSize);
			if (fs < minF) { out.font.n++; out.font.min = Math.min(out.font.min, fs); }
			var fg = rgbOf(cs.color), bg = bgOf(e); if (fg && bg) { out.contrast.t++; var big = fs >= 24 || (fs >= 18.66 && parseInt(cs.fontWeight, 10) >= 700), rt = ratioOf(fg, bg); if (rt < (big ? 3 : 4.5)) { out.contrast.n++; out.contrast.worst = Math.min(out.contrast.worst, rt); } }
		});
		var inter = [].slice.call(el.querySelectorAll('a[href],button,input:not([type=hidden]),select,textarea,[role=button]'), 0, 200).filter(visible);
		inter.forEach(function (e) { var r = e.getBoundingClientRect(); out.tap.t++; if (Math.min(r.width, r.height) < (mobile ? 44 : 24)) { out.tap.n++; } });
		out.ctas = inter.filter(function (e) { return e.tagName === 'BUTTON' || /btn|boton|button|cta|comprar|agregar/i.test(String(e.className)); }).length;
		var sr = el.getBoundingClientRect(), area = Math.max(1, sr.width * sr.height), used = 0;
		[].slice.call(el.querySelectorAll('img,video,svg,button,input,a,p,h1,h2,h3,h4,li,span'), 0, 300).forEach(function (e) { if (e.childElementCount > 0 && !/^(A|BUTTON|LI)$/.test(e.tagName)) { return; } var r = e.getBoundingClientRect(); used += Math.max(0, Math.min(r.right, sr.right) - Math.max(r.left, sr.left)) * Math.max(0, Math.min(r.bottom, sr.bottom) - Math.max(r.top, sr.top)); });
		out.occ = Math.min(1, used / area); out.inter = inter.length;
		return out;
	}
	function analyze(c, rows, cells, pv, mobile) {
		var list = w.ABHM_SEC.sections(c.doc), by = {}; rows.forEach(function (r) { by[r.sec] = r; });
		var scrollC = cells.filter(function (x) { return x[0] === 3; }), sT = scrollC.reduce(function (a, x) { return a + x[3]; }, 0);
		function reachAt(p) { if (!sT) { return null; } var b = Math.floor(p / 10), t = 0; scrollC.forEach(function (x) { if (x[1] >= b) { t += x[3]; } }); return Math.round(t / sT * 100); }
		function geo(type, t0, t1) { return cells.filter(function (x) { return x[0] === type && x[2] * 20 + 10 >= t0 && x[2] * 20 + 10 < t1; }).reduce(function (a, x) { return a + x[3]; }, 0); }
		var totClk = cells.filter(function (x) { return x[0] === 1; }).reduce(function (a, x) { return a + x[3]; }, 0), low = pv < MIN_VIEWS;
		return list.map(function (el, i) {
			var r = el.getBoundingClientRect(), top = r.top + (c.doc.defaultView.pageYOffset || 0), h = r.height, key = w.ABHM_SEC.secKey(el), row = by[key], m = { i: i, el: el, key: key, top: top, h: h, name: humanName(el, i) };
			m.seen = row && pv ? Math.min(100, pct(row.views, pv)) : reachAt(top / c.H * 100);
			m.dwell = row && row.views ? row.dwell / row.views : null;
			m.clicks = row ? row.clicks : geo(1, top, top + h); m.rage = row ? row.rage : geo(2, top, top + h); m.dead = row ? row.dead : geo(4, top, top + h);
			m.share = totClk ? m.clicks / totClk : 0; m.area = h / c.H; m.dens = m.area ? m.share / m.area : 0;
			m.a = audit(el, mobile); m.fb = []; m.low = low;
			var fb = m.fb, bad = 0, warn = 0;
			function add(sev, t) { fb.push([sev, t]); if (sev === 'bad') { bad++; } else if (sev === 'warn') { warn++; } }
			if (!low) {
				if (m.seen !== null && m.seen < 30 && h > 150) { add('warn', 'Solo la ve el ' + m.seen + '% de las visitas. Si tiene algo clave, subila.'); }
				if (m.dwell !== null && m.seen > 50 && m.dwell < 1500 && h > 300) { add('warn', 'La ven pero la pasan rápido (' + secs(m.dwell) + '): el contenido no engancha o es demasiado largo.'); }
				if (m.a.inter >= 3 && m.seen > 50 && m.dens < .3) { add('warn', 'Se ve pero casi no se usa: recibe el ' + Math.round(m.share * 100) + '% de los clics y ocupa el ' + Math.round(m.area * 100) + '% de la página. Revisá fotos, textos o el orden.'); }
				if (m.clicks && m.rage / m.clicks > .05) { add('bad', 'Clics repetidos (' + num(m.rage) + '): algo acá parece interactivo y no responde.'); }
				if (m.clicks && m.dead / m.clicks > .1) { add('bad', 'Clics muertos (' + num(m.dead) + '): la gente toca elementos que no hacen nada.'); }
				if (m.dens >= 1.5 && m.seen > 50) { add('ok', 'Sección fuerte: recibe ' + m.dens.toFixed(1).replace('.', ',') + ' veces más clics que lo que le corresponde por tamaño. Aprovechala para mensajes clave.'); }
			}
			if (m.a.contrast.n >= 2) { add('warn', 'Contraste bajo en ' + m.a.contrast.n + ' textos (el peor, ' + m.a.contrast.worst.toFixed(1).replace('.', ',') + ':1; lo recomendado es 4,5:1).'); }
			if (m.a.font.n >= 2) { add('warn', m.a.font.n + ' textos de ' + Math.round(m.a.font.min) + ' px o menos: difíciles de leer' + (mobile ? ' en móvil.' : '.')); }
			if (m.a.tap.n >= 2 && mobile) { add('warn', m.a.tap.n + ' botones o enlaces con zona táctil menor a 44 px.'); }
			if (m.a.ctas > 5) { add('warn', 'Hay ' + m.a.ctas + ' botones compitiendo por la atención: dejá uno principal.'); }
			if (h > 300 && m.a.occ < .12) { add('warn', 'Mucho espacio vacío: el contenido ocupa solo el ' + Math.round(m.a.occ * 100) + '% de la sección.'); }
			if (m.a.occ > .75 && h > 200) { add('warn', 'Sección muy cargada (' + Math.round(m.a.occ * 100) + '% ocupado): dale más aire.'); }
			if (m.a.chars > 1500) { add('warn', 'Mucho texto (' + num(m.a.chars) + ' caracteres): resumilo o partilo en bloques.'); }
			if (!m.a.heads && h > 350 && !/footer|pie/i.test(key)) { add('warn', 'No tiene un título claro que explique de qué trata.'); }
			if (!fb.length) { add('ok', 'Sin observaciones: el diseño y el uso están dentro de lo esperado.'); }
			var sc = 100; if (!low) { if (m.seen !== null && m.seen < 30) { sc -= 12; } if (m.dwell !== null && m.dwell < 1500 && m.seen > 50 && h > 300) { sc -= 10; } if (m.a.inter >= 3 && m.seen > 50 && m.dens < .3) { sc -= 20; } if (m.clicks && m.rage / m.clicks > .05) { sc -= 12; } if (m.clicks && m.dead / m.clicks > .1) { sc -= 12; } }
			sc -= Math.min(25, warn * 5 + bad * 4); m.score = Math.max(0, Math.min(100, sc)); m.label = m.score >= 75 ? 'ok' : (m.score >= 50 ? 'warn' : 'bad');
			return m;
		});
	}
	function secCard(m, mobile) {
		var lab = { ok: 'Bien', warn: 'Atención', bad: 'Revisar' }[m.label];
		var mt = [['Lo ve', m.seen === null ? 's/d' : m.seen + '%'], ['Atención', m.dwell === null ? 's/d' : secs(m.dwell)], ['Clics', m.low && !m.clicks ? 's/d' : Math.round(m.share * 100) + '%'], ['Densidad', m.dens ? m.dens.toFixed(1).replace('.', ',') + '×' : '—'], ['En vano', num(m.rage)], ['Muertos', num(m.dead)]];
		return '<div class="abhm-sec" data-si="' + m.i + '"><div class="sh"><span class="n">' + (m.i + 1) + '</span><div class="mn"><h3>' + esc(m.name) + '</h3><code>' + esc(m.key.slice(-52)) + '</code></div><div class="score"><span class="rg ' + m.label + '" style="--p:' + m.score + '" role="img" aria-label="Puntaje ' + m.score + ' de 100"><b>' + m.score + '</b></span><span class="pill ' + m.label + '">' + lab + '</span></div></div>' +
			'<div class="mt">' + mt.map(function (x) { return '<span><em>' + x[0] + '</em><b>' + x[1] + '</b></span>'; }).join('') + '</div>' +
			'<ul class="fb">' + m.fb.map(function (f) { return '<li class="' + f[0] + '">' + esc(f[1]) + '</li>'; }).join('') + '</ul><button type="button" class="abhm-btn sm" data-comp="' + m.i + '">Ver componentes</button><div class="comp" id="comp-' + m.i + '"></div></div>';
	}
	function compsHtml(m, elems, pv, mobile) {
		var el = m.el, groups = {}, win = el.ownerDocument.defaultView;
		[].slice.call(el.querySelectorAll('a[href],button,input:not([type=hidden]),select,img,video,h1,h2,h3,h4,[role=button]'), 0, 400).filter(visible).forEach(function (e) {
			var k = segOf(e); var g = groups[k] = groups[k] || { sig: k, n: 0, w: 0, h: 0, el: e, fmin: 99, tapN: 0, conN: 0, items: [] }; g.n++; var r = e.getBoundingClientRect(); g.w += r.width; g.h += r.height; if (g.items.length < 30) { g.items.push(e); }
			if (isInter(e) && Math.min(r.width, r.height) < (mobile ? 44 : 24)) { g.tapN++; }
			if (!/^(IMG|VIDEO)$/.test(e.tagName)) { var cs = win.getComputedStyle(e); g.fmin = Math.min(g.fmin, parseFloat(cs.fontSize)); var fg = rgbOf(cs.color), bg = bgOf(e); if (fg && bg && ratioOf(fg, bg) < 4.5 && (e.textContent || '').trim().length > 2) { g.conN++; } }
		});
		var kinds = { a: 'Enlace', button: 'Botón', img: 'Imagen', video: 'Video', input: 'Campo', select: 'Campo', h1: 'Título', h2: 'Título', h3: 'Título', h4: 'Título' };
		var arr = Object.keys(groups).map(function (k) {
			var g = groups[k], clicks = 0; elems.forEach(function (x) { if (x.selector.split('>').indexOf(g.sig) >= 0) { clicks += x.clicks; } });
			g.clicks = clicks; g.tag = kinds[g.el.tagName.toLowerCase()] || (g.el.getAttribute('role') === 'button' ? 'Botón' : 'Elemento'); return g;
		}).sort(function (a, b) { return b.clicks - a.clicks || b.w * b.h - a.w * a.h; }).slice(0, 14);
		if (!arr.length) { return '<p class="mut">No encontré componentes en esta sección.</p>'; }
		return '<table><tr><th>Componente</th><th>Cant.</th><th>Tamaño</th><th>Clics</th><th>Tasa de uso</th><th>Diseño</th></tr>' + arr.map(function (g) {
			var flags = []; if (g.conN) { flags.push('contraste'); } if (g.fmin < (mobile ? 14 : 12)) { flags.push('letra ' + Math.round(g.fmin) + ' px'); } if (g.tapN) { flags.push('zona táctil chica'); }
			return '<tr data-hl="' + esc(g.sig) + '" class="link"><td><b>' + g.tag + '</b> <span class="mut">' + esc(lbl(g.el) || g.sig) + '</span></td><td>' + g.n + '</td><td>' + Math.round(g.w / g.n) + ' × ' + Math.round(g.h / g.n) + '</td><td>' + num(g.clicks) + '</td><td>' + (pv ? (g.clicks / pv * 100).toFixed(1).replace('.', ',') + '%' : 's/d') + '</td><td>' + (flags.length ? '<span class="pill warn">' + flags.join(' · ') + '</span>' : '<span class="pill ok">Bien</span>') + '</td></tr>';
		}).join('') + '</table>';
	}
	VIEWS.sections = {
		title: 'Secciones', kick: 'Feedback por sección y componente',
		load: function () { return api('data?' + qs()).then(function (res) { if (!res || !res.pages) { throw new Error((res && res.message) || 'La API no devolvió datos'); } S.data = res; if (!S.page && res.pages.length) { S.page = res.pages[0].key; } return api('snaps?page=' + S.page).catch(function () { return []; }); }); },
		html: function (snaps) {
			S.snaps = snaps || [];
			var ver = '<select data-snap><option value="live"' + (S.snap === 'live' ? ' selected' : '') + '>Página actual (en vivo)</option>' + S.snaps.map(function (x) { return '<option value="' + x.id + '"' + (String(S.snap) === String(x.id) ? ' selected' : '') + '>Captura ' + dateTxt(x.ts) + '</option>'; }).join('') + '</select>';
			return '<div class="abhm-tools"><input type="search" class="abhm-q" aria-label="Buscar" data-pq placeholder="Buscar página…" value="' + esc(S.pq || '') + '"><select data-page>' + pageOpts() + '</select>' + ver + '</div><div id="abhm-secnote"></div><div class="abhm-secs"><div class="abhm-minicol"><button type="button" id="abhm-backall" class="abhm-btn sm" data-backall hidden>← Ver todas las secciones</button><div class="abhm-view mini" id="abhm-view"></div><p class="mut">Pasá el cursor por una sección para verla en la página.</p></div><div id="abhm-seclist"><div class="abhm-sk"><i></i><i></i><i></i></div></div></div>';
		},
		after: function () {
			var host = d.getElementById('abhm-view'); if (!host) { return; }
			var mobile = S.device === '1';
			mountFrame(host, function (c, again) {
				Promise.all([api('sections?' + qs('&page=' + S.page)), api('data?' + qs('&page=' + S.page)), api('elements?' + qs('&page=' + S.page))]).then(function (r) {
					var pv = r[0].page_views || 0, ms = analyze(c, r[0].sections || [], r[1].cells || [], pv, mobile); S.secs = ms; S.secCtx = { c: c, elems: (r[2].elements || []), pv: pv, mobile: mobile };
					var note = d.getElementById('abhm-secnote');
					if (note) { note.innerHTML = pv < MIN_VIEWS ? '<div class="abhm-card abhm-alert warn"><b>Pocas visitas (' + num(pv) + ').</b> El feedback de uso se activa desde ' + MIN_VIEWS + ' visitas medidas por página; mientras tanto ves solo las observaciones de diseño.</div>' : ''; }
					var lst = d.getElementById('abhm-seclist'); if (!lst) { return; }
					lst.innerHTML = ms.length ? ms.map(function (m) { return secCard(m, mobile); }).join('') : '<div class="abhm-card"><div class="abhm-empty">No pude detectar secciones en esta página.</div></div>';
					drawSecBoxes(c, ms);
				});
			});
		}
	};

	/* ---------- Elementos ---------- */
	var KN = { a: 'Enlace', button: 'Botón', img: 'Imagen', picture: 'Imagen', video: 'Video', svg: 'Ícono', path: 'Ícono', input: 'Campo', label: 'Campo', select: 'Campo', span: 'Texto', b: 'Texto', i: 'Ícono', p: 'Texto', li: 'Ítem de lista', h1: 'Título', h2: 'Título', h3: 'Título', h4: 'Título', summary: 'Desplegable', div: 'Bloque', section: 'Sección', nav: 'Menú', header: 'Cabecera', footer: 'Pie', small: 'Texto', form: 'Formulario', fieldset: 'Opciones' };
	function humanSel(s) { var seg2 = s.split('>'), last = seg2[seg2.length - 1], tag = last.split(/[#.]/)[0]; return [(KN[tag] || 'Elemento'), last, seg2.length > 1 ? seg2[seg2.length - 2] : '']; }
	/* ---- Inspector del mapa: nombres humanos, tasa sobre expuestos, confianza y plan de mejoras ---- */
	var WOO = [[/single_add_to_cart|add_to_cart/, 'Agregar al carrito'], [/woocommerce-loop-product__link|product-card|product-item/, 'Tarjeta de producto'], [/mini-?cart|cart-contents|header-cart|cart-icon/, 'Carrito'], [/search/, 'Buscador'], [/wishlist/, 'Favoritos'], [/menu-toggle|hamburger|navbar-toggle/, 'Botón del menú'], [/whatsapp/, 'WhatsApp'], [/breadcrumb/, 'Migas de pan'], [/pagination|page-numbers/, 'Paginación'], [/filter|facet|orderby/, 'Filtros u orden']];
	function elName(el, sel) {
		var it = (el.closest && el.closest('a,button,input,select,textarea,summary,[role=button]')) || el, tg = it.tagName.toLowerCase(), i, t = '';
		var k = tg === 'a' ? 'Enlace' : (tg === 'button' || it.getAttribute('role') === 'button' ? 'Botón' : (/^(input|select|textarea)$/.test(tg) ? 'Campo' : (/^(img|picture)$/.test(tg) ? 'Imagen' : (tg === 'video' ? 'Video' : (/^h[1-6]$/.test(tg) ? 'Título' : (it.childElementCount === 0 && (it.textContent || '').trim() ? 'Texto' : 'Bloque'))))));
		var cn = String(it.getAttribute('class') || '') + ' ' + String((it.parentElement && it.parentElement.getAttribute('class')) || '');
		for (i = 0; i < WOO.length; i++) { if (WOO[i][0].test(cn)) { t = WOO[i][1]; if (t === 'Tarjeta de producto') { t = 'Producto: ' + (lbl(it) || 'sin título'); } break; } }
		if (!t && k === 'Bloque' && it.querySelector) { var hd = it.querySelector('h1,h2,h3,h4,h5,[class*=title]'); if (!hd) { hd = [].filter.call(it.querySelectorAll('*'), function (q) { return q.childElementCount === 0 && (q.textContent || '').trim().length > 3; })[0]; } if (hd) { t = lbl(hd); } }
		if (!t && !/^(input|select|textarea)$/.test(tg)) { t = lbl(it); }
		if (!t && it.querySelector) { var im = it.querySelector('img[alt]'); if (im) { t = lbl(im); } }
		if (!t) { t = it.getAttribute('aria-label') || it.getAttribute('title') || ''; }
		if (!t && tg === 'img') { t = (it.getAttribute('src') || '').split('?')[0].split('/').pop().replace(/\.[a-z0-9]+$/i, '').replace(/[-_]+/g, ' ').slice(0, 38); }
		return [k, t || humanSel(sel)[1], it];
	}
	function median(a) { if (!a.length) { return 0; } a = a.slice().sort(function (x, y) { return x - y; }); var m = a.length >> 1; return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2; }
	function mapInspect(c, all, elems, secRows, pv, mobile) {
		var ms = analyze(c, secRows, all, pv, mobile), low = pv < MIN_VIEWS, win = c.doc.defaultView;
		var scrollC = all.filter(function (x) { return x[0] === 3; }), sT = scrollC.reduce(function (a, x) { return a + x[3]; }, 0);
		function reachAt(p) { if (!sT) { return null; } var b = Math.min(9, Math.floor(p / 10)), t = 0; scrollC.forEach(function (x) { if (x[1] >= b) { t += x[3]; } }); return Math.round(t / sT * 100); }
		var tot = elems.reduce(function (a, x) { return a + x.clicks; }, 0);
		var rows = elems.slice(0, 40).map(function (x) {
			var el = null; try { el = c.doc.querySelector(x.selector); } catch (e) { el = null; }
			var o = { x: x, el: el, k: 'Elemento', name: humanSel(x.selector)[1], exp: null, top: 0, sec: '', inter: false, r: null };
			if (el) {
				var nm = elName(el, x.selector), r = el.getBoundingClientRect(); o.k = nm[0]; o.name = nm[1]; o.r = r; o.top = r.top + (win.pageYOffset || 0); o.inter = isInter(nm[2]);
				o.exp = reachAt((o.top + r.height / 2) / c.H * 100); ms.forEach(function (m) { if (o.top >= m.top - 1 && o.top < m.top + m.h) { o.sec = m.name; } });
			}
			var base = pv && o.exp !== null ? pv * Math.max(o.exp, 1) / 100 : pv; o.rate = base ? x.clicks / base * 100 : null; o.share = tot ? x.clicks / tot : 0;
			o.conf = low ? 0 : (x.clicks >= 30 ? 2 : (x.clicks >= 10 ? 1 : 0)); return o;
		});
		var by = {}, med = {}; rows.forEach(function (o) { if (o.rate !== null && o.exp !== null && o.exp >= 40) { (by[o.k] = by[o.k] || []).push(o.rate); } });
		Object.keys(by).forEach(function (k) { if (by[k].length >= 3) { med[k] = median(by[k]); } });
		var plan = [];
		rows.forEach(function (o) {
			var x = o.x; o.rel = med[o.k] && o.rate !== null ? o.rate / med[o.k] : null; o.f = [];
			function add(sev, t, a, esf) { o.f.push({ sev: sev, t: t, a: a, esf: esf }); }
			if (x.clicks && x.rage >= 3 && x.rage / x.clicks > .05) { add('bad', 'clics repetidos (' + num(x.rage) + ')', 'Parece interactivo y no responde: hacelo clicable o quitale el aspecto de botón.', 'bajo'); }
			if (x.clicks && x.dead >= 3 && x.dead / x.clicks > .1) { add('bad', 'clics muertos (' + num(x.dead) + ')', 'La gente toca algo que no hace nada: enlazalo o cambiale el estilo.', 'bajo'); }
			if (!low && o.inter && o.rel !== null && o.exp >= 50 && o.rel < .4) { add('warn', 'rinde ' + Math.round(o.rel * 100) + '% de lo normal para un ' + o.k.toLowerCase(), 'Lo ven pero casi no lo usan: probá otro texto, tamaño o lugar.', 'medio'); }
			if (!low && o.rel !== null && o.rel >= 2 && o.exp >= 30) { add('ok', 'rinde ' + o.rel.toFixed(1).replace('.', ',') + '× lo normal', 'Aprovechalo: es buen lugar para el mensaje o la oferta principal.', 'bajo'); }
			if (!low && o.exp !== null && o.exp < 30 && x.clicks >= 10) { add('ok', 'poca gente llega pero lo usan', 'Hay demanda escondida: subilo en la página.', 'medio'); }
			if (o.inter && o.r && x.clicks >= 5 && Math.min(o.r.width, o.r.height) < (mobile ? 44 : 24)) { add('warn', 'zona táctil de ' + Math.round(Math.min(o.r.width, o.r.height)) + ' px', 'Agrandá el área a 44 px (WCAG pide 24 como mínimo y 44 como ideal).', 'bajo'); }
			o.sev = o.f.some(function (f) { return f.sev === 'bad'; }) ? 'bad' : (o.f.some(function (f) { return f.sev === 'warn'; }) ? 'warn' : (o.f.length ? 'ok' : 'n'));
			o.f.forEach(function (f) { if (f.sev !== 'ok') { plan.push({ id: o.k + '|' + o.name + '|' + f.a, t: o.k + ' «' + o.name + '»: ' + f.t, a: f.a, ev: num(x.clicks) + ' clics' + (o.exp !== null ? ' · lo ve el ' + o.exp + '%' : ''), imp: o.share >= .08 ? 3 : (o.share >= .02 ? 2 : 1), esf: f.esf, conf: o.conf, sev: f.sev }); } });
		});
		ms.forEach(function (m) { m.fb.forEach(function (f) { if (f[0] === 'ok') { return; } plan.push({ t: 'Sección «' + m.name + '»', a: f[1], ev: 'Puntaje ' + m.score + '/100' + (m.seen !== null ? ' · la ve el ' + m.seen + '%' : ''), imp: m.share >= .15 ? 3 : (m.share >= .05 ? 2 : 1), esf: /contraste|textos de|zona táctil|botones|título/i.test(f[1]) ? 'bajo' : 'medio', conf: low ? 0 : 1, sev: f[0] }); }); });
		var seen = {}; plan = plan.filter(function (p) { var k = p.id || (p.t + '|' + p.a); if (seen[k]) { return false; } seen[k] = 1; return true; });
		var er = { bajo: 0, medio: 1, alto: 2 };
		plan.sort(function (a, b) { return (b.imp * 2 + (b.sev === 'bad' ? 2 : 0) + b.conf - er[b.esf]) - (a.imp * 2 + (a.sev === 'bad' ? 2 : 0) + a.conf - er[a.esf]); });
		var confL = ['baja', 'media', 'alta'], confC = ['n', 'warn', 'ok'], impL = ['', 'bajo', 'medio', 'alto'], impC = ['', 'n', 'warn', 'bad'];
		var planInner = (low ? '<p class="mut">Hay pocas visitas en esta página (' + num(pv) + '): tomalo como orientación, no como decisión.</p>' : '') +
			(plan.length ? '<ol>' + plan.slice(0, 5).map(function (p) { return '<li><b>' + esc(p.t) + '</b><span>' + esc(p.a) + '</span><em>' + esc(p.ev) + '</em><div class="chips"><span class="pill ' + impC[p.imp] + '">Impacto ' + impL[p.imp] + '</span><span class="pill n">Esfuerzo ' + p.esf + '</span><span class="pill ' + confC[p.conf] + '">Confianza ' + confL[p.conf] + '</span></div></li>'; }).join('') + '</ol>' : '<p class="mut">No hay cambios urgentes para esta página en el período.</p>');
		var h = '<div class="abhm-card abhm-plan"><h2>Plan de mejoras</h2>' + planInner + '</div>';
		h += '<div class="abhm-card"><h2>Secciones de esta página</h2>' + (ms.length ? '<table><tr><th>Sección</th><th>Puntaje</th><th>La ve</th><th>% de clics</th><th>Atención</th><th>Lo principal</th></tr>' + ms.map(function (m, i) { var tp = m.fb.filter(function (f) { return f[0] !== 'ok'; })[0] || m.fb[0]; return '<tr class="link" data-ms="' + i + '"><td><b>' + (i + 1) + '. ' + esc(m.name) + '</b></td><td><span class="pill ' + m.label + '">' + m.score + '</span></td><td>' + (m.seen === null ? 's/d' : m.seen + '%') + '</td><td>' + Math.round(m.share * 100) + '%</td><td>' + (m.dwell === null ? 's/d' : secs(m.dwell)) + '</td><td>' + esc(tp[1]) + '</td></tr>'; }).join('') + '</table>' : '<div class="abhm-empty">No pude detectar secciones en esta página.</div>') + '</div>';
		var shown = rows.slice(0, 20);
		h += '<div class="abhm-card"><h2>Elementos más usados</h2>' + (shown.length ? '<table><tr><th>Elemento</th><th>Lo ve</th><th>Clics</th><th>Uso sobre quienes lo ven</th><th>Contra su tipo</th><th>Confianza</th><th>Lectura</th></tr>' + shown.map(function (o, i) { var f = o.f.filter(function (z) { return z.sev !== 'ok'; })[0] || o.f[0];
			return '<tr class="link" data-mi="' + i + '"><td><b>' + esc(o.k) + '</b> ' + esc(o.name) + (o.sec ? '<div class="mut">en ' + esc(o.sec) + '</div>' : '') + '</td><td>' + (o.exp === null ? 's/d' : o.exp + '%') + '</td><td>' + num(o.x.clicks) + '</td><td>' + (o.rate === null ? 's/d' : o.rate.toFixed(1).replace('.', ',') + '%') + '</td><td>' + (o.rel === null ? '—' : o.rel.toFixed(1).replace('.', ',') + '×') + '</td><td><span class="pill ' + confC[o.conf] + '">' + confL[o.conf] + '</span></td><td>' + (f ? '<span class="pill ' + f.sev + '">' + esc(f.t) + '</span>' : '<span class="mut">Normal</span>') + '</td></tr>'; }).join('') + '</table><p class="mut">«Uso sobre quienes lo ven» son los clics divididos por las visitas que llegaron hasta ese punto de la página. Hacé clic en una fila para marcarla en el mapa.</p>' : '<div class="abhm-empty">Todavía no hay clics en elementos de esta página.</div>') + '</div>';
		return { html: h, ms: ms, rows: shown, planInner: planInner };
	}
	VIEWS.elements = {
		title: 'Ranking de elementos', kick: 'Qué se usa y qué no',
		load: function () { return Promise.all([api('data?' + qs()), api('elements?' + qs(S.epage ? '&page=' + S.epage : ''))]).then(function (r) { S.data = r[0]; return r[1]; }); },
		html: function (r) {
			S.el = r; var pgs = (S.data.pages || []);
			return '<div class="abhm-tools"><input type="search" class="abhm-q" aria-label="Buscar" data-eq placeholder="Buscar elemento o clase…" value="' + esc(S.eq || '') + '"><select data-epage><option value="">Todas las páginas</option>' + pgs.map(function (x) { return '<option value="' + x.key + '"' + (S.epage === x.key ? ' selected' : '') + '>' + esc(x.path) + '</option>'; }).join('') + '</select><label class="chk"><input type="checkbox" data-problems ' + (S.problems ? 'checked' : '') + '> Solo con problemas (en vano o muertos)</label></div><div class="abhm-card"><div id="abhm-eltable">' + elTable() + '</div></div>';
		}
	};
	function elTable() {
		var r = S.el || { elements: [], total_clicks: 0 }, q = (S.eq || '').toLowerCase();
		var list = r.elements.filter(function (x) { return (!q || x.selector.toLowerCase().indexOf(q) >= 0) && (!S.problems || x.rage + x.dead > 0); });
		if (!list.length) { return '<div class="abhm-empty">No hay elementos con ese filtro en este período.</div>'; }
		var max = Math.max.apply(null, list.map(function (x) { return x.clicks; }).concat([1]));
		return '<table><tr><th>Elemento</th><th>Página</th><th>Clics</th><th>% del total</th><th>En vano</th><th>Muertos</th><th></th></tr>' + list.slice(0, 80).map(function (x) {
			var h = humanSel(x.selector), pr = x.clicks ? (x.rage + x.dead) / x.clicks : 0;
			return '<tr class="link" data-el="' + esc(x.selector) + '" data-elp="' + x.page_key + '"><td><b>' + h[0] + '</b> <code>' + esc(h[1]) + '</code>' + (h[2] ? '<div class="mut">dentro de ' + esc(h[2]) + '</div>' : '') + '</td><td>' + esc(x.path) + '</td><td>' + num(x.clicks) + '<div class="bar"><i style="width:' + Math.round(x.clicks / max * 100) + '%"></i></div></td><td>' + (r.total_clicks ? (x.clicks / r.total_clicks * 100).toFixed(1).replace('.', ',') : 0) + '%</td><td>' + num(x.rage) + '</td><td>' + num(x.dead) + '</td><td>' + (pr > .1 ? '<span class="pill">Revisar</span>' : '<span class="pill ok">Bien</span>') + '</td></tr>';
		}).join('') + '</table><p class="mut">Hacé clic en una fila para ver ese elemento resaltado en el mapa de su página.</p>';
	}

	/* ---------- Embudo ---------- */
	VIEWS.funnel = {
		title: 'Embudo de compra', kick: 'Dónde se pierde la gente',
		load: function () { return Promise.all([api('funnel?' + qs()), api('funnel?' + qs('&offset=1'))]); },
		html: function (r) {
			var f = r[0], p = r[1] || {};
			var steps = [['Visitas medidas', f.views, p.views, 'Todas las visitas con scroll registrado.'], ['Vieron un producto', f.products, p.products, pct(f.products, f.views) + '% de las visitas.'], ['Clic en "Agregar al carrito"', f.add_to_cart, p.add_to_cart, pct(f.add_to_cart, f.products) + '% de quienes vieron un producto.'], ['Pedidos creados', f.orders, p.orders, f.orders === null ? 'No hay WooCommerce para contar pedidos.' : pct(f.orders, f.add_to_cart) + '% de los clics en "Agregar al carrito".']];
			var max = Math.max.apply(null, steps.map(function (s) { return s[1] || 0; }).concat([1]));
			var side = '<div class="abhm-card"><h2>Otras vistas</h2><p><b>Categorías y tienda:</b> ' + num(f.categories) + ' visitas (' + pct(f.categories, f.views) + '%).</p></div>';
			return '<div class="abhm-stage"><div class="abhm-card"><h2>Etapas</h2>' + steps.map(function (s, i) {
				return '<div class="abhm-fun"><div class="fh"><b>' + (i + 1) + '. ' + s[0] + '</b><span>' + (s[1] === null ? '—' : num(s[1])) + ' ' + (s[1] !== null && s[2] ? delta(s[1], s[2]) : '') + '</span></div><div class="fb2"><i style="width:' + (s[1] === null ? 0 : Math.max(1, Math.round((s[1] || 0) / max * 100))) + '%"></i></div><div class="mut">' + s[3] + '</div></div>';
			}).join('') + '</div><div>' + side + '<div class="abhm-card"><h2>Cómo se mide</h2><ul class="ex"><li>Carrito y checkout <b>no se miden</b> (regla de privacidad). Por eso el embudo llega hasta el clic en "Agregar al carrito".</li><li>Los pedidos salen del conteo de WooCommerce del mismo período, sin datos de compradores.</li><li>Las etapas no son un recorrido exacto de cada persona: sirven para ver dónde cae la conversión y si mejora.</li></ul></div></div></div>';
		}
	};

	/* ---------- Capturas ---------- */
	var AGES = [['Hace 1 hora', 3600], ['Hace 1 día', 86400], ['Hace 1 semana', 604800], ['Hace 1 mes', 2592000], ['Hace 6 meses', 15724800], ['Hace 1 año', 31536000]];
	VIEWS.captures = {
		title: 'Capturas de la página', kick: 'Cómo se veía antes',
		load: function () { return api('data?' + qs()).then(function (res) { S.data = res; if (!S.page && res.pages.length) { S.page = res.pages[0].key; } return api('snaps?page=' + S.page); }); },
		html: function (snaps) {
			S.snaps = snaps || []; var now = Date.now() / 1000;
			var chips = AGES.map(function (a) { var s = S.snaps.filter(function (x) { return x.ts <= now - a[1]; })[0]; return '<div class="abhm-card chip"><b>' + a[0] + '</b>' + (s ? '<span>' + dateTxt(s.ts) + '</span><button class="abhm-btn sm" data-snapview="' + s.id + '">Ver con su mapa</button>' : '<span class="mut">Todavía no hay una captura de esa época.</span>') + '</div>'; }).join('');
			var grid = S.snaps.length ? S.snaps.map(function (x) { return '<div class="abhm-card snap"><div class="thumb" data-thumb="' + x.id + '"><span class="mut">Cargando…</span></div><div class="sb"><b>' + dateTxt(x.ts) + '</b><span class="mut">' + Math.round(x.bytes / 1024) + ' KB</span></div><button class="abhm-btn sm" data-snapview="' + x.id + '">Ver con mapa</button></div>'; }).join('') : '<div class="abhm-empty">Todavía no hay capturas de esta página. Se guardan solas una vez por día, o podés tomar una ahora.</div>';
			return '<div class="abhm-tools"><input type="search" class="abhm-q" aria-label="Buscar" data-pq placeholder="Buscar página…" value="' + esc(S.pq || '') + '"><select data-page>' + pageOpts() + '</select><button class="abhm-btn g" data-capture>Capturar ahora</button><span id="abhm-capmsg" class="mut"></span></div><div class="abhm-chips">' + chips + '</div><h2 class="h2s">Historial (' + S.snaps.length + ')</h2><div class="abhm-snaps">' + grid + '</div><p class="mut">Las capturas guardan el HTML público de la página, como lo ve cualquier visitante (sin scripts ni datos de personas). Los cambios de diseño quedan registrados y podés ver el mapa de calor sobre cada versión.</p>';
		},
		after: function () {
			var th = [].slice.call(d.querySelectorAll('[data-thumb]'));
			function load(el) { api('snap?id=' + el.getAttribute('data-thumb')).then(function (r) { var fr = d.createElement('iframe'); fr.setAttribute('tabindex', '-1'); fr.srcdoc = r.html || ''; fr.style.cssText = 'width:1280px;height:800px;border:0;transform:scale(.2);transform-origin:0 0;pointer-events:none'; el.innerHTML = ''; el.appendChild(fr); }).catch(function () { el.innerHTML = '<span class="mut">No disponible</span>'; }); }
			if (!w.IntersectionObserver) { th.slice(0, 8).forEach(load); return; }
			var io = new w.IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); load(e.target); } }); }, { rootMargin: '200px' }); th.forEach(function (t) { io.observe(t); });
		}
	};

	/* ---------- Informe: detallado, para PDF, para IA y con capturas opcionales ---------- */
	function rpD(a, b) { return b ? Math.round((a - b) / b * 1000) / 10 : null; }
	function rpT(data) {
		var o = { v: 0, c: 0, r: 0, dd: 0, sd: 0, a50: 0, a90: 0 };
		(data && data.pages ? data.pages : []).forEach(function (x) { o.v += x.views; o.c += x.clicks; o.r += x.rage; o.dd += x.dead; o.sd += x.scroll * x.views; o.a50 += x.r50 * x.views; o.a90 += x.r90 * x.views; });
		o.scroll = o.v ? Math.round(o.sd / o.v) : 0; o.reach50 = o.v ? Math.round(o.a50 / o.v) : 0; o.reach90 = o.v ? Math.round(o.a90 / o.v) : 0;
		o.cpv = o.v ? Math.round(o.c / o.v * 100) / 100 : 0; o.rageRate = o.c ? Math.round(o.r / o.c * 1000) / 10 : 0; o.deadRate = o.c ? Math.round(o.dd / o.c * 1000) / 10 : 0;
		delete o.sd; delete o.a50; delete o.a90; return o;
	}
	function rpZones(cells) {
		var tot = { 1: 0, 2: 0, 4: 0 }, by = { 1: {}, 2: {}, 4: {} }, dec = [], t3 = 0, i;
		cells.forEach(function (x) {
			if (by[x[0]]) { var b = Math.floor(x[2] * 20 / 500); by[x[0]][b] = (by[x[0]][b] || 0) + x[3]; tot[x[0]] += x[3]; }
			else if (x[0] === 3) { t3 += x[3]; dec[x[1]] = (dec[x[1]] || 0) + x[3]; }
		});
		function top(ty, n) { return Object.keys(by[ty]).map(function (k) { return { from_px: +k * 500, to_px: (+k + 1) * 500, count: by[ty][k], share_pct: tot[ty] ? Math.round(by[ty][k] / tot[ty] * 1000) / 10 : 0 }; }).sort(function (a, b) { return b.count - a.count; }).slice(0, n); }
		var reach = {}; [10, 30, 50, 70, 90].forEach(function (p) { var s = 0; for (i = Math.floor(p / 10); i < 10; i++) { s += dec[i] || 0; } reach[p] = t3 ? Math.round(s / t3 * 100) : null; });
		return { hot_clicks: top(1, 3), hot_rage: top(2, 2), hot_dead: top(4, 2), reach_pct: reach };
	}
	function rpBuild(r) {
		var els = (r[0] && r[0].elements) || [], f = r[1] || {}, fp = r[2] || {}, devs = r[4] || [], pcs = r[5] || [], data = S.data, prev = S.prev;
		var cur = rpT(data), pr = prev ? rpT(prev) : null, host = (A.home || '').replace(/^https?:\/\//, '').replace(/\/$/, '') || 'la tienda';
		var since = data.since, until = data.until, ms = Date.parse(since.replace(' ', 'T') + 'Z'), me = Date.parse(until.replace(' ', 'T') + 'Z');
		var rg = RANGES.filter(function (x) { return x[0] === S.range; })[0][1], dv = DEV.filter(function (x) { return x[0] === S.device; })[0][1];
		var pbk = {}; if (prev) { prev.pages.forEach(function (x) { pbk[x.key] = x; }); }
		var pages = data.pages.slice(0, 10).map(function (x) {
			var pp = pbk[x.key], fl = [];
			if (x.views >= MIN_VIEWS) { if (x.clicks >= 20 && x.rage / x.clicks >= .08) { fl.push('clics en vano altos'); } if (x.clicks >= 20 && x.dead / x.clicks >= .15) { fl.push('clics muertos altos'); } if (x.scroll < 35) { fl.push('scroll bajo'); } } else { fl.push('pocos datos'); }
			return { path: x.path, key: x.key, views: x.views, clicks: x.clicks, clicks_per_view: x.views ? Math.round(x.clicks / x.views * 100) / 100 : 0, rage: x.rage, dead: x.dead, scroll_avg_pct: x.scroll, reach_50_pct: x.r50, reach_90_pct: x.r90, views_change_pct: pp ? rpD(x.views, pp.views) : null, flags: fl };
		});
		var rows = els.map(function (x) { var h = humanSel(x.selector); return { kind: h[0], selector: h[1], path: x.path, clicks: x.clicks, share_pct: r[0].total_clicks ? Math.round(x.clicks / r[0].total_clicks * 1000) / 10 : 0, rage: x.rage, dead: x.dead }; });
		var issues = rows.filter(function (x) { return x.rage + x.dead >= 5 && (x.rage + x.dead) / Math.max(1, x.clicks) >= .1; }).sort(function (a, b) { return (b.rage + b.dead) - (a.rage + a.dead); }).slice(0, 8);
		var dtot = devs.reduce(function (a, x) { return a + rpT(x).v; }, 0);
		var devices = devs.map(function (x, i) { var t = rpT(x); return { device: DEV[i + 1][1], views: t.v, share_pct: dtot ? Math.round(t.v / dtot * 1000) / 10 : 0, clicks: t.c, clicks_per_view: t.cpv, rage_rate_pct: t.rageRate, dead_rate_pct: t.deadRate, scroll_avg_pct: t.scroll }; });
		var zones = data.pages.slice(0, 3).map(function (x, i) { var cl = (pcs[i] && pcs[i].cells) || []; S.repCells = S.repCells || {}; S.repCells[x.key] = cl; var z = rpZones(cl); z.path = x.path; z.key = x.key; z.views = x.views; return z; });
		var fr = { views: f.views || 0, categories: f.categories || 0, product_views: f.products || 0, add_to_cart_clicks: f.add_to_cart || 0, orders: f.orders === undefined ? null : f.orders };
		fr.rates = { product_view_per_visit_pct: fr.views ? Math.round(fr.product_views / fr.views * 1000) / 10 : null, add_to_cart_per_product_view_pct: fr.product_views ? Math.round(fr.add_to_cart_clicks / fr.product_views * 1000) / 10 : null, orders_per_add_to_cart_pct: fr.orders !== null && fr.add_to_cart_clicks ? Math.round(fr.orders / fr.add_to_cart_clicks * 1000) / 10 : null };
		var fprev = prev ? { views: fp.views || 0, product_views: fp.products || 0, add_to_cart_clicks: fp.add_to_cart || 0, orders: fp.orders === undefined ? null : fp.orders } : null;
		var alerts = (S.alerts || []).filter(function (a) { return a.ts * 1000 >= ms && a.ts * 1000 <= me; }).slice(0, 8).map(function (a) { return { date: new Date(a.ts * 1000).toISOString().slice(0, 10), level: a.level === 'bad' ? 'negativa' : 'positiva', text: a.text }; });
		var R = {
			schema: 'hot-finger-report/1', version: A.version || '', generated: new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC', site: host,
			period: { label: rg, since: since.slice(0, 10), until: until.slice(0, 10), days: Math.max(1, Math.round((me - ms) / 864e5)), device_filter: dv }, sampling_pct: (S.settings && S.settings.sample) || 100,
			kpis: { current: cur, previous: pr }, devices: devices, pages: pages, zones: zones, elements: { top: rows.slice(0, 12), issues: issues }, funnel: { current: fr, previous: fprev },
			series: data.series, notes: (data.notes || []).map(function (n) { return { date: new Date(n.ts * 1000).toISOString().slice(0, 10), text: n.text }; }), alerts: alerts
		};
		R.insights = rpInsights(R); return R;
	}
	function rpInsights(R) {
		var L = [], c = R.kpis.current, p = R.kpis.previous, fx = function (n) { return Math.abs(n).toLocaleString('es-AR'); };
		function add(l, t) { L.push({ level: l, text: t }); }
		if (c.v < MIN_VIEWS) { add('info', 'Hay pocos datos (' + num(c.v) + ' vistas medidas). Tomá las tendencias como orientativas.'); }
		if (p && p.v >= MIN_VIEWS) {
			var dv = rpD(c.v, p.v), dc = rpD(c.cpv, p.cpv);
			if (dv !== null && Math.abs(dv) >= 20) { add(dv > 0 ? 'ok' : 'warn', 'Las vistas medidas ' + (dv > 0 ? 'subieron ' : 'bajaron ') + fx(dv) + '% contra el período anterior (' + num(p.v) + ' a ' + num(c.v) + ').'); }
			if (dc !== null && Math.abs(dc) >= 15) { add(dc > 0 ? 'ok' : 'warn', 'Los clics por visita ' + (dc > 0 ? 'subieron ' : 'bajaron ') + fx(dc) + '% (' + p.cpv + ' a ' + c.cpv + ').'); }
		}
		if (c.c >= 50 && c.rageRate >= 5) {
			var pr = R.pages.slice().sort(function (a, b) { return b.rage - a.rage; })[0];
			add('bad', 'El ' + c.rageRate + '% de los clics son en vano (repetidos sobre algo que no responde).' + (pr && pr.rage ? ' La página con más casos es ' + pr.path + ' (' + num(pr.rage) + ').' : ''));
		}
		if (c.c >= 50 && c.deadRate >= 10) {
			var de = R.elements.issues.slice().sort(function (a, b) { return b.dead - a.dead; })[0];
			add('bad', 'El ' + c.deadRate + '% de los clics son muertos (sobre algo que no es clicable).' + (de && de.dead ? ' El elemento con más casos: ' + de.kind.toLowerCase() + ' ' + de.selector + ' en ' + de.path + ' (' + num(de.dead) + ').' : ''));
		}
		var tp = R.pages[0]; if (tp && tp.views >= MIN_VIEWS && tp.scroll_avg_pct < 40) { add('warn', 'En ' + tp.path + ' (la más vista) el scroll medio llega solo al ' + tp.scroll_avg_pct + '%: lo importante tiene que estar arriba.'); }
		var dd = R.devices.filter(function (x) { return x.device === 'Escritorio'; })[0], dm = R.devices.filter(function (x) { return x.device === 'Móvil'; })[0];
		if (dd && dm && dm.views >= MIN_VIEWS && dd.views >= MIN_VIEWS) {
			if (dm.rage_rate_pct >= 5 && dm.rage_rate_pct >= dd.rage_rate_pct * 1.5) { add('warn', 'En móvil los clics en vano son ' + dm.rage_rate_pct + '% contra ' + dd.rage_rate_pct + '% en escritorio: revisá zonas táctiles y respuesta de los botones.'); }
			if (dm.share_pct >= 50) { add('info', 'El ' + dm.share_pct + '% de las vistas es móvil: el diseño móvil es el principal.'); }
		}
		var fr = R.funnel.current, rt = fr.rates;
		if (fr.product_views >= 30 && rt.add_to_cart_per_product_view_pct !== null && rt.add_to_cart_per_product_view_pct < 5) { add('warn', 'Solo el ' + rt.add_to_cart_per_product_view_pct + '% de quienes ven un producto hace clic en "Agregar al carrito". Revisá precio, fotos y el botón en la ficha.'); }
		if (fr.orders !== null && fr.add_to_cart_clicks >= 30 && rt.orders_per_add_to_cart_pct !== null && rt.orders_per_add_to_cart_pct < 20) { add('info', 'Hay ' + num(fr.add_to_cart_clicks) + ' clics en "Agregar al carrito" y ' + num(fr.orders) + ' pedidos (' + rt.orders_per_add_to_cart_pct + '%). El carrito y el pago no se miden, por privacidad.'); }
		if (!L.length) { add('info', 'Sin cambios fuertes en este período.'); }
		return L;
	}
	var RP_GLOSS = { views: 'Vistas medidas: visitas a páginas en las que se registró scroll (no son sesiones únicas).', clicks: 'Clics: clics sobre la página.', rage: 'Clics en vano: ráfagas de clics repetidos sobre el mismo punto; suelen indicar algo que parece interactivo y no responde.', dead: 'Clics muertos: clics sobre elementos que no son clicables.', scroll_avg_pct: 'Scroll medio: profundidad media alcanzada en la página, en porcentaje de su alto.', reach_pct: 'Llegan al N%: porcentaje de visitas que llegó al menos hasta ese porcentaje de la página.', hot_bands: 'Franjas: tramos de 500 px medidos desde el inicio de la página (en escritorio).', sampling_pct: 'Muestreo: porcentaje de visitas que se miden. Si es menor a 100, los números son una muestra.' };
	function rpMd(R) {
		var L = [], c = R.kpis.current, p = R.kpis.previous;
		function T(h, rs) { L.push('| ' + h.join(' | ') + ' |'); L.push('|' + h.map(function () { return '---'; }).join('|') + '|'); rs.forEach(function (x) { L.push('| ' + x.join(' | ') + ' |'); }); L.push(''); }
		function ch(a, b) { var v = rpD(a, b); return v === null ? 's/d' : (v > 0 ? '+' : '') + v + '%'; }
		var band = function (x) { return x.from_px + '-' + x.to_px + 'px ' + x.share_pct + '%'; };
		L.push('# Informe de comportamiento: ' + R.site, '');
		L.push('Período: ' + R.period.since + ' a ' + R.period.until + ' (' + R.period.label + ', ' + R.period.days + ' días). Dispositivo: ' + R.period.device_filter + '. Muestreo: ' + R.sampling_pct + '%. Generado ' + R.generated + ' por Hot Finger (noamdan.com, con Abrandados)' + (R.version ? ' v' + R.version : '') + '. Sin datos personales: no hay IP, cookies ni contenido escrito por las personas.', '');
		L.push('## Instrucciones para la IA', '', 'Actuá como analista de CRO y UX de e-commerce. Con estos datos: 1) priorizá los 5 problemas con más impacto probable en ventas, con la evidencia numérica de cada uno; 2) proponé un cambio concreto por problema y cómo medir si funcionó; 3) indicá qué datos faltan o son poco confiables. Respondé en español y no inventes cifras que no estén acá.', '');
		L.push('## Glosario', ''); Object.keys(RP_GLOSS).forEach(function (k) { L.push('- ' + RP_GLOSS[k]); }); L.push('');
		L.push('## Hallazgos calculados', ''); R.insights.forEach(function (x) { L.push('- [' + x.level + '] ' + x.text); }); L.push('');
		L.push('## Indicadores (actual vs anterior)', '');
		var kr = [['Vistas medidas', 'v'], ['Clics', 'c'], ['Clics por visita', 'cpv'], ['Clics en vano', 'r'], ['% en vano sobre clics', 'rageRate'], ['Clics muertos', 'dd'], ['% muertos sobre clics', 'deadRate'], ['Scroll medio %', 'scroll'], ['Llegan al 50% de la página %', 'reach50'], ['Llegan al 90% %', 'reach90']];
		T(['Indicador', 'Actual', 'Anterior', 'Cambio'], kr.map(function (k) { return [k[0], c[k[1]], p ? p[k[1]] : 's/d', p ? ch(c[k[1]], p[k[1]]) : 's/d']; }));
		L.push('## Dispositivos', ''); T(['Dispositivo', 'Vistas', '% vistas', 'Clics/visita', '% en vano', '% muertos', 'Scroll %'], R.devices.map(function (x) { return [x.device, x.views, x.share_pct, x.clicks_per_view, x.rage_rate_pct, x.dead_rate_pct, x.scroll_avg_pct]; }));
		L.push('## Páginas (top 10 por vistas)', ''); T(['Página', 'Vistas', 'Cambio vistas', 'Clics', 'En vano', 'Muertos', 'Scroll %', '50%', '90%', 'Señales'], R.pages.map(function (x) { return [x.path, x.views, x.views_change_pct === null ? 's/d' : x.views_change_pct + '%', x.clicks, x.rage, x.dead, x.scroll_avg_pct, x.reach_50_pct, x.reach_90_pct, x.flags.join(', ') || '-']; }));
		L.push('## Zonas por página (top 3)', ''); R.zones.forEach(function (z) { L.push('- ' + z.path + ' (' + z.views + ' vistas). Clics más densos: ' + (z.hot_clicks.map(band).join('; ') || 's/d') + '. En vano: ' + (z.hot_rage.map(band).join('; ') || 'ninguno') + '. Muertos: ' + (z.hot_dead.map(band).join('; ') || 'ninguno') + '. Llegan al 30/50/70/90% de la página: ' + [30, 50, 70, 90].map(function (k) { return z.reach_pct[k] === null ? 's/d' : z.reach_pct[k] + '%'; }).join(' / ') + '.'); }); L.push('');
		L.push('## Elementos más usados', ''); T(['Tipo', 'Selector', 'Página', 'Clics', '% clics', 'En vano', 'Muertos'], R.elements.top.map(function (x) { return [x.kind, '`' + x.selector + '`', x.path, x.clicks, x.share_pct, x.rage, x.dead]; }));
		if (R.elements.issues.length) { L.push('## Elementos con problemas (en vano + muertos)', ''); T(['Tipo', 'Selector', 'Página', 'Clics', 'En vano', 'Muertos'], R.elements.issues.map(function (x) { return [x.kind, '`' + x.selector + '`', x.path, x.clicks, x.rage, x.dead]; })); }
		var f = R.funnel.current, fp = R.funnel.previous; L.push('## Embudo (sin carrito ni pago: no se miden)', '');
		T(['Etapa', 'Actual', 'Anterior'], [['Visitas medidas', f.views, fp ? fp.views : 's/d'], ['Vieron un producto', f.product_views, fp ? fp.product_views : 's/d'], ['Clic en Agregar al carrito', f.add_to_cart_clicks, fp ? fp.add_to_cart_clicks : 's/d'], ['Pedidos (WooCommerce)', f.orders === null ? 's/d' : f.orders, fp && fp.orders !== null ? fp.orders : 's/d']]);
		L.push('Tasas: producto visto por visita ' + f.rates.product_view_per_visit_pct + '%; agregar al carrito por producto visto ' + f.rates.add_to_cart_per_product_view_pct + '%; pedidos por clic en agregar ' + f.rates.orders_per_add_to_cart_pct + '%.', '');
		L.push('## Serie temporal', ''); T(['Fecha', 'Vistas', 'Clics', 'En vano'], R.series.map(function (x) { return [x.t, x.views, x.clicks, x.rage]; }));
		if (R.notes.length) { L.push('## Notas de cambios de diseño', ''); R.notes.forEach(function (n) { L.push('- ' + n.date + ': ' + n.text); }); L.push(''); }
		if (R.alerts.length) { L.push('## Alertas del período', ''); R.alerts.forEach(function (n) { L.push('- ' + n.date + ' (' + n.level + '): ' + n.text); }); L.push(''); }
		L.push('## Preguntas sugeridas', '', '- ¿Qué cambio en las páginas con más clics en vano o muertos aumentaría más las ventas?', '- ¿Qué pasó en los días con picos o caídas, y las notas de cambios lo explican?', '- ¿Qué diferencias de comportamiento hay entre móvil y escritorio, y qué haría distinto en cada uno?', '');
		return L.join('\n');
	}
	function rpJson(R) { var o = {}; Object.keys(R).forEach(function (k) { o[k] = R[k]; }); o.glossary = RP_GLOSS; return JSON.stringify(o, null, 1); }
	function rpSave(name, text, mime) { var b = new Blob([text], { type: mime + ';charset=utf-8' }), u = URL.createObjectURL(b), a = d.createElement('a'); a.href = u; a.download = name; d.body.appendChild(a); a.click(); a.remove(); w.setTimeout(function () { URL.revokeObjectURL(u); }, 2000); }
	function rpName(R, ext) { return 'informe-heatmap-' + R.site.replace(/[^a-z0-9]+/gi, '-') + '-' + R.period.until + '.' + ext; }
	function rpMsg(t) { var m = d.getElementById('abhm-aimsg'); if (m) { m.textContent = t; } }
	function rpCopy(text) {
		function fb() { var ta = d.createElement('textarea'); ta.value = text; ta.style.cssText = 'position:fixed;opacity:0'; d.body.appendChild(ta); ta.select(); var ok = false; try { ok = d.execCommand('copy'); } catch (e) { ok = false; } ta.remove(); rpMsg(ok ? 'Copiado. Pegalo en tu IA.' : 'No se pudo copiar: usá "Descargar .md".'); }
		if (w.navigator.clipboard && w.navigator.clipboard.writeText) { w.navigator.clipboard.writeText(text).then(function () { rpMsg('Copiado. Pegalo en tu IA.'); }, fb); } else { fb(); }
	}
	function rpShots() {
		var box = d.getElementById('abhm-shots'), R = S.rep; if (!box) { return; }
		if (!S.shots || !R) { box.innerHTML = ''; return; }
		box.innerHTML = '<h2>Capturas con mapa de calor de clics</h2><div class="abhm-shotgrid">' + R.zones.map(function (z, i) { return '<figure class="abhm-shot"><div class="abhm-view mini" id="abhm-shot-' + i + '"></div><figcaption>' + esc(z.path) + ' · primeros 1700 px de la página</figcaption></figure>'; }).join('') + '</div>';
		R.zones.forEach(function (z, i) {
			var host = d.getElementById('abhm-shot-' + i); if (!host) { return; }
			mountFrame(host, function (c) { drawHeat(c.cv, (S.repCells && S.repCells[z.key]) || [], c.W, c.H, 1); c.host.style.height = Math.min(c.H, 1700) * c.sc + 'px'; c.host.style.overflow = 'hidden'; }, z.key);
		});
	}
	VIEWS.report = {
		title: 'Informe del período', kick: 'Detallado, listo para compartir y para IA',
		load: function () {
			S.shots = false;
			return loadData().then(function () {
				var top3 = S.data.pages.slice(0, 3);
				return Promise.all([api('elements?' + qs()), api('funnel?' + qs()), api('funnel?' + qs('&offset=1')), refreshAlerts(), Promise.all(DEV.slice(1).map(function (x) { return api('data?range=' + S.range + '&device=' + x[0]); })), Promise.all(top3.map(function (x) { return api('data?' + qs('&page=' + x.key)); }))]);
			}).then(function (r) { S.rep = rpBuild(r); return S.rep; });
		},
		html: function (R) {
			var c = R.kpis.current, p = R.kpis.previous, f = R.funnel.current, fp = R.funnel.previous, notes = S.data.notes || [], band = function (x) { return x.from_px + '–' + x.to_px + ' px: <b>' + x.share_pct + '%</b>'; };
			var md = rpMd(R), kb = Math.round(md.length / 102.4) / 10, tok = Math.round(md.length / 4 / 100) * 100;
			function kr(n, k, inv, suf) { return '<tr><td>' + n + '</td><td><b>' + num(c[k]) + (suf || '') + '</b></td><td>' + (p ? num(p[k]) + (suf || '') : '—') + '</td><td>' + (p ? delta(c[k], p[k], inv) : '') + '</td></tr>'; }
			var ins = R.insights.map(function (x) { var lab = { bad: 'Revisar', warn: 'Atención', ok: 'Bien', info: 'Nota' }[x.level]; return '<li><span class="pill ' + (x.level === 'info' ? 'n' : x.level) + '">' + lab + '</span> ' + esc(x.text) + '</li>'; }).join('');
			return '<div class="abhm-card abhm-rep"><div class="rhead"><div class="rl abhm-hf">' + hfLock() + '</div><div><b>Informe de comportamiento</b><div class="mut">' + esc(R.site) + ' · ' + R.period.label.toLowerCase() + ' · ' + R.period.since + ' a ' + R.period.until + ' · ' + R.period.device_filter + '</div></div><button class="abhm-btn g noprint" data-print>Descargar PDF</button></div>' +
				'<h2>Lo más importante</h2><ul class="ex rins">' + ins + '</ul>' +
				'<h2>Indicadores</h2><table><tr><th>Indicador</th><th>Este período</th><th>Anterior</th><th>Cambio</th></tr>' + kr('Vistas medidas', 'v') + kr('Clics', 'c') + kr('Clics por visita', 'cpv') + kr('Clics en vano', 'r', true) + kr('Clics en vano sobre el total', 'rageRate', true, '%') + kr('Clics muertos', 'dd', true) + kr('Clics muertos sobre el total', 'deadRate', true, '%') + kr('Scroll medio', 'scroll', false, '%') + kr('Llegan a la mitad de la página', 'reach50', false, '%') + kr('Llegan al 90% de la página', 'reach90', false, '%') + '</table>' +
				'<h2>Móvil, tablet y escritorio</h2><table><tr><th>Dispositivo</th><th>Vistas</th><th>% vistas</th><th>Clics por visita</th><th>% en vano</th><th>% muertos</th><th>Scroll</th></tr>' + R.devices.map(function (x) { return '<tr><td>' + x.device + '</td><td>' + num(x.views) + '</td><td>' + x.share_pct + '%</td><td>' + x.clicks_per_view + '</td><td>' + x.rage_rate_pct + '%</td><td>' + x.dead_rate_pct + '%</td><td>' + x.scroll_avg_pct + '%</td></tr>'; }).join('') + '</table>' +
				'<h2>Tendencia</h2>' + chart(S.data.series, notes) +
				'<h2>Páginas más vistas</h2><table><tr><th>Página</th><th>Vistas</th><th>Cambio</th><th>Clics</th><th>En vano</th><th>Muertos</th><th>Scroll</th><th>Señales</th></tr>' + R.pages.map(function (x) { return '<tr><td>' + esc(x.path) + '</td><td>' + num(x.views) + '</td><td>' + (x.views_change_pct === null ? '—' : (x.views_change_pct > 0 ? '+' : '') + x.views_change_pct + '%') + '</td><td>' + num(x.clicks) + '</td><td>' + num(x.rage) + '</td><td>' + num(x.dead) + '</td><td>' + x.scroll_avg_pct + '%</td><td>' + (x.flags.length ? esc(x.flags.join(', ')) : '—') + '</td></tr>'; }).join('') + '</table>' +
				'<h2>Dónde pasa en las páginas principales</h2><table><tr><th>Página</th><th>Franjas con más clics</th><th>En vano / muertos</th><th>Llegan al 30 / 50 / 70 / 90%</th></tr>' + R.zones.map(function (z) { return '<tr><td>' + esc(z.path) + '</td><td>' + (z.hot_clicks.map(band).join('<br>') || '—') + '</td><td>' + (z.hot_rage.concat(z.hot_dead).map(band).join('<br>') || '—') + '</td><td>' + [30, 50, 70, 90].map(function (k) { return z.reach_pct[k] === null ? '—' : z.reach_pct[k] + '%'; }).join(' / ') + '</td></tr>'; }).join('') + '</table><p class="mut">Franjas de 500 px medidas desde el inicio de la página, en porcentaje de los clics de esa página.</p>' +
				'<h2>Elementos más usados</h2><table><tr><th>Elemento</th><th>Página</th><th>Clics</th><th>% clics</th><th>En vano</th><th>Muertos</th></tr>' + R.elements.top.map(function (x) { return '<tr><td><b>' + x.kind + '</b> <code>' + esc(x.selector) + '</code></td><td>' + esc(x.path) + '</td><td>' + num(x.clicks) + '</td><td>' + x.share_pct + '%</td><td>' + num(x.rage) + '</td><td>' + num(x.dead) + '</td></tr>'; }).join('') + '</table>' +
				(R.elements.issues.length ? '<h2>Elementos con problemas</h2><table><tr><th>Elemento</th><th>Página</th><th>Clics</th><th>En vano</th><th>Muertos</th></tr>' + R.elements.issues.map(function (x) { return '<tr><td><b>' + x.kind + '</b> <code>' + esc(x.selector) + '</code></td><td>' + esc(x.path) + '</td><td>' + num(x.clicks) + '</td><td>' + num(x.rage) + '</td><td>' + num(x.dead) + '</td></tr>'; }).join('') + '</table>' : '') +
				'<h2>Embudo</h2><table><tr><th>Etapa</th><th>Este período</th><th>Anterior</th><th>Tasa</th></tr><tr><td>Visitas medidas</td><td>' + num(f.views) + '</td><td>' + (fp ? num(fp.views) : '—') + '</td><td></td></tr><tr><td>Vieron un producto</td><td>' + num(f.product_views) + '</td><td>' + (fp ? num(fp.product_views) : '—') + '</td><td>' + (f.rates.product_view_per_visit_pct === null ? '' : f.rates.product_view_per_visit_pct + '% de las visitas') + '</td></tr><tr><td>Clic en "Agregar al carrito"</td><td>' + num(f.add_to_cart_clicks) + '</td><td>' + (fp ? num(fp.add_to_cart_clicks) : '—') + '</td><td>' + (f.rates.add_to_cart_per_product_view_pct === null ? '' : f.rates.add_to_cart_per_product_view_pct + '% de los productos vistos') + '</td></tr><tr><td>Pedidos creados</td><td>' + (f.orders === null ? '—' : num(f.orders)) + '</td><td>' + (fp && fp.orders !== null ? num(fp.orders) : '—') + '</td><td>' + (f.rates.orders_per_add_to_cart_pct === null ? '' : f.rates.orders_per_add_to_cart_pct + '% de los clics en agregar') + '</td></tr></table><p class="mut">El carrito y el pago no se miden, por privacidad.</p>' +
				(R.alerts.length ? '<h2>Alertas del período</h2><ul class="ex">' + R.alerts.map(function (a) { return '<li><b>' + a.date + '</b> · ' + esc(a.text) + '</li>'; }).join('') + '</ul>' : '') +
				(notes.length ? '<h2>Cambios y notas</h2><ul class="ex">' + notes.map(function (n) { return '<li><b>' + dateTxt(n.ts) + '</b> · ' + esc(n.text) + '</li>'; }).join('') + '</ul>' : '') +
				'<div class="noprint abhm-repopt"><label class="chk"><input type="checkbox" data-shots> Incluir capturas de las 3 páginas principales con su mapa de calor</label><p class="mut">Opcional. Carga las páginas reales para dibujar el calor encima y hace el informe más pesado: dejalo apagado si solo querés los datos.</p></div><div id="abhm-shots"></div>' +
				'<p class="mut">Muestreo: ' + R.sampling_pct + '% de las visitas. Hot Finger · Daniel Campos Lozada (noamdan.com) con Abrandados (abrandados.com).</p></div>' +
				'<div class="abhm-card noprint"><h2>Datos para IA</h2><p class="mut">Una versión compacta de este informe para pegar en ChatGPT, Claude u otra IA: sin HTML, con glosario, instrucciones y los hallazgos ya calculados. Pesa unos ' + kb + ' KB (≈ ' + num(tok) + ' tokens). No incluye capturas ni datos personales.</p><div class="abhm-row"><button class="abhm-btn g" data-copyai>Copiar para IA</button><button class="abhm-btn" data-dlmd>Descargar .md</button><button class="abhm-btn" data-dljson>Descargar .json</button><span class="mut" id="abhm-aimsg" role="status"></span></div></div>';
		}
	};

	/* ---------- Alertas y notas ---------- */
	VIEWS.alerts = {
		title: 'Alertas y notas', kick: 'Lo que cambió',
		load: function () { return Promise.all([api('alerts'), api('notes')]).then(function (r) { S.alerts = r[0] || []; S.notes = r[1] || []; S.unseen = S.alerts.filter(function (x) { return !x.seen; }).length; return r; }); },
		html: function () {
			var al = S.alerts.length ? S.alerts.map(function (a) { return '<div class="abhm-alertrow ' + a.level + (a.seen ? ' seen' : '') + '"><span class="pill ' + (a.level === 'bad' ? '' : 'ok') + '">' + (a.level === 'bad' ? 'Revisar' : 'Buena noticia') + '</span><div><b>' + esc(a.text) + '</b><div class="mut">' + dateTxt(a.ts) + '</div></div></div>'; }).join('') : '<div class="abhm-empty">Sin alertas. Se revisan cada pocas horas contra el promedio de la última semana.</div>';
			var nt = S.notes.length ? S.notes.map(function (n) { return '<li><b>' + dateTxt(n.ts) + '</b> · ' + esc(n.text) + '</li>'; }).join('') : '<li class="mut">Todavía no hay notas.</li>';
			return '<div class="abhm-stage"><div class="abhm-card"><div class="abhm-row"><h2>Alertas</h2>' + (S.alerts.some(function (a) { return !a.seen; }) ? '<button class="abhm-btn sm" data-seen>Marcar como vistas</button>' : '') + '</div>' + al + '</div><div><div class="abhm-card"><h2>Notas y cambios de diseño</h2><p class="mut">Anotá lanzamientos, campañas o cambios: se marcan sobre el gráfico para entender qué los provocó.</p><div class="abhm-noteform"><input type="text" id="abhm-nt" maxlength="140" placeholder="Ej.: Nuevo banner de ofertas"><input type="date" id="abhm-nd"><button class="abhm-btn g sm" data-notesave>Guardar</button></div><ul class="ex">' + nt + '</ul></div></div></div>';
		}
	};

	/* ---------- Ajustes ---------- */
	VIEWS.settings = {
		title: 'Ajustes', kick: 'Configuración',
		html: function () {
			var s = S.settings;
			function sw(k, on) { return '<button class="abhm-sw ' + (on ? 'on' : '') + '" data-sw="' + k + '"></button>'; }
			var th = '<div class="abhm-card" style="max-width:760px"><h2>Tema visual</h2><p class="mut">Cambia solo los colores y las tipografías del panel. La escala del mapa de calor es siempre la misma, para que el color signifique lo mismo en todas las tiendas.</p><div class="abhm-themes">' + THEMES.map(function (t) {
				return '<button type="button" class="abhm-tt" data-theme="' + t[0] + '" data-settheme="' + t[0] + '" aria-pressed="' + (s.theme === t[0]) + '"><span class="pv"><i></i><b><u></u><s></s></b></span><span class="nm">' + t[1] + '</span><span class="sub">' + t[2] + '</span><span class="sw">' + t[3].map(function (c) { return '<em style="background:' + c + '"></em>'; }).join('') + '</span>' + (s.theme === t[0] ? '<span class="on-tag">En uso</span>' : '') + '</button>';
			}).join('') + '</div></div>';
			return th + '<div class="abhm-card abhm-form" style="max-width:760px"><h2>Medición</h2>' +
				'<label><span>Medir visitas<small>Apagado por defecto. Se puede cortar al instante con ABHM_DISABLED en wp-config.php.</small></span>' + sw('enabled', s.enabled) + '</label>' +
				'<label><span>Muestreo (%)<small>Porcentaje de visitas que se miden. Bajalo si el sitio tiene mucho tráfico.</small></span><input type="number" min="1" max="100" value="' + s.sample + '" data-num="sample"></label>' +
				'<label><span>Días que se guardan los datos crudos<small>Los agregados del mapa de calor se conservan siempre.</small></span><input type="number" min="7" max="365" value="' + s.raw_days + '" data-num="raw_days"></label>' +
				'<label><span>Capturas automáticas<small>Guarda una captura diaria de las páginas más vistas para poder comparar versiones.</small></span>' + sw('snap_auto', s.snap_auto) + '</label>' +
				'<label><span>Avisar por email<small>Envía las alertas negativas al email del administrador del sitio.</small></span>' + sw('alert_email', s.alert_email) + '</label>' +
				'<label><span>Versión de diseño: ' + s.layout + '<small>Si cambiaste el diseño, abrí una versión nueva: el mapa anterior queda guardado para comparar.</small></span><button class="abhm-btn" data-newlayout>Nueva versión</button></label></div>' +
				'<div class="abhm-card" style="max-width:760px"><h2>Privacidad (no configurable)</h2><ul class="ex"><li>No se lee lo que escriben las personas ni ningún texto de la página.</li><li>Carrito, checkout, mi cuenta y accesos nunca se miden.</li><li>No se guarda la IP ni se usan cookies; la sesión se guarda como un código irreconocible.</li><li>Administradores y bots quedan fuera.</li><li>Marcá una sección propia con <code>data-abhm="nombre"</code> en el HTML del tema para que el panel la distinga con ese nombre.</li></ul></div>' +
				'<div class="abhm-card abhm-about" id="abhm-about" style="max-width:760px"><h2>Acerca de y créditos</h2><p><b>Hot Finger</b>' + (A.version ? ' v' + esc(A.version) : '') + ' es un mapa de calor gratuito y de código abierto para WordPress y WooCommerce.</p><ul class="ex"><li><b>Autoría:</b> Daniel Campos Lozada (Noamdan), director creativo en Buenos Aires · <a href="' + NOAM_URL + '" target="_blank" rel="noopener">noamdan.com</a>.</li><li><b>Con:</b> <a class="abhm-abr" href="' + SITE_URL + '" target="_blank" rel="noopener" aria-label="Abrandados, Brand Growth Company">' + LOGO + '</a> Abrandados | Brand Growth Company · <a href="' + SITE_URL + '" target="_blank" rel="noopener">abrandados.com</a>.</li><li><b>Código abierto:</b> licencia MIT · <a href="https://github.com/danielcamposlozada/hot-finger" target="_blank" rel="noopener">GitHub</a>.</li></ul></div>';
		}
	};

	/* ---------- Eventos ---------- */
	function noteForm(open) {
		var box = d.getElementById('abhm-noteform'); if (!box) { return; }
		box.innerHTML = open ? '<div class="abhm-noteform"><input type="text" id="abhm-nt" maxlength="140" placeholder="Ej.: Nuevo banner de ofertas"><input type="date" id="abhm-nd"><button class="abhm-btn g sm" data-notesave>Guardar</button></div>' : '';
	}
	root.addEventListener('click', function (e) {
		var cr = e.target.closest('[data-credits]'); if (cr) { e.preventDefault(); S.tab = 'settings'; render(); w.setTimeout(function () { var ab = d.getElementById('abhm-about'); if (ab) { ab.scrollIntoView({ block: 'center' }); } }, 400); return; }
		var t = e.target.closest('[data-tab],[data-range],[data-device],[data-type],[data-open],[data-sw],[data-settheme],[data-newlayout],[data-kind],[data-note],[data-notesave],[data-capture],[data-snapview],[data-seen],[data-comp],[data-hl],[data-el],[data-print],[data-si],[data-copyai],[data-dlmd],[data-dljson],[data-backall]'); if (!t) { return; }
		var a = t.dataset;
		if (a.tab) { S.tab = a.tab; S.hl = ''; }
		else if (a.range) { S.range = a.range; }
		else if (a.device !== undefined && t.hasAttribute('data-device')) { S.device = a.device; }
		else if (a.type) { S.type = +a.type; if (S.type === 3) { S.cmp = false; } }
		else if (a.open) { S.page = a.open; S.snap = 'live'; S.tab = 'map'; S.hl = ''; }
		else if (a.kind !== undefined && t.hasAttribute('data-kind')) { S.kind = a.kind; var pt = d.getElementById('abhm-pages'); if (pt) { pt.innerHTML = pagesTable(); [].forEach.call(root.querySelectorAll('[data-kind]'), function (b) { b.classList.toggle('on', b.dataset.kind === S.kind); }); } return; }
		else if (t.hasAttribute('data-settheme')) { return save({ theme: a.settheme }); }
		else if (t.hasAttribute('data-sw')) { var o = {}; o[a.sw] = !S.settings[a.sw]; return save(o); }
		else if (t.hasAttribute('data-newlayout')) { return save({ new_layout: 1 }); }
		else if (t.hasAttribute('data-note')) { return noteForm(true); }
		else if (t.hasAttribute('data-notesave')) { var tx = d.getElementById('abhm-nt'), dt = d.getElementById('abhm-nd'); if (!tx || !tx.value.trim()) { return; } return api('notes', { method: 'POST', body: JSON.stringify({ text: tx.value, date: dt ? dt.value : '' }) }).then(function () { render(); }); }
		else if (t.hasAttribute('data-seen')) { return api('alerts/seen', { method: 'POST', body: '{}' }).then(function (l) { S.alerts = l; S.unseen = 0; render(); }); }
		else if (t.hasAttribute('data-capture')) { var m = d.getElementById('abhm-capmsg'); if (m) { m.textContent = 'Capturando…'; } return api('snap', { method: 'POST', body: JSON.stringify({ path: pageObj().path || '/' }) }).then(function (r) { if (m) { m.textContent = r.same ? 'La página no cambió desde la última captura.' : 'Captura guardada.'; } w.setTimeout(render, 900); }).catch(function (er) { if (m) { m.textContent = er.message || 'No se pudo capturar.'; } }); }
		else if (t.hasAttribute('data-snapview')) { S.snap = String(a.snapview); S.tab = 'map'; }
		else if (t.hasAttribute('data-comp')) { var i = +a.comp, box = d.getElementById('comp-' + i); if (box.innerHTML) { box.innerHTML = ''; return; } var ctx = S.secCtx; box.innerHTML = compsHtml(S.secs[i], ctx.elems, ctx.pv, ctx.mobile); return; }
		else if (t.hasAttribute('data-hl')) { var c0 = S.secCtx && S.secCtx.c; if (c0) { drawHl(c0, t.getAttribute('data-hl')); c0.hl.className = 'abhm-hlbox'; showBack(true); } return; }
		else if (t.hasAttribute('data-el')) { S.page = a.elp; S.snap = 'live'; S.hl = a.el; S.tab = 'map'; S.type = 1; }
		else if (t.hasAttribute('data-print')) { return w.print(); }
		else if (t.hasAttribute('data-copyai') && S.rep) { return rpCopy(rpMd(S.rep)); }
		else if (t.hasAttribute('data-dlmd') && S.rep) { return rpSave(rpName(S.rep, 'md'), rpMd(S.rep), 'text/markdown'); }
		else if (t.hasAttribute('data-dljson') && S.rep) { return rpSave(rpName(S.rep, 'json'), rpJson(S.rep), 'application/json'); }
		else if (t.hasAttribute('data-backall')) { if (S.secCtx && S.secs) { drawSecBoxes(S.secCtx.c, S.secs); } showBack(false); return; }
		else if (t.hasAttribute('data-si')) { var si = +a.si, bx = d.getElementById('comp-' + si), cx = S.secCtx; if (!bx || !cx || !S.secs || !S.secs[si]) { return; } if (!bx.innerHTML) { bx.innerHTML = compsHtml(S.secs[si], cx.elems, cx.pv, cx.mobile); } drawSecBoxes(cx.c, S.secs, si); showBack(true); return; }
		render();
	});
	root.addEventListener('mouseover', function (e) {
		var t = e.target.closest('[data-si]'); if (!t || !S.secCtx) { return; } var i = t.getAttribute('data-si'), hl = S.secCtx.c.hl;
		[].forEach.call(hl.querySelectorAll('i'), function (b) { b.classList.toggle('on', b.getAttribute('data-i') === i); });
	});
	root.addEventListener('change', function (e) {
		var t = e.target, a = t.dataset;
		if (a.page !== undefined) { S.page = t.value; S.snap = 'live'; S.hl = ''; render(); }
		else if (a.epage !== undefined) { S.epage = t.value; render(); }
		else if (a.snap !== undefined) { S.snap = t.value; render(); }
		else if (a.cmp !== undefined) { S.cmp = t.checked; render(); }
		else if (a.heat !== undefined) { S.heat = t.checked; var cv = d.querySelector('.abhm-wrap canvas'); if (cv) { cv.style.opacity = S.heat ? '' : '0'; } var vv = d.querySelector('.abhm-veil'); if (vv) { vv.style.opacity = S.heat ? S.veil : 0; } }
		else if (a.problems !== undefined) { S.problems = t.checked; var tb = d.getElementById('abhm-eltable'); if (tb) { tb.innerHTML = elTable(); } }
		else if (a.shots !== undefined) { S.shots = t.checked; rpShots(); }
		else if (a.num) { var p = {}; p[a.num] = +t.value; save(p); }
	});
	root.addEventListener('input', function (e) { if (e.target.dataset && e.target.dataset.veil !== undefined) { S.veil = +e.target.value; var vv = d.querySelector('.abhm-veil'); if (vv) { vv.style.opacity = S.heat ? S.veil : 0; } saveState(); } });
	root.addEventListener('change', function (e) { if (e.target.dataset && e.target.dataset.inten !== undefined) { S.inten = +e.target.value; render(); } });
	root.addEventListener('input', function (e) {
		var t = e.target, a = t.dataset; if (!a) { return; }
		if (a.pq !== undefined) { S.pq = t.value; var sel = root.querySelector('[data-page]'); if (sel) { sel.innerHTML = pageOpts(); } }
		else if (a.q !== undefined) { S.q = t.value; var pt = d.getElementById('abhm-pages'); if (pt) { pt.innerHTML = pagesTable(); } }
		else if (a.eq !== undefined) { S.eq = t.value; var tb = d.getElementById('abhm-eltable'); if (tb) { tb.innerHTML = elTable(); } }
	});
	w.ABHM_UI = { state: S, render: render, report: function () { return S.rep ? { md: rpMd(S.rep), json: rpJson(S.rep) } : null; } };
	loadState();
	refreshAlerts().then(render, render);
})(window, document);
