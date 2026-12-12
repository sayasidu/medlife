/* ==========================================================================
   MedLife · faixa de navegação das ferramentas
   --------------------------------------------------------------------------
   Coloca uma faixa fininha no topo de cada ferramenta (planner, boletim,
   faltas...) com o caminho de volta para o blog e um atalho para as outras
   ferramentas. Fica isolada em shadow DOM: não mexe no visual nem nos dados
   da ferramenta, só fica por cima.

   Para usar numa página nova, basta incluir antes de </body>:
       <script src="medlife-nav.js" defer></script>
   e acrescentar a ferramenta na lista FERRAMENTAS abaixo.
   ========================================================================== */
(function () {
  'use strict';

  if (window.top !== window.self) return;            // não aparece dentro de iframes
  if (document.getElementById('medlife-faixa')) return;

  var FERRAMENTAS = [
    { nome: 'Planejador de Estudos', arquivo: 'plannerstudy.html' },
    { nome: 'Gerenciador de Tarefas', arquivo: 'tarefas.html' },
    { nome: 'Calculadora de Boletim', arquivo: 'boletim.html' },
    { nome: 'Controle de Faltas', arquivo: 'faltas.html' },
    { nome: 'Calculadora de Leitura', arquivo: 'leitura.html' },
    { nome: 'Jogo de Instrumentação Cirúrgica', arquivo: 'instrumentação.html' },
    { nome: 'Reforma Psiquiátrica Brasileira', arquivo: 'mindtimeline.html' }
  ];

  var ALTURA = 42;
  var atual = '';
  try { atual = decodeURIComponent(location.pathname.split('/').pop() || '').normalize('NFC'); } catch (e) { /* segue sem marcar a atual */ }

  function esc(t) {
    return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }

  // só as 7 letras de "MedLife" na fonte da casa: arquivo minúsculo
  var fonte = document.createElement('link');
  fonte.rel = 'stylesheet';
  fonte.href = 'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,560&display=swap&text=MedLife';
  document.head.appendChild(fonte);

  var itens = FERRAMENTAS.map(function (f) {
    var aqui = f.arquivo.normalize('NFC') === atual;
    return '<li><a href="' + encodeURI(f.arquivo) + '"' + (aqui ? ' aria-current="page"' : '') + '>' +
      '<span>' + esc(f.nome) + '</span>' + (aqui ? '<em>você está aqui</em>' : '') + '</a></li>';
  }).join('');

  var css =
    ':host{all:initial;display:block;position:relative;z-index:60;-webkit-text-size-adjust:100%}' +
    '*{box-sizing:border-box}' +
    '.faixa{font-family:"DM Sans",system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;font-style:normal;font-weight:400;letter-spacing:normal;text-transform:none;text-align:left;position:relative;display:flex;align-items:center;gap:4px;min-height:' + ALTURA + 'px;padding:0 clamp(10px,2.6vw,26px);background:#1B1626;color:#EDE7F6;font-size:13.5px;line-height:1.2}' +
    '.faixa::after{content:"";position:absolute;left:0;right:0;bottom:0;height:2px;background:linear-gradient(90deg,#8470AC,#D98CA4 55%,#DDA94F)}' +
    'a,summary{color:inherit;text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    'a:focus-visible,summary:focus-visible{outline:2px solid #C9BBF0;outline-offset:2px;border-radius:8px}' +
    '.marca{display:flex;align-items:center;gap:8px;padding:6px 8px 6px 2px;margin-right:2px}' +
    '.marca img{width:24px;height:24px;object-fit:contain;filter:brightness(1.4);transition:rotate .5s cubic-bezier(.2,.7,.2,1)}' +
    '.marca:hover img{rotate:-12deg}' +
    '.marca b{font-family:"Fraunces",Georgia,"Times New Roman",serif;font-style:italic;font-weight:560;font-size:17px;letter-spacing:-.01em;color:#fff}' +
    '.fio{width:1px;height:16px;margin:0 6px;background:rgba(237,231,246,.22)}' +
    '.item{display:flex;align-items:center;gap:7px;height:30px;padding:0 11px;border-radius:99px;font-weight:500;white-space:nowrap;color:#D9D0EA;transition:background-color .25s,color .25s}' +
    '.item:hover{background:rgba(237,231,246,.1);color:#fff}' +
    '.item svg{width:14px;height:14px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
    '.volta svg{transition:translate .3s}.volta:hover svg{translate:-3px 0}' +
    'details{position:relative}' +
    'summary{list-style:none}summary::-webkit-details-marker{display:none}' +
    'details[open] summary{background:rgba(237,231,246,.14);color:#fff}' +
    'summary .seta{transition:rotate .3s}details[open] summary .seta{rotate:180deg}' +
    '.menu{position:absolute;top:calc(100% + 10px);left:0;width:max-content;max-width:min(320px,calc(100vw - 24px));margin:0;padding:8px;list-style:none;border-radius:18px;background:#FFFDFA;color:#2A2337;box-shadow:0 18px 50px -12px rgba(27,22,38,.45),0 0 0 1px rgba(42,35,55,.08);animation:surgir .28s cubic-bezier(.2,.7,.2,1)}' +
    '.menu a{display:flex;align-items:baseline;justify-content:space-between;gap:16px;padding:10px 12px;border-radius:12px;font-size:14px;font-weight:500}' +
    '.menu a:hover{background:#EFE9F8}' +
    '.menu a[aria-current]{background:#F4EFE7;color:#5B4A85}' +
    '.menu em{font-style:normal;font-size:10.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#8470AC;white-space:nowrap}' +
    '.curto{display:none}' +
    '@keyframes surgir{from{opacity:0;translate:0 -6px}}' +
    '@media (max-width:560px){.longo{display:none}.curto{display:inline}.faixa{font-size:13px}.item{padding:0 9px}.fio{margin:0 3px}}' +
    '@media (max-width:340px){.marca b{display:none}}' +
    '@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}' +
    '@media print{:host{display:none}}';

  var html =
    '<style>' + css + '</style>' +
    '<nav class="faixa" aria-label="MedLife">' +
      '<a class="marca" href="index.html" title="Ir para o início do MedLife">' +
        '<img src="favicon.png" alt="" width="24" height="24"><b>MedLife</b>' +
      '</a>' +
      '<span class="fio" aria-hidden="true"></span>' +
      '<a class="item volta" href="index.html#estudos">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6"/></svg>' +
        '<span class="longo">voltar ao blog</span><span class="curto">blog</span>' +
      '</a>' +
      '<details>' +
        '<summary class="item">' +
          '<span class="longo">outras ferramentas</span><span class="curto">ferramentas</span>' +
          '<svg class="seta" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>' +
        '</summary>' +
        '<ul class="menu">' + itens + '</ul>' +
      '</details>' +
    '</nav>';

  var casa = document.createElement('div');
  casa.id = 'medlife-faixa';
  var raiz = casa.attachShadow ? casa.attachShadow({ mode: 'open' }) : casa;
  raiz.innerHTML = html;

  // a faixa ocupa a largura toda mesmo quando o <body> da ferramenta tem respiro
  function encostarNasBordas() {
    var c = getComputedStyle(document.body);
    var topo = (parseFloat(c.paddingTop) || 0) + 'px';
    casa.style.margin = '-' + topo + ' -' + (parseFloat(c.paddingRight) || 0) + 'px ' + topo + ' -' + (parseFloat(c.paddingLeft) || 0) + 'px';
  }

  function montar() {
    if (!document.body || casa.isConnected) return;
    document.body.insertBefore(casa, document.body.firstChild);
    document.documentElement.style.setProperty('--medlife-faixa', ALTURA + 'px');
    encostarNasBordas();
    window.addEventListener('resize', encostarNasBordas);
  }

  var gaveta = raiz.querySelector('details');
  document.addEventListener('click', function (e) {
    if (gaveta.open && e.target !== casa) gaveta.open = false;
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && gaveta.open) { gaveta.open = false; raiz.querySelector('summary').focus(); }
  });

  if (document.body) montar();
  else document.addEventListener('DOMContentLoaded', montar);
})();
