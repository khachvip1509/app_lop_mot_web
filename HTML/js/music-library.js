window.MusicLibrary = (() => {
  const DATABASE_NAME = 'hocvui_music_library';
  const DATABASE_VERSION = 1;
  const STORE_NAME = 'songs';
  const ALLOWED_LICENSE = /^(?:pd(?:-[a-z0-9-]+)?|cc0|cc-zero|cc-by(?:-(?:1\.0|2\.0|2\.5|3\.0|4\.0))?|cc-by-sa-(?:1\.0|2\.0|2\.5|3\.0|4\.0))$/i;

  /** Opens the local music database and creates its song store when needed. */
  function openDatabase() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);
      request.onupgradeneeded = () => {
        if (!request.result.objectStoreNames.contains(STORE_NAME)) {
          request.result.createObjectStore(STORE_NAME, { keyPath: 'id' });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('Không thể mở thư viện nhạc trên thiết bị.'));
      request.onblocked = () => reject(new Error('Thư viện nhạc đang được mở ở tab khác. Hãy tải lại trang.'));
    });
  }

  /** Reads every song saved for this browser profile. */
  async function getAll() {
    const database = await openDatabase();
    return new Promise((resolve, reject) => {
      const transaction = database.transaction(STORE_NAME, 'readonly');
      const request = transaction.objectStore(STORE_NAME).getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('Không thể đọc danh sách bài hát.'));
      transaction.oncomplete = () => database.close();
      transaction.onerror = () => {
        database.close();
        reject(transaction.error || new Error('Không thể đọc danh sách bài hát.'));
      };
    });
  }

  /** Saves a song or updated song metadata in the local database. */
  async function save(song) {
    const database = await openDatabase();
    return new Promise((resolve, reject) => {
      const transaction = database.transaction(STORE_NAME, 'readwrite');
      transaction.objectStore(STORE_NAME).put(song);
      transaction.oncomplete = () => {
        database.close();
        resolve(song);
      };
      transaction.onerror = () => {
        database.close();
        reject(transaction.error || new Error('Không thể lưu bài hát trên thiết bị.'));
      };
      transaction.onabort = () => {
        database.close();
        reject(transaction.error || new Error('Lưu bài hát đã bị hủy.'));
      };
    });
  }

  /** Deletes one saved song from this browser profile. */
  async function remove(id) {
    const database = await openDatabase();
    return new Promise((resolve, reject) => {
      const transaction = database.transaction(STORE_NAME, 'readwrite');
      transaction.objectStore(STORE_NAME).delete(id);
      transaction.oncomplete = () => {
        database.close();
        resolve();
      };
      transaction.onerror = () => {
        database.close();
        reject(transaction.error || new Error('Không thể xóa bài hát.'));
      };
      transaction.onabort = () => {
        database.close();
        reject(transaction.error || new Error('Xóa bài hát đã bị hủy.'));
      };
    });
  }

  /** Extracts a video ID only from supported HTTPS YouTube video URLs. */
  function parseYouTubeVideoId(value) {
    let url;
    try {
      url = new URL(value);
    } catch (error) {
      return '';
    }
    if (url.protocol !== 'https:') return '';

    const hostname = url.hostname.toLowerCase();
    const pathname = url.pathname.replace(/\/+$/, '') || '/';
    let videoId = '';
    if (hostname === 'youtu.be') {
      const pathParts = pathname.split('/').filter(Boolean);
      if (pathParts.length === 1) videoId = pathParts[0];
    } else if (['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(hostname)) {
      if (pathname === '/watch') videoId = url.searchParams.get('v') || '';
      else {
        const match = pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)$/);
        if (match) videoId = match[1];
      }
    }
    return /^[A-Za-z0-9_-]{11}$/.test(videoId) ? videoId : '';
  }

  /** Searches Wikimedia Commons and returns only supported, openly licensed audio. */
  async function searchCommons(query) {
    const params = new URLSearchParams({
      action: 'query',
      generator: 'search',
      gsrsearch: `filetype:audio ${query}`,
      gsrnamespace: '6',
      gsrlimit: '30',
      prop: 'imageinfo',
      iiprop: 'url|mime|extmetadata',
      format: 'json',
      origin: '*'
    });
    const response = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`);
    if (!response.ok) throw new Error('Không thể tìm nhạc trên Wikimedia Commons lúc này.');
    const data = await response.json();
    const pages = Object.values(data.query?.pages || {});

    const audioProbe = document.createElement('audio');
    return pages.flatMap(page => {
      const info = page.imageinfo?.[0];
      const metadata = info?.extmetadata || {};
      const licenseCode = String(metadata.License?.value || '').trim();
      if (!info || !info.mime?.startsWith('audio/') || !audioProbe.canPlayType(info.mime) || !ALLOWED_LICENSE.test(licenseCode)) return [];

      return [{
        id: `commons-${page.pageid}`,
        title: stripMarkup(metadata.ObjectName?.value || page.title.replace(/^File:/, '')),
        artist: stripMarkup(metadata.Artist?.value || metadata.Credit?.value || ''),
        audioUrl: info.url,
        filePageUrl: info.descriptionurl,
        licenseCode,
        licenseName: stripMarkup(metadata.LicenseShortName?.value || metadata.UsageTerms?.value || licenseCode),
        licenseUrl: metadata.LicenseUrl?.value || info.descriptionurl,
        attribution: stripMarkup(metadata.Credit?.value || metadata.Artist?.value || ''),
        mimeType: info.mime
      }];
    });
  }

  /** Converts Commons metadata HTML into plain text for safe DOM rendering. */
  function stripMarkup(value) {
    const container = document.createElement('div');
    container.innerHTML = value;
    return (container.textContent || '').replace(/\s+/g, ' ').trim();
  }

  /** Downloads a Commons audio file into an offline-ready song record. */
  async function downloadSong(source) {
    const response = await fetch(source.audioUrl);
    if (!response.ok) throw new Error(`Không tải được tệp âm thanh “${source.title}”.`);
    const audio = await response.blob();
    if (!audio.size || !audio.type.startsWith('audio/')) {
      throw new Error('Tệp tải về không phải định dạng âm thanh hợp lệ.');
    }
    return {
      ...source,
      audio,
      visible: false,
      lyrics: [],
      lyricsLicense: '',
      lyricsLicenseUrl: '',
      lyricsSourceUrl: '',
      addedAt: new Date().toISOString()
    };
  }

  /** Parses timestamped LRC lyric lines and sorts them by playback time. */
  function parseLrc(contents) {
    const lines = [];
    const timestampPattern = /\[(\d{1,2}):([0-5]\d)(?:[.:](\d{1,3}))?\]/g;
    contents.split(/\r?\n/).forEach(line => {
      const timestamps = [...line.matchAll(timestampPattern)];
      const text = line.replace(timestampPattern, '').trim();
      if (!text || !timestamps.length) return;
      timestamps.forEach(match => {
        const fraction = match[3] ? Number(`0.${match[3]}`) : 0;
        lines.push({
          time: Number(match[1]) * 60 + Number(match[2]) + fraction,
          text
        });
      });
    });
    return lines.sort((first, second) => first.time - second.time);
  }

  return { getAll, save, remove, parseYouTubeVideoId, searchCommons, downloadSong, parseLrc };
})();
