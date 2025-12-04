tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        apocalypse: {
                            dark: '#0A0A0A',
                            darker: '#050505',
                            ash: '#2A2A2A',
                            blood: '#8B0000',
                            warning: '#FF4500'
                        }
                    },
                    fontFamily: {
                        chinese: ['PingFang SC', 'Microsoft YaHei', 'sans-serif'],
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
                navbar.classList.add('bg-apocalypse-darker');
            } else {
                navbar.classList.remove('bg-apocalypse-darker');
            }
        });

        // 歌词悬停效果
        document.querySelectorAll('.lyric-line').forEach(line => {
            line.addEventListener('mouseenter', function() {
                this.style.transform = 'translateX(15px) scale(1.05)';
                this.style.textShadow = '0 0 15px rgba(255, 69, 0, 0.6)';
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

        // 地震效果
        function earthquakeEffect() {
            const earth = document.getElementById('earthquake-element');
            if (earth) {
                earth.style.animation = 'earthquake 0.5s ease-in-out';
                
                // 同时让其他元素也震动
                const elements = document.querySelectorAll('.lyric-line, .bg-gradient-to-r');
                elements.forEach(el => {
                    el.style.animation = 'shake 0.5s ease-in-out';
                });
                
                setTimeout(() => {
                    earth.style.animation = '';
                    elements.forEach(el => {
                        el.style.animation = '';
                    });
                }, 500);
            }
        }

        // 定期触发地震效果
        setInterval(earthquakeEffect, 10000);

        // 末日倒计时效果
        function createCountdown() {
            let year = 2000;
            const timer = setInterval(() => {
                year++;
                document.getElementById('countdown-timer').textContent = year;
                
                if (year > 2012) {
                    clearInterval(timer);
                    const countdown = document.getElementById('countdown');
                    countdown.style.opacity = '0';
                    setTimeout(() => countdown.remove(), 1000);
                }
            }, 1000);
        }

        // 末日主题粒子系统
        function createApocalypseParticles() {
            const particleContainer = document.getElementById('particle-container');
            
            // 火焰粒子
            for (let i = 0; i < 12; i++) {
                setTimeout(() => {
                    const fire = document.createElement('div');
                    fire.className = 'particle fire-particle';
                    
                    const size = Math.random() * 12 + 6;
                    const left = Math.random() * 100;
                    const bottom = -50;
                    
                    fire.style.width = size + 'px';
                    fire.style.height = size + 'px';
                    fire.style.left = left + '%';
                    fire.style.bottom = bottom + 'px';
                    fire.style.animationDelay = Math.random() * 2 + 's';
                    fire.style.animationDuration = (Math.random() * 3 + 4) + 's';
                    
                    particleContainer.appendChild(fire);
                    
                    setTimeout(() => {
                        if (fire.parentNode) {
                            fire.remove();
                        }
                    }, 7000);
                }, i * 600);
            }
            
            // 灰烬粒子
            for (let i = 0; i < 20; i++) {
                setTimeout(() => {
                    const ash = document.createElement('div');
                    ash.className = 'particle ash-particle';
                    
                    const size = Math.random() * 8 + 3;
                    const left = Math.random() * 100;
                    const bottom = -50;
                    
                    ash.style.width = size + 'px';
                    ash.style.height = size + 'px';
                    ash.style.left = left + '%';
                    ash.style.bottom = bottom + 'px';
                    ash.style.animationDelay = Math.random() * 3 + 's';
                    ash.style.animationDuration = (Math.random() * 4 + 6) + 's';
                    
                    particleContainer.appendChild(ash);
                    
                    setTimeout(() => {
                        if (ash.parentNode) {
                            ash.remove();
                        }
                    }, 10000);
                }, i * 400);
            }
            
            // 警告符号粒子
            for (let i = 0; i < 8; i++) {
                setTimeout(() => {
                    const warning = document.createElement('div');
                    warning.className = 'particle warning-particle';
                    
                    const size = Math.random() * 15 + 10;
                    const left = Math.random() * 100;
                    const top = Math.random() * 100;
                    
                    warning.style.width = size + 'px';
                    warning.style.height = size + 'px';
                    warning.style.left = left + '%';
                    warning.style.top = top + '%';
                    warning.style.animationDelay = Math.random() * 2 + 's';
                    warning.style.animationDuration = (Math.random() * 2 + 3) + 's';
                    
                    particleContainer.appendChild(warning);
                    
                    setTimeout(() => {
                        if (warning.parentNode) {
                            warning.remove();
                        }
                    }, 5000);
                }, i * 1000);
            }
            
            // 流星粒子
            for (let i = 0; i < 3; i++) {
                setTimeout(() => {
                    const meteor = document.createElement('div');
                    meteor.className = 'particle meteor-particle';
                    
                    const size = Math.random() * 4 + 2;
                    const left = Math.random() * 50;
                    const top = Math.random() * 30;
                    
                    meteor.style.width = size + 'px';
                    meteor.style.height = size + 'px';
                    meteor.style.left = left + '%';
                    meteor.style.top = top + '%';
                    meteor.style.animationDelay = Math.random() * 2 + 's';
                    
                    particleContainer.appendChild(meteor);
                    
                    setTimeout(() => {
                        if (meteor.parentNode) {
                            meteor.remove();
                        }
                    }, 5000);
                }, i * 3000);
            }
        }

        // 警告背景闪烁效果
        function createWarningOverlay() {
            const overlay = document.getElementById('warning-overlay');
            
            // 警告条纹
            for (let i = 0; i < 30; i++) {
                const stripe = document.createElement('div');
                stripe.className = 'absolute w-full h-1 bg-apocalypse-warning/50 animate-flash';
                stripe.style.top = (i * 3.3) + '%';
                stripe.style.animationDelay = (i * 0.05) + 's';
                stripe.style.animationDuration = (Math.random() * 2 + 1) + 's';
                
                overlay.appendChild(stripe);
            }
        }

        // 页面加载完成后初始化特效
        window.addEventListener('load', function() {
            createApocalypseParticles();
            createWarningOverlay();
            createCountdown();
            
            // 立即触发一次地震效果
            earthquakeEffect();
            
            // 定期创建新粒子
            setInterval(createApocalypseParticles, 6000);
        });

        // 窗口大小改变时重新调整
        window.addEventListener('resize', function() {
            // 清除现有粒子
            const particleContainer = document.getElementById('particle-container');
            particleContainer.innerHTML = '';
            
            // 重新创建粒子
            createApocalypseParticles();
        });