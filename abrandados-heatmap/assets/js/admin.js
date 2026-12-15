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
	var LOGO = "<svg role=\"img\" aria-label=\"Abrandados, Brand Growth Company\" viewBox=\"0 0 220 38\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M37.254 31.1699L35.5618 26.7392L32.72 19.3245L29.4131 10.7086L28.8447 9.23599L25.3828 0.193762C23.794 0.0904223 22.2051 0.0129175 20.5905 0C20.1771 0 19.7637 0 19.3375 0C18.9112 0 18.5107 0 18.0845 0C16.4827 0.025835 14.8809 0.0904223 13.2921 0.193762L9.8302 9.23599L9.26183 10.7086L5.95496 19.3245L3.11311 26.7392L1.42092 31.1699L0 34.8772C0.710461 35.0451 1.43384 35.1872 2.15722 35.3422C6.79459 36.2723 11.5611 36.8277 16.431 36.9956C16.9736 36.2981 17.3998 35.5231 17.7099 34.6705C14.5322 33.2883 12.1683 28.1988 12.1683 24.8016C12.1683 24.4657 12.1941 24.1428 12.2328 23.8198C12.2587 23.6002 12.3104 23.3677 12.362 23.161C13.0983 20.0221 15.9143 17.6711 19.2729 17.6453C19.2987 17.6453 19.3116 17.6453 19.3375 17.6453C19.3633 17.6453 19.3762 17.6453 19.402 17.6453C22.7606 17.6711 25.5766 20.0221 26.3129 23.161C26.3646 23.3806 26.4033 23.6002 26.4421 23.8198C26.4808 24.1428 26.5067 24.4657 26.5067 24.8016C26.5067 26.3904 25.99 28.3539 25.1116 30.1365V30.1623C25.047 30.2656 24.9953 30.369 24.9307 30.4852V30.5111C23.9232 32.3841 22.541 33.9859 20.9651 34.6834C20.4484 34.9159 19.8929 35.0451 19.3375 35.0451C19.7379 35.3293 20.5646 35.6264 21.3784 35.6522C21.6239 36.1302 21.908 36.5823 22.231 37.0086C27.1009 36.8536 31.8674 36.2852 36.5048 35.3551C37.2282 35.213 37.9386 35.058 38.662 34.8901L37.2411 31.1828L37.254 31.1699ZM19.3375 14.6226C18.9758 12.7625 17.9036 11.1478 16.4052 10.1015C17.9036 9.05515 18.9887 7.44047 19.3375 5.58035C19.6992 7.44047 20.7713 9.05515 22.2697 10.1015C20.7713 11.1478 19.6862 12.7625 19.3375 14.6226Z\" fill=\"currentColor\"></path><path d=\"M20.9129 29.3225C21.7138 29.6325 22.8763 28.3795 23.5351 26.8036C23.7676 26.2352 23.8451 25.6539 23.7806 25.176C23.703 24.6205 23.4318 24.1813 23.0055 24.0134C22.2046 23.7034 21.1583 24.388 20.6545 25.6927C20.0474 27.2686 20.1249 28.9479 20.887 29.2967C20.887 29.2967 20.9129 29.3096 20.9258 29.3096L20.9129 29.3225Z\" fill=\"currentColor\"></path><path d=\"M15.6948 24.0134C15.2685 24.1814 14.9972 24.6206 14.9197 25.176C14.8551 25.654 14.9197 26.2352 15.1651 26.8036C15.8239 28.3795 16.9865 29.6196 17.7874 29.3225C17.7874 29.3225 17.8132 29.3096 17.8261 29.3096C18.5883 28.9608 18.6529 27.2816 18.0587 25.7056C17.5549 24.401 16.4956 23.7163 15.7077 24.0263L15.6948 24.0134Z\" fill=\"currentColor\"></path><path d=\"M82.4643 12.7034C82.2318 12.3159 81.9476 11.9542 81.6376 11.6184C81.3147 11.2825 80.9659 11.0112 80.5913 10.7916C81.1855 10.2749 81.6247 9.68074 81.9476 8.98319C82.2706 8.28565 82.4127 7.57519 82.4127 6.83889C82.4127 6.20594 82.2964 5.57298 82.0768 4.96586C81.8572 4.35874 81.5085 3.80328 81.0693 3.31242C80.8238 3.02824 80.5396 2.76989 80.2038 2.53737C79.8679 2.30486 79.5062 2.1111 79.1187 1.94317C78.7312 1.77524 78.3308 1.64607 77.9303 1.54273C77.5169 1.43939 77.1294 1.40063 76.7548 1.40063H68.6814V20.6218H77.6461C78.4212 20.6218 79.1575 20.4797 79.8292 20.1826C80.5009 19.8855 81.0951 19.498 81.6118 19.0201C82.1285 18.5292 82.516 17.9608 82.8002 17.302C83.0844 16.6433 83.2265 15.9457 83.2265 15.2094C83.2265 14.809 83.1619 14.3827 83.0456 13.9435C82.9294 13.5043 82.7485 13.1039 82.516 12.7034H82.4643ZM74.2488 5.50839H75.3597C75.8635 5.50839 76.2898 5.67632 76.6644 6.01217C77.0261 6.34803 77.2069 6.74847 77.2069 7.22642C77.2069 7.70436 77.0261 8.10481 76.6644 8.45358C76.3027 8.80235 75.8635 8.97028 75.3597 8.97028H74.2488V7.05849C73.6934 5.92175 72.9183 5.50839 72.9183 5.50839H74.2488ZM76.9744 15.9328C76.574 16.3074 76.096 16.5012 75.5147 16.5012H74.0809V13.9048C73.5513 13.0005 72.9054 12.6518 72.9054 12.6518H75.5018C76.0702 12.6518 76.5611 12.8455 76.9615 13.2201C77.3619 13.5947 77.5557 14.0468 77.5557 14.5765C77.5557 15.1061 77.3619 15.5582 76.9615 15.9328H76.9744Z\" fill=\"currentColor\"></path><path d=\"M128.877 8.93099L125.609 1.37427H120.442V20.6084H125.506V13.6588L129.213 20.6084H134.406V1.37427H128.877V8.93099Z\" fill=\"currentColor\"></path><path d=\"M202.571 3.91935C201.693 3.01513 200.659 2.30467 199.471 1.78797C198.283 1.27127 197.017 1 195.66 1C194.304 1 193.038 1.25835 191.85 1.78797C190.661 2.30467 189.628 3.02804 188.75 3.91935C187.871 4.81066 187.174 5.88281 186.657 7.09705C186.14 8.31129 185.895 9.60304 185.895 10.9852C185.895 12.3674 186.153 13.6591 186.657 14.8734C187.174 16.0876 187.858 17.1468 188.75 18.0511C189.641 18.9553 190.661 19.6658 191.85 20.1825C193.038 20.6992 194.304 20.9704 195.66 20.9704C197.017 20.9704 198.283 20.7121 199.471 20.1825C200.659 19.6658 201.693 18.9424 202.571 18.0511C203.45 17.1598 204.147 16.0876 204.664 14.8734C205.181 13.6591 205.426 12.3674 205.426 10.9852C205.426 9.60304 205.168 8.31129 204.664 7.09705C204.147 5.88281 203.463 4.82357 202.571 3.91935ZM199.523 12.5999C199.303 13.1166 199.019 13.5558 198.657 13.9433C198.296 14.3179 197.856 14.6279 197.353 14.8475C196.849 15.0671 196.319 15.1834 195.738 15.1834C195.157 15.1834 194.627 15.0671 194.123 14.8475C193.619 14.6279 193.18 14.3308 192.806 13.9433C192.431 13.5687 192.134 13.1166 191.927 12.5999C191.708 12.0832 191.604 11.5407 191.604 10.9594C191.604 10.3781 191.708 9.82264 191.927 9.31885C192.147 8.80216 192.444 8.36296 192.806 7.98835C193.18 7.61375 193.619 7.31665 194.123 7.09705C194.627 6.87745 195.157 6.76119 195.738 6.76119C196.319 6.76119 196.849 6.87745 197.353 7.09705C197.856 7.31665 198.283 7.61375 198.657 7.98835C199.032 8.36296 199.316 8.80216 199.523 9.31885C199.742 9.83555 199.846 10.3781 199.846 10.9594C199.846 11.5407 199.742 12.0961 199.523 12.5999Z\" fill=\"currentColor\"></path><path d=\"M97.8883 11.463C98.2629 10.5459 98.4567 9.62876 98.4696 8.68578C98.4825 7.74281 98.3275 6.82566 97.9916 5.92144C97.6558 5.01722 97.1391 4.21633 96.4415 3.50587C95.8473 2.88583 95.1498 2.36914 94.3489 1.96869C93.548 1.56825 92.7213 1.36157 91.8946 1.36157H84.7512V20.6086H90.2024V15.5062H91.0937L94.5039 20.6086H100.368L96.2607 13.9174C96.9582 13.194 97.4879 12.3802 97.8625 11.463H97.8883ZM92.6825 9.75793C92.3338 10.1196 91.9075 10.3005 91.4037 10.3005H90.1636V7.92365C89.6082 6.95484 88.7686 6.60607 88.7686 6.60607H91.4037C91.9075 6.60607 92.3338 6.78691 92.6825 7.13568C93.0313 7.48445 93.1993 7.92365 93.1993 8.44035C93.1993 8.95705 93.0313 9.39624 92.6825 9.75793V9.75793Z\" fill=\"currentColor\"></path><path d=\"M219.08 12.3542C218.86 11.7858 218.563 11.2691 218.188 10.8041C217.814 10.3391 217.362 9.9257 216.832 9.56401C216.315 9.21524 215.747 8.93106 215.114 8.73729L212.84 7.98808C211.6 7.58764 211.678 6.24422 213.202 6.2313C213.331 6.2313 213.473 6.2313 213.615 6.24422C214.223 6.33464 214.894 6.47673 215.618 6.6705C216.341 6.86426 216.987 7.08386 217.542 7.30345V1.91687C216.677 1.61976 215.824 1.41308 214.985 1.30974C214.08 1.19349 213.163 1.15473 212.246 1.19349C211.536 1.19349 210.787 1.29683 210.011 1.51642C209.301 1.69727 208.694 1.95562 208.177 2.30439C207.66 2.65316 207.247 3.0536 206.898 3.4928C206.562 3.94491 206.317 4.43577 206.162 4.96539C206.007 5.49501 205.93 6.05046 205.93 6.60591C205.93 7.29054 206.072 7.98808 206.356 8.67271C206.64 9.35733 207.028 10.0032 207.518 10.5974C208.009 11.1916 208.591 11.7083 209.275 12.1604C209.947 12.6125 210.696 12.9355 211.51 13.1292C211.704 13.1809 211.897 13.2455 212.104 13.323C212.311 13.4005 212.505 13.5038 212.685 13.6201C212.866 13.7364 213.021 13.8785 213.137 14.0464C213.254 14.2143 213.318 14.4081 213.318 14.6147C213.28 14.9118 213.176 15.1185 212.982 15.2348C212.789 15.351 212.556 15.4156 212.285 15.4285C211.833 15.4285 211.419 15.364 211.019 15.2219C210.632 15.0798 210.231 14.9248 209.844 14.7698L208.629 14.3176C208.371 14.2143 208.113 14.111 207.854 14.0076C207.596 13.9043 207.338 13.8139 207.079 13.7234L205.839 19.433C206.614 19.7301 207.26 19.9626 207.751 20.1176C208.242 20.2726 208.72 20.4147 209.198 20.518C209.598 20.6085 210.037 20.673 210.528 20.6989C211.019 20.7376 211.51 20.7376 212.04 20.7247C212.311 20.7247 212.582 20.7247 212.815 20.7118C213.06 20.7118 213.241 20.686 213.357 20.673C214.235 20.5697 215.062 20.3372 215.811 20.0013C216.561 19.6655 217.206 19.2004 217.749 18.645C218.292 18.0895 218.705 17.4308 219.002 16.6815C219.299 15.9323 219.441 15.0798 219.428 14.1497C219.428 13.5168 219.325 12.9096 219.105 12.3413L219.08 12.3542Z\" fill=\"currentColor\"></path><path d=\"M55.1827 1.37427L49.3699 20.6213H54.821L55.1052 19.4975C54.7177 18.7095 54.0072 18.3349 54.0072 18.3349H61.086L61.6802 20.6213H67.1314L61.3185 1.37427H55.1957H55.1827ZM57.1591 12.9483L58.2442 8.51763L59.3034 12.9483H57.1462H57.1591Z\" fill=\"currentColor\"></path><path d=\"M106.969 1.37427L101.156 20.6213H106.608L106.892 19.4975C106.504 18.7095 105.794 18.3349 105.794 18.3349H112.873L113.467 20.6213H118.918L113.105 1.37427H106.982H106.969ZM108.946 12.9483L110.031 8.51763L111.09 12.9483H108.933H108.946Z\" fill=\"currentColor\"></path><path d=\"M156.198 1.37427L150.385 20.6213H155.836L156.12 19.4975C155.733 18.7095 155.022 18.3349 155.022 18.3349H162.101L162.695 20.6213H168.146L162.333 1.37427H156.211H156.198ZM158.174 12.9483L159.259 8.51763L160.318 12.9483H158.161H158.174Z\" fill=\"currentColor\"></path><path d=\"M181.749 4.1905C180.896 3.31211 179.902 2.62748 178.765 2.1237C177.628 1.61992 176.401 1.36157 175.109 1.36157H169.658V20.6086H175.109C176.414 20.6086 177.628 20.3503 178.765 19.8465C179.902 19.3427 180.909 18.6581 181.749 17.7797C182.601 16.9013 183.273 15.8808 183.764 14.7182C184.255 13.5557 184.5 12.3027 184.5 10.9722C184.5 9.64167 184.255 8.4016 183.764 7.23902C183.273 6.07645 182.601 5.06889 181.749 4.1905V4.1905ZM178.816 12.5352C178.61 13.0261 178.326 13.4652 177.964 13.8269C177.602 14.1886 177.176 14.4728 176.672 14.6795C176.181 14.8862 175.652 14.9895 175.096 14.9895V8.22075C174.902 7.87198 174.67 7.61363 174.45 7.40695C174.05 7.04526 173.701 6.90317 173.701 6.90317H175.096C175.096 6.90317 175.161 6.90317 175.2 6.90317H175.303C175.781 6.929 176.233 7.03234 176.672 7.21319C177.163 7.41987 177.589 7.71697 177.964 8.07866C178.326 8.44035 178.61 8.86663 178.816 9.37041C179.023 9.86127 179.126 10.3909 179.126 10.9593C179.126 11.5276 179.023 12.0572 178.816 12.5481V12.5352Z\" fill=\"currentColor\"></path><path d=\"M151.34 10.9722C151.34 9.64167 151.095 8.4016 150.604 7.23902C150.113 6.07645 149.442 5.06889 148.589 4.1905C147.736 3.31211 146.742 2.62748 145.605 2.1237C144.468 1.61992 143.241 1.36157 141.949 1.36157H136.498V20.6086H141.949C143.254 20.6086 144.468 20.3503 145.605 19.8465C146.742 19.3427 147.749 18.6581 148.589 17.7797C149.442 16.9013 150.113 15.8808 150.604 14.7182C151.095 13.5557 151.34 12.3027 151.34 10.9722V10.9722ZM145.657 12.5352C145.45 13.0261 145.166 13.4652 144.804 13.8269C144.443 14.1886 144.016 14.4728 143.512 14.6795C143.022 14.8862 142.492 14.9895 141.937 14.9895V8.22075C141.381 7.25194 140.541 6.90317 140.541 6.90317H141.937C142.492 6.90317 143.009 7.00651 143.512 7.22611C144.003 7.43279 144.43 7.72989 144.804 8.09158C145.166 8.45327 145.45 8.87954 145.657 9.38332C145.863 9.87419 145.967 10.4038 145.967 10.9722C145.967 11.5405 145.863 12.0702 145.657 12.561V12.5352Z\" fill=\"currentColor\"></path><text x=\"49\" y=\"31.5\" textLength=\"170\" lengthAdjust=\"spacing\" fill=\"currentColor\" font-family=\"Geist, 'Geist Fallback', Arial, sans-serif\" font-size=\"7.4\" font-weight=\"700\" letter-spacing=\"0.4\">BRAND GROWTH COMPANY</text></svg>";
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
		root.innerHTML = '<aside class="abhm-side"><div class="abhm-logo">' + LOGO + '</div><div class="abhm-prod">Heatmap</div><nav class="abhm-nav">' +
			tabs.map(function (t) { return '<button data-tab="' + t[0] + '" class="' + (S.tab === t[0] ? 'on' : '') + '">' + t[1] + '</button>'; }).join('') +
			'</nav><div class="abhm-grow"></div><div class="abhm-status"><span class="abhm-dot ' + (S.settings.enabled && !S.settings.killed ? 'on' : '') + '"></span>' + (S.settings.killed ? 'Apagado (wp-config)' : (S.settings.enabled ? 'Midiendo' : 'En pausa')) + '</div><div class="abhm-tag">Creamos marcas que se instalan y crecen.</div></aside>' +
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
		return '<div class="abhm-bar">' + sel + types + '</div><div class="abhm-stage"><div class="abhm-view" id="abhm-view"></div><div><div class="abhm-card abhm-legend"><h2>Escala</h2><div class="grad"></div><div class="lb"><span>Frío</span><span>Tibio</span><span>Caliente</span></div><p>Escala fija en todas las tiendas. Pasá de azul (casi sin interacción) a rojo (máxima interacción).</p><p><b>Pasá el cursor por el mapa</b> para ver qué elemento es, cuánta gente lo usa y una sugerencia.</p></div><div class="abhm-card"><h2>Lectura</h2><div id="abhm-ins"></div></div></div></div>';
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

	/* ---------- Globo informativo sobre el mapa ---------- */
	var TEMPS = [[.8, 'Muy caliente', '#C70507'], [.5, 'Caliente', '#F59B23'], [.25, 'Tibio', '#7EF861'], [.0001, 'Frío', '#02BFCE'], [0, 'Sin clics', '#9aa19a']];
	function initTip(host, fr, all, W, H, sc) {
		var old = host.querySelector('.abhm-tip'); if (old) { old.remove(); }
		var oldr = host.querySelector('.abhm-ring'); if (oldr) { oldr.remove(); }
		var tip = d.createElement('div'); tip.className = 'abhm-tip';
		var ring = d.createElement('div'); ring.className = 'abhm-ring';
		host.appendChild(ring); host.appendChild(tip);
		var g = {}, totClk = 0, totRage = 0, scrollTot = 0, scrollHits = [];
		all.forEach(function (c) { g[c[0] + '_' + c[1] + '_' + c[2]] = c[3]; if (c[0] === 1) { totClk += c[3]; } if (c[0] === 2) { totRage += c[3]; } if (c[0] === 3) { scrollTot += c[3]; scrollHits[c[1]] = (scrollHits[c[1]] || 0) + c[3]; } });
		var RX = Math.max(2, Math.round(40 / (W / 100))), RY = 2;
		function zone(type, cx, cy) { var t = 0; for (var i = -RX; i <= RX; i++) { for (var j = -RY; j <= RY; j++) { t += g[type + '_' + (cx + i) + '_' + (cy + j)] || 0; } } return t; }
		var maxZone = 1; all.forEach(function (c) { if (c[0] === 1) { var z = zone(1, c[1], c[2]); if (z > maxZone) { maxZone = z; } } });
		function reach(depthPct) { if (!scrollTot) { return null; } var b = Math.floor(depthPct / 10), t = 0; Object.keys(scrollHits).forEach(function (k) { if (+k >= b) { t += scrollHits[k]; } }); return Math.round(t / scrollTot * 100); }
		function kind(el) {
			var it = el.closest ? el.closest('a,button,input,select,textarea,summary,label,[role=button],[onclick]') : null;
			if (it) { var tg = it.tagName.toLowerCase(); return [tg === 'a' ? 'Enlace' : (tg === 'button' || it.getAttribute('role') === 'button' ? 'Botón' : (tg === 'input' || tg === 'select' || tg === 'textarea' ? 'Campo' : 'Elemento interactivo')), it, true]; }
			var t2 = el.tagName.toLowerCase();
			if (t2 === 'img' || t2 === 'picture' || t2 === 'svg' || t2 === 'video') { return [t2 === 'video' ? 'Video' : 'Imagen', el, false]; }
			if (/^h[1-6]$/.test(t2)) { return ['Título', el, false]; }
			if (el.childElementCount === 0 && (el.textContent || '').trim()) { return ['Texto', el, false]; }
			return ['Bloque', el, false];
		}
		function label(el) { var t = (el.getAttribute && (el.getAttribute('aria-label') || el.getAttribute('alt'))) || el.textContent || ''; t = t.replace(/\s+/g, ' ').trim(); return t.length > 38 ? t.slice(0, 36) + '…' : t; }
		function move(e) {
			var r = host.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top, x = px / sc, y = py / sc;
			if (x < 0 || y < 0 || x > W || y > H) { hide(); return; }
			var doc = fr.contentDocument, el = doc && doc.elementFromPoint(x, y), cx = Math.min(99, Math.floor(x / W * 100)), cy = Math.floor(y / 20);
			var k = el ? kind(el) : ['Bloque', null, false], z = zone(1, cx, cy), rel = z / maxZone, tp = TEMPS.filter(function (t) { return rel >= t[0]; })[0];
			var zr = zone(2, cx, cy), depth = Math.min(100, Math.round(y / H * 100)), rc = reach(depth), rows = '';
			if ((S.type === 1 && z === 0) || (S.type === 2 && zr === 0)) { hide(); return; } // sin calor: sin globo
			function row(a, b) { rows += '<div class="t-row"><span>' + a + '</span><b>' + b + '</b></div>'; }
			if (S.type === 3) { row('Profundidad', depth + '% de la página'); row('Llegan hasta acá', rc === null ? 's/d' : rc + '% de las visitas'); }
			else {
				row('Clics en la zona', num(z) + (totClk ? ' · ' + (z / totClk * 100).toFixed(1) + '% del total' : ''));
				row('Clics en vano', num(zr) + (totRage ? '' : ''));
				row('Lo ve', rc === null ? 's/d' : rc + '% de las visitas');
			}
			var cs = el && k[1] ? w.getComputedStyle(k[1]) : null;
			if (cs && k[0] !== 'Imagen' && k[0] !== 'Video' && k[0] !== 'Bloque') { row('Tipografía', Math.round(parseFloat(cs.fontSize)) + ' px · peso ' + cs.fontWeight); }
			if (k[1] && k[1].getBoundingClientRect) { var b = k[1].getBoundingClientRect(); row('Tamaño', Math.round(b.width) + ' × ' + Math.round(b.height) + ' px'); }
			var adv = '';
			if (S.type === 3) { adv = rc !== null && rc < 30 ? 'Solo lo ve el ' + rc + '%: si hay algo clave acá, subilo.' : (rc !== null && rc > 70 ? 'Casi todos llegan hasta acá: buen lugar para un mensaje importante.' : ''); }
			else if (zr > 0 && zr >= z * .08) { adv = 'Clics repetidos: algo acá parece interactivo y no responde, o tarda.'; }
			else if (k[2] && rel >= .5) { adv = 'Es un punto fuerte: mantenelo visible y probá variantes de texto o color.'; }
			else if (k[2] && rel < .1 && rc !== null && rc > 50) { adv = 'Lo ve mucha gente pero casi nadie lo usa: revisá el texto, el color o la posición.'; }
			else if (!k[2] && rel >= .4) { adv = 'La gente hace clic acá pero no es clicable: convertilo en enlace o botón.'; }
			else if (z === 0 && rc !== null && rc > 50) { adv = 'Zona visible sin interacción: revisá si el espacio aporta o sobra.'; }
			var head = S.type === 3 ? '<span class="t-temp" style="background:#2B5166">Scroll</span>' : '<span class="t-temp" style="background:' + tp[2] + (tp[2] === '#7EF861' || tp[2] === '#F59B23' ? ';color:#090C08' : '') + '">' + tp[1] + '</span>';
			var lb = el ? label(k[1]) : '';
			tip.innerHTML = head + '<div class="t-title">' + esc(k[0]) + (lb ? ' · “' + esc(lb) + '”' : '') + '</div>' + rows + (adv ? '<div class="t-adv"><b>Sugerencia</b>' + esc(adv) + '</div>' : '');
			ring.style.left = px + 'px'; ring.style.top = py + 'px';
			ring.classList.add('on'); tip.classList.add('on');
			var tw = tip.offsetWidth, th = tip.offsetHeight, left = px + 18, top = py + 14;
			if (left + tw > host.clientWidth - 6) { left = px - tw - 18; }
			if (left < 6) { left = 6; }
			if (top + th > host.clientHeight - 6) { top = host.clientHeight - th - 6; }
			if (top < 6) { top = 6; }
			tip.style.left = left + 'px'; tip.style.top = top + 'px';
		}
		function hide() { tip.classList.remove('on'); ring.classList.remove('on'); }
		host.onmousemove = move; host.onmouseleave = hide;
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
				draw(cv, cells, W, H); initTip(host, fr, res.cells || [], W, H, sc); var ins = d.getElementById('abhm-ins'); if (ins) { ins.innerHTML = insights(res.cells || [], H); }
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
			if (!res || !res.pages) { throw new Error((res && res.message) || 'La API no devolvió datos'); }
			S.data = res;
			if (S.tab === 'summary') { shell(viewSummary(), 'Resumen', 'Visión general'); } else { shell(viewMap(), 'Mapas de calor', 'Dónde hace clic la gente'); mountFrame(); }
		}).catch(function (err) {
			shell('<div class="abhm-card"><h2>No se pudieron cargar los datos</h2><p>' + esc(err.message || err) + '</p><p>Recargá la página. Si sigue igual, avisale a Abrandados.</p></div>', 'Abrandados Heatmap', 'Error');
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
