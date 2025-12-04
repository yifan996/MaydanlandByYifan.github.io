        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        apple: {
                            red: '#E74C3C',
                            green: '#27AE60',
                            yellow: '#F39C12',
                            brown: '#8B4513'
                        }
                    },
                    fontFamily: {
                        chinese: ['PingFang SC', 'Microsoft YaHei', 'sans-serif'],
                    },
                    animation: {
                        'apple-float': 'appleFloat 6s ease-in-out infinite',
                        'leaf-float': 'leafFloat 10s ease-in-out infinite',
                        'sparkle': 'sparkle 2s ease-in-out infinite',
                    }
                }
            }
        }

        // 移动端菜单
        document.getElementById('mobile-menu-btn').addEventListener('click', function() {
            const mobileMenu = document.getElementById('mobile-menu');
            mobileMenu.classList.toggle('hidden');
        });

        // 平滑滚动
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

        // 导航栏滚动效果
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
                this.style.textShadow = '0 0 10px rgba(231, 76, 60, 0.5)';
            });
            
            line.addEventListener('mouseleave', function() {
                this.style.transform = 'translateX(0) scale(1)';
                this.style.textShadow = 'none';
            });
        });

        // 滚动动画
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

        // 为歌词行添加动画
        document.querySelectorAll('.lyric-line').forEach((line, index) => {
            line.style.opacity = '0';
            line.style.transform = 'translateY(20px)';
            line.style.transition = `all 0.6s ease ${index * 0.1}s`;
            observer.observe(line);
        });

        // 苹果浮动效果
        function appleFloating() {
            const apples = document.querySelectorAll('.apple-float img');
            apples.forEach(apple => {
                const randomX = Math.random() * 20 - 10;
                const randomY = Math.random() * 20 - 10;
                const randomRotate = Math.random() * 10 - 5;
                
                apple.style.transform = `translate(${randomX}px, ${randomY}px) rotate(${randomRotate}deg)`;
            });
        }

        setInterval(appleFloating, 3000);

        // 粒子系统
        function createAppleParticles() {
            const particleContainer = document.getElementById('particle-container');
            
            // 苹果形状粒子
            for (let i = 0; i < 5; i++) {
                setTimeout(() => {
                    const apple = document.createElement('div');
                    apple.className = 'particle apple-particle';
                    apple.style.left = Math.random() * 100 + '%';
                    apple.style.top = Math.random() * 100 + '%';
                    apple.style.animation = `appleFloat ${Math.random() * 3 + 4}s ease-in-out infinite`;
                    apple.style.animationDelay = Math.random() * 2 + 's';
                    
                    particleContainer.appendChild(apple);
                    
                    setTimeout(() => {
                        if (apple.parentNode) {
                            apple.remove();
                        }
                    }, 8000);
                }, i * 1000);
            }
            
            // 叶子粒子
            for (let i = 0; i < 8; i++) {
                setTimeout(() => {
                    const leaf = document.createElement('div');
                    leaf.className = 'particle leaf-particle';
                    leaf.style.left = Math.random() * 100 + '%';
                    leaf.style.bottom = '-50px';
                    leaf.style.animation = `leafFloat ${Math.random() * 4 + 6}s ease-in-out infinite`;
                    leaf.style.animationDelay = Math.random() * 3 + 's';
                    
                    particleContainer.appendChild(leaf);
                    
                    setTimeout(() => {
                        if (leaf.parentNode) {
                            leaf.remove();
                        }
                    }, 12000);
                }, i * 1500);
            }
            
            // 闪光粒子
            for (let i = 0; i < 12; i++) {
                setTimeout(() => {
                    const sparkle = document.createElement('div');
                    sparkle.className = 'particle sparkle-particle';
                    sparkle.style.left = Math.random() * 100 + '%';
                    sparkle.style.top = Math.random() * 100 + '%';
                    sparkle.style.animation = `sparkle ${Math.random() * 2 + 1}s ease-in-out infinite`;
                    sparkle.style.animationDelay = Math.random() * 1 + 's';
                    
                    particleContainer.appendChild(sparkle);
                    
                    setTimeout(() => {
                        if (sparkle.parentNode) {
                            sparkle.remove();
                        }
                    }, 3000);
                }, i * 500);
            }
        }

        // 苹果背景效果
        function createAppleBackground() {
            const bgContainer = document.createElement('div');
            bgContainer.className = 'fixed inset-0 pointer-events-none z-0 opacity-10';
            document.body.appendChild(bgContainer);
            
            // 苹果图案背景
            for (let i = 0; i < 20; i++) {
                const apple = document.createElement('div');
                apple.className = 'absolute text-apple-red';
                apple.innerHTML = '🍎';
                apple.style.fontSize = (Math.random() * 20 + 10) + 'px';
                apple.style.left = Math.random() * 100 + '%';
                apple.style.top = Math.random() * 100 + '%';
                apple.style.animation = `float ${Math.random() * 6 + 4}s ease-in-out infinite`;
                apple.style.animationDelay = Math.random() * 3 + 's';
                
                bgContainer.appendChild(apple);
            }
        }

        window.addEventListener('load', function() {
            createAppleParticles();
            createAppleBackground();
            
            setInterval(createAppleParticles, 8000);
        });

        window.addEventListener('resize', function() {

            const particleContainer = document.getElementById('particle-container');
            particleContainer.innerHTML = '';
            
            createAppleParticles();
        });

// 吃掉苹果
let progress = 0;

class Apple {
    constructor() {
        this.x = 50;
        this.y = 50;
        this.size = 80;
    }

    display(progress) {
        push();
        translate(this.x, this.y);
        
        const cutLineX = map(progress, 0, 1, this.size/2 + 10, -this.size/2 - 10);
        
        // 苹果主体
        fill(231, 76, 60);
        stroke(192, 57, 43);
        strokeWeight(2);
        
        beginShape();
        
        // 苹果的可见部分
        for (let angle = 0; angle < TWO_PI; angle += 0.01) {
            const x = cos(angle) * this.size/2;
            const y = sin(angle) * this.size/2 * 0.9;
            
            // 只保留裁剪线左侧的部分
            if (x < cutLineX) {
                vertex(x, y);
            }
        }
        
        endShape(CLOSE);
        
        this.drawDetails(cutLineX);
        
        pop();
    }

    drawDetails(cutLineX) {
        if (-15 < cutLineX) {
            fill(255, 255, 255, 150);
            noStroke();
            ellipse(-15, -15, 12, 8);
        }
        
        stroke(180, 60, 50, 80);
        strokeWeight(0.5);
        for (let i = 0; i < 30; i++) {
            const angle = random(TWO_PI);
            const r = random(35);
            const x = cos(angle) * r;
            const y = sin(angle) * r * 0.9;
            
            if (x < cutLineX) {
                const length = random(3, 8);
                line(x, y, x + cos(angle + PI/4) * length, y + sin(angle + PI/4) * length);
            }
        }
        
        if (-15 < cutLineX) {
            const alpha = map(cutLineX, -this.size/2, this.size/2, 0, 255);
            fill(46, 204, 113, alpha);
            noStroke();
            triangle(-10, -38, -20, -50, 0, -45);
            
            fill(142, 68, 173, alpha);
            rect(-1, -45, 2, 20);
        }
    }
}

let apple;

function setup() {
    createCanvas(100, 100).parent('apple-progress');
    apple = new Apple();
}

function draw() {
    clear();

    if (progress < 1) {
        apple.display(progress);
    }
}

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset;
    const windowHeight = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    const total = docHeight - windowHeight;
    

    if (total > 0) {
        progress = scrollTop / total;
        progress = Math.max(0, Math.min(1, progress));
    }
});

