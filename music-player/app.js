'use strict';
(function () {
  const $ = (id) => document.getElementById(id);
  const pluginSelect = $('pluginSelect'), searchInput = $('searchInput'), searchBtn = $('searchBtn');
  const typeTabsEl = $('typeTabs'), crumbEl = $('crumb'), resultsEl = $('results');
  const coverImg = $('coverImg'), coverPlaceholder = $('coverPlaceholder');
  const nowTitle = $('nowTitle'), nowArtist = $('nowArtist');
  const prevBtn = $('prevBtn'), playBtn = $('playBtn'), nextBtn = $('nextBtn');
  const progress = $('progress'), curTimeEl = $('curTime'), durTimeEl = $('durTime');
  const qualitySelect = $('qualitySelect'), volumeEl = $('volume');
  const audio = $('audio'), toastEl = $('toast');

  const TYPE_LABELS = { music: '单曲', album: '专辑', sheet: '歌单', artist: '歌手' };
  const TYPE_ORDER = ['music', 'album', 'sheet', 'artist'];

  const state = {
    plugin: '', type: 'music', view: 'list', availableTypes: ['music'],
    query: '', listItems: [], listPage: 1, listIsEnd: true,
    queue: [], curIndex: -1, detail: null, loadMore: null,
  };
  let isSeeking = false, toastTimer = null, hls = null;

  // ---------- helpers ----------
  function toast(msg, isError) {
    toastEl.textContent = msg; toastEl.classList.toggle('error', !!isError);
    toastEl.classList.add('show'); clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3000);
  }
  function fmtTime(sec) { if (!isFinite(sec) || sec < 0) sec = 0; const m = Math.floor(sec / 60), s = Math.floor(sec % 60); return m + ':' + (s < 10 ? '0' + s : s); }
  function isUsableCover(u) { return typeof u === 'string' && (u.startsWith('http://') || u.startsWith('https://') || u.startsWith('data:')); }
  function setCover(u) {
    if (isUsableCover(u)) { coverImg.src = u; coverImg.classList.add('show'); coverPlaceholder.style.display = 'none'; }
    else { coverImg.removeAttribute('src'); coverImg.classList.remove('show'); coverPlaceholder.style.display = ''; }
  }
  function coverOf(it) { return it.artwork || it.coverImg || it.avatar || it.img || it.picUrl || ''; }
  function titleOf(it) { return it.title || it.name || '未知'; }
  function artistOf(it) { return Array.isArray(it.artist) ? it.artist.join('/') : (it.artist || it.singer || ''); }
  function subText(type, it) {
    if (type === 'sheet') {
      const pc = it.playCount ? (Math.round(it.playCount / 10000 * 10) / 10) + '万' : '';
      return [it.artist || '', pc ? '播放' + pc : '', it.worksNum ? it.worksNum + '首' : ''].filter(Boolean).join(' · ');
    }
    if (type === 'artist') return (it.worksNum ? it.worksNum + '首' : '') + (it.description ? (it.worksNum ? ' · ' : '') + String(it.description).slice(0, 30) : '');
    return [artistOf(it), it.album || '', it.description ? String(it.description).slice(0, 30) : ''].filter(Boolean).join(' · ');
  }
  function timeout(ms) { return new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms)); }
  function loadScript(src) { return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('load fail ' + src)); document.body.appendChild(s); }); }
  function extract(res) {
    if (!res) return { songs: [], isEnd: true };
    const songs = res.musicList || res.data || res.songs || (Array.isArray(res) ? res : []);
    const isEnd = res.isEnd === undefined ? true : res.isEnd;
    return { songs: Array.isArray(songs) ? songs : [], isEnd };
  }

  // ---------- global require (obfuscated plugins) ----------
  self.require = (function () {
    self.__MF_STORAGE__ = self.__MF_STORAGE__ || {};
    const store = self.__MF_STORAGE__;
    const storage = {
      getItem: (k) => (Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null),
      setItem: (k, v) => { store[k] = v; }, removeItem: (k) => { delete store[k]; },
    };
    return function (name) {
      const L = self.__MF_LIBS__ || {};
      const map = { 'axios': L.axios, 'cheerio': L.cheerio, 'crypto-js': L.CryptoJS, 'qs': L.qs, 'he': L.he, 'dayjs': L.dayjs, 'big-integer': L.bigInteger, 'musicfree/storage': storage, '@musicfree/storage': storage };
      let m = map[name];
      if (m && (typeof m === 'object' || typeof m === 'function') && !m.default) { try { m.default = m; } catch (e) {} }
      return m === undefined ? null : m;
    };
  })();

  function plugin() { return (self.__MF_PLUGINS__ || {})[state.plugin]; }

  // ---------- boot ----------
  async function boot() {
    self.env = { getUserVariables: () => ({}), capabilities: { localFiles: false } };
    if (!self.process) self.process = { env: {}, platform: 'browser' };
    self.__MF_PLUGINS__ = self.__MF_PLUGINS__ || {};
    const meta = self.__MF_PLUGIN_META__ || [];
    for (const m of meta) { try { await loadScript('plugins/' + m.file); } catch (e) { console.warn(e); } }
    const avail = meta.filter((m) => self.__MF_PLUGINS__[m.name] && typeof self.__MF_PLUGINS__[m.name].search === 'function');
    pluginSelect.innerHTML = '';
    avail.forEach((m) => { const o = document.createElement('option'); o.value = m.name; o.textContent = m.name; pluginSelect.appendChild(o); });
    const pref = avail.findIndex((m) => m.name.indexOf('网易云音乐') !== -1);
    if (pref >= 0) pluginSelect.selectedIndex = pref;
    if (!avail.length) { toast('未加载到可用插件', true); return; }
    onPluginChange();
    toast('已加载 ' + avail.length + ' 个插件');
  }

  function onPluginChange() {
    state.plugin = pluginSelect.value;
    const p = plugin();
    let types = (p && Array.isArray(p.supportedSearchType)) ? p.supportedSearchType.filter((t) => TYPE_LABELS[t]) : ['music'];
    if (!types.length) types = ['music'];
    types = TYPE_ORDER.filter((t) => types.indexOf(t) !== -1);
    state.availableTypes = types;
    state.type = types[0];
    buildTypeTabs();
    state.view = 'list'; state.listItems = []; state.listIsEnd = true; state.listPage = 1;
    resultsEl.innerHTML = '<div class="hint">输入关键词搜索（当前插件支持：' + types.map((t) => TYPE_LABELS[t]).join(' / ') + '）</div>';
    setCrumb('');
  }

  function buildTypeTabs() {
    typeTabsEl.innerHTML = '';
    state.availableTypes.forEach((t) => {
      const b = document.createElement('button'); b.textContent = TYPE_LABELS[t]; b.dataset.type = t;
      if (t === state.type) b.classList.add('active');
      b.onclick = () => {
        state.type = t; state.view = 'list';
        buildTypeTabs();
        if (searchInput.value.trim()) doSearch();
      };
      typeTabsEl.appendChild(b);
    });
  }
  function setCrumb(text, back) {
    crumbEl.innerHTML = '';
    if (back) { const b = document.createElement('button'); b.className = 'back'; b.textContent = '← 返回'; b.onclick = back; crumbEl.appendChild(b); }
    if (text) { const s = document.createElement('span'); s.className = 'crumb-title'; s.textContent = text; crumbEl.appendChild(s); }
  }

  // ---------- search ----------
  async function doSearch() {
    const q = searchInput.value.trim();
    if (!q) { toast('请输入关键词', true); return; }
    const p = plugin();
    if (!p || typeof p.search !== 'function') { toast('该插件不支持搜索', true); return; }
    state.query = q; state.view = 'list'; state.type = state.type; state.listPage = 1;
    resultsEl.innerHTML = '<div class="loading-row">搜索中…</div>';
    setCrumb('「' + q + '」的' + TYPE_LABELS[state.type] + '结果');
    try {
      const res = await p.search(q, 1, state.type);
      const { songs, isEnd } = extract(res);
      state.listItems = songs; state.listIsEnd = isEnd; state.listPage = 1;
      if (!songs.length) { resultsEl.innerHTML = '<div class="hint">没有搜索到结果</div>'; return; }
      renderListResults(songs, false);
      state.loadMore = async () => {
        state.listPage++;
        const r = await p.search(q, state.listPage, state.type);
        const ex = extract(r); state.listIsEnd = ex.isEnd;
        if (ex.songs.length) renderListResults(ex.songs, true);
        setLoadMore(state.listIsEnd);
      };
      setLoadMore(state.listIsEnd);
    } catch (e) { resultsEl.innerHTML = '<div class="hint">搜索失败</div>'; toast('搜索失败：' + (e.message || e), true); }
  }

  function renderListResults(items, append) {
    if (!append) resultsEl.innerHTML = '';
    if (state.type === 'music') { appendSongs(items); }
    else { items.forEach((it) => resultsEl.appendChild(cardRow(state.type, it))); }
  }

  // ---------- detail (open playlist / album / artist) ----------
  async function openDetail(type, item) {
    const p = plugin();
    state.view = 'detail';
    const label = titleOf(item);
    resultsEl.innerHTML = '<div class="loading-row">加载中…</div>';
    setCrumb(label, () => { state.view = 'list'; redrawList(); });
    try {
      let res;
      if (type === 'sheet') { if (typeof p.getMusicSheetInfo !== 'function') throw new Error('该插件不支持歌单详情'); res = await p.getMusicSheetInfo(item, 1); state.detail = { type, item, page: 1 }; }
      else if (type === 'album') { if (typeof p.getAlbumInfo !== 'function') throw new Error('该插件不支持专辑详情'); res = await p.getAlbumInfo(item); state.detail = { type, item, page: 1 }; }
      else if (type === 'artist') { if (typeof p.getArtistWorks !== 'function') throw new Error('该插件不支持歌手作品'); res = await p.getArtistWorks(item, 1, 'music'); state.detail = { type, item, page: 1 }; }
      else throw new Error('未知类型');
      const { songs, isEnd } = extract(res);
      state.detail.isEnd = isEnd;
      resultsEl.innerHTML = '';
      state.queue = [];
      if (!songs.length) { resultsEl.innerHTML = '<div class="hint">没有内容（该源的详情接口可能受限）</div>'; return; }
      appendSongs(songs);
      state.loadMore = async () => {
        state.detail.page++;
        let r;
        if (type === 'sheet') r = await p.getMusicSheetInfo(item, state.detail.page);
        else if (type === 'artist') r = await p.getArtistWorks(item, state.detail.page, 'music');
        else r = { data: [], isEnd: true };
        const ex = extract(r); state.detail.isEnd = ex.isEnd;
        if (ex.songs.length) appendSongs(ex.songs);
        setLoadMore(state.detail.isEnd);
      };
      setLoadMore(state.detail.isEnd);
    } catch (e) { resultsEl.innerHTML = '<div class="hint">加载失败</div>'; toast('加载失败：' + (e.message || e), true); }
  }
  function redrawList() {
    setCrumb('「' + state.query + '」的' + TYPE_LABELS[state.type] + '结果');
    state.queue = state.type === 'music' ? state.listItems.slice() : [];
    renderListResults(state.listItems, false);
    setLoadMore(state.type === 'music' ? state.listIsEnd : false);
  }

  // ---------- rows ----------
  function cardRow(type, item) {
    const row = document.createElement('div'); row.className = 'row';
    row.appendChild(thumb(coverOf(item)));
    const info = document.createElement('div'); info.className = 'info';
    const t = document.createElement('div'); t.className = 'title'; t.textContent = titleOf(item);
    const s = document.createElement('div'); s.className = 'sub'; s.textContent = subText(type, item) || ' ';
    info.appendChild(t); info.appendChild(s);
    const chev = document.createElement('div'); chev.className = 'chev'; chev.textContent = '›';
    row.appendChild(info); row.appendChild(chev);
    row.onclick = () => openDetail(type, item);
    return row;
  }
  function thumb(url) {
    const d = document.createElement('div'); d.className = 'thumb';
    if (isUsableCover(url)) { const img = document.createElement('img'); img.src = url; img.onerror = function () { this.remove(); d.textContent = '♪'; }; d.appendChild(img); }
    else d.textContent = '♪';
    return d;
  }
  function appendSongs(songs) {
    if (state.view !== 'detail') { /* music list: append into results */ }
    const base = state.queue.length;
    songs.forEach((s, i) => { resultsEl.appendChild(songRow(s, base + i)); state.queue.push(s); });
  }
  function songRow(item, idx) {
    const row = document.createElement('div'); row.className = 'row'; row.dataset.idx = idx;
    row.appendChild(thumb(coverOf(item)));
    const info = document.createElement('div'); info.className = 'info';
    const t = document.createElement('div'); t.className = 'title'; t.textContent = titleOf(item);
    const s = document.createElement('div'); s.className = 'sub'; s.textContent = [artistOf(item), item.album || ''].filter(Boolean).join(' · ') || ' ';
    info.appendChild(t); info.appendChild(s);
    const btn = document.createElement('button'); btn.className = 'play-btn'; btn.textContent = '播放';
    btn.onclick = (e) => { e.stopPropagation(); playAt(idx); };
    row.appendChild(info); row.appendChild(btn);
    row.onclick = () => playAt(idx);
    return row;
  }
  function markActive(idx) {
    resultsEl.querySelectorAll('.row').forEach((r) => r.classList.toggle('active', Number(r.dataset.idx) === idx));
  }
  function setLoadMore(isEnd) {
    const old = resultsEl.querySelector('.load-more'); if (old) old.remove();
    if (isEnd || !state.loadMore) return;
    const b = document.createElement('button'); b.className = 'load-more'; b.textContent = '加载更多';
    b.onclick = async () => { b.disabled = true; b.textContent = '加载中…'; try { await state.loadMore(); } catch (e) { toast('加载失败：' + e.message, true); } b.remove(); };
    resultsEl.appendChild(b);
  }

  // ---------- playback ----------
  async function playAt(idx) {
    const item = state.queue[idx]; if (!item) return;
    state.curIndex = idx; markActive(idx);
    nowTitle.textContent = titleOf(item); nowArtist.textContent = artistOf(item) || '—'; setCover(coverOf(item));
    playBtn.textContent = '…';
    const p = plugin();
    if (!p || typeof p.getMediaSource !== 'function') { playBtn.textContent = '▶'; toast('该插件不支持播放', true); return; }
    const wanted = qualitySelect.value || '320k';
    const qOrder = item.qualities ? Object.keys(item.qualities) : []; qOrder.push(wanted, '320k', '128k');
    let src = null;
    for (const q of [...new Set(qOrder)]) {
      try { const r = await Promise.race([Promise.resolve(p.getMediaSource(item, q)), timeout(15000)]); if (r && r.url) { src = r.url; break; } } catch (e) { /* next */ }
    }
    if (!src && item.url) src = item.url;
    if (!src) { playBtn.textContent = '▶'; toast('未获取到播放地址（该源可能失效）', true); return; }
    playUrl(src); toast('正在播放：' + titleOf(item));
  }
  function playUrl(url) {
    if (hls) { try { hls.destroy(); } catch (e) {} hls = null; }
    const isM3u8 = /\.m3u8(\?|$)/i.test(url) || /mpegurl/i.test(url);
    if (isM3u8 && self.Hls && self.Hls.isSupported()) {
      hls = new self.Hls(); hls.loadSource(url); hls.attachMedia(audio);
      hls.on(self.Hls.Events.MANIFEST_PARSED, () => audio.play().catch((e) => toast('播放失败：' + e.message, true)));
      hls.on(self.Hls.Events.ERROR, (e, d) => { if (d && d.fatal) toast('HLS 播放出错', true); });
    } else { audio.src = url; audio.play().catch((e) => toast('播放失败：' + (e.message || e), true)); }
  }
  function togglePlay() { if (!audio.src && !hls) { if (state.queue.length) playAt(0); return; } if (audio.paused) audio.play().catch((e) => toast('播放失败：' + e.message, true)); else audio.pause(); }
  function playPrev() { if (!state.queue.length) return; playAt(state.curIndex <= 0 ? state.queue.length - 1 : state.curIndex - 1); }
  function playNext() { if (!state.queue.length) return; playAt(state.curIndex + 1 >= state.queue.length ? 0 : state.curIndex + 1); }

  // ---------- audio events / controls ----------
  function notifyParent(playing) { try { if (window.parent && window.parent !== window) window.parent.postMessage({ type: 'mp-playing', playing: !!playing }, '*'); } catch (e) {} }
  audio.addEventListener('play', () => { playBtn.textContent = '⏸'; notifyParent(true); });
  audio.addEventListener('pause', () => { playBtn.textContent = '▶'; notifyParent(false); });
  audio.addEventListener('ended', () => playNext());
  audio.addEventListener('timeupdate', () => { if (isSeeking) return; const d = audio.duration || 0; if (d > 0) progress.value = String(Math.round((audio.currentTime / d) * 1000)); curTimeEl.textContent = fmtTime(audio.currentTime); });
  audio.addEventListener('loadedmetadata', () => { durTimeEl.textContent = fmtTime(audio.duration); });
  audio.addEventListener('error', () => { if (audio.src) toast('音频加载出错，请重试或换音质', true); });
  progress.addEventListener('input', () => { isSeeking = true; const d = audio.duration || 0; curTimeEl.textContent = fmtTime((Number(progress.value) / 1000) * d); });
  progress.addEventListener('change', () => { const d = audio.duration || 0; const t = (Number(progress.value) / 1000) * d; if (isFinite(t)) audio.currentTime = t; isSeeking = false; });
  audio.volume = Number(volumeEl.value) / 100;
  volumeEl.addEventListener('input', () => { audio.volume = Number(volumeEl.value) / 100; });
  qualitySelect.addEventListener('change', () => { if (state.curIndex >= 0) playAt(state.curIndex); });
  searchBtn.addEventListener('click', doSearch);
  searchInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') doSearch(); });
  playBtn.addEventListener('click', togglePlay);
  prevBtn.addEventListener('click', playPrev);
  nextBtn.addEventListener('click', playNext);
  pluginSelect.addEventListener('change', onPluginChange);

  window.addEventListener('message', (ev) => { if (ev && ev.data && ev.data.type === 'mp-query-state') { try { if (window.parent && window.parent !== window) window.parent.postMessage({ type: 'mp-playing', playing: !audio.paused && !!audio.src }, '*'); } catch (e) {} } });

  boot();
})();
