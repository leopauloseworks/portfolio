
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    const scrollToTopBtn = document.querySelector('.scroll-to-top');
    

    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
        if (scrollToTopBtn) {
            scrollToTopBtn.classList.add('visible');
        }
    } else {
        navbar.classList.remove('scrolled');
        if (scrollToTopBtn) {
            scrollToTopBtn.classList.remove('visible');
        }
    }
    

    updateActiveNavigation();
});


function updateActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    
    let currentActiveSection = '';
    
 
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100; 
        const sectionBottom = sectionTop + section.offsetHeight;
        const scrollPosition = window.scrollY;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            currentActiveSection = section.getAttribute('id');
        }
    });
    
    if (window.scrollY < 50) {
        currentActiveSection = 'home';
    }
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href').substring(1); 
        
        if (href === currentActiveSection) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: 'smooth'
    });
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
        
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }
    


    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
        
        setTimeout(() => {
            const statIcons = document.querySelectorAll('.stat-icon svg');
            statIcons.forEach(icon => {
                icon.style.color = 'white';
                icon.style.stroke = 'white';
                icon.style.fill = 'none';
            });
        }, 100);
    }
    
    const navLinksAll = document.querySelectorAll('.nav-links a[href^="#"], .footer-links a[href^="#"]');
    navLinksAll.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                
                if (navLinks && navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    hamburger.classList.remove('active');
                }
                
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                
                setTimeout(() => {
                    updateActiveNavigation();
                }, 100);
            }
        });
    });
    
    const scrollToTopBtn = document.querySelector('.scroll-to-top');
    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', scrollToTop);
    }
    
    updateActiveNavigation();
});


document.addEventListener('keydown', function(e) {
    if ((e.ctrlKey && e.key === 'Home') || e.key === 'Home') {
        e.preventDefault();
        scrollToTop();
    }
});

let scrollTimeout;
window.addEventListener('scroll', function() {
    if (scrollTimeout) {
        clearTimeout(scrollTimeout);
    }
    
    scrollTimeout = setTimeout(() => {
        updateActiveNavigation();
    }, 10);
});
