// Mobile Menu Toggle
const menuBtn = document.getElementById('menu_btn');
const menuDropdown = document.getElementById('menu_dropdown');
const backdrop = document.getElementById('backdrop');

// Toggle menu on button click
menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('active');
    menuDropdown.classList.toggle('active');
    backdrop.classList.toggle('active');
});

// Close menu when backdrop is clicked
backdrop.addEventListener('click', () => {
    menuBtn.classList.remove('active');
    menuDropdown.classList.remove('active');
    backdrop.classList.remove('active');
});

// Close menu when a menu item is clicked
const menuItems = menuDropdown.querySelectorAll('.menu_item');
menuItems.forEach(item => {
    item.addEventListener('click', () => {
        menuBtn.classList.remove('active');
        menuDropdown.classList.remove('active');
        backdrop.classList.remove('active');
    });
});

// Close menu on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuDropdown.classList.contains('active')) {
        menuBtn.classList.remove('active');
        menuDropdown.classList.remove('active');
        backdrop.classList.remove('active');
    }
});
const swiper = new Swiper('.tour_slider', {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 20,
    breakpoints: {
        640: {
            slidesPerView: 1,
            spaceBetween: 20,
        },
        768: {
            slidesPerView: 2,
            spaceBetween: 20,
        },
        1024: {
            slidesPerView: 3,
            spaceBetween: 20,
        },
    },
    // Navigation arrows
    navigation: {
        nextEl: '.tour_arrow-next',
        prevEl: '.tour_arrow-prev',
    },
});

const requestForm = document.querySelector('.request_form');
if (requestForm) {
    const requestInput = requestForm.querySelector('.request_form-input');
    const footerMailLink = document.querySelector('.footer_social-link[href^="mailto:"]');
    const fallbackRecipient = 'arsdijvastin64@gmail.com';

    requestForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const userText = requestInput ? requestInput.value.trim() : '';
        if (!userText) {
            if (requestInput) {
                requestInput.focus();
            }
            return;
        }

        const mailHref = footerMailLink ? footerMailLink.getAttribute('href') : `mailto:${fallbackRecipient}`;
        const [mailtoBase, mailtoQuery = ''] = mailHref.split('?');
        const recipient = mailtoBase.startsWith('mailto:') ? mailtoBase.slice(7) : fallbackRecipient;
        const query = new URLSearchParams(mailtoQuery);
        const subject = query.get('subject') || 'Клиентский вопрос';

        const encodedSubject = encodeURIComponent(subject);
        const encodedBody = encodeURIComponent(userText);
        const mailtoUrl = `mailto:${recipient}?subject=${encodedSubject}&body=${encodedBody}`;
        window.open(mailtoUrl, '_blank');
    });
}
