/* =========================================================
   UniCircle - Hero page interactions
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {
    initNavbarScroll();
    initScrollReveal();
    initPdfModal();
    initImageModal();
    initWishlistForm();
    initBrandEffect();
});

/* Sticky navbar shadow on scroll */
function initNavbarScroll() {
    const nav = document.querySelector('.site-nav');
    if (!nav) return;

    const onScroll = function () {
        nav.classList.toggle('scrolled', window.scrollY > 24);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
}

/* Reveal elements as they enter the viewport */
function initScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
        items.forEach(function (el) { el.classList.add('visible'); });
        return;
    }

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    items.forEach(function (el) { observer.observe(el); });
}

/* Show a PDF inside the modal */
function initPdfModal() {
    const modalEl = document.getElementById('pdfModal');
    if (!modalEl) return;

    const frame = document.getElementById('pdfFrame');
    const title = document.getElementById('pdfModalLabel');
    const openTab = document.getElementById('pdfOpenTab');

    modalEl.addEventListener('show.bs.modal', function (event) {
        const trigger = event.relatedTarget;
        if (!trigger) return;

        const pdf = trigger.getAttribute('data-pdf');
        const name = trigger.getAttribute('data-title') || 'Documentation';
        if (!pdf) return;

        frame.src = pdf;
        title.textContent = name;
        openTab.href = pdf;
    });

    modalEl.addEventListener('hidden.bs.modal', function () {
        frame.src = 'about:blank';
    });
}

/* Enlarge design preview images */
function initImageModal() {
    const modalEl = document.getElementById('imageModal');
    if (!modalEl) return;

    const img = document.getElementById('modalImage');
    const title = document.getElementById('imageModalLabel');

    modalEl.addEventListener('show.bs.modal', function (event) {
        const trigger = event.relatedTarget;
        if (!trigger) return;

        const src = trigger.getAttribute('data-img');
        const caption = trigger.getAttribute('data-caption') || 'Design preview';
        if (!src) return;

        img.src = src;
        img.alt = caption;
        title.textContent = caption;
    });

    modalEl.addEventListener('hidden.bs.modal', function () {
        img.src = '';
    });
}

/* Wishlist form -> open the user's email app with all fields filled in */
function initWishlistForm() {
    const form = document.getElementById('wishlistForm');
    if (!form) return;

    const status = document.getElementById('wishlistStatus');
    const recipient = 'promiseitsnotfake@gmail.com';

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        const data = {
            'Full name': valueOf('fullName'),
            'University email': valueOf('email'),
            'Student ID': valueOf('studentId'),
            'University': valueOf('university'),
            'Interested in': valueOf('interest'),
            'Message': valueOf('message')
        };

        if (!data['Full name'] || !data['University email'] || !data['Interested in']) {
            showStatus('Please fill in your name, university email and the service you are interested in.', 'error');
            return;
        }

        if (!isValidEmail(data['University email'])) {
            showStatus('Please enter a valid university email address.', 'error');
            return;
        }

        const subject = 'UniCircle Wishlist - ' + data['Full name'];
        const body = buildEmailBody(data);
        const mailto = 'mailto:' + recipient +
            '?subject=' + encodeURIComponent(subject) +
            '&body=' + encodeURIComponent(body);

        window.location.href = mailto;

        showStatus(
            'Your email app should now open with all your details addressed to ' + recipient +
            '. If it does not open, please email us directly at ' + recipient + '.',
            'success'
        );

        form.reset();
    });

    function valueOf(id) {
        const el = document.getElementById(id);
        return el ? el.value.trim() : '';
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function buildEmailBody(fields) {
        const lines = ['New UniCircle wishlist submission', ''];
        Object.keys(fields).forEach(function (label) {
            lines.push(label + ': ' + (fields[label] || 'Not provided'));
        });
        lines.push('', 'Sent from the UniCircle hero page.');
        return lines.join('\n');
    }

    function showStatus(message, type) {
        if (!status) return;
        status.textContent = message;
        status.className = 'form-status show ' + type;
    }
}

/* Subtle brand hover effect (kept from the original site) */
function initBrandEffect() {
    const brand = document.querySelector('.brand-text');
    if (!brand) return;

    const original = brand.textContent;
    const chars = '!<>-_\\/[]{}—=+*^?#________';
    let interval = null;

    brand.addEventListener('mouseover', function () {
        let iteration = 0;
        clearInterval(interval);

        interval = setInterval(function () {
            brand.textContent = original.split('')
                .map(function (letter, index) {
                    if (index < iteration) return original[index];
                    return chars[Math.floor(Math.random() * chars.length)];
                })
                .join('');

            if (iteration >= original.length) {
                clearInterval(interval);
                brand.textContent = original;
            }

            iteration += 1 / 3;
        }, 30);
    });

    brand.addEventListener('mouseleave', function () {
        clearInterval(interval);
        brand.textContent = original;
    });
}
