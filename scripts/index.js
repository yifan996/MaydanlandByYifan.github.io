        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        primary: '#4A90E2',
                        secondary: '#F5A623',
                        accent: '#BD10E0',
                        mayday: {
                            blue: '#4A90E2',
                            orange: '#F5A623',
                            purple: '#BD10E0',
                            red: '#E74C3C',
                            green: '#27AE60'
                        }
                    },
                    fontFamily: {
                        chinese: ['PingFang SC', 'Microsoft YaHei', 'sans-serif'],
                        ancient: ['KaiTi', 'STKaiti', 'serif']
                    },
                    animation: {
                        'float': 'float 6s ease-in-out infinite',
                        'glow': 'glow 2s ease-in-out infinite alternate',
                        'slide-up': 'slideUp 0.8s ease-out',
                        'fade-in': 'fadeIn 1s ease-out',
                        'scale-in': 'scaleIn 0.6s ease-out',
                        'lightstick': 'lightstick 2s ease-in-out infinite',
                        'particle-float': 'particleFloat 8s ease-in-out infinite',
                        'timeline-appear': 'timelineAppear 1s ease-out forwards',
                    }
                }
            }
        }


        // 导航栏滚动效果
        window.addEventListener('scroll', function() {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 100) {
                navbar.classList.add('bg-black/80');
                navbar.classList.remove('glass-effect');
            } else {
                navbar.classList.remove('bg-black/80');
                navbar.classList.add('glass-effect');
            }
        });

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

        // 滚动动画
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-slide-up');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.song-card, .hover-lift').forEach(el => {
            observer.observe(el);
        });

        // 鼠标跟随效果
        document.addEventListener('mousemove', function(e) {
            const cards = document.querySelectorAll('.song-card');
            const mouseX = e.clientX;
            const mouseY = e.clientY;
            
            cards.forEach(card => {
                const rect = card.getBoundingClientRect();
                const cardX = rect.left + rect.width / 2;
                const cardY = rect.top + rect.height / 2;
                
                const deltaX = (mouseX - cardX) / 50;
                const deltaY = (mouseY - cardY) / 50;
                
                if (Math.abs(deltaX) < 10 && Math.abs(deltaY) < 10) {
                    card.style.transform = `perspective(1000px) rotateX(${deltaY}deg) rotateY(${-deltaX}deg) translateZ(10px)`;
                } else {
                    card.style.transform = '';
                }
            });
        });

        // 恢复卡片位置
        document.addEventListener('mouseleave', function() {
            document.querySelectorAll('.song-card').forEach(card => {
                card.style.transform = '';
            });
        });

        // 荧光棒跟随鼠标
        const lightstick = document.getElementById('lightstick');
        let isMouseMoving = false;

        document.addEventListener('mousemove', function(e) {
            if (!isMouseMoving) {
                lightstick.style.opacity = '1';
                isMouseMoving = true;
            }
            
            const mouseX = e.clientX;
            const mouseY = e.clientY;
            
// 只关注鼠标的水平位置变化
const screenWidth = window.innerWidth;
const mouseXPercent = mouseX / screenWidth; // 0到1之间

// 计算魔法棒旋转角度
const maxAngle = 90;
const angle = (mouseXPercent - 0.5) * 2 * maxAngle; 

// 应用变换，添加平滑过渡
lightstick.style.left = mouseX + 'px';
lightstick.style.top = mouseY + 'px';
lightstick.style.transform = `rotate(${angle}deg)`;
lightstick.style.transition = 'transform 0.3s ease-out';

            
            // 添加拖尾效果
            createLightTrail(mouseX, mouseY);
        });


        // 荧光棒拖尾效果
        function createLightTrail(x, y) {
            const trail = document.createElement('div');
            trail.className = 'absolute w-2 h-2 bg-blue-400 rounded-full pointer-events-none';
            trail.style.left = x + 'px';
            trail.style.top = y + 'px';
            trail.style.filter = 'drop-shadow(0 0 5px #4A90E2) drop-shadow(0 0 10px #4A90E2)';
            trail.style.animation = 'lightstick 1s ease-out forwards';
            trail.style.opacity = '0.8';
            
            document.body.appendChild(trail);
            
            setTimeout(function() {
                trail.remove();
            }, 1000);
        }

        // 粒子系统
        function createParticles() {
            const particleContainer = document.getElementById('particle-container');
            
            for (let i = 0; i < 30; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle animate-particle-float';
                
                const size = Math.random() * 6 + 2;
                const left = Math.random() * 100;
                const delay = Math.random() * 8;
                
                particle.style.width = size + 'px';
                particle.style.height = size + 'px';
                particle.style.left = left + '%';
                particle.style.bottom = '-50px';
                particle.style.animationDelay = delay + 's';
                particle.style.animationDuration = (Math.random() * 4 + 6) + 's';
                
                particleContainer.appendChild(particle);

            }
        }

        // 音乐波纹效果
        function createMusicWaves() {
            const waveContainer = document.createElement('div');
            waveContainer.className = 'fixed inset-0 pointer-events-none z-0';
            document.body.appendChild(waveContainer);
            
            for (let i = 0; i < 3; i++) {
                const wave = document.createElement('div');
                wave.className = 'absolute border-4 border-mayday-blue/30 rounded-full animate-pulse';
                wave.style.width = (i * 200 + 300) + 'px';
                wave.style.height = (i * 200 + 300) + 'px';
                wave.style.left = '50%';
                wave.style.top = '50%';
                wave.style.transform = 'translate(-50%, -50%)';
                wave.style.animationDelay = (i * 2) + 's';
                wave.style.animationDuration = '8s';
                
                waveContainer.appendChild(wave);
            }
        }

        // 时光轴滚动动画
        function setupTimelineAnimation() {
            const timelineItems = document.querySelectorAll('.timeline-item');
            
            const timelineObserver = new IntersectionObserver(function(entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('appear');
                    }
                });
            }, {
                threshold: 0.2,
                rootMargin: '0px 0px -100px 0px'
            });
            
            timelineItems.forEach(item => {
                timelineObserver.observe(item);
            });
        }

        // 页面加载完成后初始化特效
        window.addEventListener('load', function() {
            createParticles();
            createMusicWaves();
            setupTimelineAnimation();
            
            // 每8秒创建新的粒子
            setInterval(createParticles, 8000);
        });

        // 窗口大小改变时重新调整
        window.addEventListener('resize', function() {
            // 清除现有粒子
            const particleContainer = document.getElementById('particle-container');
            particleContainer.innerHTML = '';
            
            // 重新创建粒子
            createParticles();
        });

// 抢票功能
document.addEventListener('DOMContentLoaded', function() {
    const 抢票界面 = document.getElementById('抢票界面');
    const 抢票按钮 = document.getElementById('抢票按钮');
    const 演唱会门票 = document.getElementById('演唱会门票');
    const 歌曲列表 = document.getElementById('歌曲列表');
    const 开始点歌文字 = document.getElementById('开始点歌文字');
    
    // 抢票按钮点击后事件
    抢票按钮.addEventListener('click', function() {
        抢票界面.classList.add('hidden');
        
        setTimeout(() => {
            演唱会门票.style.animation = 'ticketSlide 2s ease-out forwards';
            
            setTimeout(() => {
                开始点歌文字.classList.add('show');
                
                setTimeout(() => {
                    歌曲列表.classList.remove('hidden');
                    歌曲列表.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 1000);
            }, 2500);
        }, 500);
    });
});


window.addEventListener('DOMContentLoaded', function() {
    const continueBtn = document.getElementById('continue-btn');
    const initialCanvas = document.getElementById('initial-canvas');
    const commentsSection = document.getElementById('comments');
    const nextBtn = document.getElementById('next-btn');
    const aboutSection = document.getElementById('about');
    const startBtn = document.getElementById('start-btn');
    const pageContent = document.getElementById('page-content');


    continueBtn.addEventListener('click', function() {
        console.log("Continue button clicked!"); 
        initialCanvas.style.display = 'none';
        commentsSection.classList.remove('hidden');
    });

    // 评论部分点击"继续"后，显示五月天介绍部分
    nextBtn.addEventListener('click', function() {
        console.log("Next button clicked!"); 

        commentsSection.classList.add('hidden');

        aboutSection.classList.remove('hidden');
    });

    startBtn.addEventListener('click', function() {
        console.log("Start button clicked!");
        aboutSection.classList.add('hidden');
        pageContent.classList.remove('hidden');
    });
});
function handleContinue() {
    console.log("继续按钮被点击");
    const initialCanvas = document.getElementById('initial-canvas');
    const commentsSection = document.getElementById('comments');
    
    if (initialCanvas) {
        initialCanvas.classList.add('hidden');
    }
    if (commentsSection) {
        commentsSection.classList.remove('hidden');
        commentsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function hideInitialCanvas() {
    console.log("hideInitialCanvas 函数被调用");
    
    const initialCanvas = document.getElementById('initial-canvas');
    
    const mainContent = document.getElementById('page-content');
    
    if (!initialCanvas) {
        console.error("找不到初始画布元素");
        return;
    }
    
    if (!mainContent) {
        console.error("找不到主要内容元素");
        return;
    }
    
    console.log("隐藏初始画布，显示主要内容");
}

function showComments() {
    console.log("显示评论部分");
    
    const commentsSection = document.getElementById('comments');
    
    if (!commentsSection) {
        console.error("找不到评论部分元素");
        return;
    }
    
    commentsSection.classList.remove('hidden');

    commentsSection.scrollIntoView({ behavior: 'smooth' });
    
    console.log("评论部分已显示");
}

// 隐藏画布，显示主要内容
function hideCanvasAndShowContent() {
    console.log("隐藏画布并显示主要内容");
    
    const initialCanvas = document.getElementById('initial-canvas');
    const commentsSection = document.getElementById('comments');
    const mainContent = document.getElementById('main-content');
    
    if (!initialCanvas) {
        console.error("找不到初始画布元素");
        return;
    }
    
    if (!commentsSection) {
        console.error("找不到评论部分元素");
        return;
    }
    
    if (!mainContent) {
        console.error("找不到主要内容元素");
        return;
    }
    
    initialCanvas.classList.add('hidden');
    commentsSection.classList.add('hidden');
    
    mainContent.classList.remove('hidden');
    
    window.scrollTo(0, 0);
    
    console.log("初始画布和评论部分已隐藏，主要内容已显示");
}

document.addEventListener('DOMContentLoaded', function() {
    console.log("页面加载完成");
    console.log("初始画布元素:", document.getElementById('initial-canvas'));
    console.log("评论部分元素:", document.getElementById('comments'));
    console.log("主要内容元素:", document.getElementById('main-content'));
});

function handleContinue() {
    console.log("handleContinue 函数被调用");
    
    const initialCanvas = document.getElementById('initial-canvas');
    const commentsSection = document.getElementById('comments');
    
    if (!initialCanvas) {
        console.error("找不到初始画布元素");
        return;
    }
    
    if (!commentsSection) {
        console.error("找不到评论部分元素");
        return;
    }
    
    initialCanvas.classList.add('hidden');
    commentsSection.classList.remove('hidden');
    
    console.log("初始画布已隐藏，评论部分已显示");
}

function hideCanvasAndShowContent() {
    console.log("隐藏所有画布");
    
    const initialCanvas = document.getElementById('initial-canvas');
    if (initialCanvas) {
        initialCanvas.classList.add('hidden');
        console.log("初始画布已隐藏");
    }
    
    const commentsSection = document.getElementById('comments');
    if (commentsSection) {
        commentsSection.classList.add('hidden');
        console.log("评论部分已隐藏");
    }
    
    console.log("所有画布已隐藏");
}