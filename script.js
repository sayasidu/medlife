/* ==========================================================================
   MEDLIFE · interações
   O conteúdo (posts, diário, capítulos, ferramentas, recados) mora em
   conteudo.js. Este arquivo só monta a página e cuida dos comportamentos.
   ========================================================================== */
(function () {
  'use strict';

  var D = window.MEDLIFE || {};
  var perfil = D.perfil || {};
  var raiz = document.documentElement;
  var movimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------ utilitários ------------------------------ */
  function $(seletor, base) { return (base || document).querySelector(seletor); }
  function $$(seletor, base) { return Array.prototype.slice.call((base || document).querySelectorAll(seletor)); }

  function esc(texto) {
    return String(texto == null ? '' : texto).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // minúsculas e sem acento, mantendo o mesmo comprimento do texto original
  function norm(texto) {
    return String(texto == null ? '' : texto).split('').map(function (ch) {
      var base = ch.normalize('NFD').charAt(0).toLowerCase();
      return base.length === 1 ? base : ch;
    }).join('');
  }

  function textoPuro(html) {
    var caixa = document.createElement('div');
    caixa.innerHTML = html;
    return caixa.textContent || '';
  }

  function cortar(texto, limite) {
    if (texto.length <= limite) return texto;
    var pedaco = texto.slice(0, limite);
    var fim = pedaco.lastIndexOf(' ');
    return pedaco.slice(0, fim > 60 ? fim : limite).replace(/[\s,;:—–-]+$/, '') + '…';
  }

  function icone(id, classe) {
    return '<svg class="ico' + (classe ? ' ' + classe : '') + '" aria-hidden="true"><use href="#i-' + id + '"/></svg>';
  }

  function dataDe(iso) {
    var p = String(iso || '').split('-').map(Number);
    return new Date(p[0] || 1970, (p[1] || 1) - 1, p[2] || 1);
  }
  function formato(opcoes) {
    var f = new Intl.DateTimeFormat('pt-BR', opcoes);
    return function (iso) { return f.format(dataDe(iso)); };
  }
  var dataLonga = formato({ day: 'numeric', month: 'long', year: 'numeric' });
  var nomeMes = formato({ month: 'long' });
  var mesAno = formato({ month: 'long', year: 'numeric' });
  var diaSemana = formato({ weekday: 'long' });

  var TONS = ['lav', 'rosa', 'salvia', 'mel'];
  var ROMANOS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV'];
  function doisDigitos(n) { return n < 10 ? '0' + n : String(n); }

  var avisoEl = $('#avisoFlutuante');
  var avisoTimer;
  function avisar(texto) {
    if (!avisoEl) return;
    avisoEl.textContent = texto;
    avisoEl.classList.add('visivel');
    clearTimeout(avisoTimer);
    avisoTimer = setTimeout(function () { avisoEl.classList.remove('visivel'); }, 2800);
  }

  function copiar(texto) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(texto);
    }
    return new Promise(function (ok, erro) {
      var campo = document.createElement('textarea');
      campo.value = texto;
      campo.setAttribute('readonly', '');
      campo.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
      (document.querySelector('dialog[open]') || document.body).appendChild(campo);
      campo.select();
      try { document.execCommand('copy') ? ok() : erro(); } catch (e) { erro(e); }
      campo.remove();
    });
  }

  /* -------------------------------- janelas -------------------------------- */
  function abrirJanela(janela) {
    if (!janela || janela.open) return;
    if (typeof janela.showModal === 'function') janela.showModal();
    else janela.setAttribute('open', '');
    raiz.classList.add('com-dialogo');
  }
  function fecharJanela(janela) {
    if (!janela || !janela.open) return;
    if (typeof janela.close === 'function') janela.close();
    else janela.removeAttribute('open');
    if (!document.querySelector('dialog[open]')) raiz.classList.remove('com-dialogo');
  }
  $$('dialog').forEach(function (janela) {
    janela.addEventListener('close', function () {
      if (!document.querySelector('dialog[open]')) raiz.classList.remove('com-dialogo');
    });
  });

  /* ---------------------------------- tema ---------------------------------- */
  var botaoTema = $('#alternarTema');
  function temaAtual() { return raiz.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }
  function aplicarTema(tema, salvar) {
    raiz.setAttribute('data-theme', tema);
    if (botaoTema) botaoTema.setAttribute('aria-pressed', String(tema === 'dark'));
    if (salvar) { try { localStorage.setItem('theme', tema); } catch (e) { /* navegação privada */ } }
  }
  aplicarTema(temaAtual(), false);
  if (botaoTema) {
    botaoTema.addEventListener('click', function () {
      aplicarTema(temaAtual() === 'dark' ? 'light' : 'dark', true);
    });
  }

  /* ---------------------------- capa: saudação ---------------------------- */
  (function () {
    var el = $('#saudacao');
    if (!el) return;
    var h = new Date().getHours();
    var oi = h < 5 ? 'Boa madrugada' : h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
    el.textContent = oi + '! Bem-vindo(a) ao meu cantinho';
  })();

  /* ---------------------------- capa: retrato ---------------------------- */
  (function () {
    var av = D.avatar || {};
    var moldura = $('#retratoMoldura');
    var play = $('#retratoPlay');
    var linkCanva = $('#retratoCanva');
    if (!moldura) return;
    // o botão de play e o link do Canva nascem escondidos no HTML:
    // só aparecem se houver vídeo configurado em "avatar" no conteudo.js
    if (linkCanva) {
      if (av.canvaLink) linkCanva.href = av.canvaLink;
      linkCanva.hidden = !av.canvaLink;
    }

    if (av.video) {
      // vídeo próprio: o avatar acena sozinho, mudo e em laço
      var video = document.createElement('video');
      video.src = av.video;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.setAttribute('playsinline', '');
      video.setAttribute('aria-label', 'Avatar animado da Sara acenando com uma xícara de café');
      if (av.poster) video.poster = av.poster;
      if (!movimentoReduzido) video.autoplay = true;
      video.addEventListener('canplay', function () {
        var foto = $('picture', moldura);
        if (foto) foto.remove();
      }, { once: true });
      moldura.insertBefore(video, moldura.firstChild);
      if (play) {
        play.hidden = !movimentoReduzido;
        play.addEventListener('click', function () { video.play(); play.hidden = true; });
      }
      return;
    }

    // sem vídeo nenhum: o retrato é só a imagem parada
    if (!av.canva) { if (play) play.hidden = true; return; }
    if (play) {
      play.hidden = false;
      play.addEventListener('click', function () {
        moldura.classList.add('tocando');
        moldura.innerHTML = '<iframe title="Design do diário da Estudante Sara" src="' + esc(av.canva) +
          '" allowfullscreen="allowfullscreen" allow="fullscreen; autoplay"></iframe>';
      });
    }
  })();

  /* ---------------------------- capa: números ---------------------------- */
  (function () {
    var atual = Number(perfil.semestreAtual) || 1;
    var total = Number(perfil.totalSemestres) || 12;
    var elSem = $('#numSemestre');
    var elNota = $('#numSemestreNota');
    var elCracha = $('#crachaSemestre');
    var elFerr = $('#numFerramentas');
    if (elSem) elSem.textContent = atual;
    if (elCracha) elCracha.textContent = atual + 'º';
    if (elNota) {
      var nota = 'de ' + total;
      if (atual * 2 > total && atual < total) nota += ' — mais da metade do caminho';
      else if (atual * 2 === total) nota += ' — exatamente na metade';
      else if (atual >= total) nota += ' — reta final';
      elNota.textContent = nota;
    }
    if (elFerr && D.ferramentas) elFerr.textContent = D.ferramentas.length;

    var elDias = $('#numDias');
    if (!elDias || !perfil.inicioMedicina) return;
    var dias = Math.max(0, Math.floor((Date.now() - dataDe(perfil.inicioMedicina).getTime()) / 86400000));
    function mostrar(n) { elDias.textContent = Math.round(n).toLocaleString('pt-BR'); }
    if (movimentoReduzido || !('IntersectionObserver' in window)) { mostrar(dias); return; }
    mostrar(0);
    var visto = new IntersectionObserver(function (entradas) {
      if (!entradas[0].isIntersecting) return;
      visto.disconnect();
      var inicio = null;
      var duracao = 1600;
      function passo(agora) {
        if (inicio === null) inicio = agora;
        var t = Math.min(1, (agora - inicio) / duracao);
        mostrar(dias * (1 - Math.pow(1 - t, 4)));
        if (t < 1) requestAnimationFrame(passo);
      }
      requestAnimationFrame(passo);
    }, { threshold: .4 });
    visto.observe(elDias);
  })();

  /* ============================== HISTÓRIAS ============================== */
  var posts = (D.posts || []).slice().sort(function (a, b) {
    return a.data < b.data ? 1 : a.data > b.data ? -1 : 0;
  });
  var temas = [];
  posts.forEach(function (p) { if (temas.indexOf(p.categoria) === -1) temas.push(p.categoria); });

  posts.forEach(function (p, i) {
    var paragrafos = (p.conteudo || []).filter(function (c) { return typeof c === 'string'; });
    var texto = paragrafos.map(textoPuro).join(' ');
    var resumo = '';
    for (var k = 0; k < paragrafos.length && resumo.length < 150; k++) {
      resumo += (resumo ? ' ' : '') + textoPuro(paragrafos[k]);
    }
    p.numero = posts.length - i;
    p.texto = texto;
    p.minutos = Math.max(1, Math.round(texto.split(/\s+/).length / 200));
    p.resumo = cortar(resumo, 230);
    p.tom = TONS[Math.max(0, temas.indexOf(p.categoria)) % TONS.length];
    p.indice = norm([p.titulo, p.categoria, p.selo || '', texto].join(' '));
  });

  function postPorId(id) {
    for (var i = 0; i < posts.length; i++) if (posts[i].id === id) return posts[i];
    return null;
  }

  function metaPost(p) {
    return '<p class="meta">' +
      '<span><time datetime="' + esc(p.data) + '">' + dataLonga(p.data) + '</time></span>' +
      '<span>' + icone('relogio') + p.minutos + ' min de leitura</span>' +
      '</p>';
  }

  function htmlDestaque(p, ehMaisRecente) {
    return '<article class="destaque tom-' + p.tom + '" data-revela>' +
      '<div class="destaque__corpo">' +
        (ehMaisRecente ? '<p class="destaque__recente mao">a mais recente</p>' : '') +
        '<span class="selo-tema">' + esc(p.selo || p.categoria) + ' · ' + esc(p.categoria) + '</span>' +
        '<h3 class="destaque__titulo"><a href="#' + esc(p.id) + '" data-post="' + esc(p.id) + '">' + p.titulo + '</a></h3>' +
        '<p class="destaque__resumo">' + esc(p.resumo) + '</p>' +
        metaPost(p) +
        '<span class="destaque__ler" aria-hidden="true">Ler a história completa <span class="btn__seta">' + icone('seta') + '</span></span>' +
      '</div>' +
      '<div class="capa-post" aria-hidden="true">' +
        (p.capa
          ? '<img src="' + esc(p.capa) + '" alt="" loading="lazy">'
          : '<svg class="capa-post__brilho"><use href="#i-brilho"/></svg>' +
            '<span class="capa-post__num">' + doisDigitos(p.numero) + '</span>' +
            '<span class="capa-post__nota mao">história nº ' + p.numero + '</span>') +
      '</div>' +
    '</article>';
  }

  function htmlLinha(p, i) {
    return '<article class="historia tom-' + p.tom + '" data-revela style="--i:' + Math.min(i, 5) + '">' +
      '<span class="historia__num" aria-hidden="true">' + doisDigitos(p.numero) + '</span>' +
      '<div class="historia__corpo">' +
        '<span class="selo-tema">' + esc(p.selo || p.categoria) + ' · ' + esc(p.categoria) + '</span>' +
        '<h3 class="historia__titulo"><a href="#' + esc(p.id) + '" data-post="' + esc(p.id) + '">' + p.titulo + '</a></h3>' +
        '<p class="historia__resumo">' + esc(cortar(p.resumo, 150)) + '</p>' +
        metaPost(p) +
      '</div>' +
      '<span class="historia__seta" aria-hidden="true">' + icone('seta') + '</span>' +
    '</article>';
  }

  var filtro = { termo: '', tema: 'todos', mes: 'todos' };
  var listaHistorias = $('#historiasLista');
  var statusHistorias = $('#historiasStatus');

  function renderHistorias() {
    if (!listaHistorias) return;
    var termo = norm(filtro.termo.trim());
    var filtrando = !!termo || filtro.tema !== 'todos' || filtro.mes !== 'todos';
    var achados = posts.filter(function (p) {
      return (!termo || p.indice.indexOf(termo) !== -1) &&
        (filtro.tema === 'todos' || p.categoria === filtro.tema) &&
        (filtro.mes === 'todos' || p.data.slice(0, 7) === filtro.mes);
    });

    if (!achados.length) {
      listaHistorias.innerHTML = '<div class="vazio">' +
        '<p class="mao">nada por aqui…</p>' +
        '<p>Nenhuma história combina com esse filtro. Que tal tentar outra palavra?</p>' +
        '<button class="btn btn--contorno" type="button" data-limpar>Limpar filtros</button>' +
        '</div>';
    } else {
      var html = htmlDestaque(achados[0], !filtrando);
      if (achados.length > 1) {
        html += '<div class="historias__indice">' + achados.slice(1).map(htmlLinha).join('') + '</div>';
      }
      listaHistorias.innerHTML = html;
    }
    if (statusHistorias) {
      statusHistorias.textContent = achados.length === 1 ? '1 história encontrada' : achados.length + ' histórias encontradas';
    }
    observarRevelacoes(listaHistorias);
  }

  function fichas(caixa, itens, chave) {
    if (!caixa) return;
    caixa.innerHTML = itens.map(function (item) {
      return '<button class="ficha" type="button" data-valor="' + esc(item.valor) + '" aria-pressed="' +
        (filtro[chave] === item.valor) + '">' + esc(item.rotulo) + '</button>';
    }).join('');
    caixa.onclick = function (e) {
      var botao = e.target.closest('.ficha');
      if (!botao) return;
      filtro[chave] = botao.getAttribute('data-valor');
      $$('.ficha', caixa).forEach(function (b) { b.setAttribute('aria-pressed', String(b === botao)); });
      renderHistorias();
    };
  }

  function montarFiltros() {
    fichas($('#categoryFilters'), [{ valor: 'todos', rotulo: 'Todos' }].concat(temas.map(function (t) {
      return { valor: t, rotulo: t };
    })), 'tema');

    var meses = {};
    posts.forEach(function (p) { var m = p.data.slice(0, 7); meses[m] = (meses[m] || 0) + 1; });
    fichas($('#archiveFilters'), [{ valor: 'todos', rotulo: 'Tudo' }].concat(Object.keys(meses).sort().reverse().map(function (m) {
      return { valor: m, rotulo: mesAno(m + '-01') + ' (' + meses[m] + ')' };
    })), 'mes');
  }

  var campoBlog = $('#blogSearch');
  if (campoBlog) {
    campoBlog.addEventListener('input', function () {
      filtro.termo = campoBlog.value;
      renderHistorias();
    });
  }
  if (listaHistorias) {
    listaHistorias.addEventListener('click', function (e) {
      if (!e.target.closest('[data-limpar]')) return;
      filtro = { termo: '', tema: 'todos', mes: 'todos' };
      if (campoBlog) campoBlog.value = '';
      montarFiltros();
      renderHistorias();
    });
  }

  /* ============================== MODO LEITURA ============================== */
  var leitor = $('#leitor');
  var leitorPagina = $('#leitorPagina');
  var leitorProgresso = $('#leitorProgresso');
  var leitorEmpilhado = false;
  var tituloDoSite = document.title;

  function enderecoDoPost(id) {
    return location.origin + location.pathname + '#' + id;
  }

  function htmlCompartilhar(p) {
    var url = encodeURIComponent(enderecoDoPost(p.id));
    var texto = encodeURIComponent(textoPuro(p.titulo) + ' - Estudante Sara');
    var nativo = navigator.share
      ? '<button type="button" data-acao="compartilhar">' + icone('compartilhar') + 'Compartilhar</button>'
      : '';
    return '<div class="compartilhar">' +
      '<span class="compartilhar__rotulo">Passe adiante</span>' +
      nativo +
      '<a href="https://wa.me/?text=' + texto + '%20' + url + '" target="_blank" rel="noopener noreferrer">' + icone('whatsapp') + 'WhatsApp</a>' +
      '<a href="https://twitter.com/intent/tweet?text=' + texto + '&url=' + url + '" target="_blank" rel="noopener noreferrer" aria-label="Compartilhar no X (Twitter)">' + icone('x') + 'X</a>' +
      '<a href="https://www.facebook.com/sharer/sharer.php?u=' + url + '" target="_blank" rel="noopener noreferrer">' + icone('facebook') + 'Facebook</a>' +
      '<button type="button" data-acao="copiar">' + icone('link') + 'Copiar link</button>' +
    '</div>';
  }

  function htmlLeitor(p) {
    var i = posts.indexOf(p);
    var maisNova = posts[i - 1];
    var maisAntiga = posts[i + 1];
    var primeiro = true;

    var corpo = (p.conteudo || []).map(function (bloco) {
      if (typeof bloco === 'string') {
        // letra capitular só quando a abertura tem fôlego para abraçá-la;
        // abertura curta vira uma chamada em destaque
        var classe = '';
        if (primeiro) classe = textoPuro(bloco).length >= 170 ? ' class="capitular"' : ' class="leitor__abre"';
        primeiro = false;
        return '<p' + classe + '>' + bloco + '</p>';
      }
      if (bloco && bloco.subtitulo) return '<h2 class="leitor__sub">' + bloco.subtitulo + '</h2>';
      if (bloco && bloco.citacao) return '<blockquote class="leitor__citacao">' + bloco.citacao + '</blockquote>';
      if (bloco && bloco.foto) {
        return '<figure class="leitor__foto"><img src="' + esc(bloco.foto) + '" alt="' + esc(bloco.legenda || '') + '" loading="lazy">' +
          (bloco.legenda ? '<figcaption class="mao">' + esc(bloco.legenda) + '</figcaption>' : '') + '</figure>';
      }
      return '';
    }).join('');

    var vizinhos = '';
    if (maisAntiga || maisNova) {
      vizinhos = '<nav class="leitor__vizinhos" aria-label="Outras histórias">' +
        (maisAntiga
          ? '<a class="vizinho" href="#' + esc(maisAntiga.id) + '" data-post="' + esc(maisAntiga.id) + '"><small>' + icone('seta-volta') + 'história anterior</small><strong>' + maisAntiga.titulo + '</strong></a>'
          : '') +
        (maisNova
          ? '<a class="vizinho vizinho--proxima" href="#' + esc(maisNova.id) + '" data-post="' + esc(maisNova.id) + '"><small>próxima história' + icone('seta') + '</small><strong>' + maisNova.titulo + '</strong></a>'
          : '') +
        '</nav>';
    }

    return '<header class="leitor__cab tom-' + p.tom + '">' +
        '<span class="leitor__num">história nº ' + p.numero + '</span>' +
        '<span class="selo-tema">' + esc(p.selo || p.categoria) + ' · ' + esc(p.categoria) + '</span>' +
        '<h1 class="leitor__titulo" id="leitorTitulo" tabindex="-1">' + p.titulo + '</h1>' +
        '<p class="meta"><span>Publicado em <time datetime="' + esc(p.data) + '">' + dataLonga(p.data) + '</time></span>' +
        '<span>' + icone('relogio') + p.minutos + ' min de leitura</span></p>' +
      '</header>' +
      '<div class="leitor__divisor" aria-hidden="true"><svg><use href="#i-lavanda"/></svg></div>' +
      (p.capa ? '<figure class="leitor__capa"><img src="' + esc(p.capa) + '" alt=""></figure>' : '') +
      '<div class="leitor__texto">' + corpo + '</div>' +
      (p.assinatura ? '<p class="leitor__assinatura mao">' + p.assinatura + '</p>' : '') +
      htmlCompartilhar(p) +
      '<div class="leitor__cta"><p>' + (p.cta || 'Gostou? Me conta o que achou!') + '</p>' +
        '<button class="btn btn--cheio" type="button" data-acao="comentar"><span>Deixa um comentário aqui</span><span class="btn__seta">' + icone('seta') + '</span></button>' +
      '</div>' +
      vizinhos;
  }

  function progressoLeitor() {
    if (!leitor || !leitorProgresso) return;
    var maximo = leitor.scrollHeight - leitor.clientHeight;
    leitorProgresso.style.transform = 'scaleX(' + (maximo > 0 ? Math.min(1, leitor.scrollTop / maximo) : 0) + ')';
  }

  function mostrarPost(p) {
    leitorPagina.innerHTML = htmlLeitor(p);
    leitor.setAttribute('data-post', p.id);
    document.title = textoPuro(p.titulo) + ' · MedLife';
    abrirJanela(leitor);
    leitor.scrollTop = 0;
    progressoLeitor();
  }

  function abrirPost(id) {
    var p = postPorId(id);
    if (!p || !leitor) return false;
    mostrarPost(p);
    history.pushState({ medlifePost: id }, '', '#' + id);
    leitorEmpilhado = true;
    return true;
  }

  function encerrarLeitor() {
    fecharJanela(leitor);
    leitorEmpilhado = false;
    document.title = tituloDoSite;
  }

  function fecharLeitor() {
    if (leitorEmpilhado) { history.back(); return; }
    history.replaceState(null, '', location.pathname + location.search);
    encerrarLeitor();
  }

  function hashAtual() {
    try { return decodeURIComponent(location.hash.slice(1)); } catch (e) { return location.hash.slice(1); }
  }

  // mantém o leitor em sincronia com o endereço (voltar/avançar do navegador, links diretos)
  function sincronizarComEndereco() {
    if (!leitor) return;
    var id = hashAtual();
    var p = postPorId(id);
    if (p) {
      if (!leitor.open || leitor.getAttribute('data-post') !== id) mostrarPost(p);
      leitorEmpilhado = !!(history.state && history.state.medlifePost);
    } else if (leitor.open) {
      encerrarLeitor();
    }
  }

  if (leitor) {
    leitor.addEventListener('scroll', progressoLeitor, { passive: true });
    leitor.addEventListener('cancel', function (e) { e.preventDefault(); fecharLeitor(); });
    $('#leitorFechar').addEventListener('click', fecharLeitor);
    $('#leitorCopiar').addEventListener('click', function () {
      copiar(enderecoDoPost(leitor.getAttribute('data-post'))).then(function () {
        avisar('Link copiado para a área de transferência!');
      }, function () { avisar('Não consegui copiar o link.'); });
    });

    leitorPagina.addEventListener('click', function (e) {
      var acao = e.target.closest('[data-acao]');
      var p = postPorId(leitor.getAttribute('data-post'));
      if (acao && p) {
        var tipo = acao.getAttribute('data-acao');
        if (tipo === 'copiar') {
          copiar(enderecoDoPost(p.id)).then(function () {
            avisar('Link copiado para a área de transferência!');
          }, function () { avisar('Não consegui copiar o link.'); });
        } else if (tipo === 'compartilhar' && navigator.share) {
          navigator.share({ title: textoPuro(p.titulo) + ' - Estudante Sara', url: enderecoDoPost(p.id) }).catch(function () {});
        } else if (tipo === 'comentar') {
          history.replaceState(null, '', '#comentarios');
          encerrarLeitor();
          var alvo = $('#comentarios');
          if (alvo) alvo.scrollIntoView();
          var nome = $('#commentName');
          if (nome) setTimeout(function () { nome.focus({ preventScroll: true }); }, 700);
        }
        return;
      }
      var vizinho = e.target.closest('a[data-post]');
      if (vizinho) {
        e.preventDefault();
        var outro = postPorId(vizinho.getAttribute('data-post'));
        if (!outro) return;
        history.replaceState(leitorEmpilhado ? { medlifePost: outro.id } : null, '', '#' + outro.id);
        mostrarPost(outro);
      }
    });

    window.addEventListener('popstate', sincronizarComEndereco);
    window.addEventListener('hashchange', sincronizarComEndereco);
  }

  // qualquer link de post na página (histórias, diário, capítulos) abre o leitor
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var link = e.target.closest('a[data-post]');
    if (!link || (leitor && leitor.contains(link))) return;
    if (abrirPost(link.getAttribute('data-post'))) e.preventDefault();
  });

  /* ================================ DIÁRIO ================================ */
  var dias = (D.diario || []).slice().sort(function (a, b) {
    return a.data < b.data ? 1 : a.data > b.data ? -1 : 0;
  });
  var usados = {};
  dias.forEach(function (d) {
    var base = 'dia-' + d.data;
    usados[base] = (usados[base] || 0) + 1;
    d.id = usados[base] > 1 ? base + '-' + usados[base] : base;
  });
  var PASSO_DIARIO = 6;
  var diasVisiveis = PASSO_DIARIO;
  var GIROS = ['-.7deg', '.6deg', '-.3deg', '.8deg', '-.5deg', '.4deg'];
  var listaDiario = $('#diarioLista');
  var maisDiario = $('#diarioMais');

  function htmlDia(d, i) {
    var p = d.post ? postPorId(d.post) : null;
    var fotos = (d.fotos || []).map(function (f) {
      return '<button type="button" data-foto="' + esc(f) + '" data-legenda="' + esc(d.titulo) + '" aria-label="Ampliar foto do dia"><img src="' + esc(f) + '" alt="" loading="lazy"></button>';
    }).join('');
    return '<article class="dia tom-' + TONS[i % TONS.length] + '" id="' + esc(d.id) + '" style="--giro:' + GIROS[i % GIROS.length] + '">' +
      '<p class="dia__data"><span class="dia__num">' + dataDe(d.data).getDate() + '</span>' +
      '<span class="dia__sem"><time datetime="' + esc(d.data) + '">' + diaSemana(d.data) + '</time></span></p>' +
      '<h3 class="dia__titulo">' + d.titulo + '</h3>' +
      '<p class="dia__texto">' + d.texto + '</p>' +
      (fotos ? '<div class="dia__fotos">' + fotos + '</div>' : '') +
      (p ? '<a class="link-seta" href="#' + esc(p.id) + '" data-post="' + esc(p.id) + '">Ler o relato completo ' + icone('seta') + '</a>' : '') +
    '</article>';
  }

  function renderDiario() {
    if (!listaDiario) return;
    var mostrar = dias.slice(0, diasVisiveis);
    var grupos = [];
    mostrar.forEach(function (d, i) {
      var chave = d.data.slice(0, 7);
      var grupo = grupos[grupos.length - 1];
      if (!grupo || grupo.chave !== chave) {
        grupo = { chave: chave, itens: [] };
        grupos.push(grupo);
      }
      grupo.itens.push(htmlDia(d, i));
    });
    listaDiario.innerHTML = grupos.map(function (g) {
      var total = g.itens.length;
      return '<section class="mes" data-revela aria-label="' + esc(mesAno(g.chave + '-01')) + '">' +
        '<header class="mes__rotulo">' +
          '<h3 class="mes__nome">' + nomeMes(g.chave + '-01') + '</h3>' +
          '<p class="mes__ano">' + g.chave.slice(0, 4) + '</p>' +
          '<p class="mes__conta mao">' + total + (total === 1 ? ' registro' : ' registros') + '</p>' +
        '</header>' +
        '<div class="mes__dias">' + g.itens.join('') + '</div>' +
      '</section>';
    }).join('');
    if (maisDiario) maisDiario.hidden = diasVisiveis >= dias.length;
    observarRevelacoes(listaDiario);
  }

  var botaoMaisDiario = $('#diarioMaisBotao');
  if (botaoMaisDiario) {
    botaoMaisDiario.addEventListener('click', function () {
      diasVisiveis += PASSO_DIARIO;
      renderDiario();
    });
  }

  function irParaDia(id) {
    if (!document.getElementById(id)) { diasVisiveis = dias.length; renderDiario(); }
    var alvo = document.getElementById(id);
    if (!alvo) return;
    var mes = alvo.closest('.mes');
    if (mes) mes.classList.add('visivel');
    alvo.scrollIntoView({ block: 'center' });
    alvo.classList.remove('achado');
    void alvo.offsetWidth;
    alvo.classList.add('achado');
  }

  /* ================================ JORNADA ================================ */
  var capitulos = D.capitulos || [];
  var capAtivo = 0;
  var indiceCaps = $('#capitulosIndice');
  var paginaCaps = $('#capitulosPagina');
  var trilhaPontos = $('#trilhaPontos');

  function capituloDoSemestre(s) {
    for (var i = 0; i < capitulos.length; i++) {
      if ((capitulos[i].semestres || []).indexOf(s) !== -1) return i;
    }
    return -1;
  }

  // um módulo de tutoria pode vir só como nome ("Carcinogênese") ou como bloco comentado
  function moduloDe(m) { return typeof m === 'string' ? { titulo: m } : (m || {}); }

  // a linha do tempo do semestre: tutorias, PIC, habilidades médicas e extensionista
  function htmlGrade(g) {
    if (!g) return '';
    var paradas = [];
    var tutorias = (g.tutorias || []).map(moduloDe);
    if (tutorias.length) {
      paradas.push({
        tom: 'lav',
        rotulo: 'Tutorias',
        corpo: '<ol class="grade__modulos">' + tutorias.map(function (m, k) {
          return '<li><span class="grade__num">Módulo ' + (k + 1) + (m.quando ? ' · ' + esc(m.quando) : '') + '</span>' +
            '<p class="grade__nome">' + (m.titulo || '') + '</p>' +
            (m.texto ? '<p class="grade__nota">' + m.texto + '</p>' : '') + '</li>';
        }).join('') + '</ol>'
      });
    }
    if (g.pic) paradas.push({ tom: 'salvia', rotulo: 'PIC', corpo: '<p class="grade__nome">' + g.pic + '</p>' });
    var hab = g.habilidades;
    if (hab && (hab.nome || (hab.itens || []).length)) {
      paradas.push({
        tom: 'mel',
        rotulo: 'Habilidades',
        corpo: (hab.nome ? '<p class="grade__nome">' + hab.nome + '</p>' : '') +
          ((hab.itens || []).length
            ? '<ul class="grade__itens">' + hab.itens.map(function (h) { return '<li>' + h + '</li>'; }).join('') + '</ul>'
            : '')
      });
    }
    if (g.extensionista) paradas.push({ tom: 'rosa', rotulo: 'Extensão', corpo: '<p class="grade__nome">' + g.extensionista + '</p>' });
    if (g.fecho) {
      var f = moduloDe(g.fecho);
      paradas.push({
        tom: '',
        rotulo: 'Fecho',
        corpo: (f.quando ? '<span class="grade__num">' + esc(f.quando) + '</span>' : '') +
          '<p class="grade__nome">' + (f.titulo || '') + '</p>' +
          (f.texto ? '<p class="grade__nota">' + f.texto + '</p>' : '')
      });
    }
    if (!paradas.length) return '';
    return '<div class="grade">' +
      '<p class="grade__cab">a grade do semestre</p>' +
      '<ol class="grade__paradas">' + paradas.map(function (p) {
        return '<li class="grade__parada' + (p.tom ? ' tom-' + p.tom : '') + '">' +
          '<h4 class="grade__rotulo">' + p.rotulo + '</h4>' +
          '<div class="grade__corpo">' + p.corpo + '</div></li>';
      }).join('') + '</ol>' +
    '</div>';
  }

  // tudo o que a grade diz, em texto corrido (para a busca do site)
  function textoDaGrade(g) {
    if (!g) return [];
    var partes = [];
    (g.tutorias || []).map(moduloDe).forEach(function (m, k) {
      partes.push('Módulo ' + (k + 1) + ': ' + (m.titulo || '') + '. ' + (m.texto || ''));
    });
    if (g.pic) partes.push(g.pic + ' (PIC).');
    if (g.habilidades) partes.push([g.habilidades.nome || ''].concat(g.habilidades.itens || []).join(', ') + '.');
    if (g.extensionista) partes.push(g.extensionista + '.');
    if (g.fecho) { var f = moduloDe(g.fecho); partes.push((f.titulo || '') + '. ' + (f.texto || '')); }
    return partes;
  }

  function htmlCapitulo(c, i) {
    var citacao = '';
    if (c.citacao && c.citacao.texto) {
      var origem = c.citacao.post ? postPorId(c.citacao.post) : null;
      citacao = '<blockquote class="pagina__citacao">' + icone('aspas') +
        '<p>' + c.citacao.texto + '</p>' +
        (origem
          ? '<footer>— da história <a href="#' + esc(origem.id) + '" data-post="' + esc(origem.id) + '">“' + origem.titulo + '”</a></footer>'
          : '') +
        '</blockquote>';
    }
    var grade = htmlGrade(c.grade);
    var bilhete = c.emEscrita
      ? '<p class="pagina__rascunho mao">' + icone('lapis') +
        esc(typeof c.emEscrita === 'string' ? c.emEscrita : 'este capítulo ainda está sendo escrito…') + '</p>'
      : '';
    var links = (c.links || []).length
      ? '<div class="pagina__links">' + c.links.map(function (l) {
          var alvo = l.post ? '#' + l.post : l.href;
          return '<a class="btn btn--contorno" href="' + esc(alvo) + '"' + (l.post ? ' data-post="' + esc(l.post) + '"' : '') + '>' + esc(l.rotulo) + '</a>';
        }).join('') + '</div>'
      : '';

    return '<div class="pagina" role="tabpanel" id="painel-' + esc(c.id) + '" aria-labelledby="aba-' + esc(c.id) + '" tabindex="0">' +
      '<span class="pagina__marca' + (String(ROMANOS[i] || i + 1).length > 3 ? ' pagina__marca--longa' : '') + '" aria-hidden="true">' + (ROMANOS[i] || i + 1) + '</span>' +
      '<p class="cap"><span>' + esc(c.periodo || '') + '</span>' + esc(c.rotulo || '') +
        (c.ano ? ' · ' + esc(c.ano) + 'º ano' : '') + (c.atual ? ' · agora' : '') + '</p>' +
      '<h3 class="pagina__titulo">' + c.titulo + '</h3>' +
      '<div class="pagina__texto">' + (c.texto || []).map(function (t) { return '<p>' + t + '</p>'; }).join('') + '</div>' +
      citacao + grade + bilhete + links +
      '<div class="pagina__nav">' +
        '<button class="link-seta link-seta--volta" type="button" data-cap="' + (i - 1) + '"' + (i === 0 ? ' disabled' : '') + '>' + icone('seta-volta') + 'capítulo anterior</button>' +
        '<button class="link-seta" type="button" data-cap="' + (i + 1) + '"' + (i === capitulos.length - 1 ? ' disabled' : '') + '>próximo capítulo' + icone('seta') + '</button>' +
      '</div>' +
    '</div>';
  }

  function escolherCapitulo(i, opcoes) {
    if (!capitulos[i] || !indiceCaps || !paginaCaps) return;
    capAtivo = i;
    $$('.aba', indiceCaps).forEach(function (aba, k) {
      var ativa = k === i;
      aba.setAttribute('aria-selected', String(ativa));
      aba.tabIndex = ativa ? 0 : -1;
      if (ativa && opcoes && opcoes.foco) aba.focus({ preventScroll: true });
      if (!ativa || !indiceCaps.scrollTo) return;
      var jeito = movimentoReduzido ? 'auto' : 'smooth';
      // no celular o índice rola de lado; no computador, quando não cabe na tela, rola para baixo
      if (indiceCaps.scrollWidth > indiceCaps.clientWidth) {
        // se a aba abre um ano, o rótulo "2º ano" vem junto para a tela
        var antes = aba.previousElementSibling;
        var ancora = antes && antes.classList.contains('capitulos__ano') ? antes : aba;
        indiceCaps.scrollTo({ left: ancora.offsetLeft - indiceCaps.offsetLeft - 20, behavior: jeito });
      } else if (indiceCaps.scrollHeight > indiceCaps.clientHeight) {
        var caixaIndice = indiceCaps.getBoundingClientRect();
        var caixaAba = aba.getBoundingClientRect();
        if (caixaAba.top < caixaIndice.top + 40 || caixaAba.bottom > caixaIndice.bottom - 40) {
          indiceCaps.scrollTo({
            top: indiceCaps.scrollTop + caixaAba.top - caixaIndice.top - (indiceCaps.clientHeight - aba.offsetHeight) / 2,
            behavior: jeito
          });
        }
      }
    });
    paginaCaps.innerHTML = htmlCapitulo(capitulos[i], i);
    if (trilhaPontos) {
      var semestres = capitulos[i].semestres || [];
      $$('.trilha__ponto', trilhaPontos).forEach(function (li, k) {
        li.classList.toggle('escolhido', semestres.indexOf(k + 1) !== -1);
      });
    }
    if (opcoes && opcoes.rolar) {
      var topo = paginaCaps.getBoundingClientRect().top;
      if (topo < 70 || topo > window.innerHeight * .6) {
        (window.innerWidth <= 960 ? indiceCaps : paginaCaps).scrollIntoView({ block: 'start' });
      }
    }
  }

  function montarJornada() {
    if (!indiceCaps || !paginaCaps || !capitulos.length) return;
    var atual = Number(perfil.semestreAtual) || 1;
    var total = Number(perfil.totalSemestres) || 12;

    // o índice junta os semestres por ano (1º ano, 2º ano...)
    var anoDoGrupo = null;
    indiceCaps.innerHTML = capitulos.map(function (c, i) {
      var ano = c.ano || null;
      var grupo = ano && ano !== anoDoGrupo ? '<span class="capitulos__ano" aria-hidden="true">' + esc(ano) + 'º ano</span>' : '';
      anoDoGrupo = ano;
      return grupo +
        '<button class="aba" type="button" role="tab" id="aba-' + esc(c.id) + '" aria-controls="painel-' + esc(c.id) + '" aria-selected="false" tabindex="-1" data-cap="' + i + '">' +
        '<span class="aba__num" aria-hidden="true">' + (ROMANOS[i] || i + 1) + '</span>' +
        '<span class="aba__rotulo">' + esc(c.rotulo) + (c.atual ? '<span class="aba__agora">agora</span>' : '') + '</span>' +
        '<span class="aba__periodo">' + esc(c.periodo || '') + (ano ? '<span class="so-leitor">, ' + esc(ano) + 'º ano</span>' : '') + '</span>' +
      '</button>';
    }).join('');

    if (trilhaPontos) {
      var pontos = '';
      for (var s = 1; s <= total; s++) {
        var estado = s < atual ? 'feito' : s === atual ? 'agora' : 'futuro';
        var cap = capituloDoSemestre(s);
        var rotulo = s + 'º semestre' + (estado === 'agora' ? ' (agora)' : estado === 'futuro' ? ' (ainda por vir)' : '');
        pontos += '<li class="trilha__ponto ' + estado + '"><button type="button" ' +
          (cap === -1 ? 'disabled ' : 'data-cap="' + cap + '" ') +
          'aria-label="' + rotulo + '" title="' + rotulo + '">' + s + '</button></li>';
      }
      trilhaPontos.innerHTML = pontos;
      trilhaPontos.style.gridTemplateColumns = 'repeat(' + total + ', minmax(0, 1fr))';
      var alvoFeito = total > 1 ? (atual - 1) / (total - 1) : 0;
      requestAnimationFrame(function () { trilhaPontos.style.setProperty('--feito', String(Math.min(1, Math.max(0, alvoFeito)))); });
      var ciclos = $('.trilha__ciclos');
      if (ciclos && total !== 12) ciclos.hidden = true;
    }

    var resumo = $('#trilhaResumo');
    if (resumo) {
      var fase = total === 12 ? (atual <= 4 ? ' · ciclo básico' : atual <= 8 ? ' · ciclo clínico' : ' · internato') : '';
      resumo.textContent = 'Semestre ' + atual + ' de ' + total + fase;
    }

    var secao = $('#jornada');
    secao.addEventListener('click', function (e) {
      var gatilho = e.target.closest('[data-cap]');
      if (!gatilho || gatilho.disabled) return;
      var destino = Number(gatilho.getAttribute('data-cap'));
      var veioDaAba = gatilho.classList.contains('aba');
      escolherCapitulo(destino, { rolar: !veioDaAba, foco: false });
    });

    indiceCaps.addEventListener('keydown', function (e) {
      var passo = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      var destino = passo ? (capAtivo + passo + capitulos.length) % capitulos.length
        : e.key === 'Home' ? 0 : e.key === 'End' ? capitulos.length - 1 : null;
      if (destino === null) return;
      e.preventDefault();
      escolherCapitulo(destino, { foco: true });
    });

    var botaoAgora = $('#irParaAgora');
    if (botaoAgora) {
      var iAgora = -1;
      capitulos.forEach(function (c, i) { if (c.atual) iAgora = i; });
      if (iAgora === -1) botaoAgora.hidden = true;
      else botaoAgora.addEventListener('click', function () { escolherCapitulo(iAgora, { rolar: true }); });
    }

    escolherCapitulo(0);
  }

  /* ============================== FERRAMENTAS ============================== */
  function montarFerramentas() {
    var caixa = $('#ferramentasLista');
    var itens = D.ferramentas || [];
    if (!caixa || !itens.length) return;
    caixa.innerHTML = itens.map(function (f, i) {
      var larga = f.destaque || f.noturno;
      return '<article class="ferramenta tom-' + (f.noturno ? 'mel' : TONS[i % TONS.length]) +
        (larga ? ' ferramenta--larga' : '') + (f.noturno ? ' tema-noite' : '') + '" data-revela style="--i:' + (i % 3) + '">' +
        '<div class="ferramenta__topo">' +
          '<span class="ferramenta__icone">' + icone(f.icone || 'planner') + '</span>' +
          '<span class="ferramenta__tipo">' + esc(f.tipo || '') + '</span>' +
          '<span class="ferramenta__num" aria-hidden="true">nº ' + doisDigitos(i + 1) + '</span>' +
        '</div>' +
        '<h3><a href="' + esc(f.href) + '">' + esc(f.nome) + '</a></h3>' +
        '<p>' + esc(f.descricao || '') + '</p>' +
        '<span class="ferramenta__ir" aria-hidden="true">' + esc(f.chamada || 'Abrir') + icone('seta') + '</span>' +
        (larga ? '<svg class="ico ferramenta__fantasma" aria-hidden="true"><use href="#i-' + esc(f.icone || 'planner') + '"/></svg>' : '') +
      '</article>';
    }).join('');

    var rodape = $('#rodapeFerramentas');
    if (rodape) {
      rodape.innerHTML = itens.map(function (f) {
        return '<li><a href="' + esc(f.href) + '">' + esc(f.nome) + '</a></li>';
      }).join('');
    }
  }

  /* ============================ ÁLBUM E FOTOS ============================ */
  var janelaFoto = $('#fotoAmpliada');
  var galeria = [];
  var fotoAtual = 0;

  function mostrarFoto(i) {
    if (!galeria.length || !janelaFoto) return;
    fotoAtual = (i + galeria.length) % galeria.length;
    var f = galeria[fotoAtual];
    var img = $('#fotoAmpliadaImg');
    img.src = f.foto;
    img.alt = f.legenda || '';
    $('#fotoAmpliadaLegenda').textContent = f.legenda || '';
    var varias = galeria.length > 1;
    $('#fotoAnterior').hidden = !varias;
    $('#fotoProxima').hidden = !varias;
    abrirJanela(janelaFoto);
  }

  function montarAlbum() {
    var fotos = D.album || [];
    var secao = $('#album');
    var grade = $('#albumLista');
    if (!secao || !grade || !fotos.length) return;
    secao.hidden = false;
    $$('[data-so-com-album]').forEach(function (el) { el.hidden = false; });
    var giros = ['-2deg', '1.5deg', '-1deg', '2.2deg', '-1.6deg'];
    grade.innerHTML = fotos.map(function (f, i) {
      return '<button class="polaroide mao" type="button" data-album="' + i + '" style="--giro:' + giros[i % giros.length] + '" data-revela>' +
        '<img src="' + esc(f.foto) + '" alt="' + esc(f.legenda || 'Foto do álbum') + '" loading="lazy">' +
        '<span>' + esc(f.legenda || '') + '</span>' +
        (f.data ? '<small>' + mesAno(f.data) + '</small>' : '') +
      '</button>';
    }).join('');
  }

  document.addEventListener('click', function (e) {
    var doAlbum = e.target.closest('[data-album]');
    if (doAlbum) {
      galeria = (D.album || []).slice();
      mostrarFoto(Number(doAlbum.getAttribute('data-album')));
      return;
    }
    var avulsa = e.target.closest('[data-foto]');
    if (avulsa) {
      var grupo = $$('[data-foto]', avulsa.parentNode);
      galeria = grupo.map(function (b) { return { foto: b.getAttribute('data-foto'), legenda: b.getAttribute('data-legenda') }; });
      mostrarFoto(grupo.indexOf(avulsa));
    }
  });
  if (janelaFoto) {
    $('#fotoAnterior').addEventListener('click', function () { mostrarFoto(fotoAtual - 1); });
    $('#fotoProxima').addEventListener('click', function () { mostrarFoto(fotoAtual + 1); });
    janelaFoto.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') mostrarFoto(fotoAtual - 1);
      if (e.key === 'ArrowRight') mostrarFoto(fotoAtual + 1);
    });
  }

  /* ================================ RECADOS ================================ */
  function montarRecados() {
    var mural = $('#recadosLista');
    var itens = D.recados || [];
    if (!mural) return;
    var giros = ['-1.2deg', '1deg', '-.6deg', '1.4deg'];
    var tons = ['lav', 'mel', 'salvia', 'rosa'];
    mural.innerHTML = itens.map(function (r, i) {
      return '<article class="recado tom-' + tons[i % tons.length] + (r.autora ? ' recado--autora' : '') + '" style="--giro:' + giros[i % giros.length] + '; --i:' + (i % 4) + '" data-revela>' +
        '<p class="recado__autor">' + esc(r.autor || 'Visitante') + (r.autora ? ' <small>autora</small>' : '') + '</p>' +
        (r.titulo ? '<h3>' + esc(r.titulo) + '</h3>' : '') +
        '<p>' + esc(r.texto || '') + '</p>' +
      '</article>';
    }).join('');
  }

  // Formulário (Formspree)
  (function () {
    var form = $('#commentForm');
    var status = $('#formStatus');
    var campo = $('#commentText');
    var conta = $('#charCount');
    if (campo && conta) {
      campo.addEventListener('input', function () { conta.textContent = campo.value.length; });
    }
    if (!form || !status) return;

    var some;
    function dizer(tipo, texto) {
      status.className = tipo;
      status.textContent = texto;
      status.hidden = false;
      clearTimeout(some);
      some = setTimeout(function () { status.hidden = true; }, 9000);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var botao = form.querySelector('button[type="submit"]');
      var rotulo = botao.querySelector('span');
      var original = rotulo.textContent;
      botao.disabled = true;
      rotulo.textContent = 'Enviando...';
      status.hidden = true;

      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      }).then(function (resposta) {
        if (!resposta.ok) throw new Error('Erro ao enviar');
        dizer('success', '✅ Mensagem enviada com sucesso! Aparecerá após aprovação.');
        form.reset();
        if (conta) conta.textContent = '0';
      }).catch(function () {
        dizer('error', '❌ Erro ao enviar mensagem. Tente novamente.');
      }).then(function () {
        botao.disabled = false;
        rotulo.textContent = original;
      });
    });
  })();

  /* ================================= BUSCA ================================= */
  var janelaBusca = $('#busca');
  var campoBusca = $('#buscaInput');
  var caixaResultados = $('#buscaResultados');
  var acervo = null;
  var resultados = [];
  var selecionado = 0;

  function montarAcervo() {
    acervo = [];
    posts.forEach(function (p) {
      acervo.push({ tipo: 'História', tom: 'lav', titulo: textoPuro(p.titulo), texto: p.texto, ir: function () { abrirPost(p.id); } });
    });
    dias.forEach(function (d) {
      acervo.push({ tipo: 'Diário', tom: 'rosa', titulo: textoPuro(d.titulo), texto: dataLonga(d.data) + ' — ' + textoPuro(d.texto), ir: function () { irParaDia(d.id); } });
    });
    capitulos.forEach(function (c, i) {
      var texto = (c.texto || []).concat(textoDaGrade(c.grade)).map(textoPuro).join(' ');
      acervo.push({ tipo: 'Jornada', tom: 'mel', titulo: c.rotulo + ' — ' + textoPuro(c.titulo), texto: (c.periodo || '') + (c.ano ? ' · ' + c.ano + 'º ano' : '') + ' · ' + texto, ir: function () { escolherCapitulo(i, { rolar: true }); $('#capitulosPagina').scrollIntoView({ block: 'center' }); } });
    });
    (D.ferramentas || []).forEach(function (f) {
      acervo.push({ tipo: 'Ferramenta', tom: 'salvia', titulo: f.nome, texto: (f.tipo || '') + ' · ' + (f.descricao || ''), ir: function () { location.href = f.href; } });
    });
    [
      ['Sobre mim', 'Deixa eu me apresentar melhor', '#sobre'],
      ['Além dos livros', 'Amizades, congressos, ligas e autocuidado', '#student-life'],
      ['Recados', 'Vamos conversar? Deixe um comentário', '#comentarios']
    ].forEach(function (s) {
      acervo.push({ tipo: 'Seção', tom: '', titulo: s[0], texto: s[1], ir: function () { $(s[2]).scrollIntoView(); } });
    });
    acervo.forEach(function (item) {
      item.nTitulo = norm(item.titulo);
      item.nTexto = norm(item.texto);
    });
  }

  function destacar(original, normalizado, termo, janela) {
    var pos = normalizado.indexOf(termo);
    if (pos === -1) return esc(janela ? cortar(original, janela) : original);
    var inicio = 0;
    var fim = original.length;
    if (janela && original.length > janela) {
      inicio = Math.max(0, pos - Math.floor(janela / 3));
      fim = Math.min(original.length, inicio + janela);
    }
    return (inicio > 0 ? '…' : '') +
      esc(original.slice(inicio, pos)) +
      '<mark>' + esc(original.slice(pos, pos + termo.length)) + '</mark>' +
      esc(original.slice(pos + termo.length, fim)) +
      (fim < original.length ? '…' : '');
  }

  function marcarSelecionado(rolar) {
    $$('.resultado', caixaResultados).forEach(function (el, i) {
      var ativo = i === selecionado;
      el.setAttribute('aria-selected', String(ativo));
      if (ativo && rolar) el.scrollIntoView({ block: 'nearest' });
    });
  }

  function renderBusca() {
    if (!acervo) montarAcervo();
    var termo = norm(campoBusca.value.trim());
    var html = '';

    if (!termo) {
      resultados = acervo.filter(function (item) { return item.tipo === 'História'; }).slice(0, 3)
        .concat(acervo.filter(function (item) { return item.tipo === 'Ferramenta'; }).slice(0, 3));
      html = '<p class="busca__grupo">Para começar</p>';
    } else {
      resultados = acervo.map(function (item) {
        var noTitulo = item.nTitulo.indexOf(termo) !== -1;
        var noTexto = item.nTexto.indexOf(termo) !== -1;
        return noTitulo || noTexto ? { item: item, peso: noTitulo ? 0 : 1 } : null;
      }).filter(Boolean).sort(function (a, b) { return a.peso - b.peso; }).map(function (r) { return r.item; }).slice(0, 12);
      if (!resultados.length) {
        caixaResultados.innerHTML = '<div class="busca__nada"><span class="mao">hmm, nada…</span>Não achei “' + esc(campoBusca.value.trim()) + '” por aqui. Tenta outra palavra?</div>';
        return;
      }
    }

    selecionado = 0;
    html += resultados.map(function (item, i) {
      return '<button class="resultado' + (item.tom ? ' tom-' + item.tom : '') + '" type="button" role="option" data-resultado="' + i + '" aria-selected="' + (i === 0) + '">' +
        '<span class="resultado__tipo">' + item.tipo + '</span>' +
        '<span class="resultado__titulo">' + destacar(item.titulo, item.nTitulo, termo) + '</span>' +
        '<span class="resultado__trecho">' + destacar(item.texto, item.nTexto, termo, 110) + '</span>' +
      '</button>';
    }).join('');
    caixaResultados.innerHTML = html;
  }

  function abrirBusca() {
    if (!janelaBusca) return;
    if (leitor && leitor.open) return;
    $$('dialog[open]').forEach(fecharJanela);
    campoBusca.value = '';
    renderBusca();
    abrirJanela(janelaBusca);
    campoBusca.focus();
  }

  function usarResultado(i) {
    var item = resultados[i];
    if (!item) return;
    fecharJanela(janelaBusca);
    // espera a janela fechar para a página poder rolar até o destino
    setTimeout(item.ir, 30);
  }

  if (janelaBusca) {
    $('#abrirBusca').addEventListener('click', abrirBusca);
    campoBusca.addEventListener('input', renderBusca);
    campoBusca.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!resultados.length) return;
        selecionado = (selecionado + (e.key === 'ArrowDown' ? 1 : -1) + resultados.length) % resultados.length;
        marcarSelecionado(true);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        usarResultado(selecionado);
      }
    });
    caixaResultados.addEventListener('click', function (e) {
      var el = e.target.closest('[data-resultado]');
      if (el) usarResultado(Number(el.getAttribute('data-resultado')));
    });
    caixaResultados.addEventListener('mousemove', function (e) {
      var el = e.target.closest('[data-resultado]');
      if (!el) return;
      var i = Number(el.getAttribute('data-resultado'));
      if (i !== selecionado) { selecionado = i; marcarSelecionado(false); }
    });
  }

  document.addEventListener('keydown', function (e) {
    var digitando = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) || document.activeElement.isContentEditable;
    if ((e.key === '/' && !digitando && !e.ctrlKey && !e.metaKey) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
      if (document.querySelector('dialog[open]') && !(janelaBusca && janelaBusca.open)) return;
      e.preventDefault();
      abrirBusca();
    }
  });

  /* ============================ SUMÁRIO (menu) ============================ */
  var sumario = $('#sumario');
  var botaoSumario = $('#abrirSumario');
  if (sumario && botaoSumario) {
    botaoSumario.addEventListener('click', function () { abrirJanela(sumario); });
    sumario.addEventListener('click', function (e) {
      var link = e.target.closest('a[href^="#"]');
      if (!link) return;
      e.preventDefault();
      var destino = link.getAttribute('href');
      fecharJanela(sumario);
      setTimeout(function () {
        var alvo = $(destino);
        if (alvo) alvo.scrollIntoView();
        history.replaceState(history.state, '', destino);
      }, 30);
    });
  }

  // botões "fechar" e clique fora (nas janelas que não ocupam a tela toda)
  document.addEventListener('click', function (e) {
    var fechar = e.target.closest('[data-fechar]');
    if (fechar) { fecharJanela(fechar.closest('dialog')); return; }
    if (e.target === janelaBusca || e.target === janelaFoto) fecharJanela(e.target);
  });

  /* ======================== ROLAGEM: topo, progresso ======================== */
  var topo = $('#topo');
  var barra = $('#readingProgress');
  var subir = $('#voltarTopo');
  var esperando = false;

  function aoRolar() {
    esperando = false;
    var y = window.pageYOffset || raiz.scrollTop;
    var maximo = raiz.scrollHeight - window.innerHeight;
    if (topo) topo.classList.toggle('rolou', y > 8);
    if (barra) barra.style.transform = 'scaleX(' + (maximo > 0 ? Math.min(1, y / maximo) : 0) + ')';
    if (subir) subir.classList.toggle('visivel', y > 700);
  }
  window.addEventListener('scroll', function () {
    if (esperando) return;
    esperando = true;
    requestAnimationFrame(aoRolar);
  }, { passive: true });
  window.addEventListener('resize', aoRolar);
  if (subir) {
    subir.addEventListener('click', function () { window.scrollTo({ top: 0 }); });
  }

  /* =================== revelações e seção ativa no menu =================== */
  var observadorRevela = null;
  if ('IntersectionObserver' in window && !movimentoReduzido) {
    observadorRevela = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) return;
        entrada.target.classList.add('visivel');
        observadorRevela.unobserve(entrada.target);
      });
    }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  }
  function observarRevelacoes(base) {
    $$('[data-revela]:not(.visivel)', base).forEach(function (el) {
      if (observadorRevela) observadorRevela.observe(el);
      else el.classList.add('visivel');
    });
  }

  function montarEspiaoDoMenu() {
    if (!('IntersectionObserver' in window)) return;
    var links = $$('.nav a[data-secao]');
    var espiao = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) return;
        links.forEach(function (a) {
          if (a.getAttribute('data-secao') === entrada.target.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) {
      var secao = document.getElementById(a.getAttribute('data-secao'));
      if (secao) espiao.observe(secao);
    });
    var capa = $('#inicio');
    if (capa) {
      new IntersectionObserver(function (entradas) {
        if (entradas[0].isIntersecting) links.forEach(function (a) { a.removeAttribute('aria-current'); });
      }, { rootMargin: '-45% 0px -50% 0px' }).observe(capa);
    }
  }

  /* ================================ partida ================================ */
  var ano = $('#year');
  if (ano) ano.textContent = new Date().getFullYear();

  montarFiltros();
  renderHistorias();
  renderDiario();
  montarJornada();
  montarFerramentas();
  montarAlbum();
  montarRecados();
  observarRevelacoes(document);
  montarEspiaoDoMenu();
  aoRolar();
  sincronizarComEndereco();

  // links antigos (#modulo, #ferramentas, #comentário) continuam funcionando
  if (hashAtual() === 'comentário') {
    var recados = $('#comentarios');
    if (recados) recados.scrollIntoView();
  }
})();
