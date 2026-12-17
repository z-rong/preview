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

  // ../../../tmp/mf-plugins/喜马拉雅_竹侣.js
  var require__ = __commonJS({
    "../../../tmp/mf-plugins/\u559C\u9A6C\u62C9\u96C5_\u7AF9\u4FA3.js"(exports, module) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var axios_1 = require_axios();
      var dayjs = require_dayjs();
      function formatArtwork(url) {
        if (!url) return null;
        if (url.startsWith("//")) return `https:${url}`;
        if (url.startsWith("http")) return url;
        return `https:${url}`;
      }
      function isMusicPaid(item) {
        if (item.is_paid === true) return true;
        if (item.isPaid === true) return true;
        if (item.price_type_enum > 0) return true;
        if (item.price_types && Array.isArray(item.price_types) && item.price_types.length > 0) return true;
        if (item.price > 0) return true;
        const hasPlayUrl = !!(item.play_path_64 || item.play_path_32 || item.play_path_aacv224 || item.play_path_aacv164 || item.playUrl64 || item.playUrl32 || item.playPathAacv224 || item.playPathAacv164);
        return !hasPlayUrl;
      }
      function isAlbumPaid(item) {
        if (item.is_paid === true) return true;
        if (item.isPaid === true) return true;
        if (item.price_type_enum > 0) return true;
        if (item.price_types && Array.isArray(item.price_types) && item.price_types.length > 0) return true;
        if (item.price > 0) return true;
        return false;
      }
      function formatMusicItem(item, artistName) {
        const isPaid = isMusicPaid(item);
        const title = isPaid ? `[\u4ED8\u8D39] ${item.title}` : item.title;
        return {
          id: item.id || item.trackId,
          artist: artistName || item.nickname || item.artist,
          title,
          rawTitle: item.title,
          album: item.album_title || item.albumTitle || item.album,
          duration: item.duration,
          artwork: formatArtwork(item.cover_path || item.coverLarge || item.coverPath || item.cover),
          isPaid,
          play_path_64: item.play_path_64,
          play_path_32: item.play_path_32,
          play_path_aacv224: item.play_path_aacv224,
          play_path_aacv164: item.play_path_aacv164,
          playUrl64: item.playUrl64,
          playUrl32: item.playUrl32,
          playPathAacv224: item.playPathAacv224,
          playPathAacv164: item.playPathAacv164
        };
      }
      function formatAlbumItem(item) {
        const isPaid = isAlbumPaid(item);
        const title = isPaid ? `[\u4ED8\u8D39] ${item.title}` : item.title;
        return {
          id: item.id || item.albumId,
          artist: item.nickname || item.artist,
          title,
          rawTitle: item.title,
          artwork: formatArtwork(item.cover_path || item.coverPath || item.cover || item.albumImage),
          description: item.intro || item.description,
          isPaid,
          date: item.updated_at ? dayjs(item.updated_at).format("YYYY-MM-DD") : item.updatedAt ? dayjs(item.updatedAt).format("YYYY-MM-DD") : item.created_at ? dayjs(item.created_at).format("YYYY-MM-DD") : null
        };
      }
      async function searchBase(query, page, core) {
        try {
          const response = await axios_1.default.get("https://www.ximalaya.com/revision/search", {
            params: {
              kw: query,
              page,
              core,
              spellchecker: true,
              condition: "relation",
              rows: 20,
              device: "web"
            },
            timeout: 1e4,
            headers: {
              "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
            }
          });
          return response.data;
        } catch (error) {
          console.error("\u641C\u7D22\u8BF7\u6C42\u5931\u8D25:", error.message);
          return { ret: 500, data: { result: { response: { docs: [], totalPage: 0 } } } };
        }
      }
      async function searchMusic(query, page) {
        const res = await searchBase(query, page, "track");
        if (res.ret !== 200 || !res.data?.result?.response) {
          return {
            isEnd: true,
            data: []
          };
        }
        const response = res.data.result.response;
        const docs = response.docs || [];
        const totalPage = response.totalPage || 1;
        const musicList = docs.map((item) => formatMusicItem(item, item.nickname));
        return {
          isEnd: page >= totalPage,
          data: musicList
        };
      }
      async function searchAlbum(query, page) {
        const res = await searchBase(query, page, "album");
        if (res.ret !== 200 || !res.data?.result?.response) {
          return {
            isEnd: true,
            data: []
          };
        }
        const response = res.data.result.response;
        const docs = response.docs || [];
        const totalPage = response.totalPage || 1;
        const albumList = docs.map(formatAlbumItem);
        return {
          isEnd: page >= totalPage,
          data: albumList
        };
      }
      async function getAlbumInfo(albumItem, page = 1) {
        try {
          const albumId = typeof albumItem === "object" ? albumItem.id : albumItem;
          const artistName = typeof albumItem === "object" ? albumItem.artist : null;
          const albumIsPaid = typeof albumItem === "object" ? albumItem.isPaid : false;
          const response = await axios_1.default.get("http://mobwsa.ximalaya.com/mobile/playlist/album/page", {
            params: {
              albumId,
              pageId: page
            },
            timeout: 1e4
          });
          const data = response.data;
          if (data.ret !== 0 || !data.list) {
            return {
              isEnd: true,
              albumItem: { worksNum: 0, isPaid: albumIsPaid },
              musicList: []
            };
          }
          const musicList = data.list.map((item) => formatMusicItem(item, artistName));
          const totalCount = data.totalCount || 0;
          const pageSize = data.pageSize || 20;
          const maxPageId = data.maxPageId || Math.ceil(totalCount / pageSize);
          return {
            isEnd: page >= maxPageId,
            albumItem: {
              worksNum: totalCount,
              isPaid: albumIsPaid
            },
            musicList
          };
        } catch (error) {
          console.error("\u83B7\u53D6\u4E13\u8F91\u8BE6\u60C5\u5931\u8D25:", error.message);
          return {
            isEnd: true,
            albumItem: { worksNum: 0, isPaid: false },
            musicList: []
          };
        }
      }
      async function getMediaSource(musicItem, quality) {
        try {
          console.log("\u83B7\u53D6\u64AD\u653E\u5730\u5740 - \u6B4C\u66F2:", musicItem.rawTitle || musicItem.title);
          let playUrl = null;
          let sourceType = "";
          if (musicItem.play_path_aacv224) {
            playUrl = musicItem.play_path_aacv224;
            sourceType = "play_path_aacv224";
          } else if (musicItem.playPathAacv224) {
            playUrl = musicItem.playPathAacv224;
            sourceType = "playPathAacv224";
          } else if (musicItem.play_path_64) {
            playUrl = musicItem.play_path_64;
            sourceType = "play_path_64";
          } else if (musicItem.playUrl64) {
            playUrl = musicItem.playUrl64;
            sourceType = "playUrl64";
          } else if (musicItem.play_path_32) {
            playUrl = musicItem.play_path_32;
            sourceType = "play_path_32";
          } else if (musicItem.playUrl32) {
            playUrl = musicItem.playUrl32;
            sourceType = "playUrl32";
          } else if (musicItem.play_path_aacv164) {
            playUrl = musicItem.play_path_aacv164;
            sourceType = "play_path_aacv164";
          } else if (musicItem.playPathAacv164) {
            playUrl = musicItem.playPathAacv164;
            sourceType = "playPathAacv164";
          }
          if (playUrl) {
            console.log(`\u627E\u5230\u64AD\u653E\u5730\u5740 [${sourceType}]`);
            if (playUrl.startsWith("//")) {
              playUrl = `https:${playUrl}`;
            }
            return { url: playUrl };
          }
          console.log("\u672A\u627E\u5230\u64AD\u653E\u5730\u5740 - \u53EF\u80FD\u4E3A\u4ED8\u8D39\u5185\u5BB9");
          return null;
        } catch (error) {
          console.error("\u83B7\u53D6\u64AD\u653E\u5730\u5740\u5931\u8D25:", error.message);
          return null;
        }
      }
      async function search(query, page, type) {
        if (type === "music") {
          return searchMusic(query, page);
        } else if (type === "album") {
          return searchAlbum(query, page);
        }
        return {
          isEnd: true,
          data: []
        };
      }
      module.exports = {
        platform: "\u559C\u9A6C\u62C9\u96C5(\u516C\u5F00API)",
        author: "\u7AF9\u4F40",
        version: "0.6.2",
        supportedSearchType: ["music", "album"],
        srcUrl: "https://raw.gitcode.com/Crystim/mfp/raw/main/%E5%96%9C%E9%A9%AC%E6%8B%89%E9%9B%85_%E7%AB%B9%E4%BE%A3.js",
        cacheControl: "no-cache",
        search,
        getAlbumInfo,
        getMediaSource
      };
    }
  });

  // build/static-e5969ce9a9ace68b89e99b855fe7abb9e4bea3.cjs
  var require_static_e5969ce9a9ace68b89e99b855fe7abb9e4bea3 = __commonJS({
    "build/static-e5969ce9a9ace68b89e99b855fe7abb9e4bea3.cjs"() {
      (self.__MF_PLUGINS__ = self.__MF_PLUGINS__ || {})["\u559C\u9A6C\u62C9\u96C5_\u7AF9\u4FA3"] = require__();
    }
  });
  require_static_e5969ce9a9ace68b89e99b855fe7abb9e4bea3();
})();
