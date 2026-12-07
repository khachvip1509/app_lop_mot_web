/** Renders the shared site footer and its common navigation links. */
(() => {
  const siteRoot = new URL('../', document.currentScript.src);
  const footer = document.createElement('footer');
  footer.className = 'footer';
  const container = document.createElement('div');
  container.className = 'container footer-grid';

  const brand = document.createElement('div');
  const logo = document.createElement('a');
  logo.className = 'logo';
  logo.href = new URL('index.html', siteRoot).href;
  const star = document.createElement('b');
  star.textContent = '★';
  logo.append(star, document.createTextNode('Học Vui Lớp 1'));
  const tagline = document.createElement('p');
  tagline.textContent = 'Học vui, tiến bộ mỗi ngày.';
  brand.append(logo, tagline);

  const studyLinks = [
    ['Toán', 'pages/math.html'],
    ['Tiếng Việt', 'pages/vietnamese.html'],
    ['Tiếng Anh', 'pages/english.html'],
    ['IQ', 'pages/iq.html'],
    ['Âm nhạc', 'pages/music.html']
  ];
  const familyLinks = [
    ['Câu đố tuổi thơ', 'pages/riddles.html'],
    ['Giải trí', 'pages/entertainment.html'],
    ['Thành tích', 'pages/achievements.html'],
    ['Góc phụ huynh', 'pages/parent.html']
  ];
  container.append(
    brand,
    createLinkColumn('Môn học', studyLinks, siteRoot),
    createLinkColumn('Gia đình', familyLinks, siteRoot)
  );
  footer.appendChild(container);
  document.body.appendChild(footer);

  /** Builds one footer column using links relative to the application root. */
  function createLinkColumn(title, links, root) {
    const column = document.createElement('div');
    const heading = document.createElement('b');
    heading.textContent = title;
    column.appendChild(heading);
    links.forEach(([label, path]) => {
      const link = document.createElement('a');
      link.href = new URL(path, root).href;
      link.textContent = label;
      column.appendChild(link);
    });
    return column;
  }
})();
