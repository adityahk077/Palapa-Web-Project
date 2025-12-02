import { expeditions, teamMembers } from './data.js';

// DOM Elements
const mobileMenuButton = document.querySelector('.mobile-menu-button');
const mobileMenu = document.querySelector('.mobile-menu');
const backToTopButton = document.querySelector('.back-to-top');
const navLinks = document.querySelectorAll('a[href^="#"]');
const contactForm = document.getElementById('contactForm');
const galleryImages = document.querySelectorAll('.gallery-image');
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImage');
const closeModal = document.querySelector('.close-modal');

// Mobile Menu Toggle
function toggleMobileMenu() {
    mobileMenu.classList.toggle('hidden');
    mobileMenu.classList.toggle('block');
}

mobileMenuButton.addEventListener('click', toggleMobileMenu);

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!mobileMenu.contains(e.target) && !mobileMenuButton.contains(e.target)) {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('block');
    }
});

// Back to Top Button
function toggleBackToTop() {
    if (window.pageYOffset > 300) {
        backToTopButton.classList.remove('opacity-0', 'invisible');
        backToTopButton.classList.add('opacity-100', 'visible');
    } else {
        backToTopButton.classList.remove('opacity-100', 'visible');
        backToTopButton.classList.add('opacity-0', 'invisible');
    }
}

window.addEventListener('scroll', toggleBackToTop);

// Smooth Scrolling
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Adjust for fixed header
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            mobileMenu.classList.add('hidden');
            mobileMenu.classList.remove('block');
        }
    });
});

// Form Validation
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const message = document.getElementById('message');
        let isValid = true;
        
        // Reset error messages
        document.querySelectorAll('.error-message').forEach(el => el.remove());
        
        // Name validation
        if (!name.value.trim()) {
            showError(name, 'Nama harus diisi');
            isValid = false;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim()) {
            showError(email, 'Email harus diisi');
            isValid = false;
        } else if (!emailRegex.test(email.value)) {
            showError(email, 'Format email tidak valid');
            isValid = false;
        }
        
        // Message validation
        if (!message.value.trim()) {
            showError(message, 'Pesan harus diisi');
            isValid = false;
        }
        
        if (isValid) {
            // Simulate form submission
            alert('Pesan berhasil dikirim!');
            contactForm.reset();
        }
    });
}

function showError(input, message) {
    const errorElement = document.createElement('p');
    errorElement.className = 'error-message text-red-500 text-sm mt-1';
    errorElement.textContent = message;
    input.parentNode.appendChild(errorElement);
    input.classList.add('border-red-500');
    
    // Remove error class when user starts typing
    input.addEventListener('input', function onInput() {
        input.classList.remove('border-red-500');
        const error = input.parentNode.querySelector('.error-message');
        if (error) error.remove();
        input.removeEventListener('input', onInput);
    });
}

// Image Gallery Modal
if (galleryImages.length > 0) {
    galleryImages.forEach(image => {
        image.addEventListener('click', () => {
            modal.classList.remove('hidden');
            modalImg.src = image.src;
            document.body.style.overflow = 'hidden';
        });
    });
    
    closeModal.addEventListener('click', () => {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    });
    
    // Close modal when clicking outside the image
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }
    });
}

// Scroll Animation
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.animate-on-scroll');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.classList.add('opacity-100', 'translate-y-0');
            element.classList.remove('opacity-0', 'translate-y-6');
        }
    });
};

// Render Team Members
function renderTeamMembers() {
    const teamContainer = document.querySelector('#team-members');
    if (!teamContainer) return;

    const membersHTML = teamMembers.map(member => `
        <div class="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300">
            <h3 class="text-xl font-semibold text-gray-900 mb-2">${member.position}</h3>
            <p class="text-primary font-medium">${member.name} (${member.nickname})</p>
            <p class="text-sm text-gray-500 mt-1">Periode ${member.period}</p>
        </div>
    `).join('');

    teamContainer.innerHTML = membersHTML;
}

// Render Expeditions
function renderExpeditions() {
    const expeditionsContainer = document.querySelector('#expeditions-table tbody');
    if (!expeditionsContainer) return;

    const expeditionsHTML = expeditions.map(expedition => `
        <tr class="hover:bg-gray-50">
            <td class="py-4 px-4">${expedition.id}</td>
            <td class="py-4 px-4 font-medium">${expedition.place}</td>
            <td class="py-4 px-4">${expedition.date}</td>
            <td class="py-4 px-4">${expedition.description}</td>
            <td class="py-4 px-4">
                <a href="${expedition.image}" class="gallery-image text-primary hover:underline cursor-pointer" 
                   data-src="${expedition.image}" data-caption="${expedition.place} - ${expedition.description}">
                    Lihat Foto
                </a>
            </td>
        </tr>
    `).join('');

    expeditionsContainer.innerHTML = expeditionsHTML;
    
    // Re-initialize gallery images after rendering
    initializeGallery();
}

// Initialize Gallery
function initializeGallery() {
    const galleryImages = document.querySelectorAll('.gallery-image');
    
    galleryImages.forEach(image => {
        image.addEventListener('click', (e) => {
            e.preventDefault();
            const imgSrc = image.getAttribute('data-src') || image.getAttribute('href');
            const imgCaption = image.getAttribute('data-caption') || '';
            
            showImageModal(imgSrc, imgCaption);
        });
    });
}

// Show Image Modal
function showImageModal(src, caption = '') {
    const modal = document.getElementById('imageModal');
    if (!modal) return;
    
    const modalImg = modal.querySelector('img');
    const modalCaption = modal.querySelector('p');
    
    modalImg.src = src;
    modalImg.alt = caption;
    modalCaption.textContent = caption;
    
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

// Close Modal
function closeModal() {
    const modal = document.getElementById('imageModal');
    if (!modal) return;
    
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// Run once on page load
window.addEventListener('DOMContentLoaded', () => {
    // Render dynamic content
    renderTeamMembers();
    renderExpeditions();
    
    // Initial check for elements in viewport
    animateOnScroll();
    
    // Add animation classes to sections
    document.querySelectorAll('section').forEach((section, index) => {
        if (!section.id) return;
        section.classList.add('opacity-0', 'translate-y-6', 'transition-all', 'duration-500', 'ease-out');
        
        // Add animation delay for staggered effect
        section.style.transitionDelay = `${index * 100}ms`;
    });
    
    // Run initial animation check
    setTimeout(animateOnScroll, 100);
});

// Run on scroll
window.addEventListener('scroll', animateOnScroll);

// Back to top functionality
backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});
