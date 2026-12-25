(() => {
  const read = id => { try { return JSON.parse(document.getElementById(id).textContent || '{}') || {}; } catch (e) { return {}; } };
  const clone = o => JSON.parse(JSON.stringify(o));
  const baked = read('meadow-data');
  const KEY = 'meadow:' + location.pathname;
  let draft = null;
  try { draft = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { draft = null; }
  const state = draft && draft.v === 1 && draft.s ? draft.s : clone(baked);
  ['scene', 'el', 'theme', 'site'].forEach(k => { state[k] = state[k] || {}; });
  // pictures and videos live beside the state: baked ones come with the file, a draft's come back from IndexedDB
  state.media = Object.assign({}, baked.media || {}, state.media || {});

  const FONTS = {
    serif: '"Iowan Old Style","Palatino Linotype","Book Antiqua",Palatino,"Hoefler Text",Georgia,serif',
    instrument: '"Instrument Serif",ui-serif,Georgia,serif',
    sans: '-apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI",Inter,Roboto,"Helvetica Neue",Arial,sans-serif',
    inter: '"Inter Tight",ui-sans-serif,system-ui,-apple-system,"Helvetica Neue",Arial,sans-serif',
    geist: '"Geist","Inter Tight",ui-sans-serif,system-ui,sans-serif',
    mono: '"JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,monospace'
  };
  const THEME_VARS = {ink: '--ink', glass: '--glass-c', btn: '--btn-bg', btnInk: '--btn-ink'};
  function applyTheme() {
    const t = state.theme, r = document.documentElement.style;
    Object.entries(THEME_VARS).forEach(([k, v]) => t[k] ? r.setProperty(v, t[k]) : r.removeProperty(v));
    t.scrim != null ? r.setProperty('--scrim', String(t.scrim)) : r.removeProperty('--scrim');
    t.serif ? r.setProperty('--serif', FONTS[t.serif]) : r.removeProperty('--serif');
    t.sans ? r.setProperty('--sans', FONTS[t.sans]) : r.removeProperty('--sans');
  }
  const media = id => (id && state.media[id]) || null;
  const SITE0 = {title: document.title, desc: (document.querySelector('meta[name="description"]') || {}).content || ''};
  function applySite() {
    const s = state.site;
    document.title = s.title || SITE0.title;
    const md = document.querySelector('meta[name="description"]'); if (md) md.content = s.desc || SITE0.desc;
    let ic = document.querySelector('link[rel="icon"]');
    const fav = media(s.favicon);
    if (fav) { if (!ic) { ic = document.createElement('link'); ic.rel = 'icon'; document.head.appendChild(ic); } ic.href = fav; ic.dataset.meadow = '1'; }
    else if (ic && ic.dataset.meadow) ic.remove();
  }
  applyTheme(); applySite();

  // IndexedDB keeps the pictures and videos of a draft, which are too big for localStorage
  let dbp = null;
  const db = () => dbp || (dbp = new Promise((res, rej) => { const r = indexedDB.open('meadow', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }));
  const idb = {
    run: async (mode, fn) => { const d = await db(); return new Promise((res, rej) => { const tx = d.transaction('kv', mode); const req = fn(tx.objectStore('kv')); tx.oncomplete = () => res(req && req.result); tx.onerror = () => rej(tx.error); }); },
    get(k) { return this.run('readonly', st => st.get(k)).catch(() => null); },
    set(k, v) { return this.run('readwrite', st => st.put(v, k)).catch(() => null); },
    del(k) { return this.run('readwrite', st => st.delete(k)).catch(() => null); }
  };
  const MEDIA_KEY = KEY + ':media';
  let savedSig = '';
  const ready = draft ? idb.get(MEDIA_KEY).then(m => { if (m) { Object.assign(state.media, m); savedSig = Object.keys(m).sort().join(','); } return !!m; }) : Promise.resolve(false);

  // what stands in the meadow: our van, or the visitor's own video or picture
  function subjectSpec() {
    const s = state.subject, url = s && media(s.src);
    if (!url) return null;
    return {kind: s.kind === 'image' ? 'image' : 'video', url, key: s.key || 'green', height: s.height || 3};
  }

  // the 3D scene reads these when it starts
  window.MEADOW_CONFIG = Object.assign({}, state.scene);
  window.MEADOW_SUBJECT = ready.then(subjectSpec);

  window.MEADOW = {
    baked, state, KEY, FONTS, clone, applyTheme, applySite, media, idb, ready, SITE0, subjectSpec,
    save() {
      const {media: m, ...rest} = state;
      try { localStorage.setItem(KEY, JSON.stringify({v: 1, s: rest})); } catch (e) {}
      // a video can be megabytes: write the media store only when what it holds changed
      const own = {}; Object.keys(m || {}).forEach(k => { if (!(baked.media && baked.media[k])) own[k] = m[k]; });
      const sig = Object.keys(own).sort().join(',');
      if (sig !== savedSig) { savedSig = sig; idb.set(MEDIA_KEY, own); }
    },
    forget() { try { localStorage.removeItem(KEY); } catch (e) {} idb.del(MEDIA_KEY); savedSig = ''; }
  };
})();

(() => {
  const M = window.MEADOW, S = M.state;
  // every icon the panel offers: 24 x 24, drawn with a 1.7 stroke in the text colour
  const ICONS = {
    leaf: '<path d="M5 19c9 0 14-5 14-14-9 0-14 5-14 14z"/><path d="M5 19L14 10"/>',
    sprout: '<path d="M12 21v-9"/><path d="M12 12c0-4-3-6-7-6 0 4 3 6 7 6z"/><path d="M12 10c0-3.5 2.5-6 6.5-6 0 3.5-2.5 6-6.5 6z"/>',
    tree: '<path d="M12 21v-5"/><path d="M12 3c3.5 0 6 2.6 6 5.6 0 1-.3 1.9-.8 2.6A3.6 3.6 0 0 1 15 17H9a3.6 3.6 0 0 1-2.2-5.8A4.8 4.8 0 0 1 6 8.6C6 5.6 8.5 3 12 3z"/>',
    flower: '<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8c0-2 .9-3.3 2-3.3s2 1.3 2 3.3-1.8 2.2-4 2.2M12 11.2c0 2-.9 3.3-2 3.3s-2-1.3-2-3.3 1.8-2.2 4-2.2M9.8 9c-2 0-3.3-.9-3.3-2s1.3-2 3.3-2 2.2 1.8 2.2 4M14.2 9c2 0 3.3.9 3.3 2s-1.3 2-3.3 2-2.2-1.8-2.2-4"/><path d="M12 13v8M12 18c-2 0-3.5-1-4-3"/>',
    dandelion: '<path d="M12 21V11"/><circle cx="12" cy="8" r="1"/><path d="M12 8V3.5M12 8l3.2-3.2M12 8h4.5M12 8l3.2 3.2M12 8l-3.2 3.2M12 8H7.5M12 8L8.8 4.8"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z"/>',
    wind: '<path d="M3 8h11a3 3 0 1 0-3-3"/><path d="M3 12h15a3 3 0 1 1-3 3"/><path d="M3 16h7"/>',
    cloud: '<path d="M7 18h10a4 4 0 0 0 .5-8 5.5 5.5 0 0 0-10.6 1.5A3.3 3.3 0 0 0 7 18z"/>',
    drop: '<path d="M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5z"/>',
    mountain: '<path d="M3 19l6.5-11 4 6.5 2.5-4L21 19z"/>',
    bird: '<path d="M3 9c2.5 0 4.5 1.2 6 3.5 1.5-4 4.5-6.5 9-6.5l2 2-2.5 1c-1 5-4.5 8-9.5 8H5l2-3c-2 0-3.3-1.7-4-5z"/>',
    feather: '<path d="M20 4C12 4 6 9 6 16v4"/><path d="M6 16c5 0 10-3 12-9"/><path d="M10 12h5"/>',
    van: '<path d="M3 16V8.5A2.5 2.5 0 0 1 5.5 6H15l4 4.5V16z"/><path d="M3 11h17M8 6v5"/><circle cx="7.5" cy="16.5" r="1.8"/><circle cx="16.5" cy="16.5" r="1.8"/>',
    music: '<path d="M9 18V5.5l11-2V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.6 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
    compass: '<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    pin: '<path d="M12 21s6.5-6 6.5-11a6.5 6.5 0 0 0-13 0c0 5 6.5 11 6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    home: '<path d="M4 11l8-6.5 8 6.5"/><path d="M6 9.5V20h12V9.5"/>',
    arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
    'arrow-up': '<path d="M7 17L17 7M9 7h8v8"/>',
    play: '<path d="M8 5l11 7-11 7z"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>'
  };
  // texts that are words of the page; boxes that hold them; icons
  const BOXES = [
    ['header', 'bHeader', 'Top bar · Bar'], ['#notesBtn', 'bNotesBtn', 'Top bar · Notes button', true], ['#musicBtn', 'bMusicBtn', 'Top bar · Music button', true],
    ['#soundBtn', 'bSoundBtn', 'Top bar · Sound button', true], ['.hero', 'bHero', 'Hero · Block'], ['#sitBtn', 'bSit', 'Hero · Main button', true],
    ['#gustBtn', 'bGust', 'Hero · Second button', true], ['#hint', 'bHint', 'Hints · Row', true], ['#dial', 'bDial', 'Light dial · Card', true],
    ['#notes', 'bNotes', 'Field notes · Card'], ['#stayBtn', 'bStay', 'Sitting · Stay button', true], ['#upBtn2', 'bUp2', 'Sitting · Stand up button', true],
    ['#upBtn', 'bUp', 'Sitting · Stand up (top)', true]
  ];
  const ICON_EL = [['.brand svg.logo', 'iLogo', 'Top bar · Logo'], ['#sitBtn svg.arrow', 'iArrow', 'Hero · Button arrow']];
  const PROPS = ['font-family', 'font-size', 'font-weight', 'font-style', 'letter-spacing', 'color', 'background', 'border-radius', 'translate', 'display', 'width', 'height', 'opacity'];

  const items = {};
  function register(el, id, kind, label) {
    const props = {}; PROPS.forEach(p => { props[p] = el.style.getPropertyValue(p); });
    const orig = {text: kind === 'text' ? el.textContent : null, props};
    if (kind === 'icon') { orig.html = el.innerHTML; orig.attrs = {}; ['viewBox', 'fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'width', 'height'].forEach(a => { orig.attrs[a] = el.getAttribute(a); }); }
    const [section, name] = label.includes(' · ') ? label.split(' · ') : ['Page', label];
    items[id] = {id, el, kind, label, name, section, orig};
    if (kind === 'icon') items[id].size = Math.round(el.getBoundingClientRect().width) || +el.getAttribute('width') || 16;
    el.dataset[kind === 'text' ? 'eid' : kind === 'box' ? 'bid' : 'mid'] = id;
  }
  document.querySelectorAll('#page [data-edit]').forEach(el => register(el, el.dataset.edit, 'text', el.dataset.label || 'Text'));
  BOXES.forEach(([sel, id, label, hideable]) => { const el = document.querySelector(sel); if (el) { register(el, id, 'box', label); items[id].hideable = !!hideable; } });
  ICON_EL.forEach(([sel, id, label]) => { const el = document.querySelector(sel); if (el) register(el, id, 'icon', label); });

  const put = (it, prop, val) => {
    const v = val != null && val !== '' ? String(val) : (it.orig.props[prop] || '');
    v ? it.el.style.setProperty(prop, v) : it.el.style.removeProperty(prop);
  };
  const media = M.media;
  function applyIcon(it, e) {
    const el = it.el, src = media(e.src), lib = e.lib && ICONS[e.lib];
    if (lib) { el.innerHTML = lib; el.setAttribute('viewBox', '0 0 24 24'); el.setAttribute('fill', 'none'); el.setAttribute('stroke', 'currentColor'); el.setAttribute('stroke-width', '1.7'); el.setAttribute('stroke-linecap', 'round'); el.setAttribute('stroke-linejoin', 'round'); }
    else { el.innerHTML = it.orig.html; Object.entries(it.orig.attrs).forEach(([a, v]) => v == null ? el.removeAttribute(a) : el.setAttribute(a, v)); }
    let ov = el.nextElementSibling && el.nextElementSibling.classList.contains('ic-up') ? el.nextElementSibling : null;
    const sz = e.isize || it.size || 16;
    if (src) {
      if (!ov) { ov = document.createElement('span'); ov.className = 'ic-up'; el.after(ov); }
      ov.style.width = ov.style.height = sz + 'px';
      if (e.tint === false) { ov.style.background = `url("${src}") center/contain no-repeat`; ov.style.webkitMask = ov.style.mask = ''; }
      else { ov.style.background = e.color || 'currentColor'; ov.style.webkitMask = ov.style.mask = `url("${src}") center/contain no-repeat`; }
      ov.style.translate = e.x || e.y ? `${e.x || 0}px ${e.y || 0}px` : '';
      ov.style.display = e.hide ? 'none' : '';
      el.style.display = 'none';
      return;
    }
    if (ov) ov.remove();
    put(it, 'display', e.hide ? 'none' : null);
    put(it, 'width', e.isize ? e.isize + 'px' : null);
    put(it, 'height', e.isize ? e.isize + 'px' : null);
  }
  const fillOf = e => !e.fill ? null : (e.fillA == null || e.fillA >= 1 ? e.fill : `color-mix(in srgb, ${e.fill} ${Math.round(e.fillA * 100)}%, transparent)`);
  function applyItem(id) {
    const it = items[id]; if (!it) return;
    const e = S.el[id] || {};
    if (it.kind === 'icon') {
      applyIcon(it, e);
      put(it, 'color', e.color || null);
      put(it, 'translate', e.x || e.y ? `${e.x || 0}px ${e.y || 0}px` : null);
      return;
    }
    put(it, 'font-family', e.font ? M.FONTS[e.font] : null);
    put(it, 'font-size', e.size ? e.size + 'px' : null);
    put(it, 'font-weight', e.weight || null);
    put(it, 'font-style', e.italic == null ? null : (e.italic ? 'italic' : 'normal'));
    put(it, 'letter-spacing', e.ls == null ? null : e.ls + 'em');
    put(it, 'color', e.color || null);
    put(it, 'background', fillOf(e));
    put(it, 'border-radius', e.radius == null ? null : e.radius + 'px');
    put(it, 'translate', e.x || e.y ? `${e.x || 0}px ${e.y || 0}px` : null);
    put(it, 'display', e.hide ? 'none' : null);
    if (it.kind === 'text' && !it.el.isContentEditable) {
      const want = e.text != null ? e.text : it.orig.text;
      if (it.el.textContent !== want) it.el.textContent = want;
      if (id === 'brand') { const v = document.getElementById('veilName'); if (v) v.textContent = want; }
    }
  }
  const applyAll = () => Object.keys(items).forEach(applyItem);
  Object.keys(S.el).forEach(applyItem);
  // a draft's pictures come back from IndexedDB a moment after the page
  M.ready.then(got => { if (got) { applyAll(); M.applySite(); } });

  Object.assign(M, {items, applyItem, applyAll, ICONS, fillOf});
})();
