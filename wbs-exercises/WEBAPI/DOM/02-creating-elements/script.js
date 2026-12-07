// DOM API practice — build the whole Coffee Shop page from JS
// Structure via createElement, styles via element.style

// Helper: create an element with an optional class and text
function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

// ─────────────────────────────────────────────
// 1. Header + nav (worked example)
// ─────────────────────────────────────────────
const header = createEl('header', 'header');
const nav = createEl('nav', 'nav');
const logo = createEl('a', 'logo', 'Coffee Shop');
logo.href = '#';
const navList = createEl('ul', 'nav-list');

['Home', 'Menu', 'About', 'Contact'].forEach((label) => {
  const li = createEl('li', 'nav-item');
  const link = createEl('a', null, label);
  link.href = '#';

  li.style.marginLeft = '1.5rem';
  link.style.textDecoration = 'none';
  link.style.color = '#333';
  link.style.fontWeight = 'bold';

  li.append(link);
  navList.append(li);
});

nav.append(logo, navList);
header.append(nav);

// Header styles
header.style.backgroundColor = '#fff';
header.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
header.style.padding = '1rem 0';

// Object.assign sets several style props in one go
Object.assign(nav.style, {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '0 1rem',
});

Object.assign(logo.style, {
  fontSize: '1.5rem',
  fontWeight: 'bold',
  color: '#333',
  textDecoration: 'none',
});

Object.assign(navList.style, {
  display: 'flex',
  listStyle: 'none',
});

// ─────────────────────────────────────────────
// 2. Hero section
// ─────────────────────────────────────────────
// TODO: section.hero > div.hero-content > h1 + p + a.btn
// TODO: apply the .hero, .hero-content, h1, p and .btn styles
//       (background image URL is in the exercise brief)
// TODO: .btn:hover → use 'mouseover' / 'mouseout' listeners
//       to swap backgroundColor between #555 and #333

// ─────────────────────────────────────────────
// 3. Footer
// ─────────────────────────────────────────────
// TODO: footer.footer > p "© 2024 Coffee Shop. All rights reserved."
// TODO: apply the .footer styles

// ─────────────────────────────────────────────
// 4. Put it all on the page
// ─────────────────────────────────────────────
document.body.append(header);
// TODO: append hero and footer too (order matters!)
