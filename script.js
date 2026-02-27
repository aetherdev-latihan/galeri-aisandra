// ═══════════════════════════════════════════════
// 🎀 Our Cute Love Story — script.js
// ═══════════════════════════════════════════════

// ──────────────────────────────────────────────
// 🔒 PASSWORD GATE
// ──────────────────────────────────────────────
const CORRECT_PASSWORD = 'sayang';

function checkPassword() {
    const input = document.getElementById('password-input');
    const error = document.getElementById('password-error');
    const gate = document.getElementById('password-gate');

    if (input.value.toLowerCase().trim() === CORRECT_PASSWORD) {
        gate.classList.add('hide');
        setTimeout(() => {
            gate.style.display = 'none';
        }, 800);
        // Start all animations after unlock
        startAnimations();
    } else {
        error.classList.remove('hidden');
        input.classList.add('animate-wiggle');
        setTimeout(() => input.classList.remove('animate-wiggle'), 1000);
        setTimeout(() => error.classList.add('hidden'), 3000);
    }
}

// ──────────────────────────────────────────────
// 🌙 DARK MODE
// ──────────────────────────────────────────────
function toggleDarkMode() {
    const html = document.documentElement;
    const icon = document.getElementById('dark-icon');
    html.classList.toggle('dark');

    if (html.classList.contains('dark')) {
        icon.textContent = '☀️';
        localStorage.setItem('darkMode', 'true');
    } else {
        icon.textContent = '🌙';
        localStorage.setItem('darkMode', 'false');
    }
}

// Persist dark mode on load
(function initDarkMode() {
    if (localStorage.getItem('darkMode') === 'true') {
        document.documentElement.classList.add('dark');
        const icon = document.getElementById('dark-icon');
        if (icon) icon.textContent = '☀️';
    }
})();

// ──────────────────────────────────────────────
// 💖 FLOATING HEARTS CANVAS
// ──────────────────────────────────────────────
const heartsCanvas = document.getElementById('hearts-canvas');
let heartsCtx, hearts = [];

function initHeartsCanvas() {
    if (!heartsCanvas) return;
    heartsCtx = heartsCanvas.getContext('2d');
    resizeHeartsCanvas();
    window.addEventListener('resize', resizeHeartsCanvas);

    for (let i = 0; i < 25; i++) {
        hearts.push(createHeart());
    }
    animateHearts();
}

function resizeHeartsCanvas() {
    if (!heartsCanvas) return;
    heartsCanvas.width = heartsCanvas.parentElement.offsetWidth;
    heartsCanvas.height = heartsCanvas.parentElement.offsetHeight;
}

function createHeart() {
    return {
        x: Math.random() * (heartsCanvas?.width || 800),
        y: Math.random() * (heartsCanvas?.height || 600),
        size: Math.random() * 14 + 6,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: -(Math.random() * 0.8 + 0.2),
        opacity: Math.random() * 0.4 + 0.1,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        color: ['#f472b6', '#ec4899', '#db2777', '#a855f7', '#d946ef', '#f9a8d4'][Math.floor(Math.random() * 6)]
    };
}

function drawHeart(ctx, x, y, size, color, opacity, rotation) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.globalAlpha = opacity;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.3);
    ctx.bezierCurveTo(-size * 0.5, -size, -size, -size * 0.4, 0, size * 0.5);
    ctx.bezierCurveTo(size, -size * 0.4, size * 0.5, -size, 0, -size * 0.3);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
}

function animateHearts() {
    if (!heartsCtx || !heartsCanvas) return;
    heartsCtx.clearRect(0, 0, heartsCanvas.width, heartsCanvas.height);

    hearts.forEach(heart => {
        drawHeart(heartsCtx, heart.x, heart.y, heart.size, heart.color, heart.opacity, heart.rotation);
        heart.x += heart.speedX;
        heart.y += heart.speedY;
        heart.rotation += heart.rotationSpeed;

        // Reset if out of bounds
        if (heart.y < -30) {
            heart.y = heartsCanvas.height + 30;
            heart.x = Math.random() * heartsCanvas.width;
        }
        if (heart.x < -30) heart.x = heartsCanvas.width + 30;
        if (heart.x > heartsCanvas.width + 30) heart.x = -30;
    });

    requestAnimationFrame(animateHearts);
}

// ──────────────────────────────────────────────
// ✍️ TYPING TEXT EFFECT
// ──────────────────────────────────────────────
const typingPhrases = [
    "Kamu adalah alasan senyumku setiap hari 💕",
    "Bersama kamu, segalanya terasa indah ✨",
    "Aku sayang kamu lebih dari kata-kata 🥺",
    "Kamu rumahku yang paling nyaman 🏠💖",
    "Selamanya cuma kamu, sayangku 💗",
    "Setiap detik bersamamu berharga 🌸",
];
let phraseIndex = 0, charIndex = 0, isDeleting = false;

function typeText() {
    const el = document.getElementById('typing-text');
    if (!el) return;

    const currentPhrase = typingPhrases[phraseIndex];

    if (!isDeleting) {
        el.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === currentPhrase.length) {
            isDeleting = true;
            setTimeout(typeText, 2000); // pause before deleting
            return;
        }
        setTimeout(typeText, 60);
    } else {
        el.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % typingPhrases.length;
            setTimeout(typeText, 500);
            return;
        }
        setTimeout(typeText, 30);
    }
}

// ──────────────────────────────────────────────
// ⏱️ COUNTDOWN TIMER
// ──────────────────────────────────────────────
const anniversaryDate = new Date('2025-10-17T00:00:00');

function updateCountdown() {
    const now = new Date();
    const diff = now - anniversaryDate; // time since anniversary

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    const daysEl = document.getElementById('count-days');
    const hoursEl = document.getElementById('count-hours');
    const minutesEl = document.getElementById('count-minutes');
    const secondsEl = document.getElementById('count-seconds');

    if (daysEl) daysEl.textContent = days;
    if (hoursEl) hoursEl.textContent = hours;
    if (minutesEl) minutesEl.textContent = minutes;
    if (secondsEl) secondsEl.textContent = seconds;
}

// ──────────────────────────────────────────────
// 🎂 BIRTHDAY COUNTDOWN
// ──────────────────────────────────────────────
const birthdays = {
    deandra: { month: 8, day: 4, year: 2005, name: 'Deandra' },   // 04 Agustus 2005
    aisyah: { month: 10, day: 6, year: 2006, name: 'Aisyah' },   // 06 Oktober 2006
};

function getAge(birthYear, birthMonth, birthDay) {
    const now = new Date();
    let age = now.getFullYear() - birthYear;
    const monthDiff = now.getMonth() + 1 - birthMonth;
    if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < birthDay)) {
        age--;
    }
    return age;
}

function getNextBirthday(month, day) {
    const now = new Date();
    let nextBday = new Date(now.getFullYear(), month - 1, day, 0, 0, 0, 0);

    // If birthday already passed this year, go to next year
    if (now > nextBday) {
        nextBday = new Date(now.getFullYear() + 1, month - 1, day, 0, 0, 0, 0);
    }

    return nextBday;
}

function isBirthdayToday(month, day) {
    const now = new Date();
    return now.getMonth() + 1 === month && now.getDate() === day;
}

let birthdayConfettiTriggered = { deandra: false, aisyah: false };

function updateBirthdayCountdowns() {
    for (const [key, bday] of Object.entries(birthdays)) {
        const age = getAge(bday.year, bday.month, bday.day);
        const nextBday = getNextBirthday(bday.month, bday.day);
        const now = new Date();
        const diff = nextBday - now;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        const daysEl = document.getElementById(`${key}-days`);
        const hoursEl = document.getElementById(`${key}-hours`);
        const minutesEl = document.getElementById(`${key}-minutes`);
        const secondsEl = document.getElementById(`${key}-seconds`);
        const ageEl = document.getElementById(`${key}-age`);
        const statusEl = document.getElementById(`${key}-status`);

        if (daysEl) daysEl.textContent = days;
        if (hoursEl) hoursEl.textContent = hours;
        if (minutesEl) minutesEl.textContent = minutes;
        if (secondsEl) secondsEl.textContent = seconds;
        if (ageEl) ageEl.textContent = `🎈 Umur sekarang: ${age} tahun`;

        if (isBirthdayToday(bday.month, bday.day)) {
            if (statusEl) statusEl.textContent = `🎉🎂 SELAMAT ULANG TAHUN ${bday.name.toUpperCase()}! 🎂🎉`;
            // Add birthday glow to the card
            const card = statusEl?.closest('.birthday-card');
            if (card) card.querySelector(':scope > div')?.classList.add('birthday-today');
            // Trigger confetti once
            if (!birthdayConfettiTriggered[key]) {
                birthdayConfettiTriggered[key] = true;
                triggerConfetti();
            }
        } else {
            if (statusEl) statusEl.textContent = `🎁 ${days} hari lagi menuju ulang tahun!`;
        }
    }
}

// ──────────────────────────────────────────────
// 📸 LIGHTBOX GALLERY
// ──────────────────────────────────────────────
const galleryItems = [
    { src: 'img/first_date.jpeg', caption: '💌 First Date — Momen pertama bertemu' },
    { src: 'img/first_trip.jpeg', caption: '🎡 First Trip — Petualangan pertama bersama' },
    { src: 'img/couple_hero.jpeg', caption: '🎂 Birthday — Merayakan hari spesial' },
    { src: 'img/random_moment.jpeg', caption: '🥺 Random Moment — Momen tak terduga yang manis' },
    { src: 'img/first_trip2.jpeg', caption: '🏖️ Jalan-jalan — Liburan seru berdua' },
    { src: 'img/first_date.jpeg', caption: '☕ Quality Time — Waktu berkualitas bersama' },
];
let currentPhotoIndex = 0;

function openLightbox(index) {
    currentPhotoIndex = index;
    const lightbox = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    const caption = document.getElementById('lightbox-caption');

    if (!lightbox || !img || !caption) return;

    img.src = galleryItems[index].src;
    caption.textContent = galleryItems[index].caption;
    lightbox.classList.remove('hidden');
    lightbox.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeLightbox(event) {
    if (event.target === document.getElementById('lightbox')) {
        closeLightboxForce();
    }
}

function closeLightboxForce() {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;
    lightbox.classList.remove('show');
    lightbox.classList.add('hidden');
    document.body.style.overflow = '';
}

function prevPhoto() {
    currentPhotoIndex = (currentPhotoIndex - 1 + galleryItems.length) % galleryItems.length;
    updateLightbox();
}

function nextPhoto() {
    currentPhotoIndex = (currentPhotoIndex + 1) % galleryItems.length;
    updateLightbox();
}

function updateLightbox() {
    const img = document.getElementById('lightbox-img');
    const caption = document.getElementById('lightbox-caption');
    if (!img || !caption) return;

    img.style.opacity = '0';
    setTimeout(() => {
        img.src = galleryItems[currentPhotoIndex].src;
        caption.textContent = galleryItems[currentPhotoIndex].caption;
        img.style.opacity = '1';
    }, 200);
}

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox || !lightbox.classList.contains('show')) return;

    if (e.key === 'ArrowLeft') prevPhoto();
    else if (e.key === 'ArrowRight') nextPhoto();
    else if (e.key === 'Escape') closeLightboxForce();
});

// ──────────────────────────────────────────────
// 🔄 SCROLL ANIMATIONS (Intersection Observer)
// ──────────────────────────────────────────────
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.scroll-animate, .scroll-animate-left, .scroll-animate-right, .gallery-item').forEach(el => {
        observer.observe(el);
    });
}

// ──────────────────────────────────────────────
// 💌 LOVE LETTER ENVELOPE
// ──────────────────────────────────────────────
let envelopeOpened = false;

const letterLines = [
    "Aku nggak pinter nulis surat cinta, tapi aku mau nyoba buat kamu. 📝",
    "Sejak pertama kali ketemu kamu, dunia aku jadi lebih berwarna. 🌈",
    "Kamu tau nggak? Setiap kali aku liat kamu senyum, jantung aku deg-degan. 💓",
    "Makasih udah jadi bagian terindah di hidup aku. 🌸",
    "Aku janji bakal selalu sayang kamu, sekarang dan selamanya. 💕",
    "Kamu bukan cuma pacar aku, tapi rumah aku. 🏠💖",
];

function openEnvelope() {
    if (envelopeOpened) return;
    envelopeOpened = true;

    const flap = document.getElementById('envelope-flap');
    const letter = document.getElementById('letter');
    const hint = document.getElementById('envelope-hint');
    const heart = document.getElementById('envelope-heart');
    const letterLinesContainer = document.getElementById('letter-lines');

    if (flap) flap.classList.add('opened');
    if (hint) hint.style.display = 'none';
    if (heart) heart.textContent = '💝';

    // Show letter after flap opens
    setTimeout(() => {
        if (letter) {
            letter.classList.remove('hidden');
            letter.classList.add('show');
        }

        // Animate letter lines one by one
        letterLines.forEach((line, i) => {
            setTimeout(() => {
                const p = document.createElement('p');
                p.className = 'letter-line';
                p.textContent = line;
                if (letterLinesContainer) letterLinesContainer.appendChild(p);

                // Trigger animation
                requestAnimationFrame(() => {
                    p.classList.add('visible');
                });

                // Show signature and close button after last line
                if (i === letterLines.length - 1) {
                    setTimeout(() => {
                        const sig = document.getElementById('letter-signature');
                        const closeBtn = document.getElementById('close-letter-btn');
                        if (sig) sig.classList.remove('hidden');
                        if (closeBtn) closeBtn.classList.remove('hidden');
                    }, 500);
                }
            }, (i + 1) * 600);
        });
    }, 700);
}

function closeEnvelope(event) {
    if (event) event.stopPropagation();

    const flap = document.getElementById('envelope-flap');
    const letter = document.getElementById('letter');
    const hint = document.getElementById('envelope-hint');
    const heart = document.getElementById('envelope-heart');
    const letterLinesContainer = document.getElementById('letter-lines');

    if (letter) {
        letter.classList.remove('show');
        letter.classList.add('hidden');
    }
    if (flap) flap.classList.remove('opened');
    if (hint) hint.style.display = '';
    if (heart) heart.textContent = '💌';
    if (letterLinesContainer) letterLinesContainer.innerHTML = '';

    // Hide signature and close button
    const sig = document.getElementById('letter-signature');
    const closeBtn = document.getElementById('close-letter-btn');
    if (sig) sig.classList.add('hidden');
    if (closeBtn) closeBtn.classList.add('hidden');

    envelopeOpened = false;
}

// ──────────────────────────────────────────────
// 🎮 QUIZ SECTION
// ──────────────────────────────────────────────
const quizQuestions = [
    {
        question: "Di mana Deandra & Aisyah pertama kali kenalan? 🤔",
        options: ["Instagram", "Roblox", "Sekolah", "TikTok"],
        correct: 1
    },
    {
        question: "Kapan first date mereka? 📅",
        options: ["September 2025", "Oktober 2025", "November 2025", "Desember 2025"],
        correct: 1
    },
    {
        question: "Apa panggilan sayang mereka? 💕",
        options: ["Bebek", "Sayang", "Cintaku", "Bunda"],
        correct: 1
    },
    {
        question: "Di mana mereka first date? ☕",
        options: ["Mall", "Cafe", "Di depan indomaret", "Taman kota"],
        correct: 2
    },
    {
        question: "Kapan anniversary mereka? 🎂",
        options: ["17 Februari 2025", "17 Oktober 2025", "17 Maret 2025", "17 April 2025"],
        correct: 1
    },
];
let currentQuestion = 0, quizScore = 0;

function initQuiz() {
    currentQuestion = 0;
    quizScore = 0;
    showQuestion();
}

function showQuestion() {
    const questionEl = document.getElementById('quiz-question');
    const optionsEl = document.getElementById('quiz-options');
    const resultEl = document.getElementById('quiz-result');
    const nextBtn = document.getElementById('quiz-next');
    const restartBtn = document.getElementById('quiz-restart');
    const scoreEl = document.getElementById('quiz-score');

    if (!questionEl || !optionsEl) return;

    // Hide result and buttons
    if (resultEl) resultEl.classList.add('hidden');
    if (nextBtn) nextBtn.classList.add('hidden');
    if (restartBtn) restartBtn.classList.add('hidden');
    if (scoreEl) scoreEl.classList.add('hidden');

    if (currentQuestion >= quizQuestions.length) {
        showQuizResults();
        return;
    }

    const q = quizQuestions[currentQuestion];
    questionEl.innerHTML = `<span class="text-sm text-pink-400 dark:text-pink-300/50">Pertanyaan ${currentQuestion + 1}/${quizQuestions.length}</span><br><br>${q.question}`;

    optionsEl.innerHTML = '';
    q.options.forEach((option, i) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option';
        btn.textContent = option;
        btn.onclick = () => selectAnswer(i);
        optionsEl.appendChild(btn);
    });
}

function selectAnswer(index) {
    const q = quizQuestions[currentQuestion];
    const options = document.querySelectorAll('.quiz-option');
    const resultEl = document.getElementById('quiz-result');
    const nextBtn = document.getElementById('quiz-next');

    // Disable all options
    options.forEach(opt => opt.classList.add('disabled'));

    // Mark correct and wrong
    options[q.correct].classList.add('correct');
    if (index !== q.correct) {
        options[index].classList.add('wrong');
    }

    // Show result
    if (resultEl) {
        resultEl.classList.remove('hidden');
        if (index === q.correct) {
            quizScore++;
            resultEl.textContent = "Benar! Kamu emang paling tau 🥰💖";
            resultEl.className = 'mt-6 p-4 rounded-2xl font-poppins text-center bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-300';
        } else {
            resultEl.textContent = `Salah nih 🥺 Jawabannya: ${q.options[q.correct]}`;
            resultEl.className = 'mt-6 p-4 rounded-2xl font-poppins text-center bg-red-100 dark:bg-red-900/30 text-red-500 dark:text-red-300';
        }
    }

    // Show next button
    if (nextBtn) {
        nextBtn.classList.remove('hidden');
        if (currentQuestion === quizQuestions.length - 1) {
            nextBtn.textContent = 'Lihat Hasil 🏆';
        }
    }
}

function nextQuestion() {
    currentQuestion++;
    showQuestion();
}

function showQuizResults() {
    const questionEl = document.getElementById('quiz-question');
    const optionsEl = document.getElementById('quiz-options');
    const scoreEl = document.getElementById('quiz-score');
    const restartBtn = document.getElementById('quiz-restart');

    if (!questionEl || !optionsEl) return;

    let emoji, message;
    const percentage = (quizScore / quizQuestions.length) * 100;

    if (percentage === 100) {
        emoji = '🏆💖';
        message = 'SEMPURNA! Kamu emang soulmate sejati!';
    } else if (percentage >= 60) {
        emoji = '🥰';
        message = 'Hebat! Kamu emang kenal banget!';
    } else {
        emoji = '🥺';
        message = 'Hmm, perlu belajar lebih tentang kita ya~';
    }

    questionEl.innerHTML = `<span class="text-5xl mb-4 block">${emoji}</span>${message}`;
    optionsEl.innerHTML = '';

    if (scoreEl) {
        scoreEl.classList.remove('hidden');
        scoreEl.textContent = `Skor: ${quizScore}/${quizQuestions.length} ✨`;
    }

    if (restartBtn) {
        restartBtn.classList.remove('hidden');
    }

    // Trigger confetti on perfect score
    if (percentage === 100) {
        triggerConfetti();
    }
}

function restartQuiz() {
    initQuiz();
}

// ──────────────────────────────────────────────
// 💭 MESSAGE FORM
// ──────────────────────────────────────────────
function sendMessage() {
    const input = document.getElementById('message-input');
    const success = document.getElementById('message-success');

    if (!input || !input.value.trim()) {
        // Shake effect
        if (input) {
            input.style.borderColor = '#f87171';
            input.classList.add('animate-wiggle');
            setTimeout(() => {
                input.style.borderColor = '';
                input.classList.remove('animate-wiggle');
            }, 1000);
        }
        return;
    }

    // Show success animation
    if (success) {
        success.classList.remove('hidden');
        success.textContent = '💖 Pesan terkirim! Makasih sayangku~';
    }

    // Trigger small confetti
    triggerConfetti();

    // Reset after delay
    setTimeout(() => {
        if (input) input.value = '';
        if (success) success.classList.add('hidden');
    }, 3000);
}

// ──────────────────────────────────────────────
// 🎊 CONFETTI EFFECT
// ──────────────────────────────────────────────
function triggerConfetti() {
    const colors = ['#f472b6', '#ec4899', '#a855f7', '#d946ef', '#f9a8d4', '#fbbf24', '#34d399', '#60a5fa'];
    const shapes = ['circle', 'square', 'heart'];

    for (let i = 0; i < 80; i++) {
        setTimeout(() => {
            createConfettiPiece(colors, shapes);
        }, i * 25);
    }
}

function createConfettiPiece(colors, shapes) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';

    const color = colors[Math.floor(Math.random() * colors.length)];
    const shape = shapes[Math.floor(Math.random() * shapes.length)];
    const left = Math.random() * 100;
    const size = Math.random() * 8 + 6;
    const duration = Math.random() * 2 + 2;
    const delay = Math.random() * 0.5;

    piece.style.left = left + 'vw';
    piece.style.width = size + 'px';
    piece.style.height = size + 'px';
    piece.style.animationDuration = duration + 's';
    piece.style.animationDelay = delay + 's';

    if (shape === 'circle') {
        piece.style.borderRadius = '50%';
        piece.style.backgroundColor = color;
    } else if (shape === 'square') {
        piece.style.backgroundColor = color;
        piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    } else {
        // Heart shape using text
        piece.textContent = '💖';
        piece.style.fontSize = size + 'px';
        piece.style.width = 'auto';
        piece.style.height = 'auto';
        piece.style.backgroundColor = 'transparent';
    }

    document.body.appendChild(piece);

    // Clean up after animation
    setTimeout(() => {
        piece.remove();
    }, (duration + delay) * 1000 + 500);
}

// ──────────────────────────────────────────────
// � SURPRISE MODAL
// ──────────────────────────────────────────────
const surpriseData = [
    {
        category: 'Kata Manis',
        icon: '💕',
        badge: 'bg-pink-100 dark:bg-pink-900/30 text-pink-500 dark:text-pink-300',
        messages: [
            "Deandra mau bilang ke Aisyah:\n\"Kamu tau nggak kenapa aku suka hujan? Karena tiap tetes airnya ngeingatin aku sama kamu... BASAH KUYUP gara-gara kebanyakan mikirin kamu 😭💕\"",
            "Aisyah ke Deandra:\n\"Kamu itu kayak WiFi ya, soalnya kalau nggak ada kamu... hidupku disconnect 📵💔\nTapi kalau ada kamu, sinyal cintaku full bar! 📶💗\"",
            "\"Kalau cinta kita dijadiin lagu, judulnya:\n'Bucin Level 999 - Deandra ft. Aisyah'\nGenre: Pop Romantis Receh 🎵😂💖\"",
            "Deandra ke Aisyah:\n\"Sayangku, kamu itu kayak charger HP... tanpa kamu aku lowbat, hidup terasa hambar 🔋\nTapi sama kamu, aku selalu full power! ⚡💖\"",
            "\"Fun fact: Setiap kali Deandra liat Aisyah senyum, ada 1000 kupu-kupu party di perutnya 🦋🎉\n...dan Aisyah cuma bilang 'Kamu aneh deh' 😂💕\"",
            "\"Cinta Deandra & Aisyah itu kayak Indomie...\nSederhana, tapi bikin nagih dan nggak bisa hidup tanpanya! 🍜💖\"",
            "\"Kalau jarak mengukur cinta, Deandra rela jalan dari Sabang sampai Merauke...\nbuat beliin Aisyah boba kesukaan dia 🧋💕😂\"",
        ],
        reactions: ['🥺💖', '😂💕', '🤭💗', '😍💝']
    },
    {
        category: 'Tantangan Couple',
        icon: '🎯',
        badge: 'bg-purple-100 dark:bg-purple-900/30 text-purple-500 dark:text-purple-300',
        messages: [
            "🎯 TANTANGAN!\nSaling kirim voice note bilang 'Aku sayang kamu' pake suara paling IMUT yang bisa kalian keluarkan! 🥺\n\nYang kalah harus traktir boba! 🧋",
            "🎯 TANTANGAN!\nDeandra harus bilang 3 hal yang paling disuka dari Aisyah...\nTANPA KETAWA! 😤\n\n(Spoiler: pasti gagal di detik pertama 😂💕)",
            "🎯 TANTANGAN!\nSaling gambar wajah satu sama lain pake TANGAN KIRI!\n\nTerus kirim hasilnya dan bilang:\n'Ini kamu versi artistik, sayang 🎨😂'",
            "🎯 TANTANGAN!\nKirim foto selfie paling JELEK kalian!\n\nTerus yang lain harus reply:\n'Tetep ganteng/cantik kok, sayang 🥰'\n\n...sambil nahan ketawa 😂",
            "🎯 TANTANGAN!\nSekarang, saling bilang 'I Love You' dalam 5 BAHASA BERBEDA!\n\n💡 Tips: Google Translate boleh, yang penting niat 🌍💖",
            "🎯 TANTANGAN!\nBikin puisi 4 baris tentang satu sama lain!\n\nContoh:\nRoses are red,\nViolets are blue,\nKamu bucin,\nAku juga 🫣💕",
        ],
        reactions: ['😤💪', '🤣🎯', '😂✊', '🫣💖']
    },
    {
        category: 'Fakta Lucu Cinta',
        icon: '🧠',
        badge: 'bg-blue-100 dark:bg-blue-900/30 text-blue-500 dark:text-blue-300',
        messages: [
            "🧠 FAKTA LUCU #1\nOrang yang jatuh cinta otaknya mirip dengan orang yang kecanduan coklat 🍫\n\nJadi Deandra & Aisyah = pecandu coklat tingkat akut 😂💕",
            "🧠 FAKTA LUCU #2\nPasangan yang sering becanda bareng punya hubungan yang lebih awet! 😂\n\nDeandra & Aisyah: *becanda receh 24/7*\nHubungan mereka: ABADI 💖♾️",
            "🧠 FAKTA LUCU #3\nKalau memeluk seseorang selama 20 detik, tubuh melepas hormon yang bikin percaya 🤗\n\nDeandra: *peluk Aisyah 20 menit*\nAisyah: 'Kamu ngapain?'\nDeandra: 'Lagi ngisi hormon, sayang' 😂💕",
            "🧠 FAKTA LUCU #4\nPasangan yang mirip satu sama lain cenderung lebih bahagia!\n\nDeandra & Aisyah:\n- Sama-sama bucin ✅\n- Sama-sama receh ✅\n- Sama-sama nggak bisa jauh ✅\nKesimpulan: PASANGAN TERCOCOK! 💯💖",
            "🧠 FAKTA LUCU #5\nRata-rata orang jatuh cinta 7 kali sebelum menikah...\n\nDeandra: 'Aku cuma jatuh cinta 1 kali kok'\nAisyah: 'Sama siapa? 👀'\nDeandra: 'Sama kamu... tapi 7 kali sehari 🫣💕'",
            "🧠 FAKTA LUCU #6\nKupu-kupu di perut saat jatuh cinta itu NYATA secara ilmiah! 🦋\n\nDeandra setiap liat Aisyah:\n*perutnya jadi kebun binatang mini* 🦋🦋🦋😂",
        ],
        reactions: ['🤓💡', '😂📚', '🧪💕', '🔬💖']
    },
    {
        category: 'Janji Manis',
        icon: '💍',
        badge: 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-300',
        messages: [
            "💍 JANJI DEANDRA:\n\"Aku janji bakal selalu jadi orang pertama yang bilang 'Selamat Pagi' dan orang terakhir yang bilang 'Selamat Tidur' 🌅🌙\n\n...bahkan kalau aku lagi ngantuk berat 😴💖\"",
            "💍 JANJI untuk AISYAH:\n\"Aku bakal selalu inget tanggal anniversary kita...\ndan juga inget beli kado! 🎁\n\n...okay mungkin kadang reminder HP yang ingetin, tapi NIATNYA TULUS! 😂💕\"",
            "💍 JANJI BERDUA:\n\"Kita janji bakal selalu jujur satu sama lain...\n\nKecuali kalau ditanya 'Aku keliatan gendut nggak?'\nJawabannya SELALU: 'Nggak kok, kamu sempurna!' 😂💖\"",
            "💍 JANJI SELAMANYA:\n\"Deandra & Aisyah janji bakal terus bersama...\nMelewati semua musim 🌸☀️🍂❄️\n\nDan melewati semua drama Korea bareng! 📺💕\"",
            "💍 JANJI MANIS:\n\"Aku janji nggak bakal pernah tidur dalam keadaan marah...\n\n...jadi kalau berantem, kita HARUS BAIKKAN sebelum tidur!\nKalau nggak, ya begadang bareng aja 😂🌙💖\"",
            "💍 JANJI ABADI:\n\"Dari Deandra untuk Aisyah:\nAku janji bakal selalu berusaha jadi versi terbaik diriku...\n\nBukan karena aku sempurna, tapi karena kamu pantas dapetin yang terbaik 🥺💖\"",
        ],
        reactions: ['🥺💍', '😭💕', '💖✨', '🤝💗']
    }
];

let lastSurpriseIndex = -1;
let lastMessageIndex = -1;

function openSurprise() {
    const modal = document.getElementById('surprise-modal');
    const content = document.getElementById('surprise-content');
    const textEl = document.getElementById('surprise-text');
    const badgeEl = document.getElementById('surprise-badge');
    const iconEl = document.getElementById('surprise-icon');
    const reactionEl = document.getElementById('surprise-reaction');

    if (!modal) return;

    // Pick random category (avoid repeating)
    let catIndex;
    do {
        catIndex = Math.floor(Math.random() * surpriseData.length);
    } while (catIndex === lastSurpriseIndex && surpriseData.length > 1);
    lastSurpriseIndex = catIndex;

    const cat = surpriseData[catIndex];

    // Pick random message from category (avoid repeating)
    let msgIndex;
    do {
        msgIndex = Math.floor(Math.random() * cat.messages.length);
    } while (msgIndex === lastMessageIndex && cat.messages.length > 1);
    lastMessageIndex = msgIndex;

    // Pick random reaction
    const reaction = cat.reactions[Math.floor(Math.random() * cat.reactions.length)];

    // Update content
    if (iconEl) iconEl.textContent = cat.icon;
    if (badgeEl) {
        badgeEl.className = `inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-poppins font-semibold mb-4 ${cat.badge}`;
        badgeEl.textContent = `${cat.icon} ${cat.category}`;
    }
    if (textEl) {
        // Format text with line breaks
        textEl.innerHTML = cat.messages[msgIndex].replace(/\n/g, '<br>');
    }
    if (reactionEl) {
        const chars = [...reaction];
        reactionEl.innerHTML = `
            <span class="surprise-float">👦</span>
            <span class="surprise-pulse">${chars.join('')}</span>
            <span class="surprise-float" style="animation-delay: 0.5s;">👧</span>
        `;
    }

    // Show modal
    modal.classList.remove('hidden');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';

    // Reset animation
    if (content) {
        content.style.opacity = '0';
        content.style.transform = 'scale(0.75)';
        requestAnimationFrame(() => {
            content.style.opacity = '1';
            content.style.transform = 'scale(1)';
        });
    }

    // Spawn floating emojis
    spawnSurpriseEmojis();

    // Trigger confetti
    triggerConfetti();
}

function closeSurprise() {
    const modal = document.getElementById('surprise-modal');
    const content = document.getElementById('surprise-content');
    const emojisContainer = document.getElementById('surprise-emojis');

    if (content) {
        content.style.opacity = '0';
        content.style.transform = 'scale(0.75)';
    }

    setTimeout(() => {
        if (modal) {
            modal.classList.remove('show');
            modal.classList.add('hidden');
        }
        document.body.style.overflow = '';
        if (emojisContainer) emojisContainer.innerHTML = '';
    }, 300);
}

function spawnSurpriseEmojis() {
    const container = document.getElementById('surprise-emojis');
    if (!container) return;
    container.innerHTML = '';

    const emojis = ['💖', '💕', '💗', '💝', '🥰', '😘', '🌸', '✨', '⭐', '🦋', '🌹', '💐', '🎀', '🧸', '🍫', '🍬'];

    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const span = document.createElement('span');
            span.className = 'surprise-emoji-float';
            span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            span.style.left = Math.random() * 100 + '%';
            span.style.animationDuration = (Math.random() * 2 + 2) + 's';
            span.style.animationDelay = (Math.random() * 0.5) + 's';
            span.style.fontSize = (Math.random() * 16 + 18) + 'px';
            container.appendChild(span);

            setTimeout(() => span.remove(), 4000);
        }, i * 150);
    }
}

// Close with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const modal = document.getElementById('surprise-modal');
        if (modal && modal.classList.contains('show')) {
            closeSurprise();
        }
    }
});

// ──────────────────────────────────────────────
// �🎵 MINI MUSIC PLAYER
// ──────────────────────────────────────────────
let isPlaying = false;
let audioContext = null;
let oscillator = null;
let gainNode = null;
let musicInterval = null;

function toggleMusic() {
    const btn = document.getElementById('music-btn');
    if (!btn) return;

    if (!isPlaying) {
        startMusic();
        btn.textContent = '⏸️';
        isPlaying = true;
    } else {
        stopMusic();
        btn.textContent = '▶️';
        isPlaying = false;
    }
}

function startMusic() {
    try {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        gainNode = audioContext.createGain();
        gainNode.gain.value = 0.08;
        gainNode.connect(audioContext.destination);

        // Play a cute romantic melody
        const notes = [
            // "Twinkle Twinkle" melody — cute and simple
            { freq: 523.25, dur: 0.4 }, // C5
            { freq: 523.25, dur: 0.4 }, // C5
            { freq: 783.99, dur: 0.4 }, // G5
            { freq: 783.99, dur: 0.4 }, // G5
            { freq: 880.00, dur: 0.4 }, // A5
            { freq: 880.00, dur: 0.4 }, // A5
            { freq: 783.99, dur: 0.8 }, // G5
            { freq: 698.46, dur: 0.4 }, // F5
            { freq: 698.46, dur: 0.4 }, // F5
            { freq: 659.25, dur: 0.4 }, // E5
            { freq: 659.25, dur: 0.4 }, // E5
            { freq: 587.33, dur: 0.4 }, // D5
            { freq: 587.33, dur: 0.4 }, // D5
            { freq: 523.25, dur: 0.8 }, // C5
            // Second part
            { freq: 783.99, dur: 0.4 }, // G5
            { freq: 783.99, dur: 0.4 }, // G5
            { freq: 698.46, dur: 0.4 }, // F5
            { freq: 698.46, dur: 0.4 }, // F5
            { freq: 659.25, dur: 0.4 }, // E5
            { freq: 659.25, dur: 0.4 }, // E5
            { freq: 587.33, dur: 0.8 }, // D5
            { freq: 783.99, dur: 0.4 }, // G5
            { freq: 783.99, dur: 0.4 }, // G5
            { freq: 698.46, dur: 0.4 }, // F5
            { freq: 698.46, dur: 0.4 }, // F5
            { freq: 659.25, dur: 0.4 }, // E5
            { freq: 659.25, dur: 0.4 }, // E5
            { freq: 587.33, dur: 0.8 }, // D5
        ];

        let noteIndex = 0;
        const playNote = () => {
            if (!isPlaying || !audioContext) return;

            const note = notes[noteIndex % notes.length];
            const osc = audioContext.createOscillator();
            const noteGain = audioContext.createGain();

            osc.type = 'sine';
            osc.frequency.value = note.freq;

            noteGain.gain.setValueAtTime(0, audioContext.currentTime);
            noteGain.gain.linearRampToValueAtTime(0.08, audioContext.currentTime + 0.05);
            noteGain.gain.linearRampToValueAtTime(0, audioContext.currentTime + note.dur * 0.9);

            osc.connect(noteGain);
            noteGain.connect(audioContext.destination);

            osc.start(audioContext.currentTime);
            osc.stop(audioContext.currentTime + note.dur);

            noteIndex++;
            musicInterval = setTimeout(playNote, note.dur * 1000);
        };

        playNote();
    } catch (e) {
        console.log('Audio not supported');
    }
}

function stopMusic() {
    if (musicInterval) {
        clearTimeout(musicInterval);
        musicInterval = null;
    }
    if (audioContext) {
        audioContext.close();
        audioContext = null;
    }
}

// ──────────────────────────────────────────────
// 🎬 START ALL ANIMATIONS
// ──────────────────────────────────────────────
function startAnimations() {
    initHeartsCanvas();
    typeText();
    updateCountdown();
    updateBirthdayCountdowns();
    setInterval(() => {
        updateCountdown();
        updateBirthdayCountdowns();
    }, 1000);
    initScrollAnimations();
    initQuiz();
}

// ──────────────────────────────────────────────
// 🚀 INITIALIZE ON DOM READY
// ──────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    // Don't start animations yet — wait for password
    // But if gate is somehow hidden, start anyway
    const gate = document.getElementById('password-gate');
    if (gate && gate.style.display === 'none') {
        startAnimations();
    }

    // Focus on password input
    const pwInput = document.getElementById('password-input');
    if (pwInput) {
        setTimeout(() => pwInput.focus(), 500);
    }
});
