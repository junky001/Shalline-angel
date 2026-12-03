/* ============================================================
   CONFIG — edit these to customize
   ============================================================ */
const CONFIG = {
    // Shalline's birthday: January 1, 2027 (month 0 = January)
    birthday: { year: 2027, month: 0, day: 1 },
    // Slideshow photos — MAKE SURE these files exist in the images/ folder
    photos: [
        "images/fay.jpg"
    ],
    slideshowInterval: 3500, // ms per slide
};

/* ============================================================
   SURPRISE BUTTON
   ============================================================ */
document.getElementById('openBtn').addEventListener('click', function() {
    const messageDiv = document.getElementById('message');
    messageDiv.classList.remove('hidden');
    this.style.display = 'none';
    createConfetti();
    setTimeout(startTypewriter, 800);
    setTimeout(createConfetti, 400);
});

/* ============================================================
   CONFETTI
   ============================================================ */
function createConfetti() {
    const colors = ['#ff4081', '#ffd700', '#9c27b0', '#00bcd4', '#ff5722'];
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = -10 + 'px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.width = Math.random() * 10 + 5 + 'px';
        confetti.style.height = Math.random() * 10 + 5 + 'px';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        document.body.appendChild(confetti);
        const duration = Math.random() * 3 + 2;
        const delay = Math.random() * 1;
        confetti.animate([
            { transform: `translate3d(0, 0, 0) rotate(0deg)`, opacity: 1 },
            { transform: `translate3d(${Math.random() * 200 - 100}px, 100vh, 0) rotate(${Math.random() * 720}deg)`, opacity: 0 }
        ], { duration: duration * 1000, delay: delay * 1000, easing: 'ease-out', fill: 'forwards' });
        setTimeout(() => confetti.remove(), (duration + delay) * 1000);
    }
}

/* ============================================================
   TYPEWRITER LETTER
   ============================================================ */
const letterText = "Dear Shalline, from the moment we met, you've brought sunshine into my life. Your smile is contagious, your laugh is my favorite song, and your kindness inspires me every single day. Here's to another year of adventures, late-night talks, and unforgettable memories. I love you, my beautiful Shalline! 💕";
let typeIndex = 0;
function startTypewriter() {
    const target = document.getElementById('typedLetter');
    target.textContent = '';
    typeIndex = 0;
    const timer = setInterval(() => {
        if (typeIndex < letterText.length) {
            target.textContent += letterText.charAt(typeIndex);
            typeIndex++;
        } else {
            clearInterval(timer);
        }
    }, 40);
}

/* ============================================================
   POPPABLE BALLOONS
   ============================================================ */
document.querySelectorAll('.balloon').forEach(balloon => {
    balloon.addEventListener('click', function(e) {
        const color = this.dataset.color || '#ff4081';
        for (let i = 0; i < 15; i++) {
            const p = document.createElement('div');
            p.classList.add('confetti');
            p.style.backgroundColor = color;
            p.style.left = e.clientX + 'px';
            p.style.top = e.clientY + 'px';
            p.style.width = '6px';
            p.style.height = '6px';
            document.body.appendChild(p);
            const angle = Math.random() * Math.PI * 2;
            const dist = Math.random() * 120 + 40;
            p.animate([
                { transform: 'translate(0,0)', opacity: 1 },
                { transform: `translate(${Math.cos(angle)*dist}px, ${Math.sin(angle)*dist}px)`, opacity: 0 }
            ], { duration: 700, easing: 'ease-out' });
            setTimeout(() => p.remove(), 700);
        }
        playPop();
        this.style.display = 'none';
        setTimeout(() => {
            this.style.display = 'block';
            this.style.animation = 'none';
            void this.offsetWidth;
            this.style.animation = 'fly 10s linear infinite';
        }, 3000);
    });
});

/* ============================================================
   AUDIO (Web Audio API)
   ============================================================ */
let audioCtx;
function getAudioCtx() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    return audioCtx;
}
function playPop() {
    const ctx = getAudioCtx();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(600, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.15);
    g.gain.setValueAtTime(0.15, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
    o.connect(g); g.connect(ctx.destination);
    o.start(); o.stop(ctx.currentTime + 0.16);
}

/* ============================================================
   BIRTHDAY TUNE
   ============================================================ */
let musicPlaying = false;
let musicTimer;
function playBirthdayTune() {
    const ctx = getAudioCtx();
    const notes = [
        [392, 0.75], [392, 0.25], [440, 1], [392, 1], [523, 1], [494, 2],
        [392, 0.75], [392, 0.25], [440, 1], [392, 1], [587, 1], [523, 2],
        [392, 0.75], [392, 0.25], [784, 1], [659, 1], [523, 1], [494, 1], [440, 2],
        [698, 0.75], [698, 0.25], [659, 1], [523, 1], [587, 1], [523, 2]
    ];
    let time = ctx.currentTime;
    const beat = 0.35;
    notes.forEach(([freq, dur]) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'triangle';
        o.frequency.value = freq;
        g.gain.setValueAtTime(0.0001, time);
        g.gain.exponentialRampToValueAtTime(0.12, time + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, time + dur * beat);
        o.connect(g); g.connect(ctx.destination);
        o.start(time); o.stop(time + dur * beat);
        time += dur * beat;
    });
    const totalTime = time - ctx.currentTime;
    musicTimer = setTimeout(() => {
        if (musicPlaying) playBirthdayTune();
    }, totalTime * 1000);
}

document.getElementById('musicBtn').addEventListener('click', function() {
    if (musicPlaying) {
        musicPlaying = false;
        clearTimeout(musicTimer);
        this.textContent = '🎵';
    } else {
        musicPlaying = true;
        this.textContent = '⏸️';
        playBirthdayTune();
    }
});

/* ============================================================
   DAY / NIGHT TOGGLE
   ============================================================ */
document.getElementById('themeBtn').addEventListener('click', function() {
    document.body.classList.toggle('night-mode');
    const isNight = document.body.classList.contains('night-mode');
    this.textContent = isNight ? '☀️' : '🌙';
    if (isNight) createStars();
});
function createStars() {
    if (document.querySelectorAll('.star').length > 0) return;
    for (let i = 0; i < 60; i++) {
        const s = document.createElement('div');
        s.classList.add('star');
        const size = Math.random() * 3 + 1;
        s.style.width = size + 'px';
        s.style.height = size + 'px';
        s.style.left = Math.random() * 100 + 'vw';
        s.style.top = Math.random() * 100 + 'vh';
        s.style.animation = `twinkle ${Math.random()*2+1}s infinite alternate`;
        document.body.appendChild(s);
    }
}

/* ============================================================
   FLOATING HEARTS
   ============================================================ */
function spawnHeart() {
    const h = document.createElement('div');
    h.classList.add('heart');
    h.textContent = ['💖','💕','💗','🌸','💝'][Math.floor(Math.random()*5)];
    h.style.left = Math.random() * 100 + 'vw';
    h.style.fontSize = (Math.random() * 20 + 16) + 'px';
    h.style.animationDuration = (Math.random() * 4 + 5) + 's';
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 10000);
}
setInterval(spawnHeart, 900);

/* ============================================================
   SPARKLE CURSOR TRAIL
   ============================================================ */
document.addEventListener('mousemove', function(e) {
    if (Math.random() > 0.7) {
        const s = document.createElement('div');
        s.classList.add('sparkle');
        s.textContent = ['✨','⭐','💫','🌟'][Math.floor(Math.random()*4)];
        s.style.left = e.clientX + 'px';
        s.style.top = e.clientY + 'px';
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 1000);
    }
});

/* ============================================================
   GIFT BOX → opens scratch card
   ============================================================ */
document.getElementById('giftBox').addEventListener('click', function() {
    const g = document.getElementById('giftMessage');
    const scratch = document.getElementById('scratchWrap');
    g.classList.toggle('hidden');
    if (!g.classList.contains('hidden')) {
        createConfetti();
        this.textContent = '🎉';
        // Show the scratch card too
        setTimeout(() => {
            scratch.classList.remove('hidden');
            initScratchCard();
        }, 600);
    } else {
        this.textContent = '🎁';
        scratch.classList.add('hidden');
    }
});

/* ============================================================
   SCRATCH-TO-REVEAL CARD
   ============================================================ */
let scratchInitialized = false;
function initScratchCard() {
    if (scratchInitialized) return;
    scratchInitialized = true;

    const canvas = document.getElementById('scratchCanvas');
    const card = document.getElementById('scratchCard');
    const ctx = canvas.getContext('2d');

    // Match canvas to card size
    function sizeCanvas() {
        const rect = card.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;
        drawFoil();
    }

    function drawFoil() {
        const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        grad.addColorStop(0, '#ffd700');
        grad.addColorStop(0.5, '#ffb300');
        grad.addColorStop(1, '#ff8f00');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Add sparkle pattern
        ctx.fillStyle = 'rgba(255,255,255,0.4)';
        for (let i = 0; i < 40; i++) {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height;
            ctx.beginPath();
            ctx.arc(x, y, Math.random() * 2, 0, Math.PI * 2);
            ctx.fill();
        }

        // "Scratch me" text
        ctx.fillStyle = 'rgba(180, 100, 0, 0.7)';
        ctx.font = 'bold 20px Poppins, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SCRATCH ME ✨', canvas.width / 2, canvas.height / 2);
    }

    sizeCanvas();
    window.addEventListener('resize', sizeCanvas);

    // Scratch logic
    let isDrawing = false;
    let revealedPercent = 0;

    function scratch(e) {
        if (!isDrawing) return;
        const rect = canvas.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        const x = clientX - rect.left;
        const y = clientY - rect.top;

        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(x, y, 22, 0, Math.PI * 2);
        ctx.fill();

        checkRevealed();
    }

    function checkRevealed() {
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        let cleared = 0;
        for (let i = 3; i < imageData.data.length; i += 4) {
            if (imageData.data[i] < 128) cleared++;
        }
        revealedPercent = (cleared / (imageData.data.length / 4)) * 100;
        if (revealedPercent > 55 && !canvas.dataset.done) {
            canvas.dataset.done = 'true';
            canvas.style.transition = 'opacity 0.8s ease';
            canvas.style.opacity = '0';
            setTimeout(() => { canvas.style.display = 'none'; }, 800);
            createConfetti();
        }
    }

    canvas.addEventListener('mousedown', () => isDrawing = true);
    canvas.addEventListener('mouseup', () => isDrawing = false);
    canvas.addEventListener('mouseleave', () => isDrawing = false);
    canvas.addEventListener('mousemove', scratch);
    canvas.addEventListener('touchstart', (e) => { isDrawing = true; scratch(e); });
    canvas.addEventListener('touchend', () => isDrawing = false);
    canvas.addEventListener('touchmove', (e) => { e.preventDefault(); scratch(e); }, { passive: false });

    // Reset button
    document.getElementById('resetScratch').addEventListener('click', () => {
        canvas.style.display = 'block';
        canvas.style.opacity = '1';
        canvas.dataset.done = '';
        drawFoil();
    });
}

/* ============================================================
   PHOTO SLIDESHOW (with missing-image fallback)
   ============================================================ */
let currentSlide = 0;
const slideshowImg = document.getElementById('slideshowImg');
const dotsContainer = document.getElementById('slideshowDots');

function applyFallback(img) {
    img.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" width="400" height="300">
            <defs>
                <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#ffb3d9"/>
                    <stop offset="100%" stop-color="#ff80bf"/>
                </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#g)"/>
            <text x="50%" y="50%" font-size="60" text-anchor="middle" dy=".35em">💖</text>
            <text x="50%" y="70%" font-size="16" text-anchor="middle" fill="#d63384" font-family="sans-serif">Photo coming soon</text>
        </svg>
    `);
    img.style.background = 'linear-gradient(135deg,#ffb3d9,#ff80bf)';
}

function buildDots() {
    CONFIG.photos.forEach((_, i) => {
        const d = document.createElement('div');
        d.classList.add('dot');
        if (i === 0) d.classList.add('active');
        d.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(d);
    });
}

function goToSlide(i) {
    currentSlide = i;
    slideshowImg.style.opacity = 0;
    setTimeout(() => {
        slideshowImg.onerror = () => applyFallback(slideshowImg);
        slideshowImg.src = CONFIG.photos[currentSlide];
        slideshowImg.style.opacity = 1;
        document.querySelectorAll('.dot').forEach((d, idx) =>
            d.classList.toggle('active', idx === currentSlide)
        );
    }, 300);
}

function nextSlide() {
    if (CONFIG.photos.length <= 1) return;
    goToSlide((currentSlide + 1) % CONFIG.photos.length);
}

buildDots();
slideshowImg.onerror = () => applyFallback(slideshowImg);
setInterval(nextSlide, CONFIG.slideshowInterval);

/* ============================================================
   COUNTDOWN TIMER (with "It's today!" message)
   ============================================================ */
function updateCountdown() {
    const now = new Date();
    // Use the exact year, month, and day from CONFIG
    const target = new Date(CONFIG.birthday.year, CONFIG.birthday.month, CONFIG.birthday.day);
    
    const isToday = now.getFullYear() === target.getFullYear() &&
                    now.getMonth() === target.getMonth() &&
                    now.getDate() === target.getDate();

    const cd = document.getElementById('countdown');
    const label = document.querySelector('.countdown-label');

    if (isToday) {
        label.textContent = "🎉 It's your birthday TODAY! 🎉";
        cd.innerHTML = '<div style="font-size:1.5rem;font-weight:700;color:#d63384;">Happy Birthday Shalline! 💖</div>';
        return;
    }

    const diff = target - now;
    
    // If the date has passed, show 00s
    if (diff < 0) {
        document.getElementById('cdDays').textContent = '00';
        document.getElementById('cdHours').textContent = '00';
        document.getElementById('cdMins').textContent = '00';
        document.getElementById('cdSecs').textContent = '00';
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    document.getElementById('cdDays').textContent = String(days).padStart(2, '0');
    document.getElementById('cdHours').textContent = String(hours).padStart(2, '0');
    document.getElementById('cdMins').textContent = String(mins).padStart(2, '0');
    document.getElementById('cdSecs').textContent = String(secs).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);

/* ============================================================
   BIRTHDAY DAY MAGIC (CHECKS THE DATE)
   ============================================================ */
const today = new Date();
const bday = CONFIG.birthday;

if (today.getFullYear() === bday.year && today.getMonth() === bday.month && today.getDate() === bday.day) {
    document.body.classList.add('is-birthday');

    // Create the banner
    const banner = document.createElement('div');
    banner.className = 'birthday-banner';
    banner.innerHTML = '🎉 HAPPY BIRTHDAY SHALLINE! 🎉';
    document.body.prepend(banner);

    // Override the cake click for today only
    const cake = document.getElementById('cake');
    
    // We use a clone to remove the old click listener just for today
    const newCake = cake.cloneNode(true);
    cake.parentNode.replaceChild(newCake, cake);

    newCake.addEventListener('click', function() {
        this.textContent = '✨ Wish Made! ✨';
        this.style.fontSize = '3rem';
        this.style.color = '#ffd700';
        this.style.textShadow = '0 0 20px #ffd700';
        
        // Massive double confetti explosion!
        createConfetti();
        setTimeout(createConfetti, 300);
        setTimeout(createConfetti, 600);

        setTimeout(() => {
            this.textContent = '🎂';
            this.style.fontSize = '';
            this.style.color = '';
            this.style.textShadow = '';
        }, 3000);
    });
}