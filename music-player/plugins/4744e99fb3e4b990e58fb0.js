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

  // ../../../tmp/mf-plugins/GD音乐台.js
  var require_GD = __commonJS({
    "../../../tmp/mf-plugins/GD\u97F3\u4E50\u53F0.js"(exports, module) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var axios_1 = require_axios();
      var BASE_API = "https://music-api.gdstudio.xyz/api.php?btwaf=99801110";
      var picUrl = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzQyYTVmNSIvPjx0ZXh0IHg9IjUwIiB5PSI1MCIgZm9udC1zaXplPSIyNCIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5HRDwvdGV4dD48L3N2Zz4=";
      function getMusicSource() {
        const vars = env && env.getUserVariables && env.getUserVariables();
        return vars && vars.musicSource || "netease";
      }
      async function getArtworkUrl(pic_id, source) {
        if (!pic_id) return null;
        try {
          const response = await axios_1.default.get(BASE_API, {
            params: {
              types: "pic",
              source,
              id: pic_id,
              size: 500
            },
            timeout: 5e3
          });
          return response.data?.url || null;
        } catch (error) {
          console.error("[GD Studio] Get artwork error:", error.message);
          return null;
        }
      }
      function formatMusicItem(item, source) {
        return {
          id: item.id,
          title: item.name,
          artist: Array.isArray(item.artist) ? item.artist.join("/") : item.artist,
          album: item.album,
          artwork: picUrl,
          source,
          qualities: {
            "128k": { size: null },
            "192k": { size: null },
            "320k": { size: null },
            "flac": { size: null },
            "hires": { size: null }
          },
          _rawData: {
            ...item,
            pic_id: item.pic_id
          }
        };
      }
      function formatAlbumItem(item, source) {
        return {
          id: item.id,
          title: item.name,
          artist: Array.isArray(item.artist) ? item.artist.join("/") : item.artist,
          artwork: picUrl,
          description: "",
          source,
          _rawData: {
            ...item,
            pic_id: item.pic_id
          }
        };
      }
      function formatArtistItem(item, source) {
        return {
          id: item.id,
          name: item.name,
          avatar: picUrl,
          description: "",
          source,
          _rawData: item
        };
      }
      async function search(query, page = 1, type) {
        const musicSource = getMusicSource();
        let searchSource = musicSource;
        let pageSize = 20;
        let formatter = formatMusicItem;
        if (type === "album") {
          searchSource = `${musicSource}_album`;
          pageSize = 20;
          formatter = formatAlbumItem;
        } else if (type === "artist") {
          searchSource = `${musicSource}_artist`;
          pageSize = 20;
          formatter = formatArtistItem;
        } else if (type !== "music") {
          return { isEnd: true, data: [] };
        }
        try {
          const response = await axios_1.default.get(BASE_API, {
            params: {
              types: "search",
              source: searchSource,
              name: query,
              count: pageSize,
              pages: page
            },
            timeout: 1e4
          });
          const data = response.data;
          if (!Array.isArray(data)) {
            return { isEnd: true, data: [] };
          }
          return {
            isEnd: data.length < pageSize,
            data: data.map((item) => formatter(item, musicSource))
          };
        } catch (error) {
          console.error(`[GD Studio] Search ${type} error:`, error.message);
          return { isEnd: true, data: [] };
        }
      }
      async function getMediaSource(musicItem, quality) {
        const source = musicItem.source || getMusicSource();
        const trackId = musicItem.id;
        const qualityMap = {
          "128k": "128",
          "192k": "192",
          "320k": "320",
          "flac": "740",
          "hires": "999"
        };
        const br = qualityMap[quality] || "320";
        try {
          const response = await axios_1.default.get(BASE_API, {
            params: {
              types: "url",
              source,
              id: trackId,
              br
            },
            timeout: 1e4
          });
          const data = response.data;
          if (!data || !data.url) {
            return null;
          }
          return {
            url: data.url
          };
        } catch (error) {
          console.error("[GD Studio] Get media source error:", error.message);
          return null;
        }
      }
      async function getLyric(musicItem) {
        const source = musicItem.source || getMusicSource();
        const lyricId = musicItem._rawData?.lyric_id || musicItem.id;
        try {
          const response = await axios_1.default.get(BASE_API, {
            params: {
              types: "lyric",
              source,
              id: lyricId
            },
            timeout: 1e4
          });
          const data = response.data;
          if (!data) {
            return null;
          }
          let rawLrc = data.lyric || "";
          if (data.tlyric) {
            rawLrc += "\n" + data.tlyric;
          }
          return {
            rawLrc
          };
        } catch (error) {
          console.error("[GD Studio] Get lyric error:", error.message);
          return null;
        }
      }
      async function getAlbumInfo(albumItem, page = 1) {
        const source = albumItem.source || getMusicSource();
        const albumName = albumItem.title || albumItem.name;
        try {
          const response = await axios_1.default.get(BASE_API, {
            params: {
              types: "search",
              source: `${source}_album`,
              name: albumName,
              count: 50,
              pages: page
            },
            timeout: 1e4
          });
          const data = response.data;
          if (!Array.isArray(data)) {
            return { isEnd: true, musicList: [] };
          }
          return {
            isEnd: data.length < 50,
            musicList: data.map((item) => formatMusicItem(item, source))
          };
        } catch (error) {
          console.error("[GD Studio] Get album info error:", error.message);
          return { isEnd: true, musicList: [] };
        }
      }
      async function getMusicInfo(musicItem) {
        const source = musicItem.source || getMusicSource();
        const picId = musicItem._rawData?.pic_id;
        if (!picId) {
          return { artwork: picUrl };
        }
        const artworkUrl = await getArtworkUrl(picId, source);
        return {
          artwork: artworkUrl || picUrl
        };
      }
      async function getArtistWorks(artistItem, page = 1, type) {
        const source = artistItem.source || getMusicSource();
        const artistId = artistItem.id;
        if (type === "music") {
          try {
            const response = await axios_1.default.get(BASE_API, {
              params: {
                types: "search",
                source,
                name: artistItem.name,
                count: 50,
                pages: page
              },
              timeout: 1e4
            });
            const data = response.data;
            if (!Array.isArray(data)) {
              return { isEnd: true, data: [] };
            }
            return {
              isEnd: data.length < 50,
              data: data.map((item) => formatMusicItem(item, source))
            };
          } catch (error) {
            console.error("[GD Studio] Get artist music error:", error.message);
            return { isEnd: true, data: [] };
          }
        } else if (type === "album") {
          try {
            const response = await axios_1.default.get(BASE_API, {
              params: {
                types: "search",
                source: `${source}_album`,
                name: artistItem.name,
                count: 30,
                pages: page
              },
              timeout: 1e4
            });
            const data = response.data;
            if (!Array.isArray(data)) {
              return { isEnd: true, data: [] };
            }
            return {
              isEnd: data.length < 30,
              data: data.map((item) => formatAlbumItem(item, source))
            };
          } catch (error) {
            console.error("[GD Studio] Get artist albums error:", error.message);
            return { isEnd: true, data: [] };
          }
        }
        return { isEnd: true, data: [] };
      }
      module.exports = {
        platform: "GD\u97F3\u4E50\u53F0",
        author: "Toskysun",
        version: "1.0.0",
        srcUrl: "https://music.gdstudio.xyz",
        cacheControl: "no-cache",
        description: 'GD\u97F3\u4E50\u53F0 API \u63D2\u4EF6\n\n\u6570\u636E\u6765\u6E90\uFF1AGD\u97F3\u4E50\u53F0 (music.gdstudio.xyz)\n\u611F\u8C22 GD Studio \u63D0\u4F9B\u7684\u97F3\u4E50API\u670D\u52A1\n\u57FA\u4E8E\u5F00\u6E90\u9879\u76EE Meting & MKOnlineMusicPlayer\n\n\u4F7F\u7528\u987B\u77E5\uFF1A\n\u672C\u63D2\u4EF6\u4EC5\u4F9B\u5B66\u4E60\u4EA4\u6D41\u4F7F\u7528\uFF0C\u8BF7\u52FF\u7528\u4E8E\u5546\u4E1A\u7528\u9014\n\u6570\u636E\u6765\u81EA\u7F51\u7EDC\uFF0C\u4EC5\u9650\u5B66\u4E60\u53C2\u8003\uFF0C\u4E25\u7981\u4E0B\u8F7D\u3001\u4F20\u64AD\u6216\u5546\u7528\nAPI\u8BBF\u95EE\u9891\u7387\u9650\u5236\uFF1A5\u5206\u949F\u5185\u4E0D\u8D85\u8FC760\u6B21\u8BF7\u6C42\n\u641C\u7D22\u5217\u8868\u4F7F\u7528\u9ED8\u8BA4\u5C01\u9762\u4EE5\u51CF\u5C11API\u8BF7\u6C42\uFF0C\u64AD\u653E\u65F6\u663E\u793A\u771F\u5B9E\u5C01\u9762\n\u82E5\u4F7F\u7528\u672C\u63D2\u4EF6\uFF0C\u8BF7\u6CE8\u660E\u51FA\u5904"GD\u97F3\u4E50\u53F0(music.gdstudio.xyz)"\n\u5982\u9047\u95EE\u9898\u53EFQQ\u79C1\u4FE1\uFF1A473560795\n\n\u652F\u6301\u7684\u97F3\u4E50\u6E90\uFF08\u517113\u4E2A\u5E73\u53F0\uFF09\uFF1A\n\n\u7A33\u5B9A\u97F3\u4E50\u6E90\uFF08\u63A8\u8350\uFF09\uFF1A\nnetease - \u7F51\u6613\u4E91\u97F3\u4E50\nkuwo - \u9177\u6211\u97F3\u4E50\njoox - JOOX\u97F3\u4E50\n\n\u5176\u4ED6\u97F3\u4E50\u6E90\uFF1A\ntencent - QQ\u97F3\u4E50\nmigu - \u54AA\u5495\u97F3\u4E50\nkugou - \u9177\u72D7\u97F3\u4E50\nximalaya - \u559C\u9A6C\u62C9\u96C5\napple - Apple Music\ntidal - Tidal\nspotify - Spotify\nytmusic - YouTube Music\nqobuz - Qobuz\ndeezer - Deezer\n\n\u6CE8\u610F\uFF1A\u90E8\u5206\u97F3\u4E50\u6E90\u53EF\u80FD\u5931\u6548\uFF0C\u5EFA\u8BAE\u4F18\u5148\u4F7F\u7528\u7A33\u5B9A\u6E90\n\n\u4F7F\u7528\u65B9\u6CD5\uFF1A\n\u5728\u63D2\u4EF6\u8BBE\u7F6E\u4E2D\u627E\u5230"\u7528\u6237\u53D8\u91CF"\n\u5728"\u97F3\u4E50\u6E90"\u8F93\u5165\u6846\u4E2D\u8F93\u5165\u5E73\u53F0\u4EE3\u7801\uFF08\u5982\uFF1Anetease\uFF09\n\u7559\u7A7A\u5219\u9ED8\u8BA4\u4F7F\u7528 netease',
        // User variables for music source selection
        userVariables: [
          {
            key: "musicSource",
            name: "\u97F3\u4E50\u6E90",
            hint: "\u7559\u7A7A\u9ED8\u8BA4netease\uFF0C\u8BE6\u89C1\u63D2\u4EF6\u8BF4\u660E"
          }
        ],
        // Supported search types
        supportedSearchType: ["music", "album", "artist"],
        // Plugin methods
        search,
        getMediaSource,
        getLyric,
        getAlbumInfo,
        getArtistWorks,
        getMusicInfo
      };
    }
  });

  // build/static-4744e99fb3e4b990e58fb0.cjs
  var require_static_4744e99fb3e4b990e58fb0 = __commonJS({
    "build/static-4744e99fb3e4b990e58fb0.cjs"() {
      (self.__MF_PLUGINS__ = self.__MF_PLUGINS__ || {})["GD\u97F3\u4E50\u53F0"] = require_GD();
    }
  });
  require_static_4744e99fb3e4b990e58fb0();
})();
