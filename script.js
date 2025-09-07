
document.addEventListener('DOMContentLoaded', function() {
    
    initializeNavigation();
    initializeGallery();
    initializePageTransitions();
    
   
    showPage('home');
    
    
    console.log('Space Explorers website initialized successfully!');
});


function initializeNavigation() {
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

  
    if (mobileMenu) {
        mobileMenu.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

   
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetPage = this.getAttribute('href').substring(1);
            showPage(targetPage);
            
            
            if (navMenu.classList.contains('active')) {
                mobileMenu.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });
}


function showPage(pageId) {
   
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
   
    const targetPage = document.getElementById(pageId + '-page');
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    
    updateActiveNavLink(pageId);
}

function updateActiveNavLink(pageId) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${pageId}`) {
            link.classList.add('active');
        }
    });
}


function initializePageTransitions() {

    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.style.transition = 'opacity 0.3s ease-in-out';
    });
}

function initializeGallery() {
    const galleryModal = document.getElementById('gallery-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    

    const galleryData = {
        'Rocket Launch': {
            title: 'Rocket Launch',
            description: 'Witness the incredible power and precision of modern rocket technology as it defies gravity to reach the cosmos. These magnificent machines represent the pinnacle of human engineering and our unwavering desire to explore beyond our home planet.'
        },
        'Space Station': {
            title: 'International Space Station',
            description: 'The International Space Station orbits Earth at an altitude of approximately 408 kilometers, serving as humanity\'s outpost in space. This marvel of international cooperation houses astronauts from around the world conducting vital scientific research.'
        },
        'Earth from Space': {
            title: 'Earth from Space',
            description: 'The breathtaking view of our blue marble suspended in the cosmic void. This perspective, known as the "Overview Effect," has profoundly changed how astronauts view our planet and our place in the universe.'
        },
        'Spacewalk': {
            title: 'Extravehicular Activity',
            description: 'Astronauts venture outside their spacecraft to perform critical maintenance, conduct experiments, and push the boundaries of human capability in the harsh environment of space.'
        },
        'Lunar Surface': {
            title: 'Lunar Surface Exploration',
            description: 'The Moon\'s desolate yet beautiful landscape has been humanity\'s first step into deep space exploration. Future missions will establish permanent bases for further exploration of our solar system.'
        },
        'Nebula': {
            title: 'Cosmic Nebula',
            description: 'These stellar nurseries are where new stars are born from vast clouds of gas and dust. Hubble and other space telescopes have revealed the incredible beauty and complexity of these cosmic phenomena.'
        }
    };

    window.openModal = function(element) {
        const title = element.querySelector('p').textContent;
        const data = galleryData[title];
        
        if (data) {
            modalTitle.textContent = data.title;
            modalDescription.textContent = data.description;
            galleryModal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
    };

    window.closeModal = function() {
        galleryModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    };

    galleryModal.addEventListener('click', function(e) {
        if (e.target === galleryModal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && galleryModal.style.display === 'block') {
            closeModal();
        }
    });
}

window.showPage = showPage;

function showLoading() {
    const loader = document.createElement('div');
    loader.className = 'page-loader';
    loader.innerHTML = `
        <div class="loader-content">
            <div class="loader-spinner"></div>
            <p>Launching into space...</p>
        </div>
    `;
    document.body.appendChild(loader);
    
    const loaderStyles = `
        .page-loader {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: var(--primary-color);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
        }
        .loader-content {
            text-align: center;
            color: var(--text-primary);
        }
        .loader-spinner {
            width: 50px;
            height: 50px;
            border: 3px solid rgba(79, 70, 229, 0.3);
            border-top: 3px solid var(--accent-color);
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin: 0 auto 1rem;
        }
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    
    const style = document.createElement('style');
    style.textContent = loaderStyles;
    document.head.appendChild(style);

    setTimeout(() => {
        loader.style.opacity = '0';
        loader.style.transition = 'opacity 0.5s ease';
        setTimeout(() => {
            if (loader.parentNode) {
                loader.parentNode.removeChild(loader);
            }
        }, 500);
    }, 1500);
}

function initializeThemeToggle() {
    const themeToggle = document.createElement('button');
    themeToggle.className = 'theme-toggle';
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    themeToggle.setAttribute('aria-label', 'Toggle theme');
    
    document.querySelector('.nav-container').appendChild(themeToggle);
    
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('light-theme');
        const icon = themeToggle.querySelector('i');
        
        if (document.body.classList.contains('light-theme')) {
            icon.className = 'fas fa-moon';
        } else {
            icon.className = 'fas fa-sun';
        }
    });
}

function validateForm(formData) {
    const errors = [];
    
    if (!formData.name || formData.name.trim().length < 2) {
        errors.push('Name must be at least 2 characters long');
    }
    
    if (!formData.email || !isValidEmail(formData.email)) {
        errors.push('Please enter a valid email address');
    }
    
    return {
        isValid: errors.length === 0,
        errors: errors
    };
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function optimizeImages() {
    const images = document.querySelectorAll('img');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                }
            });
        });
        
        images.forEach(img => {
            if (img.dataset.src) {
                imageObserver.observe(img);
            }
        });
    }
}

function enhanceAccessibility() {
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'skip-link';
    document.body.insertBefore(skipLink, document.body.firstChild);

    const navToggle = document.getElementById('mobile-menu');
    if (navToggle) {
        navToggle.setAttribute('aria-label', 'Toggle mobile menu');
        navToggle.setAttribute('aria-expanded', 'false');
    }
    
    const navMenu = document.getElementById('nav-menu');
    if (navMenu && navToggle) {
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.attributeName === 'class') {
                    const isActive = navMenu.classList.contains('active');
                    navToggle.setAttribute('aria-expanded', isActive.toString());
                }
            });
        });
        
        observer.observe(navMenu, { attributes: true });
    }
}

window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
});

document.addEventListener('DOMContentLoaded', function() {
    enhanceAccessibility();
    optimizeImages();
});

window.openModal = function(element) {
    const galleryModal = document.getElementById('gallery-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    
    const galleryData = {
        'Rocket Launch': {
            title: 'Rocket Launch',
            description: 'Witness the incredible power and precision of modern rocket technology as it defies gravity to reach the cosmos. These magnificent machines represent the pinnacle of human engineering and our unwavering desire to explore beyond our home planet.'
        },
        'Space Station': {
            title: 'International Space Station',
            description: 'The International Space Station orbits Earth at an altitude of approximately 408 kilometers, serving as humanity\'s outpost in space. This marvel of international cooperation houses astronauts from around the world conducting vital scientific research.'
        },
        'Earth from Space': {
            title: 'Earth from Space',
            description: 'The breathtaking view of our blue marble suspended in the cosmic void. This perspective, known as the "Overview Effect," has profoundly changed how astronauts view our planet and our place in the universe.'
        },
        'Spacewalk': {
            title: 'Extravehicular Activity',
            description: 'Astronauts venture outside their spacecraft to perform critical maintenance, conduct experiments, and push the boundaries of human capability in the harsh environment of space.'
        },
        'Lunar Surface': {
            title: 'Lunar Surface Exploration',
            description: 'The Moon\'s desolate yet beautiful landscape has been humanity\'s first step into deep space exploration. Future missions will establish permanent bases for further exploration of our solar system.'
        },
        'Nebula': {
            title: 'Cosmic Nebula',
            description: 'These stellar nurseries are where new stars are born from vast clouds of gas and dust. Hubble and other space telescopes have revealed the incredible beauty and complexity of these cosmic phenomena.'
        }
    };

    const title = element.querySelector('p').textContent;
    const data = galleryData[title];
    
    if (data) {
        modalTitle.textContent = data.title;
        modalDescription.textContent = data.description;
        galleryModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
};

window.closeModal = function() {
    const galleryModal = document.getElementById('gallery-modal');
    galleryModal.style.display = 'none';
    document.body.style.overflow = 'auto';
};