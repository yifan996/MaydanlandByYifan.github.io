
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        door: {
                            purple: '#BD10E0',
                            blue: '#4A90E2',
                            gold: '#F5A623',
                            silver: '#BDC3C7'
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
                this.style.textShadow = '0 0 10px rgba(189, 16, 224, 0.5)';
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

        function timeDoorEffect() {
            const doors = document.querySelectorAll('.door-glow');
            doors.forEach(door => {
                const randomSize = Math.random() * 0.2 + 0.9;
                door.style.transform = `scale(${randomSize})`;
            });
        }

        setInterval(timeDoorEffect, 2000);

        // 粒子系统
        function createTimeParticles() {
            const particleContainer = document.getElementById('particle-container');
            
            for (let i = 0; i < 8; i++) {
                setTimeout(() => {
                    const particle = document.createElement('div');
                    particle.className = 'particle time-particle';
                    
                    const size = Math.random() * 8 + 4;
                    const left = Math.random() * 100;
                    const top = Math.random() * 100;
                    
                    particle.style.width = size + 'px';
                    particle.style.height = size + 'px';
                    particle.style.left = left + '%';
                    particle.style.top = top + '%';
                    particle.style.animation = `timeWarp ${Math.random() * 4 + 6}s ease-in-out infinite`;
                    particle.style.animationDelay = Math.random() * 3 + 's';
                    
                    particleContainer.appendChild(particle);
                    
                    setTimeout(() => {
                        if (particle.parentNode) {
                            particle.remove();
                        }
                    }, 10000);
                }, i * 1000);
            }
            
            for (let i = 0; i < 12; i++) {
                setTimeout(() => {
                    const sparkle = document.createElement('div');
                    sparkle.className = 'particle sparkle-particle';
                    
                    const size = Math.random() * 6 + 2;
                    const left = Math.random() * 100;
                    const top = Math.random() * 100;
                    
                    sparkle.style.width = size + 'px';
                    sparkle.style.height = size + 'px';
                    sparkle.style.left = left + '%';
                    sparkle.style.top = top + '%';
                    sparkle.style.animation = `float ${Math.random() * 3 + 2}s ease-in-out infinite`;
                    sparkle.style.animationDelay = Math.random() * 2 + 's';
                    
                    particleContainer.appendChild(sparkle);
                    
                    setTimeout(() => {
                        if (sparkle.parentNode) {
                            sparkle.remove();
                        }
                    }, 5000);
                }, i * 800);
            }
            
            for (let i = 0; i < 15; i++) {
                setTimeout(() => {
                    const star = document.createElement('div');
                    star.className = 'particle star-particle';
                    
                    const size = Math.random() * 3 + 1;
                    const left = Math.random() * 100;
                    const top = Math.random() * 100;
                    
                    star.style.width = size + 'px';
                    star.style.height = size + 'px';
                    star.style.left = left + '%';
                    star.style.top = top + '%';
                    star.style.animationDelay = Math.random() * 2 + 's';
                    
                    particleContainer.appendChild(star);
                    
                    setTimeout(() => {
                        if (star.parentNode) {
                            star.remove();
                        }
                    }, 4000);
                }, i * 600);
            }
        }

        function createPortalBackground() {
            const portalContainer = document.getElementById('portal-container');
            
            for (let i = 0; i < 3; i++) {
                const portal = document.createElement('div');
                portal.className = 'absolute border-4 border-door-purple/50 rounded-full';
                portal.style.width = (i * 150 + 200) + 'px';
                portal.style.height = (i * 150 + 200) + 'px';
                portal.style.left = '50%';
                portal.style.top = '50%';
                portal.style.transform = 'translate(-50%, -50%)';
                portal.style.animation = `portalRotate ${(i + 1) * 8}s linear infinite`;
                
                portalContainer.appendChild(portal);
            }
            
            const center = document.createElement('div');
            center.className = 'absolute w-4 h-4 bg-door-gold rounded-full door-glow';
            center.style.left = '50%';
            center.style.top = '50%';
            center.style.transform = 'translate(-50%, -50%)';
            
            portalContainer.appendChild(center);
        }

        window.addEventListener('load', function() {
            createTimeParticles();
            createPortalBackground();

            setInterval(createTimeParticles, 8000);
        });

        window.addEventListener('resize', function() {
            const particleContainer = document.getElementById('particle-container');
            particleContainer.innerHTML = '';

            createTimeParticles();
        });
