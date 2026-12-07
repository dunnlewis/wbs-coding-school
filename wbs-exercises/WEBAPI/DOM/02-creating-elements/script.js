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
// 1. Header + nav 
// ────────────────────────────────────────────

const header = document.createElement("header");
const nav = document.createElement("nav");
const logo = document.createElement("p");
const navList = document.createElement("ul");

logo.className = "logo";
logo.textContent = "header Logo";

const myArray = ["Home", "Menu", "About", "Contact"];
myArray.forEach((el) => {
  const li = document.createElement("li");
  li.className = "nav-list";

  const link = document.createElement("a");
  link.textContent = el;

  link.href = "#";

  li.style.marginLeft = "1.5rem";
  link.style.textDecoration = "none";
  link.style.color = "#333";
  link.style.fontWeight = "bold";

  li.append(link);
  navList.append(li);
});

nav.append(navList);
nav.append(logo);

header.append(nav);


// Header styles
header.style.backgroundColor = '#fff';
header.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
header.style.padding = '1rem 0';

// Object.assign sets several style props in one go
Object.assign(nav.style, {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  maxWidth: "1200px",
  margin: "0 auto",
  padding: "0 1rem",
  flexDirection: "row-reverse",
});

Object.assign(logo.style, {
  fontSize: '1.5rem',
  fontWeight: 'bold',
  color: '#333',
  textDecoration: 'none',
});

Object.assign(navList.style, {
  display: "flex",
  listStyle: "none",
}); 


// ─────────────────────────────────────────────
// 2. Hero section
// ─────────────────────────────────────────────
// TODO: section.hero > div.hero-content > h1 + p + a.btn

const section = createEl("section", "hero");
const heroContent = createEl("div", "hero-content");
const heroH1 = createEl("h1", "");
const para = createEl("p", "");
const paraLink = createEl("a", "btn");
paraLink.href = "#";

heroH1.textContent = "Welcome to Our Coffee Shop";
heroH1.style.fontSize = "4rem";

para.textContent = "Enjoy the best coffee in town.";
paraLink.textContent = "Explore Our Menu";

heroContent.append(heroH1);
heroContent.append(para);
heroContent.append(paraLink);

section.append(heroContent);


// TODO: apply the .hero, .hero-content, h1, p and .btn styles

Object.assign(paraLink.style, {
  backgroundColor: "#333",
  color: "#fff",
  padding: "0.75rem 1.5rem",
  textDecoration: "none",
  borderRadius: "5px",
  transition: "background-color 0.2s ease",
  textAlign: "center",
});

Object.assign(para.style, {
  backgroundColor: "#c34b4b",
  color: "#fff",
  padding: "0.75rem 1.5rem",
  fontSize: "1.2rem",
  marginBottom: "2rem",
  textAlign: "center",
});

Object.assign(heroH1.style, {
  /*   backgroundColor: "#c34b4b", */
  color: "#fff",
  padding: "0.75rem 1.5rem",
  fontSize: "4rem",
  marginBottom: "2rem",
  textAlign: "center",
});

Object.assign(heroContent.style, {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  height: "560px",
  backgroundImage:
    'url("https://images.pexels.com/photos/2907301/pexels-photo-2907301.jpeg?auto=compress&cs=tinysrgb&w=1920")',
  backgroundRepeat: "no-repeat",
  backgroundPosition: "center",
  backgroundSize: "cover",
  color: "#fff",
});


// TODO: .btn:hover → use 'mouseover' / 'mouseout' listeners
//       to swap backgroundColor between #555 and #333

paraLink.addEventListener("mouseover", () => {
  paraLink.style.backgroundColor = "#555";
});

paraLink.addEventListener("mouseout", () => {
  paraLink.style.backgroundColor = "#333";
});

// ─────────────────────────────────────────────
// 3. Footer
// ─────────────────────────────────────────────
// TODO: footer.footer > p "© 2024 Coffee Shop. All rights reserved."

const footer = createEl("footer", "footer");
const footer_para = createEl(
  "p",
  null,
  "© 2024 Coffee Shop. All rights reserved.",
);

footer.append(footer_para);
// TODO: apply the .footer styles
Object.assign(footer.style, {
  display: "flex",
  backgroundColor: "#370404",
  color: "#fff",
  padding: "0.75rem 1.5rem",
  justifyContent: "center",
  fontSize: "1.2rem",
  marginBottom: "2rem",
  textAlign: "center",
});

// ─────────────────────────────────────────────
// 4. Put it all on the page
// ─────────────────────────────────────────────
document.body.append(header);
document.body.append(section);
document.body.append(footer);

