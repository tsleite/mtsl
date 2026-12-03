/* mtsl — comportamento do site. Sem bibliotecas e sem chamadas a outros endereços. */
(() => {
  'use strict';
  const cfg = window.MTSL_SITE || {};
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const quiet = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Só aceita endereços https: o que estiver errado no config.js vira "em breve".
  const https = (u) => {
    try { const x = new URL(String(u || ''), location.href); return x.protocol === 'https:' ? x.href : ''; } catch { return ''; }
  };

  /* Versão, contato e código-fonte */
  if (cfg.versao) $$('[data-versao]').forEach((el) => { el.textContent = cfg.versao; });
  if (cfg.contato) {
    $$('[data-contato]').forEach((el) => {
      el.textContent = cfg.contato;
      if (el.tagName === 'A') el.href = `mailto:${cfg.contato}`;
    });
  }
  // Pedido da versão completa: o mesmo contato, com o assunto já preenchido.
  if (cfg.contato) {
    const assunto = encodeURIComponent(cfg.licenca || 'Licença do mtsl');
    $$('[data-pedir]').forEach((el) => { el.href = `mailto:${cfg.contato}?subject=${assunto}`; });
  }
  const fonte = https(cfg.codigoFonte);
  $$('[data-fonte]').forEach((el) => {
    if (!fonte) return;
    const a = $('a', el) || el;
    a.href = fonte;
    el.hidden = false;
  });

  /* Downloads */
  let prontos = 0;
  $$('[data-pacote]').forEach((card) => {
    const p = cfg[card.dataset.pacote] || {};
    const url = https(p.url);
    const btn = $('[data-baixar]', card);
    const set = (sel, text) => { const el = $(sel, card); if (el && text) el.textContent = text; };
    set('[data-arquivo]', p.arquivo);
    set('[data-tamanho]', p.tamanho ? `, ${p.tamanho}` : '');
    const sha = String(p.sha256 || '').toLowerCase();
    const hash = $('.hash', card);
    if (/^[0-9a-f]{64}$/.test(sha) && url) { set('[data-sha]', sha); hash.hidden = false; } else if (hash) hash.hidden = true;
    if (url) {
      btn.href = url;
      btn.removeAttribute('aria-disabled');
      btn.removeAttribute('tabindex');
      $('[data-rotulo]', btn).textContent = btn.dataset.rotulo;
      prontos++;
    }
  });
  const nota = $('[data-em-breve]');
  if (nota) nota.hidden = prontos > 0;
  const conferir = $('[data-conferir]');
  if (conferir) conferir.hidden = prontos === 0;
  const cmd = $('[data-comando]');
  if (cmd && cfg.instalador && cfg.instalador.arquivo) cmd.textContent = `Get-FileHash .\\${cfg.instalador.arquivo}`;

  /* Copiar (SHA-256 e comando) */
  async function copiar(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch { /* segue para o modo antigo */ }
    try {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.className = 'skip';
      document.body.append(ta); ta.select();
      const ok = document.execCommand('copy'); ta.remove();
      return ok;
    } catch { return false; }
  }
  document.addEventListener('click', async (ev) => {
    const b = ev.target.closest('[data-copiar]');
    if (!b) return;
    const alvo = $(b.dataset.copiar, b.closest('[data-pacote], .verify') || document);
    if (!alvo) return;
    const antes = b.textContent;
    b.textContent = (await copiar(alvo.textContent.trim())) ? 'Copiado' : 'Selecione e copie';
    setTimeout(() => { b.textContent = antes; }, 1800);
  });
  document.addEventListener('click', (ev) => {
    const a = ev.target.closest('a[aria-disabled="true"]');
    if (a) ev.preventDefault();
  });

  /* Troca de imagem com transição curta (abas da janela e temas) */
  function trocar(img, src, alt) {
    if (img.getAttribute('src') === src) return;
    const pre = new Image();
    const aplicar = () => { img.src = src; if (alt) img.alt = alt; img.classList.remove('out'); };
    if (!quiet) img.classList.add('out');
    pre.src = src;
    (pre.decode ? pre.decode() : Promise.reject()).then(aplicar, () => { pre.complete ? aplicar() : (pre.onload = pre.onerror = aplicar); });
  }

  /* Janela da abertura: abas de verdade */
  const abas = $$('.win-tabs [role="tab"]');
  const tela = $('#tela img');
  const legenda = $('.win-cap');
  function escolher(aba, focar, semRolarPagina) {
    abas.forEach((t) => { const on = t === aba; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
    $('#tela').setAttribute('aria-labelledby', aba.id);
    trocar(tela, aba.dataset.img, aba.dataset.alt);
    legenda.textContent = '';
    const b = document.createElement('b'); b.textContent = aba.dataset.titulo;
    legenda.append(b, ` ${aba.dataset.legenda}`);
    if (focar) aba.focus();
    if (semRolarPagina) {
      // Só a faixa de abas anda: a página fica onde o visitante está.
      const faixa = aba.parentElement;
      faixa.scrollTo({ left: Math.max(0, aba.offsetLeft - (faixa.clientWidth - aba.offsetWidth) / 2), behavior: quiet ? 'auto' : 'smooth' });
    } else aba.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  abas.forEach((aba, i) => {
    aba.addEventListener('click', () => escolher(aba, false));
    aba.addEventListener('keydown', (ev) => {
      const para = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: abas.length - 1 }[ev.key];
      if (para === undefined) return;
      ev.preventDefault();
      escolher(abas[(para + abas.length) % abas.length], true);
    });
  });

  /* Busca da abertura: uma demonstração da busca do programa, que troca a tela da janela */
  const campo = $('#busca-demo');
  const pop = $('#busca-pop');
  const lista = $('#busca-lista');
  if (campo && pop && lista && abas.length) {
    const ITENS = [
      { n: 'Senhas', s: 'cofres, 2 fatores e monitor de segurança', t: 'Ação', aba: 'aba-senhas', k: 'senha cofre login password totp' },
      { n: 'Buscar senha', s: 'Ctrl+Shift+Espaço', t: 'Ação', aba: 'aba-senhas', k: 'senha rapida' },
      { n: 'Organização e acessos', s: 'quem acessa o quê', t: 'Ação', aba: 'aba-equipe', k: 'equipe perfil perfis pessoas time permissao' },
      { n: 'Auditoria', s: 'quem fez o quê', t: 'Ação', aba: 'aba-auditoria', k: 'registro log historico' },
      { n: 'Multi-exec', s: 'o mesmo comando em todas as abas', t: 'Ação', aba: 'aba-multi', k: 'multiexec dividir varios servidores' },
      { n: 'zbx-prod-01', s: 'admin@zbx-prod-01', t: 'SSH', aba: 'aba-terminal', k: 'zabbix terminal producao' },
      { n: 'zbx-proxy-sp', s: 'admin@zbx-proxy-sp', t: 'SSH', aba: 'aba-terminal', k: 'zabbix proxy terminal' },
      { n: 'grafana-01', s: 'admin@grafana-01', t: 'SSH', aba: 'aba-terminal', k: 'terminal monitoramento' },
      { n: 'web-01', s: 'deploy@web-01', t: 'SSH', aba: 'aba-terminal', k: 'terminal nginx' },
      { n: 'erp (PostgreSQL)', s: 'IDE de banco de dados', t: 'Banco', aba: 'aba-banco', k: 'banco dados sql postgres dba' },
      { n: 'loja (MySQL)', s: 'IDE de banco de dados', t: 'Banco', aba: 'aba-banco', k: 'banco dados sql mariadb dba' },
      { n: 'Arquivos do servidor', s: 'SFTP ao lado do terminal', t: 'Ação', aba: 'aba-arquivos', k: 'arquivo sftp ftp enviar baixar pasta' },
      { n: 'backups-s3', s: 'armazenamento S3', t: 'S3', aba: 'aba-arquivos', k: 'arquivos backup nuvem' },
      { n: 'nginx.conf', s: 'abrir no editor de código', t: 'Editor', aba: 'aba-editor', k: 'editor codigo arquivo conf' },
      { n: 'Cliente de API', s: 'Ctrl+Shift+A', t: 'Ação', aba: 'aba-apis', k: 'apis rest http postman curl requisicao' },
      { n: 'Tela inicial', s: 'favoritas e recentes', t: 'Ação', aba: 'aba-inicio', k: 'inicio home' },
    ];
    const SUGESTOES = [0, 2, 4, 5, 9, 14];
    const semAcento = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    const indice = ITENS.map((it) => ({ n: semAcento(it.n), tudo: semAcento(`${it.n} ${it.s} ${it.t} ${it.k}`) }));
    const emOrdem = (q, s) => { let i = 0; for (const c of s) if (c === q[i]) i++; return i === q.length; };
    let achados = [];
    let ativo = -1;
    let tocou = false;
    let demo = false;

    function buscar(texto) {
      const q = semAcento(texto.trim());
      if (!q) return SUGESTOES.map((i) => ({ i, de: -1, q }));
      const r = [];
      indice.forEach((x, i) => {
        const de = x.n.indexOf(q);
        const pts = de === 0 ? 4 : de > 0 ? 3 : x.tudo.includes(q) ? 2 : (q.length > 3 && emOrdem(q, x.n)) ? 1 : 0;
        if (pts) r.push({ i, de, q, pts });
      });
      return r.sort((a, b) => b.pts - a.pts || a.i - b.i).slice(0, 6);
    }
    function marcarAtivo(n) {
      ativo = n;
      $$('[role="option"]', lista).forEach((li, i) => li.setAttribute('aria-selected', String(i === n)));
      if (n >= 0 && achados[n]) campo.setAttribute('aria-activedescendant', `busca-op-${n}`); else campo.removeAttribute('aria-activedescendant');
    }
    function desenhar() {
      achados = buscar(campo.value);
      lista.textContent = '';
      if (!achados.length) {
        const li = document.createElement('li');
        li.className = 'finder-none';
        li.textContent = 'Nada com esse nome nesta demonstração. Tente senha, banco ou zbx.';
        lista.append(li);
        marcarAtivo(-1);
        return;
      }
      achados.forEach((a, n) => {
        const it = ITENS[a.i];
        const li = document.createElement('li');
        li.id = `busca-op-${n}`;
        li.setAttribute('role', 'option');
        li.dataset.n = String(n);
        const icone = $('svg', document.getElementById(it.aba));
        const meio = document.createElement('span'); meio.className = 'fl-main';
        const nome = document.createElement('span'); nome.className = 'fl-name';
        if (a.de >= 0) {
          const m = document.createElement('mark');
          m.textContent = it.n.slice(a.de, a.de + a.q.length);
          nome.append(it.n.slice(0, a.de), m, it.n.slice(a.de + a.q.length));
        } else nome.textContent = it.n;
        const sub = document.createElement('span'); sub.className = 'fl-sub'; sub.textContent = it.s;
        meio.append(nome, sub);
        const tipo = document.createElement('span'); tipo.className = 'fl-type'; tipo.textContent = it.t;
        if (icone) li.append(icone.cloneNode(true));
        li.append(meio, tipo);
        lista.append(li);
      });
      marcarAtivo(0);
    }
    function abrirPop() { pop.hidden = false; campo.setAttribute('aria-expanded', 'true'); }
    function fecharPop() { pop.hidden = true; campo.setAttribute('aria-expanded', 'false'); campo.removeAttribute('aria-activedescendant'); }
    function abrirItem(n) {
      const a = achados[n];
      if (!a) return;
      const it = ITENS[a.i];
      escolher(document.getElementById(it.aba), false, true);
      campo.value = it.n;
      fecharPop();
    }
    function pararDemo() {
      if (!demo) return;
      demo = false;
      campo.value = '';
      fecharPop();
      legenda.setAttribute('aria-live', 'polite');
    }
    function usar() { tocou = true; pararDemo(); }

    campo.addEventListener('focus', () => { usar(); desenhar(); abrirPop(); });
    campo.addEventListener('input', () => { usar(); desenhar(); abrirPop(); });
    campo.addEventListener('blur', () => setTimeout(() => { if (document.activeElement !== campo) fecharPop(); }, 120));
    campo.addEventListener('keydown', (ev) => {
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
        ev.preventDefault();
        if (pop.hidden) { desenhar(); abrirPop(); return; }
        if (achados.length) marcarAtivo((ativo + (ev.key === 'ArrowDown' ? 1 : -1) + achados.length) % achados.length);
      } else if (ev.key === 'Enter') {
        ev.preventDefault();
        if (pop.hidden) { desenhar(); abrirPop(); } else abrirItem(Math.max(ativo, 0));
      } else if (ev.key === 'Escape') {
        if (!pop.hidden) fecharPop(); else campo.value = '';
      }
    });
    lista.addEventListener('mousedown', (ev) => ev.preventDefault());
    lista.addEventListener('mousemove', (ev) => { const li = ev.target.closest('[role="option"]'); if (li && Number(li.dataset.n) !== ativo) marcarAtivo(Number(li.dataset.n)); });
    lista.addEventListener('click', (ev) => { const li = ev.target.closest('[role="option"]'); if (li) abrirItem(Number(li.dataset.n)); });
    $('.finder-field').addEventListener('click', () => campo.focus());
    $('.win-tabs').addEventListener('pointerdown', usar);

    // Uma vez, na chegada: o campo digita sozinho e a janela responde. Qualquer toque do visitante encerra.
    const pausa = (ms) => new Promise((ok) => setTimeout(ok, ms));
    async function demonstrar() {
      demo = true;
      legenda.setAttribute('aria-live', 'off');
      for (const palavra of ['multi', 'equipe', 'senha']) {
        await pausa(1100);
        for (let i = 1; i <= palavra.length; i++) {
          if (!demo) return;
          campo.value = palavra.slice(0, i);
          desenhar(); abrirPop();
          await pausa(110);
        }
        await pausa(750);
        if (!demo) return;
        abrirItem(0);
        await pausa(1700);
        if (!demo) return;
        campo.value = '';
      }
      demo = false;
      legenda.setAttribute('aria-live', 'polite');
      campo.placeholder = 'Sua vez: digite banco, arquivos, zbx…';
    }
    if (!quiet && 'IntersectionObserver' in window) {
      const janela = $('.window');
      let iniciou = false;
      const ver = new IntersectionObserver((es) => {
        const visivel = es.some((e) => e.isIntersecting);
        if (visivel && !iniciou && !tocou && document.visibilityState === 'visible') { iniciou = true; demonstrar(); }
        else if (!visivel && demo) pararDemo();
      }, { threshold: 0.45 });
      ver.observe(janela);
    }
  }

  /* As fitas riscam os programas quando a lista entra na tela */
  const fitas = $('.tapes');
  if (fitas && !quiet && 'IntersectionObserver' in window) {
    fitas.classList.add('armar');
    const olho = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { fitas.classList.add('on'); olho.disconnect(); }
    }, { rootMargin: '0px 0px -18% 0px' });
    olho.observe(fitas);
  }

  /* Temas */
  const temas = $$('.swatches [data-img]');
  const temaImg = $('.theme-shot img');
  temas.forEach((b) => b.addEventListener('click', () => {
    temas.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    trocar(temaImg, b.dataset.img, b.dataset.alt);
  }));

  // Deixa as outras telas prontas quando o navegador estiver à toa.
  const ocioso = window.requestIdleCallback || ((fn) => setTimeout(fn, 1500));
  window.addEventListener('load', () => ocioso(() => {
    [...abas, ...temas].forEach((b) => { const im = new Image(); im.src = b.dataset.img; });
  }));

  /* Ampliar imagem */
  const dlg = $('#ampliar');
  if (dlg && typeof dlg.showModal === 'function') {
    const grande = $('img', dlg);
    document.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-zoom]');
      if (!b) return;
      const img = $('img', b);
      grande.src = img.currentSrc || img.src;
      grande.alt = img.alt;
      dlg.classList.remove('real');
      dlg.showModal();
    });
    grande.addEventListener('click', () => dlg.classList.toggle('real'));
    dlg.addEventListener('click', (ev) => { if (ev.target === dlg) dlg.close(); });
    $('.close', dlg).addEventListener('click', () => dlg.close());
  } else {
    $$('[data-zoom]').forEach((b) => { b.disabled = true; });
  }

  /* Aba do topo acompanha a seção visível */
  const links = $$('.strip a');
  const porId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  const strip = $('.strip');
  function marcar(id) {
    links.forEach((a) => {
      const on = a === porId.get(id);
      if (on) {
        a.setAttribute('aria-current', 'true');
        const alvo = a.offsetLeft - (strip.clientWidth - a.offsetWidth) / 2;
        strip.scrollTo({ left: Math.max(0, alvo), behavior: quiet ? 'auto' : 'smooth' });
      } else a.removeAttribute('aria-current');
    });
  }
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) marcar(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach((s) => io.observe(s));
  }
})();
