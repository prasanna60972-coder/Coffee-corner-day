const menuIcon = document.querySelector('#menu-icon');
const navLinks = document.querySelector('.nav-links');

// Toggle navigation menu on menu icon click
menuIcon.onclick = () => {
  navLinks.classList.toggle('active');
};

// Remove navigation menu when scrolling the window
window.onscroll = () => {
  navLinks.classList.remove('active');
};

