/** Adds the licensed music search and offline library to the PIN-protected parent page. */
document.addEventListener('DOMContentLoaded', () => {
  const LYRICS_LICENSES = {
    'Public Domain': 'https://creativecommons.org/publicdomain/mark/1.0/',
    CC0: 'https://creativecommons.org/publicdomain/zero/1.0/',
    'CC BY': 'https://creativecommons.org/licenses/by/4.0/',
    'CC BY-SA': 'https://creativecommons.org/licenses/by-sa/4.0/'
  };
  const app = document.querySelector('#parentApp');
  if (!app) return;

  const panel = document.createElement('section');
  panel.className = 'dash-card parent-music-library';
  panel.innerHTML = `
    <h2>🎵 Quản lý Âm nhạc</h2>
    <p>Tìm audio Public Domain/Creative Commons trên Wikimedia Commons hoặc thêm link YouTube để phát trực tuyến. Video YouTube không tải audio về máy; phụ đề (nếu có) do YouTube cung cấp. Với audio tải về, phụ huynh cần gắn tệp .lrc có mốc thời gian từ nguồn được phép sử dụng trước khi bật karaoke.</p>
    <label class="music-topic-toggle"><input id="musicTopicEnabled" type="checkbox"> Hiển thị topic Âm nhạc cho bé</label>
    <form class="music-youtube-form" id="musicYouTubeForm">
      <h3>Thêm bài hát từ YouTube</h3>
      <label for="musicYouTubeTitle">Tên bài hát</label>
      <input id="musicYouTubeTitle" type="text" maxlength="120" required placeholder="Ví dụ: Chào người bạn mới đến">
      <label for="musicYouTubeUrl">Link video YouTube</label>
      <input id="musicYouTubeUrl" type="url" required placeholder="https://www.youtube.com/watch?v=...">
      <button class="btn" type="submit">Thêm link vào thư viện</button>
    </form>
    <form class="music-search-form" id="musicSearchForm">
      <label for="musicSearchQuery">Tìm bài hát hoặc từ khóa</label>
      <div class="music-search-row"><input id="musicSearchQuery" type="search" minlength="2" required placeholder="Ví dụ: children song"><button class="btn" type="submit">Tìm nhạc</button></div>
    </form>
    <p class="music-library-status" id="musicLibraryStatus" role="status"></p>
    <div class="music-search-results" id="musicSearchResults"></div>
    <div class="music-library-heading"><h3>Bài hát đã lưu</h3><input id="musicLibraryFilter" type="search" placeholder="Lọc danh sách đã lưu" aria-label="Lọc danh sách bài hát đã lưu"></div>
    <div class="music-library-list" id="musicLibraryList"></div>`;
  app.prepend(panel);

  const status = panel.querySelector('#musicLibraryStatus');
  const results = panel.querySelector('#musicSearchResults');
  const libraryList = panel.querySelector('#musicLibraryList');
  const topicToggle = panel.querySelector('#musicTopicEnabled');
  const currentVisibility = window.getStudyVisibility();
  topicToggle.checked = !currentVisibility.hiddenSubjects.includes('music');

  /** Pauses every preview except the one the parent just selected. */
  function pausePreviews(except = null) {
    panel.querySelectorAll('.music-preview-audio').forEach(audio => {
      if (audio !== except) audio.pause();
    });
  }

  /** Shows parent-facing progress and errors without inserting untrusted markup. */
  function setStatus(message, isError = false) {
    status.textContent = message;
    status.className = `music-library-status${isError ? ' visibility-error' : ''}`;
  }

  /** Persists whether the learner can open the music topic. */
  function saveTopicVisibility() {
    const visibility = window.getStudyVisibility();
    const hiddenSubjects = new Set(visibility.hiddenSubjects);
    if (topicToggle.checked) hiddenSubjects.delete('music');
    else hiddenSubjects.add('music');
    try {
      window.saveStudyVisibility({
        hiddenSubjects: [...hiddenSubjects],
        hiddenTopics: visibility.hiddenTopics
      });
      setStatus('Đã lưu cài đặt topic Âm nhạc. Hãy tải lại trang để cập nhật liên kết.');
    } catch (error) {
      console.error('Không thể lưu cài đặt topic Âm nhạc:', error);
      setStatus('Không thể lưu cài đặt topic Âm nhạc.', true);
    }
  }

  /** Creates an external link that credits the Commons file and its license. */
  function makeSourceLink(url, text, className = '') {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = text;
    if (className) link.className = className;
    return link;
  }

  /** Downloads a search result into IndexedDB for offline playback. */
  async function addSong(source, button) {
    pausePreviews();
    button.disabled = true;
    button.textContent = 'Đang tải...';
    try {
      const saved = (await window.MusicLibrary.getAll()).some(song => song.id === source.id);
      if (saved) {
        setStatus('Bài hát này đã có trong thư viện.');
        return;
      }
      const song = await window.MusicLibrary.downloadSong(source);
      await window.MusicLibrary.save(song);
      setStatus('Đã tải audio về thư viện trên thiết bị này. Cần gắn lời LRC được cấp phép trước khi bé có thể nghe.');
      await renderLibrary();
    } catch (error) {
      console.error('Không thể tải bài hát:', error);
      setStatus(error.message || 'Không thể tải bài hát.', true);
    } finally {
      button.disabled = false;
      button.textContent = 'Tải về và thêm';
    }
  }

  /** Saves a validated YouTube link for streaming in the learner's topic. */
  async function addYouTubeSong(event) {
    event.preventDefault();
    const titleInput = panel.querySelector('#musicYouTubeTitle');
    const urlInput = panel.querySelector('#musicYouTubeUrl');
    const videoUrl = urlInput.value.trim();
    const videoId = window.MusicLibrary.parseYouTubeVideoId(videoUrl);
    if (!videoId) {
      setStatus('Nhập link HTTPS của một video YouTube hợp lệ.', true);
      return;
    }
    const title = titleInput.value.trim();
    if (!title) {
      setStatus('Nhập tên bài hát trước khi thêm link.', true);
      return;
    }

    const song = {
      id: `youtube-${videoId}`,
      sourceType: 'youtube',
      videoId,
      videoUrl: `https://www.youtube.com/watch?v=${videoId}`,
      title,
      artist: '',
      visible: true,
      lyrics: [],
      addedAt: new Date().toISOString()
    };
    try {
      const saved = (await window.MusicLibrary.getAll()).some(existing => existing.id === song.id);
      if (saved) {
        setStatus('Video YouTube này đã có trong thư viện.');
        return;
      }
      await window.MusicLibrary.save(song);
      panel.querySelector('#musicYouTubeForm').reset();
      setStatus('Đã thêm link. Bài hát sẽ phát trực tiếp từ YouTube, không tải audio về thiết bị.');
      await renderLibrary();
    } catch (error) {
      console.error('Không thể thêm link YouTube:', error);
      setStatus(error.message || 'Không thể thêm video YouTube vào thư viện.', true);
    }
  }

  /** Renders Commons results and their license/attribution information. */
  function renderSearchResults(songs) {
    results.replaceChildren();
    if (!songs.length) {
      const empty = document.createElement('p');
      empty.className = 'music-empty';
      empty.textContent = 'Không tìm thấy audio có giấy phép phù hợp. Hãy thử từ khóa khác.';
      results.appendChild(empty);
      return;
    }

    songs.forEach(song => {
      const card = document.createElement('article');
      card.className = 'music-search-result';
      const heading = document.createElement('h4');
      heading.textContent = song.title;
      const artist = document.createElement('p');
      artist.textContent = song.artist ? `Tác giả: ${song.artist}` : 'Chưa ghi rõ tác giả';
      const license = document.createElement('p');
      license.className = 'music-license';
      license.append('Giấy phép: ', makeSourceLink(song.licenseUrl, song.licenseName));
      const sourceLink = makeSourceLink(song.filePageUrl, 'Xem trang nguồn và điều kiện sử dụng');
      const previewAudio = document.createElement('audio');
      previewAudio.className = 'music-preview-audio';
      previewAudio.controls = true;
      previewAudio.preload = 'none';
      previewAudio.hidden = true;
      previewAudio.src = song.audioUrl;
      previewAudio.setAttribute('aria-label', `Nghe thử ${song.title}`);
      const previewButton = document.createElement('button');
      previewButton.type = 'button';
      previewButton.className = 'btn secondary';
      previewButton.textContent = '▶ Nghe thử';
      previewButton.onclick = async () => {
        if (!previewAudio.paused) {
          previewAudio.pause();
          return;
        }
        pausePreviews(previewAudio);
        previewAudio.hidden = false;
        try {
          await previewAudio.play();
        } catch (error) {
          console.error('Không thể phát thử bài hát:', error);
          setStatus('Không thể phát thử audio này trên trình duyệt. Hãy xem trang nguồn để kiểm tra định dạng.', true);
        }
      };
      previewAudio.onplay = () => {
        previewButton.textContent = '⏸ Dừng nghe thử';
      };
      previewAudio.onpause = () => {
        previewButton.textContent = '▶ Nghe thử';
      };
      previewAudio.onerror = () => {
        setStatus('Không thể tải bản nghe thử từ nguồn audio.', true);
      };
      const addButton = document.createElement('button');
      addButton.type = 'button';
      addButton.className = 'btn';
      addButton.textContent = 'Tải về và thêm';
      addButton.onclick = () => addSong(song, addButton);
      card.append(heading, artist, license, sourceLink, previewButton, previewAudio, addButton);
      results.appendChild(card);
    });
  }

  /** Updates a saved track's visible state in the local database. */
  async function setSongVisible(song, visible) {
    if (visible && song.sourceType !== 'youtube' && (!song.lyrics?.length || !song.lyricsSourceUrl || !song.lyricsLicenseUrl)) {
      setStatus('Chỉ có lời karaoke đã được cấp phép và có mốc thời gian mới được hiển thị.', true);
      await renderLibrary();
      return;
    }
    try {
      await window.MusicLibrary.save({ ...song, visible });
      setStatus(visible ? 'Bài hát đã sẵn sàng cho bé.' : 'Đã ẩn bài hát khỏi topic Âm nhạc.');
    } catch (error) {
      console.error('Không thể cập nhật trạng thái bài hát:', error);
      setStatus('Không thể cập nhật trạng thái bài hát.', true);
      await renderLibrary();
    }
  }

  /** Attaches licensed time-coded LRC lyrics and publishes the ready track. */
  async function attachLyrics(song, form) {
    const file = form.querySelector('input[type="file"]').files[0];
    const license = form.querySelector('select').value;
    const sourceUrl = form.querySelector('input[type="url"]').value.trim();
    const attribution = form.querySelector('input[data-lyrics-attribution]').value.trim();
    if (!file || !license || !sourceUrl || !attribution || !form.querySelector('input[type="checkbox"]').checked) {
      setStatus('Chọn tệp LRC, giấy phép, nguồn lời, ghi công và xác nhận quyền sử dụng.', true);
      return;
    }
    let parsedSource;
    try {
      parsedSource = new URL(sourceUrl);
    } catch (error) {
      setStatus('Nhập địa chỉ trang nguồn lời hợp lệ.', true);
      return;
    }
    if (parsedSource.protocol !== 'https:') {
      setStatus('Nguồn lời phải là một trang HTTPS có thông tin giấy phép.', true);
      return;
    }

    try {
      const lyrics = window.MusicLibrary.parseLrc(await file.text());
      if (!lyrics.length) throw new Error('Tệp LRC không có dòng lời kèm mốc thời gian hợp lệ.');
      await window.MusicLibrary.save({
        ...song,
        lyrics,
        lyricsLicense: license,
        lyricsLicenseUrl: LYRICS_LICENSES[license],
        lyricsSourceUrl: sourceUrl,
        lyricsAttribution: attribution,
        visible: true
      });
      setStatus('Đã lưu lời karaoke có mốc thời gian; bài hát đã sẵn sàng cho bé.');
      await renderLibrary();
    } catch (error) {
      console.error('Không thể gắn lời karaoke:', error);
      setStatus(error.message || 'Không thể đọc tệp lời karaoke.', true);
    }
  }

  /** Downloads the stored audio file to the device's Downloads folder. */
  function downloadStoredFile(song) {
    const url = URL.createObjectURL(song.audio);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${song.title.replace(/[\\/:*?"<>|]/g, '_')}.${song.mimeType.split('/')[1] || 'audio'}`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /** Builds one parent-managed song card with visibility, lyrics, and delete actions. */
  function createSongCard(song) {
    const card = document.createElement('article');
    card.className = 'music-library-song';
    const isYouTube = song.sourceType === 'youtube';
    const heading = document.createElement('h4');
    heading.textContent = song.title;
    const artist = document.createElement('p');
    artist.textContent = song.artist ? `Tác giả: ${song.artist}` : 'Chưa ghi rõ tác giả';
    const license = document.createElement('p');
    license.className = 'music-license';
    if (isYouTube) {
      license.append('Phát trực tiếp từ YouTube · ', makeSourceLink(song.videoUrl, 'Mở video'));
    } else {
      license.append('Audio: ', makeSourceLink(song.licenseUrl, song.licenseName), ' · ', makeSourceLink(song.filePageUrl, 'Nguồn'));
    }

    const actions = document.createElement('div');
    actions.className = 'music-library-actions';
    const visibleLabel = document.createElement('label');
    visibleLabel.className = 'music-song-visibility';
    const visibleInput = document.createElement('input');
    visibleInput.type = 'checkbox';
    visibleInput.checked = Boolean(song.visible);
    visibleInput.disabled = !isYouTube && !song.lyrics?.length;
    visibleInput.onchange = () => setSongVisible(song, visibleInput.checked);
    visibleLabel.append(visibleInput, document.createTextNode(isYouTube || song.lyrics?.length ? 'Hiển thị cho bé' : 'Chưa có lời karaoke'));
    let downloadButton;
    if (!isYouTube) {
      downloadButton = document.createElement('button');
      downloadButton.type = 'button';
      downloadButton.className = 'btn secondary';
      downloadButton.textContent = 'Tải tệp audio';
      downloadButton.onclick = () => downloadStoredFile(song);
    }
    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'btn danger';
    deleteButton.textContent = 'Xóa';
    deleteButton.onclick = async () => {
      if (!confirm(`Xóa “${song.title}” khỏi thư viện trên thiết bị này?`)) return;
      try {
        await window.MusicLibrary.remove(song.id);
        setStatus('Đã xóa bài hát.');
        await renderLibrary();
      } catch (error) {
        console.error('Không thể xóa bài hát:', error);
        setStatus('Không thể xóa bài hát.', true);
      }
    };
    actions.append(visibleLabel);
    if (downloadButton) actions.appendChild(downloadButton);
    actions.appendChild(deleteButton);

    const lyricsHelp = document.createElement('p');
    lyricsHelp.className = 'music-lyrics-help';
    lyricsHelp.textContent = isYouTube
      ? 'Video phát trong trình phát YouTube. Nếu có phụ đề, bé có thể bật CC ngay trong trình phát.'
      : song.lyrics?.length
        ? `Đã có ${song.lyrics.length} dòng lời karaoke · ${song.lyricsLicense}`
        : 'Để đồng bộ karaoke, chọn tệp .lrc có mốc thời gian và giấy phép/nguồn lời rõ ràng.';

    if (isYouTube) {
      card.append(heading, artist, license, actions, lyricsHelp);
      return card;
    }
    const lyricsForm = document.createElement('form');
    lyricsForm.className = 'music-lyrics-form';
    const fileLabel = document.createElement('label');
    fileLabel.textContent = 'Tệp lời karaoke (.lrc)';
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = '.lrc,text/plain';
    fileInput.required = true;
    fileLabel.appendChild(fileInput);
    const licenseLabel = document.createElement('label');
    licenseLabel.textContent = 'Giấy phép lời';
    const licenseSelect = document.createElement('select');
    licenseSelect.required = true;
    licenseSelect.innerHTML = '<option value="">Chọn giấy phép</option><option value="Public Domain">Public Domain</option><option value="CC0">CC0</option><option value="CC BY">CC BY 4.0</option><option value="CC BY-SA">CC BY-SA 4.0</option>';
    licenseLabel.appendChild(licenseSelect);
    const sourceLabel = document.createElement('label');
    sourceLabel.textContent = 'Trang nguồn ghi giấy phép lời';
    const sourceInput = document.createElement('input');
    sourceInput.type = 'url';
    sourceInput.required = true;
    sourceInput.placeholder = 'https://...';
    sourceLabel.appendChild(sourceInput);
    const attributionLabel = document.createElement('label');
    attributionLabel.textContent = 'Tác giả/ghi công theo giấy phép';
    const attributionInput = document.createElement('input');
    attributionInput.type = 'text';
    attributionInput.required = true;
    attributionInput.dataset.lyricsAttribution = 'true';
    attributionInput.placeholder = 'Tên tác giả hoặc “Không yêu cầu”';
    attributionLabel.appendChild(attributionInput);
    const rightsLabel = document.createElement('label');
    rightsLabel.className = 'music-rights-confirm';
    const rightsInput = document.createElement('input');
    rightsInput.type = 'checkbox';
    rightsInput.required = true;
    rightsLabel.append(rightsInput, document.createTextNode('Tôi đã kiểm tra giấy phép và được quyền sử dụng lời này.'));
    const attachButton = document.createElement('button');
    attachButton.type = 'submit';
    attachButton.className = 'btn yellow';
    attachButton.textContent = song.lyrics?.length ? 'Cập nhật lời karaoke' : 'Gắn lời karaoke';
    lyricsForm.append(fileLabel, licenseLabel, sourceLabel, attributionLabel, rightsLabel, attachButton);
    lyricsForm.onsubmit = event => {
      event.preventDefault();
      attachLyrics(song, lyricsForm);
    };

    card.append(heading, artist, license, actions, lyricsHelp, lyricsForm);
    return card;
  }

  /** Refreshes the saved library using the parent's current search filter. */
  async function renderLibrary() {
    const filter = panel.querySelector('#musicLibraryFilter').value.trim().toLocaleLowerCase();
    const songs = await window.MusicLibrary.getAll();
    libraryList.replaceChildren();
    const matching = songs
      .filter(song => `${song.title} ${song.artist || ''}`.toLocaleLowerCase().includes(filter))
      .sort((first, second) => first.title.localeCompare(second.title, 'vi'));
    if (!matching.length) {
      const empty = document.createElement('p');
      empty.className = 'music-empty';
      empty.textContent = songs.length ? 'Không có bài hát khớp từ khóa.' : 'Chưa có bài hát nào. Tìm audio hoặc thêm link YouTube.';
      libraryList.appendChild(empty);
      return;
    }
    matching.forEach(song => libraryList.appendChild(createSongCard(song)));
  }

  panel.querySelector('#musicSearchForm').onsubmit = async event => {
    event.preventDefault();
    pausePreviews();
    results.replaceChildren();
    setStatus('Đang tìm trong Wikimedia Commons...');
    const query = panel.querySelector('#musicSearchQuery').value.trim();
    try {
      const songs = await window.MusicLibrary.searchCommons(query);
      renderSearchResults(songs);
      setStatus(`Tìm thấy ${songs.length} audio có giấy phép được hỗ trợ. Hãy kiểm tra trang nguồn và nội dung trước khi thêm.`);
    } catch (error) {
      console.error('Không thể tìm nhạc:', error);
      setStatus(error.message || 'Không thể tìm nhạc. Kiểm tra kết nối Internet rồi thử lại.', true);
    }
  };
  panel.querySelector('#musicYouTubeForm').onsubmit = addYouTubeSong;
  topicToggle.onchange = saveTopicVisibility;
  panel.querySelector('#musicLibraryFilter').oninput = () => {
    renderLibrary().catch(error => {
      console.error('Không thể lọc thư viện nhạc:', error);
      setStatus('Không thể đọc thư viện nhạc.', true);
    });
  };

  renderLibrary().catch(error => {
    console.error('Không thể tải thư viện nhạc:', error);
    setStatus(error.message || 'Không thể tải thư viện nhạc.', true);
  });
});
