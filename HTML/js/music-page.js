/** Loads published offline songs and creates karaoke players for the learner. */
document.addEventListener('DOMContentLoaded', async () => {
  const main = document.querySelector('#musicMain');
  if (!main) return;

  if (!window.isStudySubjectVisible('music')) {
    showUnavailable('Topic Âm nhạc hiện đang được phụ huynh ẩn.');
    return;
  }

  const list = document.querySelector('#musicSongs');
  const status = document.querySelector('#musicPageStatus');
  const objectUrls = [];

  /** Replaces the topic content with a message and a route back home. */
  function showUnavailable(message) {
    const section = document.createElement('section');
    section.className = 'section soft';
    const container = document.createElement('div');
    container.className = 'container';
    const heading = document.createElement('h2');
    heading.textContent = message;
    const home = document.createElement('a');
    home.className = 'btn';
    home.href = '../index.html';
    home.textContent = 'Quay về trang chủ';
    container.append(heading, home);
    section.appendChild(container);
    main.replaceChildren(section);
  }

  /** Renders the currently active lyric line and scrolls it into view. */
  function updateLyrics(songPlayer, lines, audio, previousIndex) {
    let activeIndex = -1;
    for (let index = 0; index < lines.length; index++) {
      if (lines[index].time > audio.currentTime) break;
      activeIndex = index;
    }
    if (activeIndex === previousIndex.value) return;
    previousIndex.value = activeIndex;
    lines.forEach((line, index) => {
      line.classList.toggle('karaoke-active', index === activeIndex);
      line.classList.toggle('karaoke-complete', index < activeIndex);
      if (index === activeIndex) line.setAttribute('aria-current', 'true');
      else line.removeAttribute('aria-current');
    });
    if (activeIndex >= 0) lines[activeIndex].scrollIntoView({ block: 'center', behavior: 'smooth' });
    songPlayer.dataset.activeLine = String(activeIndex);
  }

  /** Creates an embedded YouTube player without downloading the video or audio. */
  function createYouTubePlayer(song) {
    const videoId = window.MusicLibrary.parseYouTubeVideoId(song.videoUrl);
    if (!videoId || videoId !== song.videoId) return null;

    const card = document.createElement('article');
    card.className = 'music-player-card';
    const heading = document.createElement('h2');
    heading.textContent = song.title;
    const artist = document.createElement('p');
    artist.className = 'music-player-artist';
    artist.textContent = 'Phát trực tiếp từ YouTube';

    const embed = document.createElement('div');
    embed.className = 'music-youtube-embed';
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${videoId}?playsinline=1&rel=0`;
    frame.title = `YouTube: ${song.title}`;
    frame.allow = 'encrypted-media; picture-in-picture';
    frame.allowFullscreen = true;
    frame.loading = 'lazy';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';

    const note = document.createElement('p');
    note.className = 'music-attribution';
    const videoLink = document.createElement('a');
    videoLink.className = 'btn secondary';
    videoLink.href = `https://www.youtube.com/watch?v=${videoId}`;
    videoLink.target = '_blank';
    videoLink.rel = 'noopener noreferrer';
    videoLink.textContent = 'Mở video trên YouTube';
    if (window.location.protocol === 'file:') {
      note.textContent = 'Trang đang mở trực tiếp từ file:// nên YouTube không cho nhúng trình phát. Nút dưới đây mở đúng video đã chọn.';
      card.append(heading, artist, note, videoLink);
      return card;
    }

    embed.appendChild(frame);
    note.textContent = 'Video phát trực tiếp trên YouTube; không tải hoặc lưu audio trong thư viện. Nếu có phụ đề, bật CC trong trình phát.';
    card.append(heading, artist, embed, note, videoLink);
    return card;
  }

  /** Builds one player with playback, speed, attribution, and timed lyrics. */
  function createPlayer(song) {
    if (song.sourceType === 'youtube') return createYouTubePlayer(song);
    const card = document.createElement('article');
    card.className = 'music-player-card';
    const heading = document.createElement('h2');
    heading.textContent = song.title;
    const artist = document.createElement('p');
    artist.className = 'music-player-artist';
    artist.textContent = song.artist ? `Tác giả: ${song.artist}` : 'Bài hát dành cho bé';

    const audio = document.createElement('audio');
    audio.preload = 'metadata';
    audio.src = URL.createObjectURL(song.audio);
    objectUrls.push(audio.src);
    audio.onerror = () => {
      status.textContent = `Không phát được tệp âm thanh “${song.title}” trên trình duyệt này.`;
    };

    const controls = document.createElement('div');
    controls.className = 'music-player-controls';
    const playButton = document.createElement('button');
    playButton.type = 'button';
    playButton.className = 'btn';
    playButton.textContent = '▶ Phát';
    const pauseButton = document.createElement('button');
    pauseButton.type = 'button';
    pauseButton.className = 'btn secondary';
    pauseButton.textContent = '⏸ Tạm dừng';
    pauseButton.disabled = true;
    playButton.onclick = async () => {
      document.querySelectorAll('.music-player-card audio').forEach(otherAudio => {
        if (otherAudio !== audio) otherAudio.pause();
      });
      try {
        await audio.play();
      } catch (error) {
        console.error('Không thể phát bài hát:', error);
        status.textContent = 'Trình duyệt không phát được tệp này. Hãy thử bài hát khác.';
      }
    };
    pauseButton.onclick = () => audio.pause();
    audio.onplay = () => {
      playButton.disabled = true;
      pauseButton.disabled = false;
    };
    audio.onpause = () => {
      playButton.disabled = false;
      pauseButton.disabled = true;
    };

    const speedLabel = document.createElement('span');
    speedLabel.className = 'music-speed-label';
    speedLabel.textContent = 'Tốc độ:';
    const speedSelect = document.createElement('select');
    speedSelect.setAttribute('aria-label', `Tốc độ phát ${song.title}`);
    [
      ['0.75', 'Chậm 0.75×'],
      ['1', 'Bình thường 1×'],
      ['1.25', 'Nhanh 1.25×'],
      ['1.5', 'Nhanh 1.5×']
    ].forEach(([value, label]) => {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = label;
      speedSelect.appendChild(option);
    });
    speedSelect.onchange = () => {
      audio.playbackRate = Number(speedSelect.value);
    };
    controls.append(playButton, pauseButton, speedLabel, speedSelect);

    const lyricsWindow = document.createElement('div');
    lyricsWindow.className = 'karaoke-lyrics';
    lyricsWindow.setAttribute('aria-label', `Lời bài hát ${song.title}`);
    lyricsWindow.setAttribute('aria-live', 'polite');
    const lyricLines = song.lyrics.map(line => {
      const element = document.createElement('p');
      element.className = 'karaoke-line';
      element.textContent = line.text;
      lyricsWindow.appendChild(element);
      return element;
    });
    const previousIndex = { value: -1 };
    audio.ontimeupdate = () => updateLyrics(card, lyricLines, audio, previousIndex);
    audio.onended = () => updateLyrics(card, lyricLines, audio, previousIndex);

    const attribution = document.createElement('p');
    attribution.className = 'music-attribution';
    const audioLink = document.createElement('a');
    audioLink.href = song.filePageUrl;
    audioLink.target = '_blank';
    audioLink.rel = 'noopener noreferrer';
    audioLink.textContent = `Audio: ${song.licenseName}`;
    const lyricsLicenseLink = document.createElement('a');
    lyricsLicenseLink.href = song.lyricsLicenseUrl;
    lyricsLicenseLink.target = '_blank';
    lyricsLicenseLink.rel = 'noopener noreferrer';
    lyricsLicenseLink.textContent = `Lời: ${song.lyricsLicense}`;
    const lyricsSourceLink = document.createElement('a');
    lyricsSourceLink.href = song.lyricsSourceUrl;
    lyricsSourceLink.target = '_blank';
    lyricsSourceLink.rel = 'noopener noreferrer';
    lyricsSourceLink.textContent = `Nguồn lời: ${song.lyricsAttribution || 'xem nguồn'}`;
    attribution.append(
      audioLink,
      document.createTextNode(' · '),
      lyricsLicenseLink,
      document.createTextNode(' · '),
      lyricsSourceLink
    );
    card.append(heading, artist, audio, controls, lyricsWindow, attribution);
    return card;
  }

  try {
    const songs = (await window.MusicLibrary.getAll())
      .filter(song => song.visible && (
        song.sourceType === 'youtube'
          ? window.MusicLibrary.parseYouTubeVideoId(song.videoUrl) === song.videoId
          : song.audio && song.lyrics?.length && song.lyricsSourceUrl && song.lyricsLicenseUrl
      ))
      .sort((first, second) => first.title.localeCompare(second.title, 'vi'));
    list.replaceChildren();
    if (!songs.length) {
      status.textContent = 'Chưa có bài hát sẵn sàng. Phụ huynh có thể thêm link YouTube hoặc chuẩn bị audio karaoke trong Góc phụ huynh.';
      return;
    }
    status.textContent = `${songs.length} bài hát đã sẵn sàng. Video YouTube phát trực tiếp; audio đã có lời sẽ phát karaoke.`;
    songs.forEach(song => {
      const player = createPlayer(song);
      if (player) list.appendChild(player);
    });
  } catch (error) {
    console.error('Không thể tải thư viện nhạc:', error);
    status.textContent = 'Không thể mở thư viện nhạc trên thiết bị này.';
  }

  window.addEventListener('pagehide', () => {
    objectUrls.forEach(url => URL.revokeObjectURL(url));
  }, { once: true });
});
