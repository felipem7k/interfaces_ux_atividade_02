/* ===================================================
   SIGAA IFSC — Redesign · JavaScript
   =================================================== */

// ---- User dropdown toggle ----
const userMenuBtn = document.getElementById('userMenuBtn');
const userDropdown = document.getElementById('userDropdown');

userMenuBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  userDropdown.classList.toggle('open');
});

document.addEventListener('click', (e) => {
  if (!userDropdown.contains(e.target) && !userMenuBtn.contains(e.target)) {
    userDropdown.classList.remove('open');
  }
});

// ---- Help popup toggle ----
const helpFab = document.getElementById('helpFab');
const helpPopup = document.getElementById('helpPopup');
const helpClose = document.getElementById('helpClose');

helpFab.addEventListener('click', () => {
  helpPopup.classList.toggle('open');
});
helpClose.addEventListener('click', () => {
  helpPopup.classList.remove('open');
});
document.addEventListener('click', (e) => {
  if (!helpPopup.contains(e.target) && !helpFab.contains(e.target)) {
    helpPopup.classList.remove('open');
  }
});

// ---- News tabs ----
const newsTabs = document.querySelectorAll('.news-tab');
const newsCoord = document.getElementById('newsCoord');
const newsIfsc = document.getElementById('newsIfsc');

newsTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    newsTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    if (tab.dataset.tab === 'coord') {
      newsCoord.style.display = 'block';
      newsIfsc.style.display = 'none';
    } else {
      newsCoord.style.display = 'none';
      newsIfsc.style.display = 'block';
    }
  });
});

// ---- Profile modal ----
const openProfileBtn = document.getElementById('openProfileBtn');
const profileOverlay = document.getElementById('profileOverlay');
const profileClose = document.getElementById('profileClose');

openProfileBtn.addEventListener('click', (e) => {
  e.preventDefault();
  userDropdown.classList.remove('open');
  profileOverlay.classList.add('open');
});
profileClose.addEventListener('click', () => {
  profileOverlay.classList.remove('open');
});
profileOverlay.addEventListener('click', (e) => {
  if (e.target === profileOverlay) {
    profileOverlay.classList.remove('open');
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    profileOverlay.classList.remove('open');
  }
});
