// Create stars (fewer on mobile for performance)
function createStars() {
    const starsContainer = document.getElementById('stars');
    const isMobile = window.innerWidth <= 480;
    const count = isMobile ? 60 : 150;

    for (let i = 0; i < count; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.setProperty('--duration', (Math.random() * 3 + 1) + 's');
        star.style.animationDelay = Math.random() * 3 + 's';
        starsContainer.appendChild(star);
    }
}

// Smooth scroll
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }

        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// Active nav on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// Secret easter egg
let secretClickCount = 0;
let secretTimer = null;

function activateSecret(element) {
    secretClickCount++;

    if (secretTimer) clearTimeout(secretTimer);
    secretTimer = setTimeout(() => { secretClickCount = 0; }, 2000);

    if (secretClickCount >= 5) {
        document.getElementById('secretOverlay').classList.add('active');
        document.body.style.overflow = 'hidden';
        secretClickCount = 0;

        // Add shake effect
        document.body.classList.add('shake');
        setTimeout(() => document.body.classList.remove('shake'), 500);
    }
}

function closeSecret() {
    document.getElementById('secretOverlay').classList.remove('active');
    document.body.style.overflow = '';
}

// Close secret on Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeSecret();
    }
});

// Konami code easter egg (alternative way to trigger)
const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            document.getElementById('secretOverlay').classList.add('active');
            document.body.style.overflow = 'hidden';
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

// Init
createStars();

// Add cursor trail effect (desktop only)
if (window.matchMedia('(hover: hover)').matches) {
    document.addEventListener('mousemove', (e) => {
        if (Math.random() > 0.9) {
            const trail = document.createElement('div');
            trail.style.cssText = `
                position: fixed;
                left: ${e.clientX}px;
                top: ${e.clientY}px;
                width: 5px;
                height: 5px;
                background: ${Math.random() > 0.5 ? '#9b59b6' : '#ff6b9d'};
                border-radius: 50%;
                pointer-events: none;
                z-index: 9998;
                animation: trailFade 1s forwards;
            `;
            document.body.appendChild(trail);
            setTimeout(() => trail.remove(), 1000);
        }
    });
}

// Add trail fade animation dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes trailFade {
        0% { opacity: 1; transform: scale(1); }
        100% { opacity: 0; transform: scale(0) translateY(-20px); }
    }
    .shake {
        animation: shakeIt 0.5s ease;
    }
    @keyframes shakeIt {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);
