/** Renders the shared site header and marks the current page in navigation. */
(() => {
  const siteRoot = new URL('../', document.currentScript.src);
  const pages = [
    { label: 'Trang chủ', path: 'index.html' },
    { label: 'Toán', path: 'pages/math.html' },
    { label: 'Tiếng Việt', path: 'pages/vietnamese.html' },
    { label: 'Tiếng Anh', path: 'pages/english.html' },
    { label: 'IQ', path: 'pages/iq.html' },
    { label: 'Âm nhạc', path: 'pages/music.html' },
    { label: 'Câu đố', path: 'pages/riddles.html' },
    { label: 'Giải trí', path: 'pages/entertainment.html' },
    { label: 'Thành tích', path: 'pages/achievements.html' },
    { label: 'Góc phụ huynh', path: 'pages/parent.html' }
  ];
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const rootPath = siteRoot.pathname.replace(/\/+$/, '');
  const homePath = new URL('index.html', siteRoot).pathname;
  const activePath = currentPath === rootPath || currentPath === `${rootPath}/` || currentPath === homePath
    ? homePath
    : currentPath;

  const header = document.createElement('header');
  header.className = 'header';
  const container = document.createElement('div');
  container.className = 'container nav';

  const logo = document.createElement('a');
  logo.className = 'logo';
  logo.href = new URL('index.html', siteRoot).href;
  const star = document.createElement('b');
  star.textContent = '★';
  logo.append(star, document.createTextNode('Học Vui Lớp 1'));

  const navigation = document.createElement('nav');
  navigation.className = 'links';
  navigation.setAttribute('aria-label', 'Điều hướng chính');
  pages.forEach(page => {
    const link = document.createElement('a');
    link.href = new URL(page.path, siteRoot).href;
    link.textContent = page.label;
    if (new URL(page.path, siteRoot).pathname === activePath) {
      link.className = 'active';
      link.setAttribute('aria-current', 'page');
    }
    navigation.appendChild(link);
  });

  const profile = document.createElement('div');
  profile.className = 'profile-pill';
  profile.append('⭐ ');
  const stars = document.createElement('span');
  stars.dataset.stars = '';
  stars.textContent = '120';
  profile.appendChild(stars);

  const menu = document.createElement('button');
  menu.className = 'menu';
  menu.type = 'button';
  menu.setAttribute('aria-label', 'Mở menu');
  menu.textContent = '☰';

  container.append(logo, navigation, profile, menu);
  header.appendChild(container);
  document.body.prepend(header);
})();
