
// БЛОК: управление мобильным меню (бургер + выпадающее меню)
// Находим элементы: кнопка меню, выпадающее меню и фон-затемнение
const menuBtn = document.getElementById('menu_btn');
const menuDropdown = document.getElementById('menu_dropdown');
const backdrop = document.getElementById('backdrop');

const setMenuState = (isOpen) => {
    menuBtn.classList.toggle('active', isOpen);
    menuDropdown.classList.toggle('active', isOpen);
    backdrop.classList.toggle('active', isOpen);
};

const closeMenu = () => setMenuState(false);
const toggleMenu = () => setMenuState(!menuDropdown.classList.contains('active'));

menuBtn.addEventListener('click', toggleMenu);
backdrop.addEventListener('click', closeMenu);

const menuItems = menuDropdown.querySelectorAll('.menu_item');
menuItems.forEach((item) => {
    item.addEventListener('click', (e) => {
        const directAnchor = e.target.closest('a');
        if (directAnchor && item.contains(directAnchor)) {
            closeMenu();
            return;
        }
        const link = item.querySelector('a[href]');
        if (link) {
            const href = link.getAttribute('href');
            const target = link.getAttribute('target');
            if (href && href.trim() !== '' && href !== '#') {
                if (target === '_blank') {
                    window.open(href, '_blank');
                } else {
                    window.location.href = href;
                }
            } else {
                link.click();
            }
        }
        closeMenu();
    });
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuDropdown.classList.contains('active')) {
        closeMenu();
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

    
    const companyEmail = 'gogologo123456gogo@gmail.com';

    // Резервный получатель: по умолчанию — почта компании
    const fallbackRecipient = companyEmail;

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

        
        const bodyText = `Клиентский вопрос:\n\n${userText}\n\nПочта компании для связи: ${companyEmail}`;

        const encodedSubject = encodeURIComponent(subject);
        const encodedBody = encodeURIComponent(bodyText);
        const mailtoUrl = `mailto:${recipient}?subject=${encodedSubject}&body=${encodedBody}`;
        window.open(mailtoUrl, '_blank');
    });
}
