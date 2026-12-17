(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };

  // src/shims/axios.cjs
  var require_axios = __commonJS({
    "src/shims/axios.cjs"(exports, module) {
      (function() {
        self.__MF_STORAGE__ = self.__MF_STORAGE__ || {};
        function headersToObj(h) {
          const o = {};
          if (h && h.forEach) h.forEach((v, k) => {
            o[k] = v;
          });
          return o;
        }
        function isJsonText(t) {
          if (!t) return false;
          t = t.trim();
          return t && (t[0] === "{" || t[0] === "[");
        }
        function buildUrl(url, params) {
          if (!params) return url;
          if (typeof params === "string") return url + (url.includes("?") ? "&" : "?") + params;
          let u;
          try {
            u = new URL(url, location.href);
          } catch (e) {
            return url;
          }
          Object.keys(params).forEach(function(k) {
            const v = params[k];
            if (v === void 0 || v === null) return;
            if (Array.isArray(v)) v.forEach(function(x) {
              u.searchParams.append(k, String(x));
            });
            else u.searchParams.set(k, String(v));
          });
          return u.toString();
        }
        async function request(config) {
          if (typeof config === "string") config = { url: config };
          config = config || {};
          const method = String(config.method || "get").toUpperCase();
          const headers = {};
          const hcfg = config.headers || {};
          if (hcfg && typeof hcfg === "object") {
            Object.keys(hcfg).forEach(function(k) {
              const v = hcfg[k];
              if (v != null && typeof v !== "function") headers[k] = v;
            });
          }
          ["user-agent", "referer", "origin", "cookie", "host", "content-length"].forEach(function(f) {
            Object.keys(headers).forEach(function(k) {
              if (k.toLowerCase() === f) delete headers[k];
            });
          });
          let body;
          if (config.data !== void 0 && config.data !== null && method !== "GET" && method !== "HEAD") {
            if (typeof config.data === "string") body = config.data;
            else if (typeof URLSearchParams !== "undefined" && config.data instanceof URLSearchParams) body = config.data.toString();
            else {
              body = JSON.stringify(config.data);
              if (!headers["Content-Type"] && !headers["content-type"]) headers["Content-Type"] = "application/json";
            }
          }
          const full = buildUrl(config.url, config.params);
          let resp;
          try {
            resp = await fetch(full, { method, headers, body, credentials: config.withCredentials ? "include" : "omit", redirect: "follow" });
          } catch (netErr) {
            const e = new Error(netErr && netErr.message || "Network Error");
            e.config = config;
            e.isAxiosError = true;
            throw e;
          }
          let data;
          const rt = config.responseType;
          try {
            if (rt === "arraybuffer") data = await resp.arrayBuffer();
            else if (rt === "blob") data = await resp.blob();
            else {
              const ct = resp.headers.get("content-type") || "";
              const txt = await resp.text();
              if (rt === "text") data = txt;
              else if (ct.indexOf("json") !== -1 || isJsonText(txt)) {
                try {
                  data = JSON.parse(txt);
                } catch (e) {
                  data = txt;
                }
              } else data = txt;
            }
          } catch (pe) {
            data = void 0;
          }
          const response = { data, status: resp.status, statusText: resp.statusText, headers: headersToObj(resp.headers), config };
          const validate = config.validateStatus;
          const ok = validate ? validate(resp.status) : resp.status >= 200 && resp.status < 300;
          if (!ok) {
            const e = new Error("Request failed with status code " + resp.status);
            e.response = response;
            e.config = config;
            e.isAxiosError = true;
            throw e;
          }
          return response;
        }
        function makeInst(defaults) {
          defaults = defaults || {};
          const inst = function(cfg) {
            if (typeof cfg === "string") cfg = { url: cfg };
            return request(Object.assign({}, defaults, cfg));
          };
          inst.request = function(cfg) {
            return request(Object.assign({}, defaults, cfg));
          };
          inst.get = function(url, cfg) {
            return request(Object.assign({}, defaults, cfg, { method: "get", url }));
          };
          inst.delete = function(url, cfg) {
            return request(Object.assign({}, defaults, cfg, { method: "delete", url }));
          };
          inst.head = function(url, cfg) {
            return request(Object.assign({}, defaults, cfg, { method: "head", url }));
          };
          inst.options = function(url, cfg) {
            return request(Object.assign({}, defaults, cfg, { method: "options", url }));
          };
          inst.post = function(url, data, cfg) {
            return request(Object.assign({}, defaults, cfg, { method: "post", url, data }));
          };
          inst.put = function(url, data, cfg) {
            return request(Object.assign({}, defaults, cfg, { method: "put", url, data }));
          };
          inst.patch = function(url, data, cfg) {
            return request(Object.assign({}, defaults, cfg, { method: "patch", url, data }));
          };
          inst.create = function(d) {
            return makeInst(Object.assign({}, defaults, d));
          };
          inst.defaults = Object.assign({ headers: { common: {} } }, defaults);
          inst.interceptors = { request: { use: function() {
            return 0;
          }, eject: function() {
          } }, response: { use: function() {
            return 0;
          }, eject: function() {
          } } };
          return inst;
        }
        const axios = makeInst();
        module.exports = axios;
        axios.default = axios;
      })();
    }
  });

  // src/shims/crypto-js.cjs
  var require_crypto_js = __commonJS({
    "src/shims/crypto-js.cjs"(exports, module) {
      var m = self.__MF_LIBS__ && self.__MF_LIBS__.CryptoJS;
      module.exports = m;
      if (m && typeof m === "object" && !m.default) {
        try {
          m.default = m;
        } catch (e) {
        }
      }
    }
  });

  // src/shims/qs.cjs
  var require_qs = __commonJS({
    "src/shims/qs.cjs"(exports, module) {
      var m = self.__MF_LIBS__ && self.__MF_LIBS__.qs;
      module.exports = m;
      if (m && typeof m === "object" && !m.default) {
        try {
          m.default = m;
        } catch (e) {
        }
      }
    }
  });

  // src/shims/big-integer.cjs
  var require_big_integer = __commonJS({
    "src/shims/big-integer.cjs"(exports, module) {
      var m = self.__MF_LIBS__ && self.__MF_LIBS__.bigInteger;
      module.exports = m;
      if (typeof m === "function" && !m.default) {
        try {
          m.default = m;
        } catch (e) {
        }
      }
    }
  });

  // src/shims/dayjs.cjs
  var require_dayjs = __commonJS({
    "src/shims/dayjs.cjs"(exports, module) {
      var m = self.__MF_LIBS__ && self.__MF_LIBS__.dayjs;
      module.exports = m;
      if (typeof m === "function" && !m.default) {
        try {
          m.default = m;
        } catch (e) {
        }
      }
    }
  });

  // src/shims/cheerio.cjs
  var require_cheerio = __commonJS({
    "src/shims/cheerio.cjs"(exports, module) {
      var m = self.__MF_LIBS__ && self.__MF_LIBS__.cheerio;
      module.exports = m;
      if (m && typeof m === "object" && !m.default) {
        try {
          m.default = m;
        } catch (e) {
        }
      }
    }
  });

  // ../../../tmp/mf-plugins/网易云音乐 （非VIP）.js
  var require_VIP = __commonJS({
    "../../../tmp/mf-plugins/\u7F51\u6613\u4E91\u97F3\u4E50 \uFF08\u975EVIP\uFF09.js"(exports, module) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var axios_1 = require_axios();
      var CryptoJs = require_crypto_js();
      var qs = require_qs();
      var bigInt = require_big_integer();
      var dayjs = require_dayjs();
      var cheerio = require_cheerio();
      function a() {
        var d, e, b2 = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789", c2 = "";
        for (d = 0; 16 > d; d += 1)
          e = Math.random() * b2.length, e = Math.floor(e), c2 += b2.charAt(e);
        return c2;
      }
      function b(a2, b2) {
        var c2 = CryptoJs.enc.Utf8.parse(b2), d = CryptoJs.enc.Utf8.parse("0102030405060708"), e = CryptoJs.enc.Utf8.parse(a2), f = CryptoJs.AES.encrypt(e, c2, {
          iv: d,
          mode: CryptoJs.mode.CBC
        });
        return f.toString();
      }
      function c(text) {
        text = text.split("").reverse().join("");
        const d = "010001";
        const e = "00e0b509f6259df8642dbc35662901477df22677ec152b5ff68ace615bb7b725152b3ab17a876aea8a5aa76d2e417629ec4ee341f56135fccf695280104e0312ecbda92557c93870114af6c9d05c4f7f0c3685b7a46bee255932575cce10b424d813cfe4875d3e82047b97ddef52741d546b8e289dc6935b3ece0462db0a22b8e7";
        const hexText = text.split("").map((_) => _.charCodeAt(0).toString(16)).join("");
        const res = bigInt(hexText, 16).modPow(bigInt(d, 16), bigInt(e, 16)).toString(16);
        return Array(256 - res.length).fill("0").join("").concat(res);
      }
      function getParamsAndEnc(text) {
        const first = b(text, "0CoJUm6Qyw8W8jud");
        const rand = a();
        const params = b(first, rand);
        const encSecKey = c(rand);
        return {
          params,
          encSecKey
        };
      }
      function formatMusicItem(_) {
        var _a, _b, _c, _d;
        const album = _.al || _.album;
        return {
          id: _.id,
          artwork: album === null || album === void 0 ? void 0 : album.picUrl,
          title: _.name,
          artist: (_.ar || _.artists)[0].name,
          album: album === null || album === void 0 ? void 0 : album.name,
          url: `https://music.163.com/song/media/outer/url?id=${_.id}.mp3`,
          qualities: {
            low: {
              size: (_a = _.l || {}) === null || _a === void 0 ? void 0 : _a.size
            },
            standard: {
              size: (_b = _.m || {}) === null || _b === void 0 ? void 0 : _b.size
            },
            high: {
              size: (_c = _.h || {}) === null || _c === void 0 ? void 0 : _c.size
            },
            super: {
              size: (_d = _.sq || {}) === null || _d === void 0 ? void 0 : _d.size
            }
          },
          copyrightId: _ === null || _ === void 0 ? void 0 : _.copyrightId
        };
      }
      function formatAlbumItem(_) {
        return {
          id: _.id,
          artist: _.artist.name,
          title: _.name,
          artwork: _.picUrl,
          description: "",
          date: dayjs.unix(_.publishTime / 1e3).format("YYYY-MM-DD")
        };
      }
      function musicCanPlayFilter(_) {
        var _a;
        return (_.fee === 0 || _.fee === 8) && (!_.privilege || ((_a = _.privilege) === null || _a === void 0 ? void 0 : _a.st) >= 0);
      }
      var pageSize = 30;
      async function searchBase(query, page, type) {
        const data = {
          s: query,
          limit: pageSize,
          type,
          offset: (page - 1) * pageSize,
          csrf_token: ""
        };
        const pae = getParamsAndEnc(JSON.stringify(data));
        const paeData = qs.stringify(pae);
        const headers2 = {
          authority: "music.163.com",
          "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/84.0.4147.135 Safari/537.36",
          "content-type": "application/x-www-form-urlencoded",
          accept: "*/*",
          origin: "https://music.163.com",
          "sec-fetch-site": "same-origin",
          "sec-fetch-mode": "cors",
          "sec-fetch-dest": "empty",
          referer: "https://music.163.com/search/",
          "accept-language": "zh-CN,zh;q=0.9"
        };
        const res = (await (0, axios_1.default)({
          method: "post",
          url: "https://music.163.com/weapi/search/get",
          headers: headers2,
          data: paeData
        })).data;
        return res;
      }
      async function searchMusic(query, page) {
        const res = await searchBase(query, page, 1);
        const songs = res.result.songs.filter(musicCanPlayFilter).map(formatMusicItem);
        return {
          isEnd: res.result.songCount <= page * pageSize,
          data: songs
        };
      }
      async function searchAlbum(query, page) {
        const res = await searchBase(query, page, 10);
        const albums = res.result.albums.map(formatAlbumItem);
        return {
          isEnd: res.result.albumCount <= page * pageSize,
          data: albums
        };
      }
      async function searchArtist(query, page) {
        const res = await searchBase(query, page, 100);
        const artists = res.result.artists.map((_) => ({
          name: _.name,
          id: _.id,
          avatar: _.img1v1Url,
          worksNum: _.albumSize
        }));
        return {
          isEnd: res.result.artistCount <= page * pageSize,
          data: artists
        };
      }
      async function searchMusicSheet(query, page) {
        const res = await searchBase(query, page, 1e3);
        const playlists = res.result.playlists.map((_) => {
          var _a;
          return {
            title: _.name,
            id: _.id,
            coverImg: _.coverImgUrl,
            artist: (_a = _.creator) === null || _a === void 0 ? void 0 : _a.nickname,
            playCount: _.playCount,
            worksNum: _.trackCount
          };
        });
        return {
          isEnd: res.result.playlistCount <= page * pageSize,
          data: playlists
        };
      }
      async function searchLyric(query, page) {
        var _a, _b;
        const res = await searchBase(query, page, 1006);
        const lyrics = (_b = (_a = res.result.songs) === null || _a === void 0 ? void 0 : _a.map((it) => {
          var _a2, _b2, _c, _d;
          return {
            title: it.name,
            artist: (_b2 = (_a2 = it.artists) === null || _a2 === void 0 ? void 0 : _a2.map((_) => _.name)) === null || _b2 === void 0 ? void 0 : _b2.join(", "),
            id: it.id,
            artwork: (_c = it.al || it.album) === null || _c === void 0 ? void 0 : _c.picUrl,
            album: (_d = it.al || it.album) === null || _d === void 0 ? void 0 : _d.name,
            rawLrcTxt: it.lyrics.txt
          };
        })) !== null && _b !== void 0 ? _b : [];
        return {
          isEnd: res.result.songCount <= page * pageSize,
          data: lyrics
        };
      }
      async function getArtistWorks(artistItem, page, type) {
        const data = {
          csrf_token: ""
        };
        const pae = getParamsAndEnc(JSON.stringify(data));
        const paeData = qs.stringify(pae);
        const headers2 = {
          authority: "music.163.com",
          "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/84.0.4147.135 Safari/537.36",
          "content-type": "application/x-www-form-urlencoded",
          accept: "*/*",
          origin: "https://music.163.com",
          "sec-fetch-site": "same-origin",
          "sec-fetch-mode": "cors",
          "sec-fetch-dest": "empty",
          referer: "https://music.163.com/search/",
          "accept-language": "zh-CN,zh;q=0.9"
        };
        if (type === "music") {
          const res = (await (0, axios_1.default)({
            method: "post",
            url: `https://music.163.com/weapi/v1/artist/${artistItem.id}?csrf_token=`,
            headers: headers2,
            data: paeData
          })).data;
          return {
            isEnd: true,
            data: res.hotSongs.filter(musicCanPlayFilter).map(formatMusicItem)
          };
        } else if (type === "album") {
          const res = (await (0, axios_1.default)({
            method: "post",
            url: `https://music.163.com/weapi/artist/albums/${artistItem.id}?csrf_token=`,
            headers: headers2,
            data: paeData
          })).data;
          return {
            isEnd: true,
            data: res.hotAlbums.map(formatAlbumItem)
          };
        }
      }
      async function getTopListDetail(topListItem) {
        const musicList = await getSheetMusicById(topListItem.id);
        return Object.assign(Object.assign({}, topListItem), { musicList });
      }
      async function getLyric(musicItem) {
        var _a;
        const headers2 = {
          Referer: "https://y.music.163.com/",
          Origin: "https://y.music.163.com/",
          authority: "music.163.com",
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/84.0.4147.135 Safari/537.36",
          "Content-Type": "application/x-www-form-urlencoded"
        };
        const data = { id: musicItem.id, lv: -1, tv: -1, csrf_token: "" };
        const pae = getParamsAndEnc(JSON.stringify(data));
        const paeData = qs.stringify(pae);
        const result = (await (0, axios_1.default)({
          method: "post",
          url: `https://interface.music.163.com/weapi/song/lyric?csrf_token=`,
          headers: headers2,
          data: paeData
        })).data;
        return {
          rawLrc: result.lrc.lyric,
          translation: (_a = result.tlyric) === null || _a === void 0 ? void 0 : _a.lyric
        };
      }
      async function getAlbumInfo(albumItem) {
        const headers2 = {
          Referer: "https://y.music.163.com/",
          Origin: "https://y.music.163.com/",
          authority: "music.163.com",
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/84.0.4147.135 Safari/537.36",
          "Content-Type": "application/x-www-form-urlencoded"
        };
        const data = {
          resourceType: 3,
          resourceId: albumItem.id,
          limit: 15,
          csrf_token: ""
        };
        const pae = getParamsAndEnc(JSON.stringify(data));
        const paeData = qs.stringify(pae);
        const res = (await (0, axios_1.default)({
          method: "post",
          url: `https://interface.music.163.com/weapi/v1/album/${albumItem.id}?csrf_token=`,
          headers: headers2,
          data: paeData
        })).data;
        return {
          albumItem: { description: res.album.description },
          musicList: (res.songs || []).filter(musicCanPlayFilter).map(formatMusicItem)
        };
      }
      async function getValidMusicItems(trackIds) {
        const headers2 = {
          Referer: "https://y.music.163.com/",
          Origin: "https://y.music.163.com/",
          authority: "music.163.com",
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/84.0.4147.135 Safari/537.36",
          "Content-Type": "application/x-www-form-urlencoded"
        };
        try {
          const data = {
            csrf_token: "",
            ids: `[${trackIds.join(",")}]`,
            level: "standard",
            encodeType: "flac"
          };
          const pae = getParamsAndEnc(JSON.stringify(data));
          const urlencoded = qs.stringify(pae);
          const res = (await (0, axios_1.default)({
            method: "post",
            url: `https://music.163.com/weapi/song/enhance/player/url/v1?csrf_token=`,
            headers: headers2,
            data: urlencoded
          })).data;
          const validTrackIds = res.data.filter((_) => _.url).map((_) => _.id);
          const songDetails = (await axios_1.default.get(`https://music.163.com/api/song/detail/?id=${validTrackIds[0]}&ids=[${validTrackIds.join(",")}]`, { headers: headers2 })).data;
          const validMusicItems = songDetails.songs.filter((_) => _.fee === 0 || _.fee === 8).map(formatMusicItem);
          return validMusicItems;
        } catch (e) {
          return [];
        }
      }
      async function getSheetMusicById(id) {
        const headers2 = {
          Referer: "https://y.music.163.com/",
          Origin: "https://y.music.163.com/",
          authority: "music.163.com",
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/84.0.4147.135 Safari/537.36"
        };
        const sheetDetail = (await axios_1.default.get(`https://music.163.com/api/v3/playlist/detail?id=${id}&n=5000`, {
          headers: headers2
        })).data;
        const trackIds = sheetDetail.playlist.trackIds.map((_) => _.id);
        let result = [];
        let idx = 0;
        while (idx * 200 < trackIds.length) {
          const res = await getValidMusicItems(trackIds.slice(idx * 200, (idx + 1) * 200));
          result = result.concat(res);
          ++idx;
        }
        return result;
      }
      async function importMusicSheet(urlLike) {
        const matchResult = urlLike.match(/(?:https:\/\/y\.music\.163.com\/m\/playlist\?id=([0-9]+))|(?:https?:\/\/music\.163\.com\/playlist\/([0-9]+)\/.*)|(?:https?:\/\/music.163.com(?:\/#)?\/playlist\?id=(\d+))|(?:^\s*(\d+)\s*$)/);
        const id = matchResult[1] || matchResult[2] || matchResult[3] || matchResult[4];
        return getSheetMusicById(id);
      }
      async function getTopLists() {
        const res = await axios_1.default.get("https://music.163.com/discover/toplist", {
          headers: {
            referer: "https://music.163.com/",
            "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/108.0.0.0 Safari/537.36 Edg/108.0.1462.54"
          }
        });
        const $ = cheerio.load(res.data);
        const children = $(".n-minelst").children();
        const groups = [];
        let currentGroup = {};
        for (let c2 of children) {
          if (c2.tagName == "h2") {
            if (currentGroup.title) {
              groups.push(currentGroup);
            }
            currentGroup = {};
            currentGroup.title = $(c2).text();
            currentGroup.data = [];
          } else if (c2.tagName === "ul") {
            let sections = $(c2).children();
            currentGroup.data = sections.map((index, element) => {
              const ele = $(element);
              const id = ele.attr("data-res-id");
              const coverImg = ele.find("img").attr("src");
              const title = ele.find("p.name").text();
              const description = ele.find("p.s-fc4").text();
              return {
                id,
                coverImg,
                title,
                description
              };
            }).toArray();
          }
        }
        if (currentGroup.title) {
          groups.push(currentGroup);
        }
        return groups;
      }
      async function getMediaSource(musicItem, quality) {
        if (quality !== "standard") {
          return;
        }
        return {
          url: `https://music.163.com/song/media/outer/url?id=${musicItem.id}.mp3`
        };
      }
      var headers = {
        authority: "music.163.com",
        "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/84.0.4147.135 Safari/537.36",
        "content-type": "application/x-www-form-urlencoded",
        accept: "*/*",
        origin: "https://music.163.com",
        "sec-fetch-site": "same-origin",
        "sec-fetch-mode": "cors",
        "sec-fetch-dest": "empty",
        referer: "https://music.163.com/",
        "accept-language": "zh-CN,zh;q=0.9"
      };
      async function getRecommendSheetTags() {
        const data = {
          csrf_token: ""
        };
        const pae = getParamsAndEnc(JSON.stringify(data));
        const paeData = qs.stringify(pae);
        const res = (await (0, axios_1.default)({
          method: "post",
          url: "https://music.163.com/weapi/playlist/catalogue",
          headers,
          data: paeData
        })).data;
        const cats = res.categories;
        const map = {};
        const catData = Object.entries(cats).map((_) => {
          const tagData = {
            title: _[1],
            data: []
          };
          map[_[0]] = tagData;
          return tagData;
        });
        const pinned = [];
        res.sub.forEach((tag) => {
          const _tag = {
            id: tag.name,
            title: tag.name
          };
          if (tag.hot) {
            pinned.push(_tag);
          }
          map[tag.category].data.push(_tag);
        });
        return {
          pinned,
          data: catData
        };
      }
      async function getRecommendSheetsByTag(tag, page) {
        const pageSize2 = 20;
        const data = {
          cat: tag.id || "\u5168\u90E8",
          order: "hot",
          limit: pageSize2,
          offset: (page - 1) * pageSize2,
          total: true,
          csrf_token: ""
        };
        const pae = getParamsAndEnc(JSON.stringify(data));
        const paeData = qs.stringify(pae);
        const res = (await (0, axios_1.default)({
          method: "post",
          url: "https://music.163.com/weapi/playlist/list",
          headers,
          data: paeData
        })).data;
        const playLists = res.playlists.map((_) => ({
          id: _.id,
          artist: _.creator.nickname,
          title: _.name,
          artwork: _.coverImgUrl,
          playCount: _.playCount,
          createUserId: _.userId,
          createTime: _.createTime,
          description: _.description
        }));
        return {
          isEnd: !(res.more === true),
          data: playLists
        };
      }
      async function getMusicSheetInfo(sheet, page) {
        let trackIds = sheet._trackIds;
        if (!trackIds) {
          const id = sheet.id;
          const headers2 = {
            Referer: "https://y.music.163.com/",
            Origin: "https://y.music.163.com/",
            authority: "music.163.com",
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/84.0.4147.135 Safari/537.36"
          };
          const sheetDetail = (await axios_1.default.get(`https://music.163.com/api/v3/playlist/detail?id=${id}&n=5000`, {
            headers: headers2
          })).data;
          trackIds = sheetDetail.playlist.trackIds.map((_) => _.id);
        }
        const pageSize2 = 40;
        const currentPageIds = trackIds.slice((page - 1) * pageSize2, page * pageSize2);
        const res = await getValidMusicItems(currentPageIds);
        let extra = {};
        if (page <= 1) {
          extra = {
            _trackIds: trackIds
          };
        }
        return Object.assign({ isEnd: trackIds.length <= page * pageSize2, musicList: res }, extra);
      }
      module.exports = {
        platform: "\u7F51\u6613\u4E91\u97F3\u4E50",
        author: "Ray",
        version: "0.2.3",
        appVersion: ">0.1.0-alpha.0",
        srcUrl: "https://gitee.com/raycn120/musicfree/raw/master/netease.js",
        cacheControl: "no-store",
        hints: {
          importMusicSheet: [
            "\u7F51\u6613\u4E91\u79FB\u52A8\u7AEF\uFF1AAPP\u70B9\u51FB\u5206\u4EAB\uFF0C\u7136\u540E\u590D\u5236\u94FE\u63A5",
            "\u7F51\u6613\u4E91H5/PC\u7AEF\uFF1A\u590D\u5236URL\uFF0C\u6216\u8005\u76F4\u63A5\u8F93\u5165\u6B4C\u5355ID\u5373\u53EF",
            "\u9ED8\u8BA4\u6B4C\u5355\u65E0\u6CD5\u5BFC\u5165\uFF0C\u5148\u65B0\u5EFA\u4E00\u4E2A\u7A7A\u767D\u6B4C\u5355\u590D\u5236\u8FC7\u53BB\u518D\u5BFC\u5165\u65B0\u6B4C\u5355\u5373\u53EF",
            "\u5BFC\u5165\u8FC7\u7A0B\u4E2D\u4F1A\u8FC7\u6EE4\u6389\u6240\u6709VIP/\u8BD5\u542C/\u6536\u8D39\u97F3\u4E50\uFF0C\u5BFC\u5165\u65F6\u95F4\u548C\u6B4C\u5355\u5927\u5C0F\u6709\u5173\uFF0C\u8BF7\u8010\u5FC3\u7B49\u5F85"
          ]
        },
        supportedSearchType: ["music", "album", "sheet", "artist", "lyric"],
        async search(query, page, type) {
          if (type === "music") {
            return await searchMusic(query, page);
          }
          if (type === "album") {
            return await searchAlbum(query, page);
          }
          if (type === "artist") {
            return await searchArtist(query, page);
          }
          if (type === "sheet") {
            return await searchMusicSheet(query, page);
          }
          if (type === "lyric") {
            return await searchLyric(query, page);
          }
        },
        getMediaSource,
        getAlbumInfo,
        getLyric,
        getArtistWorks,
        importMusicSheet,
        getTopLists,
        getTopListDetail,
        getRecommendSheetTags,
        getMusicSheetInfo,
        getRecommendSheetsByTag
      };
    }
  });

  // build/static-e7bd91e69893e4ba91e99fb3e4b990efbc88e99d9e564950efbc89.cjs
  var require_static_e7bd91e69893e4ba91e99fb3e4b990efbc88e99d9e564950efbc89 = __commonJS({
    "build/static-e7bd91e69893e4ba91e99fb3e4b990efbc88e99d9e564950efbc89.cjs"() {
      (self.__MF_PLUGINS__ = self.__MF_PLUGINS__ || {})["\u7F51\u6613\u4E91\u97F3\u4E50\uFF08\u975EVIP\uFF09"] = require_VIP();
    }
  });
  require_static_e7bd91e69893e4ba91e99fb3e4b990efbc88e99d9e564950efbc89();
})();
