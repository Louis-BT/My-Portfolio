/**
 * THEME MANAGEMENT (Light, Dark, System)
 */
const themeButtons = document.querySelectorAll('.theme-toggle button');
const htmlElement = document.documentElement;

const applyTheme = (theme) => {
    let themeToApply = theme;
    if (theme === 'system') {
        themeToApply = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    htmlElement.setAttribute('data-theme', themeToApply);
    themeButtons.forEach(btn => {
        btn.classList.toggle('active', btn.id.includes(theme));
    });
    localStorage.setItem('user-preference', theme);
};

themeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        applyTheme(btn.id.split('-')[0]);
    });
});

const savedTheme = localStorage.getItem('user-preference') || 'system';
applyTheme(savedTheme);

/**
 * SCROLL REVEAL & NAVIGATION HIGHLIGHTING
 * Using the efficient Intersection Observer API
 */
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
    });
}, { threshold: 0.1 });

document.querySelectorAll('section, .hero-content, .project-card, .skill-category').forEach(el => revealObserver.observe(el));

const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.toggle('highlight-nav', link.getAttribute('href') === `#${id}`);
            });
        }
    });
}, { rootMargin: '-50% 0px -50% 0px' });

document.querySelectorAll('section, header').forEach(section => navObserver.observe(section));

/**
 * ASYNCHRONOUS CONTACT FORM (AJAX)
 */
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault(); // Stop the page from reloading
        const button = contactForm.querySelector('button');
        const originalText = button.textContent;
        
        button.textContent = "Sending...";
        button.disabled = true;

        const data = new FormData(contactForm);
        
        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: data,
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                button.textContent = "Message Sent!";
                button.style.backgroundColor = "#22c55e"; // Success Green
                contactForm.reset();
            } else {
                throw new Error();
            }
        } catch (error) {
            button.textContent = "Error. Try again?";
            button.style.backgroundColor = "#ef4444"; // Error Red
        } finally {
            // Reset button after 3 seconds
            setTimeout(() => {
                button.textContent = originalText;
                button.disabled = false;
                button.style.backgroundColor = ""; 
            }, 3000);
        }
    });
}