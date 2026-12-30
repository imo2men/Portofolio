// Force page refresh / fresh load to always start at the Hero section (top of page)
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

(() => {
    const isReload = window.performance && 
        window.performance.getEntriesByType && 
        window.performance.getEntriesByType('navigation')[0] && 
        window.performance.getEntriesByType('navigation')[0].type === 'reload';

    const hash = window.location.hash;
    const isProjectHash = hash && hash.startsWith('#project-');

    if (isReload || isProjectHash || !hash) {
        if (isProjectHash && history.replaceState) {
            history.replaceState(null, null, window.location.pathname + window.location.search);
        }
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
})();

document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // 5. Instant In-Page Language Switcher
    // ==========================================
    const langSwitcher = document.querySelector('.lang-switcher');
    
    // I18n Dictionary
    const i18nDict = {
        en: {
            loadingWord: "LOADING",
            navAbout: "About",
            navSkills: "Skills",
            navServices: "Services",
            navExperience: "Experience",
            navClients: "Clients",
            navProjects: "Projects",
            navCv: "CV",
            navContact: "Get in Touch",
            navThemeAttr: "Toggle Theme",
            switcherText: "العربية",
            aboutTitle: "About Me",
            aboutP1: "I'm a Junior Media Buyer focused on Meta Ads sales campaigns for e-commerce brands.",
            aboutP2: "Beyond running and optimizing ads, I customize Easy Orders landing pages and edit short-form video creatives — so the ad, the creative, and the page all work together toward real orders.",
            aboutP3: "Currently at La Vie for Manufacturing & Trade, with hands-on experience from DHPS Agency, HQ Brands, and Clever Marketing tracking KPIs, testing angles, and improving ad spend efficiency.",
            aboutBtnTouch: "Get In Touch",
            aboutBtnCv: "Download CV",
            skillsSubtitle: "My Expertise",
            skillsTitle: "Tools & Platforms",
            skillsCat1: "Advertising & E-commerce",
            skillsCat2: "Creative Tools",
            skillsCat3: "AI Tools",
            skillsToolMeta: "Meta Ads Manager",
            skillsToolEasyOrders: "Easy Orders",
            skillsToolAiLp: "AI-Assisted Landing Page Customization",
            skillsToolCanva: "Canva",
            skillsToolPremiere: "Adobe Premiere Pro",
            skillsToolChatgpt: "ChatGPT",
            skillsToolGemini: "Gemini",
            skillsToolAntigravity: "Antigravity",
            skillsToolAiStudio: "Google AI Studio",
            servSubtitle: "What I Do",
            servTitle: "My Services",
            serv1Title: "Meta Ads Execution & Testing",
            serv1Desc: "Setting up, launching, and daily monitoring of Meta Ads sales campaigns for e-commerce products — testing creatives, audiences, and angles to improve performance and drive real orders.",
            servLpTitle: "Easy Orders Landing Page Design & Customization",
            servLpDesc: "Building and customizing fast, mobile-first product landing pages on Easy Orders using AI-assisted HTML & CSS edits — structured clearly to match the ad angle and turn clicks into direct orders.",
            serv2Title: "Marketing Data Entry & KPI Reporting",
            serv2Desc: "Gathering and organizing campaign metrics (ROAS, Cost per Purchase, spend, and conversion value) into clear data reports to track performance, help scale effective ad sets, and monitor acquisition costs.",
            serv3Title: "Marketing Budget Tracking & Support",
            serv3Desc: "Regular tracking of daily and lifetime marketing ad spends to prevent overbudgeting, cut wasted spend early, and ensure maximum budget efficiency across active campaigns.",
            serv4Title: "Video Creative Editing & Retention Support",
            serv4Desc: "Editing short-form ad video creatives when needed to support campaigns, alongside assisting in organic growth strategies and tracking audience retention metrics to improve viewer consistency.",
            expSubtitle: "Career Path",
            expTitle: "Experience",
            exp0Title: "Junior Media Buyer",
            exp0Company: "La Vie for Manufacturing & Trade",
            exp0Item1: "Set up and managed Meta Ads Sales campaigns for e-commerce products.",
            exp0Item2: "Tested creatives, audiences, and advertising angles to identify better-performing combinations.",
            exp0Item3: "Monitored campaign performance and KPIs to support daily optimization and improve results.",
            exp0Item4: "Created and customized landing pages on Easy Orders, using AI-assisted HTML & CSS edits to improve layout and visual consistency.",
            exp0Item5: "Edited video creatives when needed to support advertising campaigns.",
            exp1Desc: "Managed advertising campaigns, adjusted budget allocations, and tracked core performance metrics.",
            exp2Desc: "Monitored live ad performance, executed creative testing, and optimized spend efficiency.",
            exp3Desc: "Handled client reporting, supervised ad intervals, and delivered high ROAS for e-commerce and app clients.",
            eduSubtitle: "Academic Background",
            eduTitle: "Education",
            eduDegree: "Bachelor's Degree",
            eduFaculty: "Faculty of Agriculture (Saba Basha)",
            eduUni: "Alexandria University",
            eduDate: "Graduated 2020",
            clientsSubtitle: "Brands I've Worked With",
            clientsTitle: "Client Portfolio",
            projSubtitle: "Track Record",
            projTitle: "Selected Work",
            allWorkLabel: "All Work",
            campaignsLabel: "Ads",
            landingPagesLabel: "Landing Pages",
            filterAllWork: "All Work",
            filterAds: "Ads",
            filterLandingPages: "Landing Pages",
            previewLabel: "Preview",
            viewFullPage: "View Full Page",
            previewBadge: "Live Preview",
            loadingPreview: "Loading preview...",
            tapToInteract: "Tap to interact",
            previewDefaultTitle: "Landing Page Preview",
            proj1Tag: "Sales Campaign",
            proj1Lbl: "Average ROAS",
            proj1Li1: "Revenue:",
            proj1Li2: "Direct purchases:",
            proj1Li3: "Peak daily ROAS:",
            proj2Tag: "Messages Campaign",
            proj2Lbl: "Average Cost Per Conversation",
            proj2Li1: "Conversations generated:",
            proj2Li2: "Best daily CPA:",
            proj3Tag: "Sales Campaign",
            proj3Lbl: "Peak ROAS",
            proj3Li1: "Revenue:",
            proj3Li2: "Direct conversions:",
            proj3Li3: "Average ROAS:",
            proj4Tag: "Organic Viral Reach",
            proj4Lbl: "Organic Views",
            proj4Li1: "Avg retention:",
            proj4Li1Sub: "views per user",
            proj4Li2: "Strategy:",
            proj4Li2Sub: "Trendjacking & seasonal relevance",
            proj4Li3: "Industry:",
            proj4Li3Sub: "Home Decor",
            contactSubtitle: "Let's Connect",
            contactTitle: "Get In Touch",
            contactHead: "Let's build something scalable.",
            contactDesc: "Ready to scale your business? Let's drive measurable results together.",
            contactLiDetails: "Connect with me",
            contactEmailLabel: "Email",
            contactFormName: "Name",
            contactFormNamePh: "John Doe",
            contactFormEmail: "Email",
            contactFormEmailPh: "john@example.com",
            contactFormMsg: "Message",
            contactFormMsgPh: "How can I help you scale?",
            contactFormSubmit: "Send Message",
            footerCopy: "2026 Mo'men Mohamed. All rights reserved."
        },
        ar: {
            loadingWord: "جاري التحميل",
            navAbout: "من أنا",
            navSkills: "المهارات",
            navServices: "الخدمات",
            navExperience: "الخبرة",
            navClients: "العملاء",
            navProjects: "المشاريع",
            navCv: "السيرة الذاتية",
            navContact: "تواصل معايا",
            navThemeAttr: "تغيير المظهر",
            switcherText: "EN",
            aboutTitle: "من أنا",
            aboutP1: "أنا Junior Media Buyer بركّز على حملات مبيعات Meta Ads لبراندات التجارة الإلكترونية.",
            aboutP2: "وبجانب إدارة وتحسين الإعلانات، بصمّم وأخصّص صفحات هبوط على Easy Orders وبعمل مونتاج لفيديوهات إعلانية قصيرة — عشان الإعلان والكرييتيف وصفحة المنتج يشتغلوا مع بعض ناحية أوردرات حقيقية.",
            aboutP3: "حالياً شغال في La Vie for Manufacturing & Trade، وعندي خبرة عملية من DHPS Agency وHQ Brands وClever Marketing في متابعة الـ KPIs، اختبار زوايا الإعلان، وتحسين كفاءة الصرف الإعلاني.",
            aboutBtnTouch: "تواصل معايا",
            aboutBtnCv: "نزل السيرة الذاتية",
            skillsSubtitle: "خبراتي وإمكانياتي",
            skillsTitle: "الأدوات والمنصات",
            skillsCat1: "الإعلانات والتجارة الإلكترونية",
            skillsCat2: "الأدوات الإبداعية",
            skillsCat3: "أدوات الذكاء الاصطناعي",
            skillsToolMeta: "Meta Ads Manager",
            skillsToolEasyOrders: "Easy Orders",
            skillsToolAiLp: "AI-Assisted Landing Page Customization",
            skillsToolCanva: "Canva",
            skillsToolPremiere: "Adobe Premiere Pro",
            skillsToolChatgpt: "ChatGPT",
            skillsToolGemini: "Gemini",
            skillsToolAntigravity: "Antigravity",
            skillsToolAiStudio: "Google AI Studio",
            servSubtitle: "إيه اللي بقدر أقدمه",
            servTitle: "خدماتي",
            serv1Title: "إدارة واختبار إعلانات Meta Ads",
            serv1Desc: "تجهيز وإطلاق ومتابعة حملات مبيعات Meta Ads لمنتجات التجارة الإلكترونية يومياً، مع اختبار الكرييتيفز والجمهور والزوايا لتحسين الأداء وتحقيق أوردرات حقيقية.",
            servLpTitle: "تصميم وتخصيص صفحات هبوط Easy Orders",
            servLpDesc: "بناء وتخصيص صفحات هبوط سريعة ومهيأة للموبايل على Easy Orders بتعديلات HTML وCSS بمساعدة الذكاء الاصطناعي — مصممة لربط زاوية الإعلان بتحويل الزائر لأوردر مباشر.",
            serv2Title: "إدخال الداتا وتقارير الأداء (KPI Reporting)",
            serv2Desc: "تجميع وتنظيم مؤشرات الحملات (ROAS، تكلفة الشراء، الصرف، وقيمة المبيعات) في تقارير واضحة لمتابعة الأداء وتكبير المجموعات الناجحة.",
            serv3Title: "متابعة ميزانيات التسويق والدعم الإداري",
            serv3Desc: "متابعة الصرف الإعلاني اليومي والإجمالي باستمرار لمنع تخطي الميزانية وتقليل الهدر وضمان أعلى كفاءة لكل جنيه بيتصرف.",
            serv4Title: "مونتاج فيديوهات الإعلانات ودعم النمو",
            serv4Desc: "مونتاج فيديوهات إعلانية قصيرة عند الحاجة لدعم الحملات، بجانب المساعدة في النمو العضوي ومتابعة معدلات الاحتفاظ بالجمهور.",
            expSubtitle: "المسار المهني",
            expTitle: "الخبرة العملية",
            exp0Title: "Junior Media Buyer",
            exp0Company: "La Vie for Manufacturing & Trade",
            exp0Item1: "ضبط وإدارة حملات Meta Ads Sales لمنتجات الـ E-commerce.",
            exp0Item2: "اختبار الـ creatives والـ audiences وزوايا الإعلان لتحديد أفضل التوليفات أداءً.",
            exp0Item3: "متابعة أداء الحملات والـ KPIs لدعم التحسين اليومي وتحقيق نتائج أفضل.",
            exp0Item4: "إنشاء وتخصيص صفحات الهبوط على Easy Orders، باستخدام تعديلات HTML & CSS بمساعدة الذكاء الاصطناعي لتحسين التصميم والاتساق البصري.",
            exp0Item5: "مونتاج الـ video creatives عند الحاجة لدعم الحملات الإعلانية.",
            exp1Desc: "إدارة الحملات الإعلانية، وتعديل توزيع الميزانيات، ومتابعة الـ KPIs الأساسية.",
            exp2Desc: "متابعة أداء الإعلانات الشغالة، وتنفيذ الـ Creative Testing، وتحسين كفاءة الصرف.",
            exp3Desc: "عمل تقارير العملاء، والإشراف على الفواصل الإعلانية، وتحقيق أعلى معدلات ROAS لعملاء الـ E-commerce والتطبيقات.",
            eduSubtitle: "الخلفية الأكاديمية",
            eduTitle: "التعليم",
            eduDegree: "بكالوريوس",
            eduFaculty: "كلية الزراعة (سابا باشا)",
            eduUni: "جامعة الإسكندرية",
            eduDate: "دفعة 2020",
            clientsSubtitle: "براندات اشتغلت معاها",
            clientsTitle: "محفظة العملاء",
            projSubtitle: "سجل الإنجازات",
            projTitle: "أعمال مختارة",
            allWorkLabel: "كل الأعمال",
            campaignsLabel: "الحملات الإعلانية",
            landingPagesLabel: "صفحات الهبوط",
            filterAllWork: "كل الأعمال",
            filterAds: "الإعلانات",
            filterLandingPages: "صفحات الهبوط",
            previewLabel: "معاينة",
            viewFullPage: "عرض الصفحة كاملة",
            previewBadge: "معاينة مباشرة",
            loadingPreview: "جارٍ تحميل المعاينة...",
            tapToInteract: "المس للتفاعل",
            previewDefaultTitle: "معاينة صفحة الهبوط",
            proj1Tag: "حملة مبيعات",
            proj1Lbl: "Average ROAS",
            proj1Li1: "المبيعات:",
            proj1Li2: "أوردرات مباشرة:",
            proj1Li3: "أعلى ROAS يومي:",
            proj2Tag: "حملة رسائل",
            proj2Lbl: "Average CPA",
            proj2Li1: "محادثات جاية:",
            proj2Li2: "أحسن CPA يومي:",
            proj3Tag: "حملة مبيعات",
            proj3Lbl: "Peak ROAS",
            proj3Li1: "المبيعات:",
            proj3Li2: "تحويلات مباشرة:",
            proj3Li3: "متوسط ROAS:",
            proj4Tag: "انتشار عضوي",
            proj4Lbl: "Organic Views",
            proj4Li1: "متوسط الـ Retention:",
            proj4Li1Sub: "views لكل يوزر",
            proj4Li2: "الاستراتيجية:",
            proj4Li2Sub: "Trendjacking & seasonal relevance",
            proj4Li3: "المجال:",
            proj4Li3Sub: "Home Decor",
            contactSubtitle: "تواصل معايا",
            contactTitle: "ابتدأ كلامنا",
            contactHead: "يلا نبني شغل تسويق يكبر ويستمر.",
            contactDesc: "جاهز تكبّر شغلك؟ خلّينا نحقق نتائج قابلة للقياس مع بعض.",
            contactLiDetails: "تواصل معايا على LinkedIn",
            contactEmailLabel: "البريد الإلكتروني",
            contactFormName: "الاسم",
            contactFormNamePh: "اسمك بالكامل",
            contactFormEmail: "البريد الإلكتروني",
            contactFormEmailPh: "name@example.com",
            contactFormMsg: "الرسالة",
            contactFormMsgPh: "إزاي أقدر أساعدك تكبر شغلك؟",
            contactFormSubmit: "ابعت الرسالة",
            footerCopy: "2026 Mo'men Mohamed. جميع الحقوق محفوظة."
        }
    };

    function applyLanguage(lang, updateUrl = true) {
        const savedY = window.scrollY;
        const htmlEl = document.documentElement;
        htmlEl.setAttribute('lang', lang);
        htmlEl.setAttribute('dir', 'ltr');

        // Apply text replacements for elements with data-i18n
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const targetVal = i18nDict[lang] && i18nDict[lang][key];
            if (targetVal !== undefined) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    if (el.hasAttribute('placeholder')) {
                        el.setAttribute('placeholder', targetVal);
                    }
                } else {
                    el.innerText = targetVal;
                }
            }
        });

        // Update language switcher button text & href
        if (langSwitcher) {
            langSwitcher.innerText = lang === 'ar' ? 'EN' : 'العربية';
            const isSubfolder = window.location.pathname.includes('/ar/');
            const targetPath = lang === 'ar' ? (isSubfolder ? 'index.html' : 'ar/index.html') : (isSubfolder ? '../index.html' : 'index.html');
            langSwitcher.setAttribute('href', targetPath);
        }

        // Update URL via pushState without reloading page
        if (updateUrl) {
            const isSubfolder = window.location.pathname.includes('/ar/');
            let targetUrl = lang === 'ar' ? (isSubfolder ? 'index.html' : 'ar/index.html') : (isSubfolder ? '../index.html' : 'index.html');
            try {
                history.pushState({ lang }, '', targetUrl);
            } catch (e) {
                console.warn('pushState not allowed on local file protocol:', e);
            }
        }

        // Preserve scroll position instantly
        window.scrollTo({ top: savedY, behavior: 'instant' });
        if (typeof updateCachedPositions === 'function') updateCachedPositions();
    }

    if (langSwitcher) {
        langSwitcher.addEventListener('click', (e) => {
            e.preventDefault();
            // Language switching temporarily disabled
            return false;
        });
    }

    // Support browser Back/Forward without page refresh
    window.addEventListener('popstate', (e) => {
        const isArPage = window.location.pathname.includes('/ar/');
        const lang = isArPage ? 'ar' : 'en';
        applyLanguage(lang, false);
    });

    // ==========================================
    // 1. Theme Toggle (Dark Mode Default)
    // ==========================================
    const themeToggle = document.getElementById('theme-toggle');
    const html = document.documentElement;

    // Set initial theme from localStorage or default to dark (safeguarded against blocked storage)
    let savedTheme = 'dark';
    try {
        savedTheme = localStorage.getItem('theme') || 'dark';
    } catch (e) {
        console.warn('Storage is blocked, defaulting to dark theme:', e);
    }
    html.setAttribute('data-theme', savedTheme);
    refreshThemeIcon(savedTheme);
    refreshFavicon(savedTheme);

    function refreshThemeIcon(theme) {
        if (!themeToggle) return;
        const icon = themeToggle.querySelector('i');
        if (!icon) return;
        if (theme === 'dark') {
            icon.className = 'bx bx-sun';
        } else {
            icon.className = 'bx bx-moon';
        }
    }

    function refreshFavicon(theme) {
        const faviconLink = document.querySelector('link[rel="icon"]');
        if (!faviconLink) return;
        const prefix = (window.location.pathname.includes('/ar/') || document.documentElement.lang === 'ar') ? '../' : '';
        if (theme === 'dark') {
            faviconLink.href = prefix + 'images/favicon-dark.svg?v=3';
        } else {
            faviconLink.href = prefix + 'images/favicon-light.svg?v=3';
        }
    }

    if (themeToggle) {
        let activeThemeTransition = null;
        let themeCleanupTimer = null;

        const applyThemeChange = (newTheme) => {
            html.setAttribute('data-theme', newTheme);
            try {
                localStorage.setItem('theme', newTheme);
            } catch (e) {
                console.warn('Storage is blocked, theme preference not saved:', e);
            }
            refreshThemeIcon(newTheme);
            refreshFavicon(newTheme);

            themeToggle.classList.remove('is-switching');
            void themeToggle.offsetWidth;
            themeToggle.classList.add('is-switching');
        };

        themeToggle.addEventListener('click', () => {
            const currentTheme = html.getAttribute('data-theme') || 'dark';
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

            if (prefersReduced) {
                applyThemeChange(newTheme);
                return;
            }

            const rect = themeToggle.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;
            const endRadius = Math.hypot(
                Math.max(x, window.innerWidth - x),
                Math.max(y, window.innerHeight - y)
            );

            // Native View Transitions API: crisp circular reveal expanding from the button
            if (typeof document.startViewTransition === 'function') {
                if (activeThemeTransition && typeof activeThemeTransition.skipTransition === 'function') {
                    try { activeThemeTransition.skipTransition(); } catch (e) { }
                }
                if (themeCleanupTimer) {
                    clearTimeout(themeCleanupTimer);
                    themeCleanupTimer = null;
                }

                html.classList.add('theme-transitioning');

                const transition = document.startViewTransition(() => {
                    applyThemeChange(newTheme);
                });
                activeThemeTransition = transition;

                transition.ready.then(() => {
                    document.documentElement.animate(
                        {
                            clipPath: [
                                `circle(0px at ${x}px ${y}px)`,
                                `circle(${endRadius}px at ${x}px ${y}px)`
                            ]
                        },
                        {
                            duration: 620,
                            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                            pseudoElement: '::view-transition-new(root)'
                        }
                    );
                }).catch(() => { });

                const cleanup = () => {
                    html.classList.remove('theme-transitioning');
                    if (activeThemeTransition === transition) {
                        activeThemeTransition = null;
                    }
                    if (themeCleanupTimer) {
                        clearTimeout(themeCleanupTimer);
                        themeCleanupTimer = null;
                    }
                };

                transition.finished.finally(cleanup);
                themeCleanupTimer = setTimeout(cleanup, 900);
                return;
            }

            // Smooth circular ripple fallback for browsers without View Transitions API
            const ripple = document.createElement('span');
            ripple.className = 'theme-ripple-fallback';
            const diameter = endRadius * 2;
            ripple.style.width = `${diameter}px`;
            ripple.style.height = `${diameter}px`;
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            ripple.style.background = newTheme === 'light' ? '#F5F2EE' : '#0B0C0C';
            document.body.appendChild(ripple);

            requestAnimationFrame(() => {
                ripple.classList.add('is-expanding');
            });

            setTimeout(() => {
                applyThemeChange(newTheme);
                ripple.classList.add('is-fading');
            }, 240);

            setTimeout(() => {
                ripple.remove();
            }, 560);
        });
    }

    // ==========================================
    // 2. Mobile Menu Toggle
    // ==========================================
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-link');
    const hamburgerIcon = document.querySelector('.hamburger i');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        if (navLinks.classList.contains('active')) {
            hamburgerIcon.classList.remove('bx-menu');
            hamburgerIcon.classList.add('bx-x');
        } else {
            hamburgerIcon.classList.remove('bx-x');
            hamburgerIcon.classList.add('bx-menu');
        }
    });

    // Close mobile menu when a link is clicked
    navLinksItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburgerIcon.classList.remove('bx-x');
            hamburgerIcon.classList.add('bx-menu');
        });
    });

    // ==========================================================================
        // 3. Sticky Header & Active Link Highlighting (Optimized with cached positions & RAF)
        // ==========================================================================
        const header = document.querySelector('.header');
        const scrollProgressBar = document.getElementById('scroll-progress');
        const parallaxItems = Array.from(document.querySelectorAll('.scroll-bg-stage [data-parallax]'));
        const reduceParallaxMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const sections = Array.from(document.querySelectorAll('section'));
        const floatingWhatsapp = document.getElementById('floating-whatsapp');
        const aboutSection = document.getElementById('about');
        const contactSection = document.getElementById('contact');
        const footer = document.querySelector('.footer');
    
        let sectionPositions = [];
        let aboutOffsetTop = 0;
        let contactOffsetTop = Infinity;
        let footerOffsetTop = Infinity;
        let windowHeight = window.innerHeight;
    
        function updateCachedPositions() {
            windowHeight = window.innerHeight;
            sectionPositions = sections.map(sec => ({
                id: sec.getAttribute('id'),
                top: sec.offsetTop
            }));
            if (aboutSection) aboutOffsetTop = aboutSection.offsetTop;
            if (contactSection) contactOffsetTop = contactSection.offsetTop;
            if (footer) footerOffsetTop = footer.offsetTop;
        }
    
        updateCachedPositions();
        window.addEventListener('resize', () => {
            updateCachedPositions();
            onScrollTick();
        }, { passive: true });
    
        let scrollTicking = false;
        let lastActiveSection = '';
        let isHeaderScrolled = false;
        let isWhatsAppVisible = false;
    
        function onScrollTick() {
            const scrollY = window.scrollY;

            // Top Scroll Progress Bar & Parallax Background Stage
            const docHeight = document.documentElement.scrollHeight - windowHeight;
            const scrollRatio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

            if (scrollProgressBar) {
                scrollProgressBar.style.width = (scrollRatio * 100).toFixed(2) + '%';
            }

            if (!reduceParallaxMotion && parallaxItems.length) {
                const centered = scrollRatio - 0.5;
                for (let i = 0; i < parallaxItems.length; i++) {
                    const el = parallaxItems[i];
                    const rangeY = parseFloat(el.dataset.parallax) || 0;
                    const y = (centered * rangeY).toFixed(1);
                    if (el.dataset.rotate) {
                        const rangeRot = parseFloat(el.dataset.rotate) || 0;
                        const deg = (centered * rangeRot).toFixed(2);
                        el.style.transform = `translate3d(0px, ${y}px, 0px) rotate(${deg}deg)`;
                    } else {
                        el.style.transform = `translate3d(0px, ${y}px, 0px)`;
                    }
                }
            }
    
            // Sticky Header
            const shouldScroll = scrollY > 50;
            if (shouldScroll !== isHeaderScrolled) {
                isHeaderScrolled = shouldScroll;
                if (header) {
                    if (shouldScroll) {
                        header.classList.add('scrolled');
                    } else {
                        header.classList.remove('scrolled');
                    }
                }
            }
    
            // Active Link Highlighting
            let current = '';
            for (let i = 0; i < sectionPositions.length; i++) {
                if (scrollY >= (sectionPositions[i].top - 200)) {
                    current = sectionPositions[i].id;
                }
            }
    
            if (current !== lastActiveSection) {
                lastActiveSection = current;
                navLinksItems.forEach(link => {
                    const href = link.getAttribute('href');
                    if (current && href && href.includes(current)) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
    
            // Floating WhatsApp visibility logic
            if (floatingWhatsapp && aboutSection) {
                const aboutTop = aboutOffsetTop - scrollY;
                const contactTop = contactOffsetTop - scrollY;
                const footerTop = footerOffsetTop - scrollY;
    
                const isPastAbout = aboutTop <= (windowHeight * 0.6);
                const isAtContactOrFooter = (contactTop <= windowHeight * 0.6) || (footerTop <= windowHeight - 20);
                const shouldBeVisible = isPastAbout && !isAtContactOrFooter;
    
                if (shouldBeVisible !== isWhatsAppVisible) {
                    isWhatsAppVisible = shouldBeVisible;
                    if (shouldBeVisible) {
                        floatingWhatsapp.classList.add('is-visible');
                    } else {
                        floatingWhatsapp.classList.remove('is-visible');
                    }
                }
            }
    
            scrollTicking = false;
        }
    
        window.addEventListener('scroll', () => {
            if (!scrollTicking) {
                scrollTicking = true;
                requestAnimationFrame(onScrollTick);
            }
        }, { passive: true });

    // ==========================================
    // 4. Scroll Animations (Intersection Observer)
    // ==========================================
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px 80px 0px', // Anticipate reveal 80px before element enters viewport
        threshold: 0 // Trigger immediately on first pixel of intersection
    };

    // Observer for scroll-triggered entrance animations
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    const scrollObserver = ('IntersectionObserver' in window)
        ? new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions)
        : null;

    function checkAndRevealElement(element) {
        if (!element || element.classList.contains('is-visible')) return true;
        const rect = element.getBoundingClientRect();
        const triggerLine = (window.innerHeight || document.documentElement.clientHeight) + 80;
        if (rect.top <= triggerLine && rect.bottom >= 0) {
            element.classList.add('is-visible');
            if (scrollObserver) {
                try { scrollObserver.unobserve(element); } catch (e) {}
            }
            return true;
        }
        return false;
    }

    function startScrollObserver() {
        if (!scrollObserver) {
            // Immediate fallback for browsers without IntersectionObserver
            animateElements.forEach(el => el.classList.add('is-visible'));
            return;
        }

        animateElements.forEach(element => {
            if (!checkAndRevealElement(element)) {
                scrollObserver.observe(element);
            }
        });
    }

    // Initialize scroll observer immediately so elements in/near viewport are revealed promptly
    startScrollObserver();

    // Passive scroll, resize, and orientation fallback ensures content never stays hidden
    function checkScrollAnimationFallback() {
        let allVisible = true;
        animateElements.forEach(el => {
            if (!el.classList.contains('is-visible')) {
                if (!checkAndRevealElement(el)) {
                    allVisible = false;
                }
            }
        });
        if (allVisible) {
            window.removeEventListener('scroll', checkScrollAnimationFallback);
            window.removeEventListener('resize', checkScrollAnimationFallback);
        }
    }
    window.addEventListener('scroll', checkScrollAnimationFallback, { passive: true });
    window.addEventListener('resize', checkScrollAnimationFallback, { passive: true });
    window.addEventListener('orientationchange', checkScrollAnimationFallback, { passive: true });

    // Ensure anchor jump navigation reveals target section elements promptly
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', () => {
            setTimeout(checkScrollAnimationFallback, 250);
            setTimeout(checkScrollAnimationFallback, 700);
        });
    });

    // Function to initialize startup flicker elements with random durations and delays
    function startStartupFlicker() {
        const animations = [
            'neon-startup-1',
            'neon-startup-2',
            'neon-startup-3',
            'neon-startup-4'
        ];

        document.querySelectorAll('.startup-flicker').forEach(el => {
            if (el.closest('#thank-you')) return;
            // Select a random keyframe animation from the 4 variations
            const randomAnim = animations[Math.floor(Math.random() * animations.length)];
            // Set random duration between 0.6s and 1.0s
            const duration = (0.6 + Math.random() * 0.4).toFixed(2) + 's';
            // Set random delay between 0s and 0.10s (extremely responsive!)
            const delay = (Math.random() * 0.1).toFixed(2) + 's';
            
            el.style.animationName = randomAnim;
            el.style.animationDuration = duration;
            el.style.animationDelay = delay;
            el.style.animationTimingFunction = 'linear';
            el.style.animationFillMode = 'forwards';
            
            el.addEventListener('animationend', () => {
                el.classList.remove('startup-flicker');
                // Clean up inline styles so hover effects/transitions are not overridden
                el.style.animationName = '';
                el.style.animationDuration = '';
                el.style.animationDelay = '';
                el.style.animationTimingFunction = '';
                el.style.animationFillMode = '';
                el.style.opacity = '';
            }, { once: true });
        });

        // Safety timeout: ensure hero flicker elements are visible even if animationend fails
        setTimeout(() => {
            document.querySelectorAll('.startup-flicker').forEach(el => {
                if (el.closest('#thank-you')) return;
                el.classList.remove('startup-flicker');
                el.style.opacity = '1';
            });
        }, 1500);
    }

    // Subtle one-time flicker for the Hero portrait after image loads
        function triggerHeroFlicker() {
            const heroPortrait = document.querySelector('.hero-portrait');
            if (!heroPortrait || heroPortrait.classList.contains('flicker-active')) return;
            heroPortrait.classList.add('flicker-active');
            heroPortrait.addEventListener('animationend', () => {
                heroPortrait.classList.remove('flicker-active');
            }, { once: true });
        }
    
        // Preloader fade-out and destruction logic (Lightweight, visible briefly without artificial long delay)
        const preloader = document.getElementById('preloader');
        let preloaderHandled = false;
        if (preloader) {
            const startTime = Date.now();
            function handlePreloaderRemoval() {
                if (preloaderHandled) return;
                preloaderHandled = true;
                const elapsed = Date.now() - startTime;
                const minDisplayTime = 1000; // Brief display (300ms) to ensure loading screen appears cleanly
                const remaining = Math.max(0, minDisplayTime - elapsed);
    
                setTimeout(() => {
                    preloader.classList.add('fade-out');
                    triggerHeroFlicker();
                    startStartupFlicker();
                    if ('requestIdleCallback' in window) {
                        requestIdleCallback(startScrollObserver, { timeout: 400 });
                    } else {
                        setTimeout(startScrollObserver, 40);
                    }
                    setTimeout(() => {
                        if (preloader.parentNode) preloader.remove();
                    }, 350);
                }, remaining);
            }
    
            handlePreloaderRemoval();
    } else {
        triggerHeroFlicker();
        // Fallback if preloader is not in DOM
        startStartupFlicker();
        startScrollObserver();
    }

    // ==========================================

    // Industry Accordion (outer level)
    // =================================
    const industryHeaders = document.querySelectorAll('.industry-accordion-header');
    industryHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.closest('.industry-accordion-item');
            const isActive = item.classList.contains('active');
            item.classList.toggle('active', !isActive);
            header.setAttribute('aria-expanded', !isActive);
            if (!isActive) {
                detectCampaignOrientations();
            }
            if (!isActive && typeof checkAndLoadVisibleLandingIframes === 'function') {
                setTimeout(checkAndLoadVisibleLandingIframes, 150);
            }
        });
    });

    // Campaign Accordion & Lightbox Functionality
    // ==========================================
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function formatZeroMetric(original) {
        const match = original.match(/^([\d,]+(?:\.\d+)?)(.*)$/);
        if (!match) return original;
        const numStr = match[1];
        const suffix = match[2] || '';
        const decimalPart = numStr.includes('.') ? numStr.split('.')[1] : '';
        const decimals = decimalPart.length;
        return (decimals > 0 ? (0).toFixed(decimals) : '0') + suffix;
    }

    function runMetricsGridAnimation(grid) {
        if (!grid || grid.dataset.metricsAnimated === 'true') return;
        grid.dataset.metricsAnimated = 'true';
        const boxes = grid.querySelectorAll('.metric-box');

        boxes.forEach((box, idx) => {
            const valEl = box.querySelector('.metric-value');
            if (!valEl) return;

            if (!valEl.dataset.originalValue) {
                valEl.dataset.originalValue = valEl.textContent.trim();
            }
            const original = valEl.dataset.originalValue;

            box.classList.remove('metric-pending', 'metric-shimmer');
            box.style.animationDelay = (idx * 55) + 'ms';
            void box.offsetWidth;
            box.classList.add('metric-shimmer');

            // Parse leading numeric portion (supports commas, 0-4 decimals, and any suffix)
            const match = original.match(/^([\d,]+(?:\.\d+)?)(.*)$/);
            if (!match) return;

            const numStr = match[1];
            const suffix = match[2] || '';
            const hasCommas = numStr.includes(',');
            const decimalPart = numStr.includes('.') ? numStr.split('.')[1] : '';
            const decimals = decimalPart.length;
            const target = parseFloat(numStr.replace(/,/g, ''));
            if (!isFinite(target) || target === 0) {
                valEl.textContent = original;
                return;
            }

            if (valEl._countRaf) {
                cancelAnimationFrame(valEl._countRaf);
            }

            const duration = 850;
            const delay = idx * 55;
            const startTime = performance.now() + delay;

            function tick(now) {
                if (now < startTime) {
                    valEl._countRaf = requestAnimationFrame(tick);
                    return;
                }
                const p = Math.min(1, (now - startTime) / duration);
                const eased = 1 - Math.pow(1 - p, 3); // Cubic ease-out
                if (p >= 1) {
                    valEl.textContent = original;
                    valEl._countRaf = null;
                    return;
                }
                const currentVal = target * eased;
                let formatted = decimals > 0
                    ? currentVal.toFixed(decimals)
                    : Math.round(currentVal).toString();
                if (hasCommas) {
                    const parts = formatted.split('.');
                    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                    formatted = parts.join('.');
                }
                valEl.textContent = formatted + suffix;
                valEl._countRaf = requestAnimationFrame(tick);
            }

            valEl._countRaf = requestAnimationFrame(tick);
        });
    }

    const metricsGridObserver = ('IntersectionObserver' in window && !prefersReducedMotion)
        ? new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const grid = entry.target;
                    const acc = grid.closest('.campaign-accordion-item');
                    if (acc && acc.classList.contains('active')) {
                        runMetricsGridAnimation(grid);
                        observer.unobserve(grid);
                    }
                }
            });
        }, {
            root: null,
            rootMargin: '0px 0px -30px 0px',
            threshold: 0.2
        })
        : null;

    function resetCampaignMetrics(container) {
        if (!container) return;
        const grids = container.querySelectorAll('.metrics-grid');
        grids.forEach(grid => {
            if (metricsGridObserver) {
                try { metricsGridObserver.unobserve(grid); } catch (e) {}
            }
            delete grid.dataset.metricsAnimated;
            grid.querySelectorAll('.metric-box').forEach(box => {
                box.classList.remove('metric-pending', 'metric-shimmer');
                box.style.animationDelay = '';
                const valEl = box.querySelector('.metric-value');
                if (valEl) {
                    if (valEl._countRaf) {
                        cancelAnimationFrame(valEl._countRaf);
                        valEl._countRaf = null;
                    }
                    if (valEl.dataset.originalValue) {
                        valEl.textContent = valEl.dataset.originalValue;
                    }
                }
            });
        });
    }

    function observeCampaignMetrics(container) {
        if (!container || prefersReducedMotion) return;
        const grids = container.querySelectorAll('.metrics-grid');
        if (!grids.length) return;

        grids.forEach(grid => {
            delete grid.dataset.metricsAnimated;
            grid.querySelectorAll('.metric-box').forEach(box => {
                const valEl = box.querySelector('.metric-value');
                if (!valEl) return;
                if (!valEl.dataset.originalValue) {
                    valEl.dataset.originalValue = valEl.textContent.trim();
                }
                if (valEl._countRaf) {
                    cancelAnimationFrame(valEl._countRaf);
                    valEl._countRaf = null;
                }
                box.classList.remove('metric-shimmer');
                box.classList.add('metric-pending');
                valEl.textContent = formatZeroMetric(valEl.dataset.originalValue);
            });

            if (metricsGridObserver) {
                metricsGridObserver.observe(grid);
            } else {
                runMetricsGridAnimation(grid);
            }
        });
    }

    // Safety scroll fallback: ensure any pending metrics grid that scrolled into or past view triggers cleanly
    window.addEventListener('scroll', () => {
        if (prefersReducedMotion) return;
        const pendingGrids = document.querySelectorAll('.campaign-accordion-item.active .metrics-grid:not([data-metrics-animated="true"])');
        if (!pendingGrids.length) return;
        const vh = window.innerHeight || document.documentElement.clientHeight;
        pendingGrids.forEach(grid => {
            const rect = grid.getBoundingClientRect();
            if (rect.height === 0) return;
            if (rect.top <= vh - 30 && rect.bottom >= 0) {
                runMetricsGridAnimation(grid);
                if (metricsGridObserver) {
                    try { metricsGridObserver.unobserve(grid); } catch (e) {}
                }
            } else if (rect.bottom < 0) {
                // Already scrolled past above viewport: restore immediately so nothing stays hidden
                resetCampaignMetrics(grid.parentElement);
                grid.dataset.metricsAnimated = 'true';
            }
        });
    }, { passive: true });

    const accordionHeaders = document.querySelectorAll('.campaign-accordion-header');
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.closest('.campaign-accordion-item');
            const isActive = item.classList.contains('active');
            
            // Toggle clicked item
            item.classList.toggle('active', !isActive);
            header.setAttribute('aria-expanded', !isActive);
            if (!isActive) {
                detectCampaignOrientations();
                observeCampaignMetrics(item);
            } else {
                resetCampaignMetrics(item);
            }
        });
    });

    // =========================================================================
    // Automatic Campaign Layout Orientation Detection
    // Automatically detects natural image dimensions (naturalHeight vs naturalWidth)
    // and applies 'layout-portrait' or 'layout-landscape' classes.
    // Never classifies images manually.
    // =========================================================================
    function detectCampaignOrientations() {
        const layouts = document.querySelectorAll('.campaign-content-layout');
        layouts.forEach(layout => {
            if (layout.classList.contains('brand-layout-balanced')) return;
            const img = layout.querySelector('.campaign-screenshot, img');
            if (!img) return;

            function applyOrientation() {
                if (img.naturalWidth && img.naturalHeight) {
                    const isPortrait = img.naturalHeight > img.naturalWidth;
                    if (isPortrait) {
                        layout.classList.add('layout-portrait');
                        if (!layout.querySelector('.campaign-brief-col')) {
                            layout.classList.add('no-brief');
                        }
                        layout.classList.remove('layout-landscape');
                        layout.setAttribute('data-orientation', 'portrait');
                    } else {
                        layout.classList.add('layout-landscape');
                        layout.classList.remove('layout-portrait');
                        layout.classList.remove('no-brief');
                        layout.setAttribute('data-orientation', 'landscape');
                    }
                }
            }

            if (img.complete && img.naturalWidth > 0) {
                applyOrientation();
            } else {
                img.addEventListener('load', applyOrientation, { once: true });
            }
        });
    }

    // Run orientation detection immediately and on window load
    detectCampaignOrientations();
    window.addEventListener('load', detectCampaignOrientations);

    // Zoom badge controls: ensures clicking badge/icon triggers lightbox reliably on mobile & desktop
    function initZoomBadgeControls() {
        document.querySelectorAll('.campaign-image-wrapper').forEach(wrapper => {
            const badge = wrapper.querySelector('.zoom-badge');
            const img = wrapper.querySelector('.campaign-screenshot, img');
            if (!badge) return;

            function handleZoom(e) {
                e.stopPropagation();
                const onclickAttr = wrapper.getAttribute('onclick');
                if (onclickAttr) {
                    try {
                        new Function(onclickAttr).call(wrapper);
                        return;
                    } catch (err) {}
                }
                if (window.openLightbox && img && img.src) {
                    window.openLightbox(img.src, img.alt || '');
                }
            }

            badge.addEventListener('click', handleZoom);
            badge.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleZoom(e);
                }
            });
        });
    }
    initZoomBadgeControls();

    // Campaign sub-tabs (inside Seha App)
    const tabButtons = document.querySelectorAll('.campaign-tab-btn');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const container = btn.closest('.campaign-accordion-item');
            const targetId = btn.getAttribute('data-tab');

            // Deactivate all sibling tabs & contents
            container.querySelectorAll('.campaign-tab-btn').forEach(b => b.classList.remove('active'));
            container.querySelectorAll('.campaign-tab-content').forEach(c => c.classList.remove('active'));

            // Activate target
            btn.classList.add('active');
            const targetContent = container.querySelector('#' + targetId);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });

    // Lightbox functions (attached to window for inline onclick handlers)
    window.openLightbox = function(src, caption) {
        const modal = document.getElementById('campaign-lightbox');
        const img = document.getElementById('lightbox-img');
        const cap = document.getElementById('lightbox-caption');
        if (modal && img) {
            img.src = src;
            if (cap) cap.textContent = caption || '';
            modal.style.display = 'flex';
            setTimeout(() => modal.classList.add('active'), 10);
            document.body.style.overflow = 'hidden';
        }
    };

    window.closeLightbox = function(e) {
        if (e) {
            if (e.target.id === 'lightbox-img' || e.target.closest('#lightbox-img')) {
                return; // don't close if clicking the image itself
            }
        }
        const modal = document.getElementById('campaign-lightbox');
        if (modal) {
            modal.classList.remove('active');
            setTimeout(() => {
                modal.style.display = 'none';
                const img = document.getElementById('lightbox-img');
                if (img) img.src = '';
            }, 300);
            document.body.style.overflow = '';
        }
    };

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            window.closeLightbox();
        }
    });

    // ==========================================
    // Selected Work Filter Logic (Ads vs Landing Pages)
    // ==========================================
    function initProjectFilters() {
        const filterBar = document.querySelector('.projects-filter-bar');
        if (!filterBar) return;

        const filterBtns = filterBar.querySelectorAll('.project-filter-btn');
        const industryItems = document.querySelectorAll('.industry-accordion-item');
        const adsCards = document.querySelectorAll('.campaign-accordion-item[data-category="ads"]');
        const landingCards = document.querySelectorAll('.landing-page-card[data-category="landing-pages"]');

        // Dynamic count verification & update based on actual unique projects
        const countAds = adsCards.length;
        const countLanding = landingCards.length;
        const countReels = document.querySelectorAll('#elyumn-reel-stage .elyumn-reel-slide').length;
        const countAll = countAds + countLanding + countReels;

        const btnAllCount = filterBar.querySelector('[data-filter="all"] .filter-count');
        const btnAdsCount = filterBar.querySelector('[data-filter="ads"] .filter-count');
        const btnLpCount = filterBar.querySelector('[data-filter="landing-pages"] .filter-count');
        const btnReelsCount = filterBar.querySelector('[data-filter="reels"] .filter-count');

        if (btnAllCount) btnAllCount.textContent = countAll;
        if (btnAdsCount) btnAdsCount.textContent = countAds;
        if (btnLpCount) btnLpCount.textContent = countLanding;
        if (btnReelsCount) btnReelsCount.textContent = countReels;

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const filterValue = btn.getAttribute('data-filter');

                // Update active button state & accessibility attributes
                filterBtns.forEach(b => {
                    const isActive = (b === btn);
                    b.classList.toggle('active', isActive);
                    b.setAttribute('aria-selected', isActive ? 'true' : 'false');
                });

                // Filter industry accordions
                industryItems.forEach(item => {
                    const cat = item.getAttribute('data-category');
                    if (filterValue === 'all') {
                        item.classList.remove('filter-hidden');
                    } else if (filterValue === 'ads') {
                        if (cat === 'ads') {
                            item.classList.remove('filter-hidden');
                        } else {
                            item.classList.add('filter-hidden');
                        }
                    } else if (filterValue === 'landing-pages') {
                        if (cat === 'landing-pages') {
                            item.classList.remove('filter-hidden');
                            // Auto expand landing pages accordion so all 8 cards are immediately visible
                            item.classList.add('active');
                            const header = item.querySelector('.industry-accordion-header');
                            if (header) header.setAttribute('aria-expanded', 'true');
                        } else {
                            item.classList.add('filter-hidden');
                        }
                    }
                });

                // If landing-pages filter was selected, check and load visible landing iframes
                if (filterValue === 'landing-pages' || filterValue === 'all') {
                    if (typeof checkAndLoadVisibleLandingIframes === 'function') {
                        checkAndLoadVisibleLandingIframes();
                    }
                }
                if (typeof updateCachedPositions === 'function') {
                    setTimeout(() => {
                        updateCachedPositions();
                        if (typeof onScrollTick === 'function') onScrollTick();
                    }, 120);
                }
            });
        });
    }

    // ==========================================
    // Staggered Landing Page Iframe Lazy Loading (Viewport-Based)
    // ==========================================
    let landingIframeObserver = null;

    function loadSingleLandingIframe(iframe) {
        if (!iframe || iframe.src) return;
        const dataSrc = iframe.getAttribute('data-src');
        if (!dataSrc) return;

        const viewport = iframe.closest('.landing-preview-viewport');
        const loader = viewport ? viewport.querySelector('.landing-preview-loader') : null;

        iframe.onload = () => {
            if (loader) loader.classList.add('loaded');
        };

        // Safety fallback: ensure loader hides even if external resources take long
        setTimeout(() => {
            if (loader && !loader.classList.contains('loaded')) {
                loader.classList.add('loaded');
            }
        }, 3500);

        iframe.src = dataSrc;
    }

    function checkAndLoadVisibleLandingIframes() {
        const cards = document.querySelectorAll('.landing-page-card');
        const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
        const margin = 250;

        cards.forEach(card => {
            const rect = card.getBoundingClientRect();
            // Check if card is within 250px of viewport vertically
            if (rect.top <= viewportHeight + margin && rect.bottom >= -margin) {
                const iframe = card.querySelector('.landing-card-iframe[data-src]');
                if (iframe && !iframe.src) {
                    loadSingleLandingIframe(iframe);
                    if (landingIframeObserver) {
                        landingIframeObserver.unobserve(card);
                    }
                }
            }
        });
    }

    function initLandingPageLazyLoading() {
        const cards = document.querySelectorAll('.landing-page-card');
        if (!cards.length) return;

        if ('IntersectionObserver' in window) {
            landingIframeObserver = new IntersectionObserver((entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const card = entry.target;
                        const iframe = card.querySelector('.landing-card-iframe[data-src]');
                        if (iframe && !iframe.src) {
                            loadSingleLandingIframe(iframe);
                        }
                        obs.unobserve(card);
                    }
                });
            }, {
                root: null,
                rootMargin: '250px 0px 250px 0px',
                threshold: 0.01
            });

            cards.forEach(card => landingIframeObserver.observe(card));
        } else {
            // Fallback for browsers without IntersectionObserver
            cards.forEach(card => {
                const iframe = card.querySelector('.landing-card-iframe[data-src]');
                if (iframe) loadSingleLandingIframe(iframe);
            });
        }

        // Viewport scroll listener fallback ensures mobile touch scrolling always triggers loading
        window.addEventListener('scroll', checkAndLoadVisibleLandingIframes, { passive: true });
    }

    // ==========================================
    // Mobile Touch Scroll Guard (Fixes Iframe Scroll Trapping)
    // ==========================================
    function initMobileScrollGuard() {
        const guards = document.querySelectorAll('.landing-scroll-guard');
        guards.forEach(guard => {
            guard.addEventListener('click', (e) => {
                e.stopPropagation();
                const viewport = guard.closest('.landing-preview-viewport');
                if (viewport) {
                    // Deactivate all other interacting viewports first
                    document.querySelectorAll('.landing-preview-viewport.interacting').forEach(vp => {
                        if (vp !== viewport) vp.classList.remove('interacting');
                    });
                    viewport.classList.add('interacting');
                }
            });
        });

        // Click outside any preview viewport restores normal page scrolling
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.landing-preview-viewport')) {
                document.querySelectorAll('.landing-preview-viewport.interacting').forEach(vp => {
                    vp.classList.remove('interacting');
                });
            }
        });

        // Window scroll restores guard so continuing to scroll the page is frictionless
        window.addEventListener('scroll', () => {
            document.querySelectorAll('.landing-preview-viewport.interacting').forEach(vp => {
                vp.classList.remove('interacting');
            });
        }, { passive: true });
    }

    // =========================================================================
    // Clickable Client Logos: Smooth Scroll, Accordion Auto-Expand & Highlight
    // =========================================================================
    function initClickableClients() {
        const clientCards = document.querySelectorAll('.client-card[data-project-id], .client-card[href^="#project-"]');
        if (!clientCards.length) return;

        function navigateToProject(targetId) {
            if (!targetId) return;
            const targetEl = document.getElementById(targetId);
            if (!targetEl) return;

            // 1. Expand Industry Accordion if closed
            const industryItem = targetEl.closest('.industry-accordion-item');
            if (industryItem && !industryItem.classList.contains('active')) {
                industryItem.classList.add('active');
                const indHeader = industryItem.querySelector('.industry-accordion-header');
                if (indHeader) indHeader.setAttribute('aria-expanded', 'true');
            }

            // 2. Expand Campaign Accordion if closed
            if (!targetEl.classList.contains('active')) {
                targetEl.classList.add('active');
                const campHeader = targetEl.querySelector('.campaign-accordion-header');
                if (campHeader) campHeader.setAttribute('aria-expanded', 'true');
                if (typeof detectCampaignOrientations === 'function') {
                    detectCampaignOrientations();
                }
                if (typeof observeCampaignMetrics === 'function') {
                    observeCampaignMetrics(targetEl);
                }
            }

            // 3. Smooth scroll with sticky navbar offset
            setTimeout(() => {
                const header = document.querySelector('.header');
                const navHeight = header ? header.offsetHeight : 80;
                const elementRect = targetEl.getBoundingClientRect();
                const absoluteElementTop = elementRect.top + window.pageYOffset;
                const targetY = Math.max(0, absoluteElementTop - navHeight - 16);

                window.scrollTo({
                    top: targetY,
                    behavior: 'smooth'
                });

                // 4. Trigger brief highlight pulse
                targetEl.classList.remove('project-target-highlight');
                void targetEl.offsetWidth; // Force reflow
                targetEl.classList.add('project-target-highlight');
                setTimeout(() => {
                    targetEl.classList.remove('project-target-highlight');
                }, 2300);
            }, 60);
        }

        window.openPortfolioProject = navigateToProject;

        clientCards.forEach(card => {
            card.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = card.getAttribute('data-project-id') || 
                                (card.getAttribute('href') || '').replace(/^#/, '');
                if (typeof window.openPortfolioProject === 'function') {
                    window.openPortfolioProject(targetId);
                } else {
                    navigateToProject(targetId);
                }
            });

            // Keyboard accessibility for spacebar
            card.addEventListener('keydown', (e) => {
                if (e.key === ' ' || e.key === 'Spacebar') {
                    e.preventDefault();
                    card.click();
                }
            });
        });

        // Deep linking: support hash in URL on page load only if intentional direct navigation
        const isReload = window.performance && 
            window.performance.getEntriesByType && 
            window.performance.getEntriesByType('navigation')[0] && 
            window.performance.getEntriesByType('navigation')[0].type === 'reload';

        if (!isReload && window.location.hash && window.location.hash.startsWith('#project-')) {
            const hashId = window.location.hash.slice(1);
            setTimeout(() => {
                navigateToProject(hashId);
            }, 400);
        }
    }

    // ==========================================
    // Interactive Landing Page Showcase Player (7ussam.net-Inspired Auto-Scroll)
    // ==========================================
    function initLandingShowcasePlayer() {
        const cards = Array.from(document.querySelectorAll('.landing-page-card'));
        if (!cards.length) return;

        let activeController = null;
        const controllers = [];

        function getScrollMetrics(iframe) {
            try {
                const win = iframe.contentWindow;
                const doc = iframe.contentDocument || (win && win.document);
                if (!win || !doc) return null;
                const scrollEl = doc.scrollingElement || doc.documentElement || doc.body;
                const fullH = Math.max(
                    doc.documentElement ? doc.documentElement.scrollHeight : 0,
                    doc.body ? doc.body.scrollHeight : 0
                );
                const viewH = win.innerHeight || (doc.documentElement ? doc.documentElement.clientHeight : 400);
                const maxScroll = Math.max(0, fullH - viewH);
                const currentY = win.scrollY || (scrollEl ? scrollEl.scrollTop : 0) || 0;
                return { win, doc, scrollEl, maxScroll, currentY };
            } catch (e) {
                return null;
            }
        }

        function setIframeScroll(metrics, y) {
            if (!metrics) return;
            try {
                metrics.win.scrollTo({ top: y, behavior: 'instant' });
            } catch (e) {
                try {
                    metrics.win.scrollTo(0, y);
                } catch (err) { }
            }
        }

        cards.forEach(card => {
            const viewport = card.querySelector('.landing-preview-viewport');
            const iframe = card.querySelector('.landing-card-iframe');
            const actions = card.querySelector('.landing-card-actions');
            if (!viewport || !iframe) return;

            // Inject cinema fades, centered Play overlay, bottom-right Pause/Reset dock, and progress bar
            const fadeTop = document.createElement('div');
            fadeTop.className = 'lp-fade-top';
            fadeTop.setAttribute('aria-hidden', 'true');

            const fadeBottom = document.createElement('div');
            fadeBottom.className = 'lp-fade-bottom';
            fadeBottom.setAttribute('aria-hidden', 'true');

            const playOverlay = document.createElement('div');
            playOverlay.className = 'lp-play-overlay';
            playOverlay.innerHTML = `
                <button type="button" class="lp-play-btn" aria-label="Auto-scroll landing page preview">
                    <i class='bx bx-play'></i>
                </button>
                <span class="lp-play-hint">Auto Scroll</span>
            `;

            const miniControls = document.createElement('div');
            miniControls.className = 'lp-mini-controls';
            miniControls.innerHTML = `
                <button type="button" class="lp-mini-btn lp-reset-btn" aria-label="Back to top" title="Back to top">
                    <i class='bx bx-rotate-left'></i>
                </button>
                <button type="button" class="lp-mini-btn lp-toggle-btn" aria-label="Pause auto-scroll" title="Pause">
                    <i class='bx bx-pause'></i>
                </button>
            `;

            const progressTrack = document.createElement('div');
            progressTrack.className = 'lp-progress-track';
            progressTrack.setAttribute('aria-hidden', 'true');
            progressTrack.innerHTML = '<div class="lp-progress-fill"></div>';

            viewport.appendChild(fadeTop);
            viewport.appendChild(fadeBottom);
            viewport.appendChild(playOverlay);
            viewport.appendChild(miniControls);
            viewport.appendChild(progressTrack);

            // Inject synced Tour toggle button in card actions bar
            let actionTourBtn = null;
            if (actions) {
                actionTourBtn = document.createElement('button');
                actionTourBtn.type = 'button';
                actionTourBtn.className = 'btn-landing-tour';
                actionTourBtn.innerHTML = `<i class='bx bx-play'></i><span>Tour</span>`;
                actions.insertBefore(actionTourBtn, actions.firstChild);
            }

            const playBtn = playOverlay.querySelector('.lp-play-btn');
            const playHint = playOverlay.querySelector('.lp-play-hint');
            const miniToggleBtn = miniControls.querySelector('.lp-toggle-btn');
            const miniResetBtn = miniControls.querySelector('.lp-reset-btn');
            const progressFill = progressTrack.querySelector('.lp-progress-fill');

            let isPlaying = false;
            let rafId = null;
            let lastTime = 0;
            let phase = 'down'; // 'down' | 'hold-bottom' | 'up' | 'hold-top'
            let holdTimer = 0;
            let virtualY = 0;
            let returnStartY = 0;
            let returnElapsed = 0;
            let pendingAutoStart = false;
            let iframeBound = false;
            let isProgrammaticScroll = false;

            const CRUISE_SPEED = 145; // px per second
            const HOLD_BOTTOM_MS = 1200;
            const RETURN_DURATION_MS = 900;
            const HOLD_TOP_MS = 650;

            function updateProgressUI(currentY, maxScroll) {
                const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, currentY / maxScroll)) : 0;
                progressFill.style.width = (ratio * 100).toFixed(2) + '%';
                viewport.classList.toggle('has-progress', ratio > 0.015);
                if (!isPlaying) {
                    playHint.textContent = ratio > 0.02 && ratio < 0.98 ? 'Resume Tour' : 'Auto Scroll';
                }
            }

            function syncButtonsUI() {
                viewport.classList.toggle('is-playing', isPlaying);
                card.classList.toggle('is-touring', isPlaying);

                if (miniToggleBtn) {
                    miniToggleBtn.innerHTML = isPlaying ? "<i class='bx bx-pause'></i>" : "<i class='bx bx-play'></i>";
                    miniToggleBtn.setAttribute('aria-label', isPlaying ? 'Pause auto-scroll' : 'Play auto-scroll');
                    miniToggleBtn.setAttribute('title', isPlaying ? 'Pause' : 'Play');
                }
                if (actionTourBtn) {
                    actionTourBtn.classList.toggle('is-active', isPlaying);
                    actionTourBtn.innerHTML = isPlaying
                        ? `<i class='bx bx-pause'></i><span>Pause</span>`
                        : `<i class='bx bx-play'></i><span>Tour</span>`;
                }
            }

            function injectCleanPreviewStyles(doc) {
                if (!doc || !doc.head || doc.getElementById('portfolio-preview-scrollbar-hide')) return;
                try {
                    const style = doc.createElement('style');
                    style.id = 'portfolio-preview-scrollbar-hide';
                    style.textContent = `
                        html, body {
                            scrollbar-width: none !important;
                            -ms-overflow-style: none !important;
                            overflow-x: hidden !important;
                        }
                        html::-webkit-scrollbar,
                        body::-webkit-scrollbar {
                            display: none !important;
                            width: 0 !important;
                            height: 0 !important;
                        }
                    `;
                    doc.head.appendChild(style);
                } catch (e) { }
            }

            function bindIframeEvents() {
                if (iframeBound) return;
                const m = getScrollMetrics(iframe);
                if (!m) return;
                iframeBound = true;

                injectCleanPreviewStyles(m.doc);

                m.win.addEventListener('scroll', () => {
                    const live = getScrollMetrics(iframe);
                    if (!live) return;
                    updateProgressUI(live.currentY, live.maxScroll);
                }, { passive: true });

                const stopOnUserInput = () => {
                    if (isPlaying) controller.pause();
                };
                m.win.addEventListener('wheel', stopOnUserInput, { passive: true });
                m.win.addEventListener('touchstart', stopOnUserInput, { passive: true });
                m.win.addEventListener('pointerdown', stopOnUserInput, { passive: true });
                m.win.addEventListener('keydown', (e) => {
                    if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Space', ' '].includes(e.key)) {
                        stopOnUserInput();
                    }
                }, { passive: true });
            }

            iframe.addEventListener('load', () => {
                iframeBound = false;
                bindIframeEvents();
                if (pendingAutoStart) {
                    pendingAutoStart = false;
                    setTimeout(() => controller.play(), 120);
                }
            });

            function step(now) {
                if (!isPlaying) return;
                if (!lastTime) lastTime = now;
                const dt = Math.min(50, now - lastTime);
                lastTime = now;

                const m = getScrollMetrics(iframe);
                if (!m) {
                    controller.pause();
                    return;
                }

                if (m.maxScroll <= 10) {
                    // Page fits completely without scrolling
                    updateProgressUI(0, 0);
                    controller.pause();
                    return;
                }

                if (phase === 'down') {
                    virtualY = Math.min(m.maxScroll, virtualY + (CRUISE_SPEED * dt) / 1000);
                    isProgrammaticScroll = true;
                    setIframeScroll(m, virtualY);
                    isProgrammaticScroll = false;
                    updateProgressUI(virtualY, m.maxScroll);

                    if (virtualY >= m.maxScroll - 1) {
                        phase = 'hold-bottom';
                        holdTimer = 0;
                    }
                } else if (phase === 'hold-bottom') {
                    holdTimer += dt;
                    if (holdTimer >= HOLD_BOTTOM_MS) {
                        phase = 'up';
                        returnStartY = m.currentY;
                        returnElapsed = 0;
                    }
                } else if (phase === 'up') {
                    returnElapsed += dt;
                    const t = Math.min(1, returnElapsed / RETURN_DURATION_MS);
                    // Cubic ease-in-out return to top
                    const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
                    virtualY = returnStartY * (1 - eased);
                    isProgrammaticScroll = true;
                    setIframeScroll(m, virtualY);
                    isProgrammaticScroll = false;
                    updateProgressUI(virtualY, m.maxScroll);

                    if (t >= 1) {
                        phase = 'hold-top';
                        holdTimer = 0;
                    }
                } else if (phase === 'hold-top') {
                    holdTimer += dt;
                    if (holdTimer >= HOLD_TOP_MS) {
                        phase = 'down';
                    }
                }

                rafId = requestAnimationFrame(step);
            }

            const controller = {
                card,
                isPlaying: () => isPlaying,
                play() {
                    // Load lazy iframe immediately if user clicked Play before scroll observer triggered
                    if (!iframe.src) {
                        pendingAutoStart = true;
                        playHint.textContent = 'Loading...';
                        loadSingleLandingIframe(iframe);
                        return;
                    }

                    const m = getScrollMetrics(iframe);
                    if (!m) {
                        pendingAutoStart = true;
                        return;
                    }

                    bindIframeEvents();

                    // Pause any other playing card so only one tours at a time
                    if (activeController && activeController !== controller) {
                        activeController.pause();
                    }

                    activeController = controller;
                    isPlaying = true;
                    phase = 'down';
                    virtualY = m.currentY >= m.maxScroll - 4 ? 0 : m.currentY;
                    if (virtualY === 0 && m.currentY > 0) {
                        isProgrammaticScroll = true;
                        setIframeScroll(m, 0);
                        isProgrammaticScroll = false;
                    }
                    lastTime = 0;
                    syncButtonsUI();
                    rafId = requestAnimationFrame(step);
                },
                pause() {
                    pendingAutoStart = false;
                    isPlaying = false;
                    if (rafId) {
                        cancelAnimationFrame(rafId);
                        rafId = null;
                    }
                    if (activeController === controller) {
                        activeController = null;
                    }
                    syncButtonsUI();
                    const m = getScrollMetrics(iframe);
                    if (m) updateProgressUI(m.currentY, m.maxScroll);
                },
                reset() {
                    controller.pause();
                    const m = getScrollMetrics(iframe);
                    if (m) {
                        isProgrammaticScroll = true;
                        setIframeScroll(m, 0);
                        isProgrammaticScroll = false;
                        virtualY = 0;
                        updateProgressUI(0, m.maxScroll);
                    }
                },
                toggle() {
                    if (isPlaying) controller.pause();
                    else controller.play();
                }
            };

            playBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                controller.play();
            });

            playHint.addEventListener('click', (e) => {
                e.stopPropagation();
                controller.play();
            });

            miniToggleBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                controller.toggle();
            });

            miniResetBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                controller.reset();
            });

            if (actionTourBtn) {
                actionTourBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    controller.toggle();
                });
            }

            controllers.push(controller);
        });

        // Auto-pause cards when scrolled out of viewport
        if ('IntersectionObserver' in window) {
            const visibilityObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) {
                        const ctrl = controllers.find(c => c.card === entry.target);
                        if (ctrl && ctrl.isPlaying()) ctrl.pause();
                    }
                });
            }, { threshold: 0.08 });

            cards.forEach(c => visibilityObserver.observe(c));
        }

        // Pause active tour if Landing Pages accordion collapses
        const landingAccordion = document.querySelector('.industry-accordion-item[data-category="landing-pages"]');
        if (landingAccordion) {
            const header = landingAccordion.querySelector('.industry-accordion-header');
            if (header) {
                header.addEventListener('click', () => {
                    setTimeout(() => {
                        if (!landingAccordion.classList.contains('active') && activeController) {
                            activeController.pause();
                        }
                    }, 50);
                });
            }
        }
    }

    // =========================================================================
    // About Section Interactive Mouse Parallax & Jump Link
    // =========================================================================
    function initAboutInteractiveStage() {
        const aboutSection = document.getElementById('about');
        const visualStage = document.getElementById('aboutVisualStage');
        if (!aboutSection || !visualStage) return;

        const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!reduceMotion) {
            aboutSection.addEventListener('mousemove', (e) => {
                const rect = aboutSection.getBoundingClientRect();
                if (!rect.width || !rect.height) return;
                const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
                const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
                visualStage.style.setProperty('--mx', nx.toFixed(3));
                visualStage.style.setProperty('--my', ny.toFixed(3));
            }, { passive: true });

            aboutSection.addEventListener('mouseleave', () => {
                visualStage.style.setProperty('--mx', '0');
                visualStage.style.setProperty('--my', '0');
            });
        }

        // Allow floating phone reel mockup to open and scroll directly to #project-elyumn
        visualStage.querySelectorAll('[data-about-jump]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('data-about-jump');
                const targetEl = targetId ? document.getElementById(targetId) : null;
                if (!targetEl) return;

                const industryItem = targetEl.closest('.industry-accordion-item');
                if (industryItem && !industryItem.classList.contains('active')) {
                    industryItem.classList.add('active');
                    const indHeader = industryItem.querySelector('.industry-accordion-header');
                    if (indHeader) indHeader.setAttribute('aria-expanded', 'true');
                }
                if (!targetEl.classList.contains('active')) {
                    targetEl.classList.add('active');
                    const campHeader = targetEl.querySelector('.campaign-accordion-header');
                    if (campHeader) campHeader.setAttribute('aria-expanded', 'true');
                    if (typeof detectCampaignOrientations === 'function') detectCampaignOrientations();
                    if (typeof observeCampaignMetrics === 'function') observeCampaignMetrics(targetEl);
                }

                setTimeout(() => {
                    const header = document.querySelector('.header');
                    const navHeight = header ? header.offsetHeight : 80;
                    const top = Math.max(0, targetEl.getBoundingClientRect().top + window.pageYOffset - navHeight - 16);
                    window.scrollTo({ top, behavior: 'smooth' });
                }, 60);
            });
        });
    }

    // =========================================================================
    // My Services Interlocking Folder Flaps Smooth Jump
    // =========================================================================
    function initServicesFolderFlaps() {
        const deck = document.getElementById('servicesFolderDeck');
        if (!deck) return;
        const folders = Array.from(deck.querySelectorAll(':scope > .service-folder'));
        folders.forEach((folder, idx) => {
            const ear = folder.querySelector('.sf-flap-ear');
            if (!ear) return;
            ear.addEventListener('click', () => {
                const style = window.getComputedStyle(deck);
                const gap = parseFloat(style.rowGap || style.gap) || 40;
                const deckTop = deck.getBoundingClientRect().top + window.pageYOffset;
                let offset = 0;
                for (let i = 0; i < idx; i++) {
                    offset += folders[i].offsetHeight + gap;
                }
                const stickyTop = parseFloat(window.getComputedStyle(folder).top) || 145;
                window.scrollTo({ top: Math.max(0, deckTop + offset - stickyTop), behavior: 'smooth' });
            });
        });
    }

    // =========================================================================
    // Tools & Platforms — Real Continuous macOS Dock Spring Magnification
    // =========================================================================
    function initToolsDock() {
        const dock = document.getElementById('toolsDock');
        if (!dock) return;
        const items = Array.from(dock.querySelectorAll('.tools-dock-item'));
        const catEl = document.getElementById('toolsDockCat');
        const nameEl = document.getElementById('toolsDockName');
        const descEl = document.getElementById('toolsDockDesc');

        const BASE_SIZE = 60;
        const MAX_SIZE = 90;
        const RADIUS = 148;
        const currentSizes = items.map(() => BASE_SIZE);
        let targetSizes = items.map(() => BASE_SIZE);
        let rafId = null;

        function activateItem(item) {
            items.forEach(btn => {
                const active = btn === item;
                btn.classList.toggle('is-active', active);
                btn.setAttribute('aria-selected', active ? 'true' : 'false');
            });
            if (catEl) catEl.textContent = item.dataset.toolCat || '';
            if (nameEl) nameEl.textContent = item.dataset.toolName || '';
            if (descEl) descEl.textContent = item.dataset.toolDesc || '';
        }

        function animateDock() {
            let needsMore = false;
            items.forEach((btn, i) => {
                const diff = targetSizes[i] - currentSizes[i];
                if (Math.abs(diff) > 0.15) {
                    currentSizes[i] += diff * 0.26;
                    needsMore = true;
                } else {
                    currentSizes[i] = targetSizes[i];
                }
                const sz = currentSizes[i];
                btn.style.width = `${sz.toFixed(2)}px`;
                btn.style.height = `${sz.toFixed(2)}px`;
                btn.style.borderRadius = `${(16 + (sz - BASE_SIZE) * 0.14).toFixed(1)}px`;
            });
            if (needsMore) {
                rafId = window.requestAnimationFrame(animateDock);
            } else {
                rafId = null;
            }
        }

        function scheduleAnimate() {
            if (!rafId) rafId = window.requestAnimationFrame(animateDock);
        }

        const isDesktopHover = () => window.innerWidth > 720 && window.matchMedia('(hover: hover)').matches;

        dock.addEventListener('mousemove', (e) => {
            if (!isDesktopHover()) return;
            const mouseX = e.clientX;
            let closestIdx = 0;
            let closestDist = Infinity;

            targetSizes = items.map((btn, i) => {
                const r = btn.getBoundingClientRect();
                const centerX = r.left + r.width / 2;
                const dist = Math.abs(mouseX - centerX);
                if (dist < closestDist) {
                    closestDist = dist;
                    closestIdx = i;
                }
                if (dist >= RADIUS) return BASE_SIZE;
                // Smooth cosine curve identical in feel to macOS Dock
                const weight = (Math.cos((dist / RADIUS) * Math.PI) + 1) / 2;
                return BASE_SIZE + (MAX_SIZE - BASE_SIZE) * weight;
            });

            if (closestDist < 52) activateItem(items[closestIdx]);
            scheduleAnimate();
        });

        dock.addEventListener('mouseleave', () => {
            targetSizes = items.map(() => BASE_SIZE);
            scheduleAnimate();
        });

        items.forEach((item) => {
            item.addEventListener('focus', () => activateItem(item));
            item.addEventListener('click', () => activateItem(item));
        });
    }

    // =========================================================================
    // Experience & Education — Scroll-Filling Glowing Timeline
    // =========================================================================
    function initExpScrollTimeline() {
        const timeline = document.getElementById('expScrollTimeline');
        const fill = document.getElementById('expTimelineFill');
        if (!timeline || !fill) return;
        const items = Array.from(timeline.querySelectorAll('.timeline-item'));

        let ticking = false;
        function update() {
            ticking = false;
            const rect = timeline.getBoundingClientRect();
            const vh = window.innerHeight || document.documentElement.clientHeight;
            const triggerY = vh * 0.65;
            const progress = Math.max(0, Math.min(1, (triggerY - rect.top) / Math.max(1, rect.height)));
            fill.style.height = `${(progress * 100).toFixed(2)}%`;

            items.forEach((item, idx) => {
                if (idx === 0) {
                    item.classList.add('is-lit');
                    return;
                }
                const ir = item.getBoundingClientRect();
                item.classList.toggle('is-lit', ir.top <= triggerY + 18);
            });
        }

        function requestUpdate() {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(update);
            }
        }

        window.addEventListener('scroll', requestUpdate, { passive: true });
        window.addEventListener('resize', requestUpdate);
        update();
    }

    // =========================================================================
    // Selected Work — Horizontal Showcase Rails (Campaigns + Landing Pages)
    // =========================================================================
    function initSelectedWorkShowcase() {
        const campTrack = document.getElementById('swCampTrack');
        const lpTrack = document.getElementById('swLpTrack');
        const campBlock = document.getElementById('swCampBlock');
        const lpBlock = document.getElementById('swLpBlock');
        if (!campTrack || !lpTrack) return;

        const SHOWCASE_BRANDS = [
            { id: 'project-seha-app', name: 'Seha App', cat: 'Healthcare App', logo: 'images/clients/Seha App.webp', num: '16.25x', label: 'Purchase ROAS · 154 Orders', tone: '' },
            { id: 'project-lavie-gift-shop', name: 'La Vie Gift Shop', cat: 'Gifts & Gift Items', logo: 'images/clients/Lavie Gift Shop.webp', num: '13.79x', label: 'Purchase ROAS · 89 Orders', tone: '' },
            { id: 'project-mushaf-muzalal', name: 'Mushaf Muzalal', cat: 'Islamic E-commerce', logo: 'images/clients/mushaf_muzalal.webp', num: '10.82x', label: 'Purchase ROAS · 89 Orders', tone: '' },
            { id: 'project-fashion-souq', name: 'Fashion-Souq', cat: 'Fashion & Apparel', logo: 'images/clients/Fashion-Souq.webp', num: '10.81x', label: 'Purchase ROAS · 32 Orders', tone: '' },
            { id: 'project-24k-market', name: '24K Market', cat: 'E-commerce', logo: 'images/clients/24k.webp', num: '10.76x', label: 'Purchase ROAS · 77 Orders', tone: '' },
            { id: 'project-maxi-ashwagandha', name: 'Maxi Ashwagandha', cat: 'Health Supplements', logo: 'images/clients/Maxi Ashwagandha.webp', num: '10.33x', label: 'Purchase ROAS', tone: '' },
            { id: 'project-elyumn', name: 'Elyumn', cat: 'Herbal Wellness', logo: 'images/clients/Elyumn.webp', num: '7.15x', label: 'Purchase ROAS · 36 Orders', tone: '' },
            { id: 'project-tree-house', name: 'Tree House', cat: 'Home Decor', logo: 'images/clients/Tree House.webp', num: '1.37M+', label: 'Organic Facebook Views', tone: 'tone-amber' },
            { id: 'project-applied-club', name: 'Applied Club', cat: 'Wedding & Events', logo: 'images/clients/Applied Club.webp', num: '989', label: 'Messaging Conversations', tone: 'tone-green' },
            { id: 'project-lavie-wedding-shop', name: 'La Vie Wedding Shop', cat: 'Wedding & Decor', logo: 'images/clients/la_vie_wedding_shop_logo.webp', num: '861', label: 'Messaging Conversations', tone: 'tone-green' },
            { id: 'project-mocha-bay', name: 'Mocha Bay', cat: 'Cafe & Marshmallow', logo: 'images/clients/Mocha Bay.webp', num: '540', label: 'Messaging Conversations', tone: 'tone-green' },
            { id: 'project-check', name: 'Check', cat: 'Car Maintenance', logo: 'images/clients/Check Maintenance.webp', num: '269', label: 'Messaging Conversations', tone: 'tone-green' },
            { id: 'project-elshorouk', name: 'Elshorouk', cat: 'Charcoal Mfg.', logo: 'images/clients/alshoroukeg.webp', num: '256', label: 'Messaging Conversations', tone: 'tone-green' },
            { id: 'project-sea-walk', name: 'Sea Walk', cat: 'Restaurant & Dining', logo: 'images/clients/Sea Walk.webp', num: '212', label: 'Messaging Conversations', tone: 'tone-green' },
            { id: 'project-dr-tarek-badr', name: 'Dr. Tarek Badr', cat: 'Plastic Surgery', logo: 'images/clients/Dr. Tarek Badr.webp', num: '132', label: 'Messaging Conversations', tone: 'tone-green' },
            { id: 'project-smile-cafe', name: 'Smile Cafe', cat: 'Cafe & Restaurant', logo: 'images/clients/Smile Cafe.webp', num: '39.4K', label: 'Post Engagements', tone: 'tone-amber' },
            { id: 'project-alsaeidy-icecream', name: 'AlSaeidy Ice Cream', cat: 'Ice Cream & Desserts', logo: 'images/clients/AlSaeidy IceCream.webp', num: '4,102', label: 'Page Likes / Follows', tone: 'tone-amber' },
        ];

        const SHOWCASE_LANDINGS = [
            ['Yumn Cream', 'images/landing-previews/yumn-cream.jpg', 'landing-pages/Yumn-Cream.html'],
            ['Arc Shoes', 'images/landing-previews/arc-shoes.jpg', 'landing-pages/Arc%20Shose.html'],
            ['Key Lock Box', 'images/landing-previews/key-lock-box.jpg', 'landing-pages/Key-Lock-Box.html'],
            ['Macrame', 'images/landing-previews/macrame.jpg', 'landing-pages/macrame.html'],
            ['Mirumi', 'images/landing-previews/mirumi.jpg', 'landing-pages/Mirumi.html'],
            ['Monkey', 'images/landing-previews/monkey.jpg', 'landing-pages/Monkey.html'],
            ['Sedr Powder', 'images/landing-previews/sedr-powder.jpg', 'landing-pages/Sedr%20Powder.html'],
            ['Smart Panda', 'images/landing-previews/smart-panda.jpg', 'landing-pages/Smart-Panda.html'],
            ['Parishia Star Gel', 'images/landing-previews/parishia-star-gel.jpg', 'landing-pages/Parishia-Star-Gel.html'],
            ['Noor El Eman Box', 'images/landing-previews/noor-el-eman-box.jpg', 'landing-pages/Noor-El-Eman-Box.html'],
            ['Golden Mihrab', 'images/landing-previews/golden-mihrab.jpg', 'landing-pages/Golden-Mihrab.html'],
            ['Konouz Kids Box', 'images/landing-previews/konouz-kids-box.jpg', 'landing-pages/Konouz-Kids-Box.html'],
            ['Mama Noel Doll', 'images/landing-previews/mama-noel-doll.jpg', 'landing-pages/Mama-Noel-Doll.html'],
            ['Othman Box', 'images/landing-previews/othman-box.jpg', 'landing-pages/Othman-Box.html'],
            ['Foldable Prayer Chair', 'images/landing-previews/chair.jpg', 'landing-pages/Chair.html'],
            ['Cutie Pie Doll', 'images/landing-previews/doll-landing.jpg', 'landing-pages/doll-landing.html'],
        ];

        SHOWCASE_BRANDS.forEach((b, i) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `sw-camp-card ${b.tone}`;
            btn.innerHTML = `
                <div class="sw-card-top">
                    <img src="${b.logo}" alt="${b.name}" class="sw-brand-logo" loading="lazy">
                    <span class="sw-card-idx">${String(i + 1).padStart(2, '0')} / ${SHOWCASE_BRANDS.length}</span>
                </div>
                <div class="sw-card-metric-wrap">
                    <div class="sw-card-num">${b.num}</div>
                    <div class="sw-card-label">${b.label}</div>
                </div>
                <div class="sw-card-foot">
                    <div>
                        <div class="sw-card-name">${b.name}</div>
                        <div class="sw-card-cat">${b.cat}</div>
                    </div>
                    <span class="sw-card-cta">View Case <i class='bx bx-right-arrow-alt'></i></span>
                </div>
            `;
            btn.addEventListener('click', () => {
                openProjectCaseModal(b);
            });
            campTrack.appendChild(btn);
        });

        // Case Study Popup Modal — teleports the real campaign body (preserves ALL screenshots, tabs, zoom lightbox & Elyumn 7 reels!)
        const modal = document.getElementById('projectCaseModal');
        const modalBody = document.getElementById('swModalBody');
        const modalClose = document.getElementById('swModalClose');
        const modalLogo = document.getElementById('swModalLogo');
        const modalTitle = document.getElementById('swModalTitle');
        const modalCat = document.getElementById('swModalCat');
        const modalMetric = document.getElementById('swModalMetric');

        let activeTeleport = null; // { node, parent, nextSibling }

        function restoreTeleportedBody() {
            if (!activeTeleport) return;
            const { node, parent, nextSibling } = activeTeleport;
            if (parent) {
                if (nextSibling && nextSibling.parentNode === parent) {
                    parent.insertBefore(node, nextSibling);
                } else {
                    parent.appendChild(node);
                }
            }
            activeTeleport = null;
        }

        function closeProjectCaseModal() {
            if (!modal || !modal.classList.contains('is-open')) return;
            modal.classList.remove('is-open');
            modal.setAttribute('aria-hidden', 'true');
            // Pause any playing video inside modal before restoring
            modalBody.querySelectorAll('video').forEach(v => { try { v.pause(); } catch (_) {} });
            restoreTeleportedBody();
            document.body.style.overflow = '';
        }

        function openProjectCaseModal(brand) {
            if (!modal || !modalBody) return;
            const sourceEl = document.getElementById(brand.id);
            const realBody = sourceEl ? sourceEl.querySelector('.campaign-accordion-body') : null;
            if (!realBody) return;

            // Restore any previously open project first
            restoreTeleportedBody();

            activeTeleport = {
                node: realBody,
                parent: realBody.parentNode,
                nextSibling: realBody.nextSibling
            };

            if (modalLogo) { modalLogo.src = brand.logo; modalLogo.alt = brand.name; }
            if (modalTitle) modalTitle.textContent = brand.name;
            if (modalCat) modalCat.textContent = brand.cat;
            if (modalMetric) {
                let badgeText = brand.num;
                if (brand.num.includes('x')) badgeText = brand.num + ' ROAS';
                else if (brand.label.includes('Views')) badgeText = brand.num + ' Views';
                else if (brand.label.includes('Conversations')) badgeText = brand.num + ' Chats';
                else if (brand.label.includes('Engagements')) badgeText = brand.num + ' Eng.';
                else if (brand.label.includes('Likes')) badgeText = brand.num + ' Likes';
                modalMetric.textContent = badgeText;
                modalMetric.className = 'sw-modal-pill ' + (brand.tone || '');
            }

            modalBody.innerHTML = '';
            modalBody.appendChild(realBody);
            const resetModalTop = () => {
                modalBody.scrollTop = 0;
                const dlg = modal.querySelector('.sw-modal-dialog');
                if (dlg) dlg.scrollTop = 0;
            };
            resetModalTop();

            modal.classList.add('is-open');
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';

            requestAnimationFrame(resetModalTop);
            setTimeout(resetModalTop, 60);
            setTimeout(resetModalTop, 180);

            if (typeof detectCampaignOrientations === 'function') {
                setTimeout(detectCampaignOrientations, 40);
            }
            if (typeof resetCampaignMetrics === 'function') {
                resetCampaignMetrics(realBody);
            }
            if (typeof runMetricsGridAnimation === 'function') {
                setTimeout(() => {
                    realBody.querySelectorAll('.metrics-grid').forEach(grid => {
                        delete grid.dataset.metricsAnimated;
                        runMetricsGridAnimation(grid);
                    });
                }, 90);
            }
            if (typeof window.refreshElyumnReelModal === 'function') {
                setTimeout(() => window.refreshElyumnReelModal(), 120);
            }
        }

        if (modalClose) modalClose.addEventListener('click', closeProjectCaseModal);
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) closeProjectCaseModal();
            });
        }

        // Route top #clients marquee logo clicks straight into the same clean Popup Modal
        window.openPortfolioProject = (projectId) => {
            const match = SHOWCASE_BRANDS.find(b => b.id === projectId);
            if (match) openProjectCaseModal(match);
        };

        // Landing Page Live Preview Modal (Mobile / Desktop Toggle)
        const lpModal = document.getElementById('landingPreviewModal');
        const lpModalTitle = document.getElementById('lpModalTitle');
        const lpModalIframe = document.getElementById('lpModalIframe');
        const lpModalExt = document.getElementById('lpModalExternal');
        const lpModalClose = document.getElementById('lpModalClose');
        const lpModalStage = document.getElementById('lpModalStage');
        const lpDeviceBtns = lpModal ? Array.from(lpModal.querySelectorAll('.lp-device-btn')) : [];

        function setLpDevice(mode) {
            if (!lpModalStage) return;
            const isDesktop = mode === 'desktop';
            lpModalStage.classList.toggle('is-desktop', isDesktop);
            lpModalStage.classList.toggle('is-mobile', !isDesktop);
            lpDeviceBtns.forEach(btn => {
                const active = btn.dataset.device === mode;
                btn.classList.toggle('is-active', active);
                btn.setAttribute('aria-selected', active ? 'true' : 'false');
            });
        }

        function openLpModal(title, href) {
            if (!lpModal || !lpModalIframe) return;
            if (lpModalTitle) lpModalTitle.textContent = title;
            if (lpModalExt) lpModalExt.href = href;
            setLpDevice('mobile');
            lpModalIframe.src = href;
            lpModal.classList.add('is-open');
            lpModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        }

        function closeLpModal() {
            if (!lpModal || !lpModal.classList.contains('is-open')) return;
            lpModal.classList.remove('is-open');
            lpModal.setAttribute('aria-hidden', 'true');
            if (lpModalIframe) lpModalIframe.src = 'about:blank';
            document.body.style.overflow = '';
        }

        lpDeviceBtns.forEach(btn => {
            btn.addEventListener('click', () => setLpDevice(btn.dataset.device));
        });
        if (lpModalClose) lpModalClose.addEventListener('click', closeLpModal);
        if (lpModal) {
            lpModal.addEventListener('click', (e) => {
                if (e.target === lpModal) closeLpModal();
            });
        }

        document.addEventListener('keydown', (e) => {
            if (e.key !== 'Escape') return;
            const lb = document.getElementById('campaign-lightbox');
            if (lb && lb.classList.contains('active')) return;
            closeLpModal();
            closeProjectCaseModal();
        });

        SHOWCASE_LANDINGS.forEach(([title, img, href]) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'sw-lp-card';
            btn.innerHTML = `
                <img src="${img}" alt="${title} Landing Page" loading="lazy">
                <div class="sw-lp-foot">
                    <span>${title}</span>
                    <i class='bx bx-mobile-alt'></i>
                </div>
            `;
            btn.addEventListener('click', () => openLpModal(title, href));
            lpTrack.appendChild(btn);
        });

        const wireArrows = (prevId, nextId, track, step) => {
            const prev = document.getElementById(prevId);
            const next = document.getElementById(nextId);
            if (prev) prev.addEventListener('click', () => track.scrollBy({ left: -step, behavior: 'smooth' }));
            if (next) next.addEventListener('click', () => track.scrollBy({ left: step, behavior: 'smooth' }));
        };
        wireArrows('swCampPrev', 'swCampNext', campTrack, 360);
        wireArrows('swLpPrev', 'swLpNext', lpTrack, 300);

        // Keep rails synced with All Work / Ads / Landing Pages / Reels filter tabs
        const reelsBlock = document.getElementById('swReelsBlock');
        document.querySelectorAll('.project-filter-btn').forEach(tab => {
            tab.addEventListener('click', () => {
                const f = tab.dataset.filter;
                if (campBlock) campBlock.classList.toggle('is-hidden', f !== 'all' && f !== 'ads');
                if (lpBlock) lpBlock.classList.toggle('is-hidden', f !== 'all' && f !== 'landing-pages');
                if (reelsBlock) reelsBlock.classList.toggle('is-hidden', f !== 'all' && f !== 'reels');
                if ((f === 'all' || f === 'reels') && typeof window.refreshElyumnStandalone === 'function') {
                    setTimeout(() => window.refreshElyumnStandalone(), 60);
                }
            });
        });
    }

    // Initialize Projects Filtering, Staggered Lazy Loading, Scroll Guard, Showcase Player & Clickable Clients
    initAboutInteractiveStage();
    initToolsDock();
    initExpScrollTimeline();
    initServicesFolderFlaps();
    initProjectFilters();
    initLandingPageLazyLoading();
    initMobileScrollGuard();
    initLandingShowcasePlayer();
    initClickableClients();
    initSelectedWorkShowcase();

    // ==========================================
    // Contact Section Rocket Animation
    // Launches every time Contact section enters viewport
    // ==========================================
    const rocketContact = document.getElementById('contact');
    if (rocketContact) {
        let isContactVisible = false;
        const rocketObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    if (!isContactVisible) {
                        isContactVisible = true;
                        rocketContact.classList.add('rocket-launched');
                    }
                } else {
                    if (isContactVisible) {
                        isContactVisible = false;
                        rocketContact.classList.remove('rocket-launched');
                    }
                }
            });
        }, { threshold: 0.02, rootMargin: '0px 0px 60px 0px' });
        rocketObserver.observe(rocketContact);
    }


    // ==========================================
    // Creative Content & Video Production (Elyumn Reels)
    // Lazy loading, single video playback, controls
    // ==========================================
    function initPortfolioVideos() {
        const videoWrappers = document.querySelectorAll('.video-wrapper');
        if (!videoWrappers.length) return;

        videoWrappers.forEach(wrapper => {
            const video = wrapper.querySelector('.portfolio-video');
            const playBtn = wrapper.querySelector('.video-play-btn');
            if (!video) return;

            function startPlayback() {
                if (!video.src) {
                    const source = video.getAttribute('data-src');
                    if (source) {
                        video.src = source;
                        video.load();
                    }
                }
                video.play().catch(err => {});
            }

            if (playBtn) {
                playBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    startPlayback();
                });
            }

            wrapper.addEventListener('click', (e) => {
                if (!wrapper.classList.contains('has-started')) {
                    if (e.target !== video) {
                        startPlayback();
                    }
                }
            });

            video.addEventListener('click', () => {
                if (!video.src) {
                    startPlayback();
                }
            });

            video.addEventListener('play', () => {
                wrapper.classList.add('is-playing', 'has-started');
                // Pause all other videos on the page
                document.querySelectorAll('.portfolio-video').forEach(other => {
                    if (other !== video && !other.paused) {
                        other.pause();
                    }
                });
            });

            video.addEventListener('pause', () => {
                wrapper.classList.remove('is-playing');
            });

            video.addEventListener('ended', () => {
                wrapper.classList.remove('is-playing', 'has-started');
            });
        });

        // Pause playing videos when accordion collapses
        const accordions = document.querySelectorAll('.campaign-accordion-item');
        accordions.forEach(acc => {
            const header = acc.querySelector('.campaign-accordion-header');
            if (!header) return;
            header.addEventListener('click', () => {
                setTimeout(() => {
                    const isExpanded = header.getAttribute('aria-expanded') === 'true';
                    if (!isExpanded) {
                        acc.querySelectorAll('.portfolio-video').forEach(v => {
                            if (!v.paused) v.pause();
                        });
                    }
                }, 50);
            });
        });
    }

    initPortfolioVideos();

    // ==========================================
    // Elyumn 3D Reel Carousel (Auto-Advance + Arrows + Swipe + Sync Progress Bar)
    // ==========================================
    function initElyumnReelCarousel() {
        const stage = document.getElementById('elyumn-reel-stage');
        if (!stage) return;

        const slides = Array.from(stage.querySelectorAll('.elyumn-reel-slide'));
        const dots = Array.from(stage.querySelectorAll('.elyumn-reel-dot'));
        const prevBtn = stage.querySelector('.elyumn-reel-prev');
        const nextBtn = stage.querySelector('.elyumn-reel-next');
        const counterEl = stage.querySelector('.elyumn-counter-current');
        const ambientLayers = Array.from(stage.querySelectorAll('.elyumn-ambient-layer'));
        const parentAccordion = stage.closest('.campaign-accordion-item');
        const industryAccordion = stage.closest('.industry-accordion-item');

        const total = slides.length;
        if (!total) return;

        let activeIndex = 0;
        let activeAmbientIdx = 0;
        let isStageVisible = false;
        let isVideoPlaying = false;

        function pad2(n) {
            return String(n).padStart(2, '0');
        }

        function isContainerOpen() {
            if (stage.closest('#projectCaseModal.is-open')) return true;
            const campOpen = !parentAccordion || parentAccordion.classList.contains('active');
            const indOpen = !industryAccordion || industryAccordion.classList.contains('active');
            return campOpen && indOpen;
        }

        function pauseOtherVideos(keepSlide) {
            slides.forEach(slide => {
                if (slide === keepSlide) return;
                const v = slide.querySelector('.portfolio-video');
                if (v && !v.paused) {
                    v.pause();
                }
            });
        }

        function updateAutoState() {
            const shouldRun = !prefersReducedMotion && isStageVisible && isContainerOpen() && !isVideoPlaying;
            stage.classList.toggle('is-auto-running', shouldRun);
            stage.classList.toggle('is-paused', isVideoPlaying);
        }

        function restartDotProgress() {
            if (prefersReducedMotion) return;
            const activeDot = dots[activeIndex];
            if (!activeDot) return;
            const fill = activeDot.querySelector('.elyumn-reel-dot-fill');
            if (!fill) return;
            fill.style.animation = 'none';
            void fill.offsetWidth;
            fill.style.animation = '';
        }

        function updateAmbient(posterUrl) {
            if (ambientLayers.length < 2 || !posterUrl) return;
            const nextLayerIdx = activeAmbientIdx === 0 ? 1 : 0;
            const currentLayer = ambientLayers[activeAmbientIdx];
            const nextLayer = ambientLayers[nextLayerIdx];
            nextLayer.style.backgroundImage = `url('${posterUrl}')`;
            nextLayer.classList.add('is-active');
            currentLayer.classList.remove('is-active');
            activeAmbientIdx = nextLayerIdx;
        }

        function render(idx, options = {}) {
            const normalized = ((idx % total) + total) % total;
            const changed = normalized !== activeIndex || options.force;
            activeIndex = normalized;

            slides.forEach((slide, i) => {
                let diff = i - activeIndex;
                if (diff > total / 2) diff -= total;
                if (diff < -total / 2) diff += total;

                let offset = 'far';
                if (diff === 0) offset = '0';
                else if (diff === 1) offset = '1';
                else if (diff === -1) offset = '-1';
                else if (diff === 2) offset = '2';
                else if (diff === -2) offset = '-2';

                slide.setAttribute('data-offset', offset);
                slide.setAttribute('aria-hidden', offset === '0' ? 'false' : 'true');

                // Show native video controls ONLY on the active center slide
                const vid = slide.querySelector('.portfolio-video');
                if (vid) {
                    if (offset === '0') {
                        vid.setAttribute('controls', '');
                    } else {
                        vid.removeAttribute('controls');
                    }
                }
            });

            dots.forEach((dot, i) => {
                const isActive = i === activeIndex;
                dot.classList.toggle('is-active', isActive);
                dot.setAttribute('aria-current', isActive ? 'true' : 'false');
            });

            if (counterEl) counterEl.textContent = pad2(activeIndex + 1);

            if (changed) {
                const activeSlide = slides[activeIndex];
                pauseOtherVideos(activeSlide);
                updateAmbient(activeSlide.getAttribute('data-poster'));
                // Reset playing state when leaving a video slide
                const activeVid = activeSlide.querySelector('.portfolio-video');
                isVideoPlaying = Boolean(activeVid && !activeVid.paused);
                updateAutoState();
                restartDotProgress();
            }
        }

        // Controls
        if (prevBtn) {
            prevBtn.addEventListener('click', () => render(activeIndex - 1));
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', () => render(activeIndex + 1));
        }

        dots.forEach((dot, i) => {
            dot.addEventListener('click', () => render(i));
            const fill = dot.querySelector('.elyumn-reel-dot-fill');
            if (fill) {
                fill.addEventListener('animationend', () => {
                    if (dot.classList.contains('is-active') && !isVideoPlaying && isContainerOpen() && isStageVisible) {
                        render(activeIndex + 1);
                    }
                });
            }
        });

        slides.forEach((slide, i) => {
            const peekBtn = slide.querySelector('.elyumn-peek-btn');
            if (peekBtn) {
                peekBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    if (suppressNextClick) {
                        suppressNextClick = false;
                        return;
                    }
                    render(i);
                });
            }
            const video = slide.querySelector('.portfolio-video');
            if (video) {
                video.addEventListener('play', () => {
                    isVideoPlaying = true;
                    updateAutoState();
                });
                video.addEventListener('pause', () => {
                    const anyPlaying = slides.some(s => {
                        const v = s.querySelector('.portfolio-video');
                        return v && !v.paused;
                    });
                    isVideoPlaying = anyPlaying;
                    updateAutoState();
                });
                video.addEventListener('ended', () => {
                    isVideoPlaying = false;
                    updateAutoState();
                    restartDotProgress();
                });
            }
        });

        // Keyboard navigation when focused inside carousel
        stage.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                render(activeIndex - 1);
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                render(activeIndex + 1);
            }
        });

        // Unified Mouse Drag + Touch Swipe support via Pointer Events
        let suppressNextClick = false;
        const viewport = stage.querySelector('.elyumn-reel-viewport');
        if (viewport) {
            let dragStartX = 0;
            let dragStartY = 0;
            let isPointerDown = false;
            let didDrag = false;
            let activePointerId = null;

            function onPointerDown(e) {
                // Only left mouse button or touch/pen; skip native video control drags on active center video
                if (e.pointerType === 'mouse' && e.button !== 0) return;
                if (e.target.closest('video')) {
                    const parentSlide = e.target.closest('.elyumn-reel-slide');
                    if (parentSlide && parentSlide.getAttribute('data-offset') === '0') {
                        return;
                    }
                }
                isPointerDown = true;
                didDrag = false;
                dragStartX = e.clientX;
                dragStartY = e.clientY;
                activePointerId = e.pointerId;
                if (e.pointerType === 'mouse') {
                    viewport.classList.add('is-dragging');
                }
            }

            function onPointerMove(e) {
                if (!isPointerDown || e.pointerId !== activePointerId) return;
                const dx = e.clientX - dragStartX;
                const dy = e.clientY - dragStartY;
                if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
                    didDrag = true;
                }
            }

            function onPointerEnd(e) {
                if (!isPointerDown || e.pointerId !== activePointerId) return;
                const dx = dragStartX - e.clientX;
                const dy = Math.abs(dragStartY - e.clientY);
                isPointerDown = false;
                activePointerId = null;
                viewport.classList.remove('is-dragging');

                if (didDrag && Math.abs(dx) > 40 && dy < 120) {
                    suppressNextClick = true;
                    setTimeout(() => { suppressNextClick = false; }, 120);
                    if (dx > 0) render(activeIndex + 1);
                    else render(activeIndex - 1);
                }
            }

            viewport.addEventListener('pointerdown', onPointerDown, { passive: true });
            window.addEventListener('pointermove', onPointerMove, { passive: true });
            window.addEventListener('pointerup', onPointerEnd, { passive: true });
            window.addEventListener('pointercancel', onPointerEnd, { passive: true });

            // Also support horizontal wheel / trackpad swipe smoothly (throttled)
            let wheelLocked = false;
            viewport.addEventListener('wheel', (e) => {
                if (Math.abs(e.deltaX) > 22 && Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
                    e.preventDefault();
                    if (wheelLocked) return;
                    wheelLocked = true;
                    if (e.deltaX > 0) render(activeIndex + 1);
                    else render(activeIndex - 1);
                    setTimeout(() => { wheelLocked = false; }, 520);
                }
            }, { passive: false });
        }

        // Scroll-entrance fan-out reveal (plays cleanly when reels are actually centered in view)
        let hasRevealed = prefersReducedMotion;
        let enteringTimer = null;
        if (!prefersReducedMotion) {
            stage.classList.add('is-armed');
        } else {
            stage.classList.add('is-revealed');
        }

        function triggerEntranceReveal(forceReplay = false) {
            if (prefersReducedMotion || !isContainerOpen()) return;
            if (hasRevealed && !forceReplay) return;
            hasRevealed = true;
            if (enteringTimer) clearTimeout(enteringTimer);
            stage.classList.remove('is-armed', 'is-entering');
            void stage.offsetWidth;
            stage.classList.add('is-revealed', 'is-entering');
            enteringTimer = setTimeout(() => {
                stage.classList.remove('is-entering');
            }, 1900);
        }

        // Wait until ~45% of the stage is genuinely in view so the fan-out never finishes off-screen
        if ('IntersectionObserver' in window) {
            const stageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    isStageVisible = entry.isIntersecting;
                    if (entry.isIntersecting && entry.intersectionRatio >= 0.35 && isContainerOpen()) {
                        triggerEntranceReveal(false);
                    } else if (!entry.isIntersecting && entry.intersectionRatio === 0 && !isVideoPlaying) {
                        // Re-arm when scrolled completely out of view so it fans out again on return
                        hasRevealed = false;
                        stage.classList.remove('is-entering');
                        stage.classList.add('is-armed');
                    }
                    updateAutoState();
                });
            }, { threshold: [0, 0.35] });
            stageObserver.observe(stage);
        } else {
            isStageVisible = true;
            triggerEntranceReveal(false);
        }

        // Re-check auto state & entrance reveal when parent accordions expand/collapse
        [parentAccordion, industryAccordion].forEach(acc => {
            if (!acc) return;
            const header = acc.querySelector('.campaign-accordion-header, .industry-accordion-header');
            if (header) {
                header.addEventListener('click', () => {
                    setTimeout(() => {
                        if (isContainerOpen()) {
                            const rect = stage.getBoundingClientRect();
                            const vh = window.innerHeight || document.documentElement.clientHeight;
                            if (rect.top < vh && rect.bottom > 0) {
                                isStageVisible = true;
                                triggerEntranceReveal();
                            }
                        }
                        updateAutoState();
                        if (isContainerOpen() && isStageVisible && !isVideoPlaying) {
                            restartDotProgress();
                        }
                    }, 90);
                });
            }
        });

        // Expose refresh hook so clicking the Reels pill replays the fan-out spread cleanly
        window.refreshElyumnStandalone = () => {
            isStageVisible = true;
            hasRevealed = false;
            triggerEntranceReveal(true);
            updateAutoState();
            if (!isVideoPlaying) restartDotProgress();
        };

        // Hook for #projectCaseModal so the 3D reel carousel fans in & runs immediately inside the popup
        window.refreshElyumnReelModal = () => {
            if (!stage.closest('#projectCaseModal.is-open')) return;
            isStageVisible = true;
            hasRevealed = false;
            triggerEntranceReveal();
            updateAutoState();
            if (!isVideoPlaying) restartDotProgress();
        };

        // Initial placement (keep initial ambient poster matching index 0 without double fade)
        render(0, { force: false });
        updateAutoState();
    }

    initElyumnReelCarousel();
        initThankYouFlicker();

});


    // Reusable flicker trigger for Thank You section on scroll
    function initThankYouFlicker() {
        const thankYou = document.getElementById('thank-you');
        if (!thankYou) return;

        let hasFlickered = false;
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !hasFlickered) {
                    hasFlickered = true;
                    const animations = ['neon-startup-1', 'neon-startup-2', 'neon-startup-3', 'neon-startup-4'];
                    const targets = thankYou.querySelectorAll('.hero-title');
                    targets.forEach(el => {
                        const randomAnim = animations[Math.floor(Math.random() * animations.length)];
                        const duration = (0.6 + Math.random() * 0.4).toFixed(2) + 's';
                        const delay = (Math.random() * 0.1).toFixed(2) + 's';
                        el.style.animationName = randomAnim;
                        el.style.animationDuration = duration;
                        el.style.animationDelay = delay;
                        el.style.animationTimingFunction = 'linear';
                        el.style.animationFillMode = 'forwards';

                        el.addEventListener('animationend', () => {
                            el.classList.remove('startup-flicker');
                            el.style.animationName = '';
                            el.style.animationDuration = '';
                            el.style.animationDelay = '';
                            el.style.animationTimingFunction = '';
                            el.style.animationFillMode = '';
                            el.style.opacity = '1';
                        }, { once: true });
                    });

                    // Safety timeout: ensure thank-you flicker elements are visible even if animationend fails
                    setTimeout(() => {
                        targets.forEach(el => {
                            el.classList.remove('startup-flicker');
                            el.style.opacity = '1';
                        });
                    }, 1500);

                    const portrait = thankYou.querySelector('.hero-portrait');
                    if (portrait) {
                        portrait.classList.add('flicker-active');
                        portrait.addEventListener('animationend', () => {
                            portrait.classList.remove('flicker-active');
                        }, { once: true });
                    }
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        observer.observe(thankYou);
    }
