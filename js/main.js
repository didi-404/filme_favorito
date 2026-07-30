const header = document.querySelector('.header');
const menuButton = document.querySelector('.header__menu-button');
const navigation = document.querySelector('.header__nav');
const navigationLinks = document.querySelectorAll('.header__nav a');

function updateHeader() {
    header.classList.toggle('header--scrolled', window.scrollY > 20);
}

function closeMenu() {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Abrir menu');
    navigation.classList.remove('header__nav--open');
    document.body.classList.remove('menu-open');
}

menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';

    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
    navigation.classList.toggle('header__nav--open', !isOpen);
    document.body.classList.toggle('menu-open', !isOpen);
});

navigationLinks.forEach((link) => link.addEventListener('click', closeMenu));
window.addEventListener('scroll', updateHeader, { passive: true });
window.addEventListener('resize', () => {
    if (window.innerWidth > 980) closeMenu();
});

const revealTargets = document.querySelectorAll(
    '.section__heading, .story__visual, .story__content, .journey-card, .character-card, .legacy__content, .legacy__emblem'
);

revealTargets.forEach((target) => target.classList.add('reveal'));

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal--visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    revealTargets.forEach((target) => observer.observe(target));
} else {
    revealTargets.forEach((target) => target.classList.add('reveal--visible'));
}

updateHeader();
