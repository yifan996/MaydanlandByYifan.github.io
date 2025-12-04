
tailwind.config = {
theme: {
extend: {
colors: {
cangjie: {
yellow: '#D4AF37',
gold: '#FFD700',
brown: '#8B4513',
black: '#1A1A1A'
}
},
fontFamily: {
chinese: ['PingFang SC', 'Microsoft YaHei', 'sans-serif'],
ancient: ['KaiTi', 'STKaiti', 'serif']
}
}
}
}

// 移动端菜单
document.getElementById('mobile-menu-btn').addEventListener('click', function() {
const mobileMenu = document.getElementById('mobile-menu');
mobileMenu.classList.toggle('hidden');
});

// 滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
anchor.addEventListener('click', function (e) {
e.preventDefault();
const target = document.querySelector(this.getAttribute('href'));
if (target) {
target.scrollIntoView({
behavior: 'smooth',
block: 'start'
});
}
});
});

window.addEventListener('scroll', function() {
const navbar = document.querySelector('nav');
if (window.scrollY > 100) {
navbar.classList.add('bg-black/90');
} else {
navbar.classList.remove('bg-black/90');
}
});

// 歌词悬停效果
document.querySelectorAll('.lyric-line').forEach(line => {
line.addEventListener('mouseenter', function() {
this.style.transform = 'translateX(15px) scale(1.05)';
this.style.textShadow = '0 0 10px rgba(212, 175, 55, 0.5)';
});

line.addEventListener('mouseleave', function() {
this.style.transform = 'translateX(0) scale(1)';
this.style.textShadow = 'none';
});
});

const observerOptions = {
threshold: 0.1,
rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
entries.forEach(entry => {
if (entry.isIntersecting) {
entry.target.style.opacity = '1';
entry.target.style.transform = 'translateY(0)';
}
});
}, observerOptions);

document.querySelectorAll('.lyric-line').forEach((line, index) => {
line.style.opacity = '0';
line.style.transform = 'translateY(20px)';
line.style.transition = `all 0.6s ease ${index * 0.1}s`;
observer.observe(line);
});

// 书法效果
function calligraphyEffect() {
const calligraphyElements = document.querySelectorAll('.calligraphy');
calligraphyElements.forEach(element => {
const randomRotate = Math.random() * 2 - 1;
element.style.transform = `rotate(${randomRotate}deg) scale(1.02)`;

setTimeout(() => {
element.style.transform = `rotate(0deg) scale(1)`;
}, 300);
});
}
setInterval(calligraphyEffect, 3000);

// 粒子系统
function createAncientParticles() {
const particleContainer = document.getElementById('particle-container');

const specifiedWords = ['爱', '生命', '自由', '未来', '家', '信念', '和平', '心', '勇气'];

for (let i = 0; i < 8; i++) {
setTimeout(() => {
const word = document.createElement('div');
word.className = 'particle meaning-particle';
word.textContent = specifiedWords[Math.floor(Math.random() * specifiedWords.length)];

const size = Math.random() * 24 + 16;
const left = Math.random() * 100;
const bottom = -50;

word.style.fontSize = size + 'px';
word.style.left = left + '%';
word.style.bottom = bottom + 'px';
word.style.animationDelay = Math.random() * 3 + 's';
word.style.animationDuration = (Math.random() * 4 + 8) + 's';

particleContainer.appendChild(word);

setTimeout(() => {
if (word.parentNode) {
word.remove();
}
}, 12000);
}, i * 1000);
}

for (let i = 0; i < 6; i++) {
setTimeout(() => {
const love = document.createElement('div');
love.className = 'particle love-particle';
love.textContent = specifiedWords[Math.floor(Math.random() * specifiedWords.length)];

const size = Math.random() * 30 + 20;
const left = Math.random() * 100;
const bottom = -50;

love.style.fontSize = size + 'px';
love.style.left = left + '%';
love.style.bottom = bottom + 'px';
love.style.animationDelay = Math.random() * 2 + 's';
love.style.animationDuration = (Math.random() * 5 + 7) + 's';

particleContainer.appendChild(love);

setTimeout(() => {
if (love.parentNode) {
love.remove();
}
}, 12000);
}, i * 1200);
}

for (let i = 0; i < 5; i++) {
setTimeout(() => {
const life = document.createElement('div');
life.className = 'particle character-particle';
life.textContent = specifiedWords[Math.floor(Math.random() * specifiedWords.length)];

const size = Math.random() * 20 + 14;
const left = Math.random() * 100;
const bottom = -50;

life.style.fontSize = size + 'px';
life.style.left = left + '%';
life.style.bottom = bottom + 'px';
life.style.animationDelay = Math.random() * 4 + 's';
life.style.animationDuration = (Math.random() * 6 + 9) + 's';

particleContainer.appendChild(life);

setTimeout(() => {
if (life.parentNode) {
life.remove();
}
}, 15000);
}, i * 1500);
}

for (let i = 0; i < 4; i++) {
setTimeout(() => {
const ink = document.createElement('div');
ink.className = 'particle ink-particle';

const size = Math.random() * 12 + 6;
const left = Math.random() * 100;
const bottom = -50;

ink.style.width = size + 'px';
ink.style.height = size + 'px';
ink.style.left = left + '%';
ink.style.bottom = bottom + 'px';
ink.style.animationDelay = Math.random() * 4 + 's';
ink.style.animationDuration = (Math.random() * 5 + 8) + 's';

particleContainer.appendChild(ink);

setTimeout(() => {
if (ink.parentNode) {
ink.remove();
}
}, 13000);
}, i * 2000);
}
}

function createCalligraphyBackground() {
const calligraphyContainer = document.getElementById('calligraphy-container');
const specifiedWords = ['爱', '生命', '自由', '未来', '家', '信念', '和平', '心', '勇气'];

for (let i = 0; i < 15; i++) {
const brush = document.createElement('div');
brush.className = 'absolute';
brush.innerHTML = specifiedWords[Math.floor(Math.random() * specifiedWords.length)];
brush.style.color = 'rgba(135, 206, 235, 0.3)'; // 浅蓝色
brush.style.fontSize = (Math.random() * 40 + 20) + 'px';
brush.style.left = Math.random() * 100 + '%';
brush.style.top = Math.random() * 100 + '%';
brush.style.animation = `float ${Math.random() * 8 + 6}s ease-in-out infinite`;
brush.style.animationDelay = Math.random() * 4 + 's';
brush.style.fontFamily = 'KaiTi, STKaiti, serif';

calligraphyContainer.appendChild(brush);
}
}

window.addEventListener('load', function() {
createAncientParticles();
createCalligraphyBackground();

setInterval(createAncientParticles, 10000);
});

window.addEventListener('resize', function() {

const particleContainer = document.getElementById('particle-container');
particleContainer.innerHTML = '';

createAncientParticles();
});
