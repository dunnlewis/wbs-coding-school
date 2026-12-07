// DOM API practice — Coffee Shop
// All changes are done from JS (not CSS).

// ─────────────────────────────────────────────
// 1. Select elements and log them to the console
// ─────────────────────────────────────────────
const heroTitle = document.querySelector('.hero-content h1');
const navLinks = document.querySelectorAll('.nav-list a');
const btn = document.querySelector('.btn');
const header = document.querySelector('.header');
const heroContent = document.querySelector('.hero-content');

console.log(heroTitle);
console.log(navLinks);
console.log(btn);

// ─────────────────────────────────────────────
// 2. Modify styles
// ─────────────────────────────────────────────
// TODO: header background → #b5651d
header.style.backgroundColor="#b5651d";
// TODO: heroTitle font size → 3rem
heroTitle.style.fontSize = "4rem";
// TODO: every link in navLinks → text colour #faf0e6
navLinks.forEach(links => {
     links.style.color = "#faf0e6";    
});

// ─────────────────────────────────────────────
// 3. Add content
// ─────────────────────────────────────────────
// TODO: create a <p> with "Open daily from 7 AM to 9 PM."
const newContent= document.createElement('p').textContent='Open daily from 7 AM to 9 PM.'
heroContent.append(newContent)
