/* Update this file whenever you want to add projects or social links. */
const portfolioData = {
  projects: [
    { number: '01', title: 'NutriCare Sudan', description: 'A health-tech concept focused on early detection of maternal and child malnutrition using digital screening, risk scoring, and connected health services.', tags: ['AI concept', 'Healthcare', 'IoT'] },
    { number: '02', title: 'Android learning apps', description: 'Small Android and Kotlin practice applications built while learning mobile programming and user-interface components.', tags: ['Kotlin', 'Android', 'XML'] },
    { number: '03', title: 'More coming soon', description: 'I’m working on new ideas and strengthening my development skills. This space will be updated with future projects.', tags: ['In progress', 'Learning'] }
  ],
  email: '', // Add your email address here, for example: 'hello@example.com'
  socials: [
    // Add links like: { label: 'GitHub', url: 'https://github.com/yourusername' },
    // { label: 'LinkedIn', url: 'https://www.linkedin.com/in/yourusername' }
  ]
};

const projectGrid = document.querySelector('#projectGrid');
projectGrid.innerHTML = portfolioData.projects.map(project => `
  <article class="project-card">
    <div class="project-top"><span>${project.number} / PROJECT</span><span>↗</span></div>
    <h3>${project.title}</h3><p>${project.description}</p>
    <div class="project-tags">${project.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
  </article>`).join('');

if (portfolioData.email) {
  const emailLink = document.querySelector('#emailLink');
  emailLink.href = `mailto:${portfolioData.email}`;
}
const socialLinks = document.querySelector('#socialLinks');
socialLinks.innerHTML = portfolioData.socials.map(social => `<a href="${social.url}" target="_blank" rel="noopener noreferrer">${social.label} ↗</a>`).join('');
document.querySelector('#year').textContent = new Date().getFullYear();

const menuToggle = document.querySelector('#menuToggle');
const navMenu = document.querySelector('#navMenu');
menuToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '×' : '☰';
});
navMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navMenu.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = '☰';
}));
