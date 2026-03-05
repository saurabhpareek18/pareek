// Smooth scroll for navigation links
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        document.querySelector(link.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Simple light/dark mode toggle
const toggle = document.getElementById('toggle-theme');
toggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// Add dark-mode styles
const style = document.createElement('style');
style.innerHTML = `
    .dark-mode { background-color: #121212; color: #f9f9f9; }
    .dark-mode header { background: #1f1f1f; }
    .dark-mode footer { background: #1f1f1f; }
    .dark-mode .project-card, .dark-mode .service-card { background: #1f1f1f; color: #f9f9f9; }
`;
document.head.appendChild(style);

// Simple form validation
document.getElementById('contact-form').addEventListener('submit', e => {
    const name = e.target.name.value.trim();
    const email = e.target.email.value.trim();
    const message = e.target.message.value.trim();
    if(!name || !email || !message) {
        alert('Please fill in all fields.');
        e.preventDefault();
    }
});