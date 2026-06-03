// ===== Portfolio Video Data =====
// Add your video files to the "videos/" folder and update the "video" property below
// Thumbnails go in "assets/" folder — update the "thumbnail" property
const portfolioVideos = [
    { id: 1, title: "Wedding Highlight", category: "highlights", tag: "Highlight", color: "#8b5cf6", video: "videos/video1.mp4", thumbnail: "" },
    { id: 2, title: "Travel Reel", category: "reels", tag: "Reel", color: "#ec4899", video: "videos/video2.mp4", thumbnail: "" },
    { id: 3, title: "Event Highlight", category: "highlights", tag: "Highlight", color: "#8b5cf6", video: "videos/video3.mp4", thumbnail: "" },
    { id: 4, title: "Lifestyle Short", category: "shorts", tag: "Short", color: "#f59e0b", video: "videos/video4.mp4", thumbnail: "" },
    { id: 5, title: "Brand Reel", category: "reels", tag: "Reel", color: "#ec4899", video: "videos/video5.mp4", thumbnail: "" },
    { id: 6, title: "NUST", category: "reels", tag: "Reel", color: "#ec4899", video: "videos/Viddoii.mp4", thumbnail: "" },
];

// Generate gradient thumbnails for demo (replace with real thumbnails)
function generateThumbnailGradient(index) {
    const gradients = [
        'linear-gradient(135deg, #1a1025 0%, #3b1d6e 40%, #7c3aed 100%)',
        'linear-gradient(135deg, #1a0520 0%, #6e1d4e 40%, #ec4899 100%)',
        'linear-gradient(135deg, #0a1628 0%, #1e3a5f 40%, #3b82f6 100%)',
        'linear-gradient(135deg, #0f1a0a 0%, #2d5016 40%, #22c55e 100%)',
        'linear-gradient(135deg, #1a0f28 0%, #4c1d95 40%, #a855f7 100%)',
        'linear-gradient(135deg, #28150a 0%, #92400e 40%, #f59e0b 100%)',
        'linear-gradient(135deg, #0a1a1a 0%, #134e4a 40%, #14b8a6 100%)',
        'linear-gradient(135deg, #1a0a0a 0%, #7f1d1d 40%, #ef4444 100%)',
    ];
    return gradients[index % gradients.length];
}

// ===== Render Video Grid =====
function renderVideos(filter = 'all') {
    const grid = document.getElementById('videoGrid');
    const filtered = filter === 'all' ? portfolioVideos : portfolioVideos.filter(v => v.category === filter);

    grid.innerHTML = filtered.map((video, i) => `
        <div class="video-card" data-category="${video.category}" data-id="${video.id}" style="animation-delay: ${i * 80}ms">
            <div class="video-thumbnail" style="background: ${generateThumbnailGradient(video.id - 1)}; width:100%; height:100%;">
                <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px;opacity:0.4;">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1"><rect x="2" y="2" width="20" height="20" rx="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/></svg>
                    <span style="color:white;font-size:0.75rem;font-weight:500;">${video.title}</span>
                </div>
            </div>
            <span class="video-badge" style="border: 1px solid ${video.color}40; color: ${video.color}">${video.tag}</span>
            <div class="video-overlay">
                <div class="video-play">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><polygon points="8 5 19 12 8 19 8 5"/></svg>
                </div>
                <div class="video-info">
                    <h4>${video.title}</h4>
                    <span>${video.tag} Edit</span>
                </div>
            </div>
        </div>
    `).join('');

    // Animate cards in
    grid.querySelectorAll('.video-card').forEach((card, i) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, i * 80);
    });
}

// ===== Filter Tabs =====
document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderVideos(tab.dataset.filter);
    });
});

// ===== Video Modal =====
const modal = document.getElementById('videoModal');
const modalVideo = document.getElementById('modalVideo');
const modalClose = document.getElementById('modalClose');

document.getElementById('videoGrid').addEventListener('click', (e) => {
    const card = e.target.closest('.video-card');
    if (!card) return;
    const videoId = parseInt(card.dataset.id);
    const videoData = portfolioVideos.find(v => v.id === videoId);
    if (videoData && videoData.video) {
        modalVideo.src = videoData.video;
        modalVideo.load();
        modalVideo.play();
    }
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
});

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

function closeModal() {
    modal.classList.remove('active');
    modalVideo.pause();
    modalVideo.currentTime = 0;
    document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

// ===== Navbar Scroll =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== Mobile Nav Toggle =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ===== Active Nav Link =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 200;
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        const link = document.querySelector(`.nav-link[href="#${id}"]`);
        if (link) {
            link.classList.toggle('active', scrollY >= top && scrollY < top + height);
        }
    });
});

// ===== Scroll Animations =====
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const delay = entry.target.dataset.delay || 0;
            setTimeout(() => entry.target.classList.add('animated'), delay);
        }
    });
}, observerOptions);

document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));

// ===== Counter Animation =====
function animateCounters() {
    document.querySelectorAll('.stat-number[data-count]').forEach(counter => {
        const target = parseInt(counter.dataset.count);
        const duration = 2000;
        const start = performance.now();

        function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease out cubic
            counter.textContent = Math.floor(target * eased);
            if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    });
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            statsObserver.disconnect();
        }
    });
}, { threshold: 0.5 });

const statsEl = document.querySelector('.hero-stats');
if (statsEl) statsObserver.observe(statsEl);

// ===== Cursor Glow =====
const cursorGlow = document.getElementById('cursorGlow');
if (window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
        cursorGlow.style.left = e.clientX + 'px';
        cursorGlow.style.top = e.clientY + 'px';
    });
}

// ===== Contact Form (Web3Forms) =====
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('submitBtn');
    const originalBtnHTML = btn.innerHTML;
    
    // Show loading state
    btn.disabled = true;
    btn.innerHTML = '<span>Sending...</span><span class="btn-spinner"></span>';
    formStatus.className = 'form-status';
    formStatus.textContent = '';

    try {
        const formData = new FormData(contactForm);
        const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData
        });
        const result = await response.json();

        if (result.success) {
            btn.innerHTML = '<span>Message Sent! ✓</span>';
            btn.style.background = 'linear-gradient(135deg, #059669, #34d399)';
            formStatus.className = 'form-status form-success';
            formStatus.textContent = 'Thanks! Your message has been sent. I\'ll get back to you soon.';
            contactForm.reset();
            setTimeout(() => {
                btn.innerHTML = originalBtnHTML;
                btn.style.background = '';
                btn.disabled = false;
                formStatus.textContent = '';
                formStatus.className = 'form-status';
            }, 4000);
        } else {
            throw new Error(result.message || 'Something went wrong');
        }
    } catch (error) {
        btn.innerHTML = originalBtnHTML;
        btn.disabled = false;
        formStatus.className = 'form-status form-error';
        formStatus.textContent = 'Oops! Something went wrong. Please try again or email me directly.';
        setTimeout(() => {
            formStatus.textContent = '';
            formStatus.className = 'form-status';
        }, 5000);
    }
});

// ===== Profile Image Fallback =====
const profileImg = document.getElementById('profileImage');
if (profileImg) {
    profileImg.onerror = function () {
        // Create a gradient placeholder
        this.style.display = 'none';
        this.parentElement.style.background = 'linear-gradient(135deg, #1a1025, #3b1d6e, #7c3aed)';
        this.parentElement.innerHTML = `
            <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px;">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="1"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                <span style="color:rgba(255,255,255,0.4);font-size:0.8rem;">Your Photo</span>
            </div>
        ` + this.parentElement.querySelector('.about-img-border').outerHTML;
    };
    // Trigger error check
    if (!profileImg.complete) profileImg.src = profileImg.src;
    else if (profileImg.naturalWidth === 0) profileImg.onerror();
}

// ===== Init =====
renderVideos();
