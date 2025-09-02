/**
 * Global Consalt Website JavaScript
 * Handles smooth scrolling, navigation, counter animation, modal functionality, and accessibility
 */

(function() {
    'use strict';

    // Constants
    const CONSTANTS = {
        PHONE_1: '+998880336866',
        PHONE_2: '+998781136116',
        CLIENTS_SERVED: 1273,
        ANIMATION_DURATION: 2000,
        SCROLL_THRESHOLD: 100,
        MOBILE_BREAKPOINT: 768
    };

    // State management
    const state = {
        lastScrollY: window.scrollY,
        isModalOpen: false,
        isTooltipOpen: false,
        countersAnimated: false,
        reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        currentLanguage: localStorage.getItem('selectedLanguage') || 'ru',
        currentTheme: localStorage.getItem('selectedTheme') || 'default'
    };

    // Translations object
    const translations = {
        ru: {
            // Page meta
            page_title: 'Global Consalt - Поступление в корейские университеты',
            page_description: 'Global Consalt - образовательный консалтинг для поступления в престижные университеты Южной Кореи. Помощь студентам в достижении их академических целей в Корее.',
            og_title: 'Global Consalt - Поступление в корейские университеты',
            og_description: 'Образовательный консалтинг для поступления в престижные университеты Южной Кореи. Помощь студентам в достижении их академических целей.',
            twitter_title: 'Global Consalt - Поступление в корейские университеты',
            twitter_description: 'Образовательный консалтинг для поступления в университеты Южной Кореи.',
            
            // Navigation
            nav_about: 'О нас',
            nav_services: 'Услуги',
            nav_team: 'Команда',
            nav_clients: 'Клиенты',
            nav_contacts: 'Контакты',
            nav_menu_open: 'Открыть меню',
            nav_menu_close: 'Закрыть меню',
            
            // Hero section
            hero_title: '🇰🇷 Поступление в корейские университеты',
            hero_subtitle: 'Мы помогаем студентам поступать в престижные университеты Южной Кореи и достигать своих академических целей через профессиональный образовательный консалтинг.',
            hero_telegram: 'Связаться в Telegram',
            hero_call: 'Позвонить',
            
            // About section
            about_title: 'О нас',
            about_text: 'Global Consalt — это команда опытных экспертов в области образовательного консалтинга по Южной Корее. Мы специализируемся на помощи студентам в поступлении в такие университеты как Seoul National University, Yonsei, Korea University, подготовке документов и сопровождении на всех этапах обучения.',
            feature_expertise: 'Экспертность',
            feature_expertise_text: 'Многолетний опыт в образовательной сфере',
            feature_reliability: 'Надёжность',
            feature_reliability_text: 'Проверенные стратегии поступления',
            feature_results: 'Результативность',
            feature_results_text: 'Успешное поступление в короткие сроки',
            feature_individual: 'Индивидуальный подход',
            feature_individual_text: 'Подбор вуза под ваши цели',
            
            // Services section
            services_title: 'Услуги',
            service_preparation: 'Подготовка к экзаменам',
            service_preparation_desc: 'Комплексная подготовка к TOPIK, IELTS, а также к внутренним экзаменам корейских университетов.',
            service_selection: 'Выбор университета в Корее',
            service_selection_desc: 'Подбор оптимального корейского университета с учётом ваших академических целей, бюджета и личных предпочтений.',
            service_documents: 'Оформление документов',
            service_documents_desc: 'Полное сопровождение при подготовке и подаче всех необходимых документов для поступления в корейские университеты.',
            service_visa: 'Визовая поддержка',
            service_visa_desc: 'Помощь в оформлении студенческой визы в Южную Корею и подготовка к собеседованию в консульстве.',
            service_support: 'Поддержка студентов',
            service_support_desc: 'Консультации и поддержка студентов в процессе обучения в Корее, включая адаптацию, культурное погружение и решение академических вопросов.',
            
            // Team section
            team_title: 'Наша команда',
            team_subtitle: 'Профессионалы с опытом работы в Корее',
            team_description: 'Наша команда состоит из опытных консультантов, которые лично жили и учились в Южной Корее. Мы глубоко понимаем корейскую культуру, образовательную систему и все нюансы поступления в корейские университеты.',
            team_image_alt: 'Команда Global Consalt',
            achievement_students: 'Успешных студентов',
            achievement_universities: 'Партнерских университетов',
            achievement_experience: 'Лет опыта в Корее',
            
            // Stats section
            stats_title: 'Нам доверяют',
            stat_clients: 'Клиентов обслужено',
            stat_experience: 'Лет опыта',
            stat_projects: 'Проектов в год',
            stat_success: '% успешных поступлений',
            
            // Contacts section
            contacts_title: 'Контакты',
            contact_address: 'Наш адрес',
            address: 'г. Ташкент, ул. Амир Темур, 15',
            contact_phones: 'Телефоны',
            contact_social: 'Социальные сети',
            callback_btn: 'Заказать звонок',
            
            // Footer
            footer_rights: 'Все права защищены',
            footer_privacy: 'Политика конфиденциальности',
            
            // Modal
            modal_title: 'Заказать звонок',
            form_name: 'Имя',
            form_phone: 'Телефон',
            form_comment: 'Комментарий',
            form_submit: 'Отправить',
            form_close: 'Закрыть',
            form_sending: 'Отправляем...',
            form_success: 'Спасибо! Мы свяжемся с вами в ближайшее время.',
            form_error_name: 'Имя должно содержать минимум 2 символа',
            form_error_phone: 'Введите корректный номер телефона',
            
            // Phone tooltip
            phone_tooltip_title: 'Выберите номер:',
            phone_main: 'Основной',
            phone_secondary: 'Дополнительный',
            
            // Map
            map_title: 'Местоположение офиса Global Consalt на карте'
        },
        
        en: {
            // Page meta
            page_title: 'Global Consalt - Admission to Korean Universities',
            page_description: 'Global Consalt - educational consulting for admission to prestigious universities in South Korea. Helping students achieve their academic goals in Korea.',
            og_title: 'Global Consalt - Admission to Korean Universities',
            og_description: 'Educational consulting for admission to prestigious universities in South Korea. Helping students achieve their academic goals.',
            twitter_title: 'Global Consalt - Admission to Korean Universities',
            twitter_description: 'Educational consulting for admission to universities in South Korea.',
            
            // Navigation
            nav_about: 'About',
            nav_services: 'Services',
            nav_team: 'Team',
            nav_clients: 'Clients',
            nav_contacts: 'Contacts',
            nav_menu_open: 'Open menu',
            nav_menu_close: 'Close menu',
            
            // Hero section
            hero_title: '🇰🇷 Admission to Korean Universities',
            hero_subtitle: 'We help students get into prestigious universities in South Korea and achieve their academic goals through professional educational consulting and cultural adaptation support.',
            hero_telegram: 'Contact via Telegram',
            hero_call: 'Call Us',
            
            // About section
            about_title: 'About Us',
            about_text: 'Global Consalt is a team of experienced experts in educational consulting for South Korea. We specialize in helping students get into top Korean universities like Seoul National University, Yonsei, Korea University, preparing documents, and providing support at all stages of education.',
            feature_expertise: 'Expertise',
            feature_expertise_text: 'Years of experience in education',
            feature_reliability: 'Reliability',
            feature_reliability_text: 'Proven admission strategies',
            feature_results: 'Results',
            feature_results_text: 'Successful admission in short time',
            feature_individual: 'Individual Approach',
            feature_individual_text: 'University selection for your goals',
            
            // Services section
            services_title: 'Services',
            service_preparation: 'Exam Preparation',
            service_preparation_desc: 'Comprehensive preparation for TOPIK, IELTS, and internal exams of Korean universities for successful admission to South Korean institutions.',
            service_selection: 'Korean University Selection',
            service_selection_desc: 'Selection of the optimal Korean university taking into account your academic goals, budget, and personal preferences.',
            service_documents: 'Document Processing',
            service_documents_desc: 'Full support in preparing and submitting all necessary documents for admission to Korean universities.',
            service_visa: 'Visa Support',
            service_visa_desc: 'Assistance in obtaining a student visa to South Korea and preparation for an interview at the Korean consulate.',
            service_support: 'Student Support',
            service_support_desc: 'Consultations and support for students during their studies in Korea, including adaptation, cultural immersion, and solving academic issues.',
            
            // Team section
            team_title: 'Our Team',
            team_subtitle: 'Professionals with Experience Working in Korea',
            team_description: 'Our team consists of experienced consultants who have personally lived and studied in South Korea. We deeply understand Korean culture, the educational system, and all the nuances of admission to Korean universities.',
            team_image_alt: 'Global Consalt Team',
            achievement_students: 'Successful Students',
            achievement_universities: 'Partner Universities',
            achievement_experience: 'Years of Experience in Korea',
            
            // Stats section
            stats_title: 'They Trust Us',
            stat_clients: 'Clients Served',
            stat_experience: 'Years of Experience',
            stat_projects: 'Projects per Year',
            stat_success: 'Successful Admissions',
            
            // Contacts section
            contacts_title: 'Contacts',
            contact_address: 'Our Address',
            address: 'Tashkent, Amir Temur Street, 15',
            contact_phones: 'Phones',
            contact_social: 'Social Media',
            callback_btn: 'Request a Call',
            
            // Footer
            footer_rights: 'All rights reserved',
            footer_privacy: 'Privacy Policy',
            
            // Modal
            modal_title: 'Request a Call',
            form_name: 'Name',
            form_phone: 'Phone',
            form_comment: 'Comment',
            form_submit: 'Send',
            form_close: 'Close',
            form_sending: 'Sending...',
            form_success: 'Thank you! We will contact you soon.',
            form_error_name: 'Name must contain at least 2 characters',
            form_error_phone: 'Please enter a valid phone number',
            
            // Phone tooltip
            phone_tooltip_title: 'Choose number:',
            phone_main: 'Main',
            phone_secondary: 'Secondary',
            
            // Map
            map_title: 'Global Consalt office location on the map'
        },
        
        uz: {
            // Page meta
            page_title: 'Global Consalt - Koreya universitetlariga kirish',
            page_description: 'Global Consalt - Janubiy Koreya prestijli universitetlariga kirish uchun ta\'lim konsaltingi. Talabalarning Koreyadagi akademik maqsadlariga erishishiga yordam.',
            og_title: 'Global Consalt - Koreya universitetlariga kirish',
            og_description: 'Janubiy Koreya prestijli universitetlariga kirish uchun ta\'lim konsaltingi. Talabalarning akademik maqsadlariga erishishiga yordam.',
            twitter_title: 'Global Consalt - Koreya universitetlariga kirish',
            twitter_description: 'Janubiy Koreya universitetlariga kirish uchun ta\'lim konsaltingi.',
            
            // Navigation
            nav_about: 'Biz haqimizda',
            nav_services: 'Xizmatlar',
            nav_team: 'Jamoa',
            nav_clients: 'Mijozlar',
            nav_contacts: 'Kontaktlar',
            nav_menu_open: 'Menyuni ochish',
            nav_menu_close: 'Menyuni yopish',
            
            // Hero section
            hero_title: '🇰🇷 Koreya universitetlariga kirish',
            hero_subtitle: 'Biz talabalarga Janubiy Koreyaning prestijli universitetlariga kirish va professional ta\'lim konsaltingi hamda madaniy moslashuv yordami orqali akademik maqsadlariga erishishda yordam beramiz.',
            hero_telegram: 'Telegram orqali bog\'lanish',
            hero_call: 'Qo\'ng\'iroq qiling',
            
            // About section
            about_title: 'Biz haqimizda',
            about_text: 'Global Consalt - Janubiy Koreya bo\'yicha ta\'lim konsaltingi sohasida tajribali mutaxassislar jamoasi. Biz talabalarga Seoul National University, Yonsei, Korea University kabi eng yaxshi koreys universitetlariga kirish, hujjatlarni tayyorlash va ta\'limning barcha bosqichlarida yordam berishga ixtisoslashganmiz.',
            feature_expertise: 'Tajriba',
            feature_expertise_text: 'Ta\'lim sohasida ko\'p yillik tajriba',
            feature_reliability: 'Ishonchlilik',
            feature_reliability_text: 'Isbotlangan qabul strategiyalari',
            feature_results: 'Natijalar',
            feature_results_text: 'Qisqa vaqtda muvaffaqiyatli qabul',
            feature_individual: 'Shaxsiy Yondashuv',
            feature_individual_text: 'Maqsadlaringizga mos universitet tanlash',
            
            // Services section
            services_title: 'Xizmatlar',
            service_preparation: 'Imtihonlarga Tayyorlash',
            service_preparation_desc: 'Koreys universitetlariga muvaffaqiyatli kirish uchun TOPIK, IELTS va koreys universitetlarining ichki imtihonlariga kompleks tayyorgarlik.',
            service_selection: 'Koreys Universiteti Tanlash',
            service_selection_desc: 'Akademik maqsadlaringiz, byudjetingiz va shaxsiy afzalliklaringizni hisobga olgan holda optimal koreys universitetini tanlash.',
            service_documents: 'Hujjatlarni Rasmiylashtirish',
            service_documents_desc: 'Koreys universitetlariga kirish uchun zarur bo\'lgan barcha hujjatlarni tayyorlash va topshirishda to\'liq yordam.',
            service_visa: 'Viza Yordami',
            service_visa_desc: 'Janubiy Koreyaga talaba vizasini rasmiylashtirish va Koreya konsulligida suhbatga tayyorlanishda yordam.',
            service_support: 'Talabalar Yordami',
            service_support_desc: 'Koreyada o\'qish jarayonida talabalarga konsultatsiya va yordam, shu jumladan moslashuv, madaniy sho\'ng\'ish va akademik masalalarni hal qilish.',
            
            // Team section
            team_title: 'Bizning Jamoa',
            team_subtitle: 'Koreyada Ish Tajribasi Bo\'lgan Mutaxassislar',
            team_description: 'Bizning jamoa Janubiy Koreyada shaxsan yashagan va ta\'lim olgan tajribali maslahatchilardan iborat. Biz koreys madaniyati, ta\'lim tizimi va koreys universitetlariga kirish barcha nozik tomonlarini chuqur tushunamiz.',
            team_image_alt: 'Global Consalt Jamoasi',
            achievement_students: 'Muvaffaqiyatli Talabalar',
            achievement_universities: 'Hamkor Universitetlar',
            achievement_experience: 'Koreyada Ish Tajribasi',
            
            // Stats section
            stats_title: 'Bizga Ishonishadi',
            stat_clients: 'Xizmat ko\'rsatilgan mijozlar',
            stat_experience: 'Yillik tajriba',
            stat_projects: 'Yiliga loyihalar',
            stat_success: 'Muvaffaqiyatli qabullar',
            
            // Contacts section
            contacts_title: 'Kontaktlar',
            contact_address: 'Bizning manzil',
            address: 'Toshkent sh., Amir Temur ko\'chasi, 15',
            contact_phones: 'Telefonlar',
            contact_social: 'Ijtimoiy tarmoqlar',
            callback_btn: 'Qo\'ng\'iroq buyurtma qiling',
            
            // Footer
            footer_rights: 'Barcha huquqlar himoyalangan',
            footer_privacy: 'Maxfiylik siyosati',
            
            // Modal
            modal_title: 'Qo\'ng\'iroq buyurtma qiling',
            form_name: 'Ism',
            form_phone: 'Telefon',
            form_comment: 'Izoh',
            form_submit: 'Yuborish',
            form_close: 'Yopish',
            form_sending: 'Yuborilmoqda...',
            form_success: 'Rahmat! Biz tez orada siz bilan bog\'lanamiz.',
            form_error_name: 'Ism kamida 2 ta belgidan iborat bo\'lishi kerak',
            form_error_phone: 'To\'g\'ri telefon raqamini kiriting',
            
            // Phone tooltip
            phone_tooltip_title: 'Raqamni tanlang:',
            phone_main: 'Asosiy',
            phone_secondary: 'Qo\'shimcha',
            
            // Map
            map_title: 'Xaritada Global Consalt ofisi joylashuvi'
        }
    };

    // DOM elements cache
    const elements = {
        header: null,
        navLinks: null,
        sections: null,
        modal: null,
        modalOverlay: null,
        modalClose: null,
        modalCancel: null,
        callbackForm: null,
        callbackBtn: null,
        phoneTooltip: null,
        statNumbers: null,
        heroButtons: null,
        navToggle: null,
        navMenu: null
    };

    /**
     * Initialize the application
     */
    function init() {
        cacheElements();
        initializeLanguage();
        initializeTheme();
        setupEventListeners();
        setupIntersectionObserver();
        setupScrollHandler();
        setupModalHandlers();
        setupPhoneDropdown();
        setupPhoneTooltip();
        setupFormValidation();
        setupAccessibility();
        setupMobileTouchHandling();
        
        // Mark DOM as loaded
        document.documentElement.setAttribute('data-js-loaded', 'true');
    }

    /**
     * Initialize language settings
     */
    function initializeLanguage() {
        // Set the language selector to current language
        if (elements.languageSelector) {
            elements.languageSelector.value = state.currentLanguage;
        }
        
        // Update page language
        updateLanguage(state.currentLanguage);
    }

    /**
     * Update language for all elements with data-i18n attributes
     */
    function updateLanguage(language) {
        if (!translations[language]) {
            console.warn(`Language '${language}' not found, falling back to Russian`);
            language = 'ru';
        }
        
        state.currentLanguage = language;
        localStorage.setItem('selectedLanguage', language);
        
        // Update document language
        document.documentElement.lang = language;
        
        // Update all elements with data-i18n attributes
        const elementsToTranslate = document.querySelectorAll('[data-i18n]');
        const currentTranslations = translations[language];
        
        elementsToTranslate.forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (currentTranslations[key]) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = currentTranslations[key];
                } else if (element.hasAttribute('title')) {
                    element.title = currentTranslations[key];
                } else if (element.hasAttribute('content')) {
                    element.setAttribute('content', currentTranslations[key]);
                } else {
                    element.textContent = currentTranslations[key];
                }
            }
        });
        
        // Update meta tags
        updateMetaTags(currentTranslations);
        
        // Update phone tooltip
        updatePhoneTooltip();
        
        // Update mobile menu accessibility
        updateMobileMenuAccessibility();
        
        // Update language selector to reflect current language
        if (elements.languageSelector && elements.languageSelector.value !== language) {
            elements.languageSelector.value = language;
        }
    }

    /**
     * Update meta tags for SEO
     */
    function updateMetaTags(translations) {
        // Update title
        document.title = translations.page_title || document.title;
        
        // Update meta description
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription && translations.page_description) {
            metaDescription.setAttribute('content', translations.page_description);
        }
        
        // Update Open Graph tags
        const ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle && translations.og_title) {
            ogTitle.setAttribute('content', translations.og_title);
        }
        
        const ogDescription = document.querySelector('meta[property="og:description"]');
        if (ogDescription && translations.og_description) {
            ogDescription.setAttribute('content', translations.og_description);
        }
        
        // Update Twitter Card tags
        const twitterTitle = document.querySelector('meta[name="twitter:title"]');
        if (twitterTitle && translations.twitter_title) {
            twitterTitle.setAttribute('content', translations.twitter_title);
        }
        
        const twitterDescription = document.querySelector('meta[name="twitter:description"]');
        if (twitterDescription && translations.twitter_description) {
            twitterDescription.setAttribute('content', translations.twitter_description);
        }
    }

    /**
     * Cache DOM elements for better performance
     */
    function cacheElements() {
        elements.header = document.getElementById('header');
        elements.navLinks = document.querySelectorAll('.nav__link');
        elements.sections = document.querySelectorAll('section[id]');
        elements.modal = document.getElementById('callback-modal');
        elements.modalOverlay = elements.modal?.querySelector('.modal__overlay');
        elements.modalClose = document.getElementById('modal-close');
        elements.modalCancel = document.getElementById('modal-cancel');
        elements.callbackForm = document.getElementById('callback-form');
        elements.callbackBtn = document.getElementById('callback-btn');
        elements.phoneTooltip = document.getElementById('phone-tooltip');
        elements.statNumbers = document.querySelectorAll('.stat-item__number');
        elements.heroButtons = document.querySelectorAll('.hero__buttons .btn');
        elements.languageSelector = document.getElementById('language-selector');
        elements.themeToggle = document.getElementById('theme-toggle');
        elements.navToggle = document.getElementById('nav-toggle');
        elements.navMenu = document.getElementById('nav-menu');
    }

    /**
     * Setup all event listeners
     */
    function setupEventListeners() {
        // Language selector
        if (elements.languageSelector) {
            elements.languageSelector.addEventListener('change', (e) => {
                updateLanguage(e.target.value);
            });
        }
        
        // Mobile menu toggle
        if (elements.navToggle) {
            elements.navToggle.addEventListener('click', toggleMobileMenu);
        }
        
        // Smooth scroll for navigation links
        elements.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                handleSmoothScroll.call(link, e);
                // Close mobile menu if open
                if (window.innerWidth <= 768 && elements.navMenu.classList.contains('show')) {
                    toggleMobileMenu();
                }
            });
        });

        // Hero button handlers
        elements.heroButtons.forEach(button => {
            if (button.href && button.href.includes('tel:')) {
                button.addEventListener('click', handlePhoneClick);
            }
        });

        // Window events
        window.addEventListener('resize', debounce(handleResize, 250));
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 768 && 
                elements.navMenu.classList.contains('show') && 
                !elements.navToggle.contains(e.target) && 
                !elements.navMenu.contains(e.target)) {
                toggleMobileMenu();
            }
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', handleKeyboardNavigation);
        
        // Reduced motion preference change
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        mediaQuery.addListener(handleMotionPreferenceChange);
    }

    /**
     * Handle smooth scrolling for navigation links
     */
    function handleSmoothScroll(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const headerHeight = elements.header.offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight;
            
            if (state.reducedMotion) {
                window.scrollTo(0, targetPosition);
            } else {
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    }

    /**
     * Handle phone click events
     */
    function handlePhoneClick(e) {
        // On desktop, show tooltip instead of direct call
        if (window.innerWidth >= CONSTANTS.MOBILE_BREAKPOINT) {
            e.preventDefault();
            showPhoneTooltip(e);
        }
        // On mobile, allow default tel: behavior
    }

    /**
     * Show phone number selection tooltip
     */
    function showPhoneTooltip(e) {
        if (!elements.phoneTooltip) return;

        const rect = e.target.getBoundingClientRect();
        elements.phoneTooltip.style.left = `${rect.left}px`;
        elements.phoneTooltip.style.top = `${rect.bottom + 10}px`;
        elements.phoneTooltip.classList.add('show');
        state.isTooltipOpen = true;

        // Close tooltip when clicking outside
        const closeTooltip = (event) => {
            if (!elements.phoneTooltip.contains(event.target) && !e.target.contains(event.target)) {
                hidePhoneTooltip();
                document.removeEventListener('click', closeTooltip);
            }
        };

        setTimeout(() => {
            document.addEventListener('click', closeTooltip);
        }, 100);
    }

    /**
     * Hide phone tooltip
     */
    function hidePhoneTooltip() {
        if (elements.phoneTooltip) {
            elements.phoneTooltip.classList.remove('show');
            state.isTooltipOpen = false;
        }
    }

    /**
     * Update phone tooltip content based on current language
     */
    function updatePhoneTooltip() {
        if (!elements.phoneTooltip) return;

        const translation = translations[state.currentLanguage];
        const tooltipContent = elements.phoneTooltip.querySelector('.phone-tooltip__content');
        if (tooltipContent && translation) {
            tooltipContent.innerHTML = `
                <h4>${translation.phone_tooltip_title}</h4>
                <a href="tel:${CONSTANTS.PHONE_1}" class="phone-tooltip__link">${formatPhoneNumber(CONSTANTS.PHONE_1)}</a>
                <a href="tel:${CONSTANTS.PHONE_2}" class="phone-tooltip__link">${formatPhoneNumber(CONSTANTS.PHONE_2)}</a>
            `;
        }
    }

    /**
     * Setup phone tooltip functionality
     */
    function setupPhoneTooltip() {
        updatePhoneTooltip();

        // Close tooltip on escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && state.isTooltipOpen) {
                hidePhoneTooltip();
            }
        });
    }

    /**
     * Format phone number for display
     */
    function formatPhoneNumber(phone) {
        // Convert +998901234567 to +998 (90) 123-45-67
        const cleaned = phone.replace(/\D/g, '');
        if (cleaned.length === 12 && cleaned.startsWith('998')) {
            return `+${cleaned.slice(0, 3)} (${cleaned.slice(3, 5)}) ${cleaned.slice(5, 8)}-${cleaned.slice(8, 10)}-${cleaned.slice(10)}`;
        }
        return phone;
    }

    /**
     * Setup scroll-based navigation highlighting and header behavior
     */
    function setupIntersectionObserver() {
        const options = {
            root: null,
            rootMargin: '-20% 0px -70% 0px',
            threshold: 0
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const id = entry.target.getAttribute('id');
                const navLink = document.querySelector(`.nav__link[href="#${id}"]`);
                
                if (entry.isIntersecting) {
                    // Remove active class from all links
                    elements.navLinks.forEach(link => link.classList.remove('active'));
                    // Add active class to current link
                    if (navLink) {
                        navLink.classList.add('active');
                    }
                }
            });
        }, options);

        elements.sections.forEach(section => {
            observer.observe(section);
        });

        // Setup stats counter observer
        setupStatsObserver();
    }

    /**
     * Setup stats counter animation observer
     */
    function setupStatsObserver() {
        const statsSection = document.getElementById('clients');
        if (!statsSection || state.reducedMotion) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !state.countersAnimated) {
                    animateCounters();
                    state.countersAnimated = true;
                }
            });
        }, {
            threshold: 0.5
        });

        observer.observe(statsSection);
    }

    /**
     * Animate statistics counters
     */
    function animateCounters() {
        elements.statNumbers.forEach(element => {
            const target = parseInt(element.getAttribute('data-target'));
            const duration = state.reducedMotion ? 0 : CONSTANTS.ANIMATION_DURATION;
            
            animateNumber(element, 0, target, duration);
        });
    }

    /**
     * Animate a number from start to end
     */
    function animateNumber(element, start, end, duration) {
        if (duration === 0) {
            element.textContent = end;
            return;
        }

        const startTime = performance.now();
        const range = end - start;

        function updateNumber(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function (ease-out cubic)
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(start + range * easeProgress);
            
            element.textContent = current;

            if (progress < 1) {
                requestAnimationFrame(updateNumber);
            } else {
                element.textContent = end;
            }
        }

        requestAnimationFrame(updateNumber);
    }

    /**
     * Setup scroll handler for header behavior
     */
    function setupScrollHandler() {
        let ticking = false;

        function updateScrollState() {
            const currentScrollY = window.scrollY;
            
            if (Math.abs(currentScrollY - state.lastScrollY) > 5) {
                if (currentScrollY > state.lastScrollY && currentScrollY > CONSTANTS.SCROLL_THRESHOLD) {
                    // Scrolling down
                    elements.header.classList.add('scroll-down');
                    elements.header.classList.remove('scroll-up');
                } else {
                    // Scrolling up
                    elements.header.classList.remove('scroll-down');
                    elements.header.classList.add('scroll-up');
                }
                
                state.lastScrollY = currentScrollY;
            }
            
            ticking = false;
        }

        function handleScroll() {
            if (!ticking) {
                requestAnimationFrame(updateScrollState);
                ticking = true;
            }
        }

        window.addEventListener('scroll', handleScroll, { passive: true });
    }

    /**
     * Setup modal functionality
     */
    function setupModalHandlers() {
        if (!elements.modal) return;

        // Open modal
        if (elements.callbackBtn) {
            elements.callbackBtn.addEventListener('click', openModal);
        }

        // Close modal
        if (elements.modalClose) {
            elements.modalClose.addEventListener('click', closeModal);
        }

        if (elements.modalCancel) {
            elements.modalCancel.addEventListener('click', closeModal);
        }

        if (elements.modalOverlay) {
            elements.modalOverlay.addEventListener('click', closeModal);
        }

        // Close modal on escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && state.isModalOpen) {
                closeModal();
            }
        });
    }

    /**
     * Open modal
     */
    function openModal() {
        if (!elements.modal) return;

        elements.modal.classList.add('show');
        state.isModalOpen = true;
        
        // Focus management
        const firstInput = elements.modal.querySelector('input');
        if (firstInput) {
            setTimeout(() => firstInput.focus(), 100);
        }

        // Prevent body scroll
        document.body.style.overflow = 'hidden';
    }

    /**
     * Close modal
     */
    function closeModal() {
        if (!elements.modal) return;

        elements.modal.classList.remove('show');
        state.isModalOpen = false;
        
        // Restore body scroll
        document.body.style.overflow = '';
        
        // Reset form
        if (elements.callbackForm) {
            elements.callbackForm.reset();
            clearFormErrors();
        }

        // Return focus to trigger button
        if (elements.callbackBtn) {
            elements.callbackBtn.focus();
        }
    }

    /**
     * Setup form validation
     */
    function setupFormValidation() {
        if (!elements.callbackForm) return;

        elements.callbackForm.addEventListener('submit', handleFormSubmit);

        // Real-time validation
        const inputs = elements.callbackForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => validateField(input));
            input.addEventListener('input', () => clearFieldError(input));
        });
    }

    /**
     * Handle form submission
     */
    function handleFormSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const data = {
            name: formData.get('name')?.trim(),
            phone: formData.get('phone')?.trim(),
            comment: formData.get('comment')?.trim()
        };

        // Validate form
        const errors = validateForm(data);
        
        if (errors.length > 0) {
            displayFormErrors(errors);
            return;
        }

        // Mock form submission
        submitForm(data);
    }

    /**
     * Validate form data
     */
    function validateForm(data) {
        const errors = [];

        if (!data.name || data.name.length < 2) {
            errors.push({ field: 'name', message: 'Имя должно содержать минимум 2 символа' });
        }

        if (!data.phone || !isValidPhone(data.phone)) {
            errors.push({ field: 'phone', message: 'Введите корректный номер телефона' });
        }

        return errors;
    }

    /**
     * Validate phone number
     */
    function isValidPhone(phone) {
        const phoneRegex = /^[\+]?[0-9\s\(\)\-]{10,}$/;
        return phoneRegex.test(phone);
    }

    /**
     * Validate individual field
     */
    function validateField(field) {
        const value = field.value.trim();
        const name = field.name;
        const translation = translations[state.currentLanguage];
        let isValid = true;
        let message = '';

        switch (name) {
            case 'name':
                if (!value || value.length < 2) {
                    isValid = false;
                    message = translation.form_error_name;
                }
                break;
            case 'phone':
                if (!value || !isValidPhone(value)) {
                    isValid = false;
                    message = translation.form_error_phone;
                }
                break;
        }

        if (!isValid) {
            showFieldError(field, message);
        } else {
            clearFieldError(field);
        }

        return isValid;
    }

    /**
     * Display form errors
     */
    function displayFormErrors(errors) {
        errors.forEach(error => {
            const field = elements.callbackForm.querySelector(`[name="${error.field}"]`);
            if (field) {
                showFieldError(field, error.message);
            }
        });

        // Focus first error field
        if (errors.length > 0) {
            const firstErrorField = elements.callbackForm.querySelector(`[name="${errors[0].field}"]`);
            if (firstErrorField) {
                firstErrorField.focus();
            }
        }
    }

    /**
     * Show field error
     */
    function showFieldError(field, message) {
        clearFieldError(field);
        
        field.classList.add('error');
        field.setAttribute('aria-invalid', 'true');
        
        const errorElement = document.createElement('div');
        errorElement.className = 'form-error';
        errorElement.textContent = message;
        errorElement.setAttribute('role', 'alert');
        
        field.parentNode.appendChild(errorElement);
    }

    /**
     * Clear field error
     */
    function clearFieldError(field) {
        field.classList.remove('error');
        field.removeAttribute('aria-invalid');
        
        const existingError = field.parentNode.querySelector('.form-error');
        if (existingError) {
            existingError.remove();
        }
    }

    /**
     * Clear all form errors
     */
    function clearFormErrors() {
        const errors = elements.callbackForm.querySelectorAll('.form-error');
        errors.forEach(error => error.remove());
        
        const fields = elements.callbackForm.querySelectorAll('.error');
        fields.forEach(field => {
            field.classList.remove('error');
            field.removeAttribute('aria-invalid');
        });
    }

    /**
     * Submit form (mock implementation)
     */
    function submitForm(data) {
        const translation = translations[state.currentLanguage];
        
        // Show loading state
        const submitBtn = elements.callbackForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = translation.form_sending;
        submitBtn.disabled = true;

        // Mock API call
        setTimeout(() => {
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // Show success message
            showSuccessMessage();
            
            // Close modal after delay
            setTimeout(() => {
                closeModal();
            }, 2000);
        }, 1000);
    }

    /**
     * Show success message
     */
    function showSuccessMessage() {
        const translation = translations[state.currentLanguage];
        const successElement = document.createElement('div');
        successElement.className = 'form-success';
        successElement.innerHTML = `
            <div style="
                background: #10B981;
                color: white;
                padding: 1rem;
                border-radius: 0.5rem;
                text-align: center;
                margin: 1rem 0;
            ">
                ${translation.form_success}
            </div>
        `;
        
        const form = elements.callbackForm;
        form.style.display = 'none';
        form.parentNode.appendChild(successElement);
    }

    /**
     * Setup accessibility features
     */
    function setupAccessibility() {
        // Skip to main content link
        const skipLink = document.createElement('a');
        skipLink.href = '#main';
        skipLink.textContent = 'Перейти к основному содержанию';
        skipLink.className = 'sr-only';
        skipLink.style.cssText = `
            position: absolute;
            top: -40px;
            left: 6px;
            background: var(--color-primary);
            color: white;
            padding: 8px;
            text-decoration: none;
            border-radius: 4px;
            z-index: 1000;
            transition: top 0.3s;
        `;
        
        skipLink.addEventListener('focus', () => {
            skipLink.style.top = '6px';
        });
        
        skipLink.addEventListener('blur', () => {
            skipLink.style.top = '-40px';
        });
        
        document.body.insertBefore(skipLink, document.body.firstChild);

        // Announce page changes for screen readers
        const announcer = document.createElement('div');
        announcer.setAttribute('aria-live', 'polite');
        announcer.setAttribute('aria-atomic', 'true');
        announcer.className = 'sr-only';
        document.body.appendChild(announcer);
    }

    /**
     * Setup phone dropdown functionality
     */
    function setupPhoneDropdown() {
        // Hero phone dropdown
        const callButton = document.getElementById('call-button');
        const phoneDropdown = document.getElementById('phone-dropdown');
        
        if (callButton && phoneDropdown) {
            setupSinglePhoneDropdown(callButton, phoneDropdown);
        }
        
        // Contacts phone dropdown
        const contactsCallButton = document.getElementById('contacts-call-button');
        const contactsPhoneDropdown = document.getElementById('contacts-phone-dropdown');
        
        if (contactsCallButton && contactsPhoneDropdown) {
            setupSinglePhoneDropdown(contactsCallButton, contactsPhoneDropdown);
        }
        
        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            const isClickOnDropdown = e.target.closest('.phone-dropdown') || 
                                    e.target.closest('#call-button') || 
                                    e.target.closest('#contacts-call-button');
            
            if (!isClickOnDropdown) {
                closeAllPhoneDropdowns();
            }
        });
        
        // Close dropdown on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const openDropdown = document.querySelector('.phone-dropdown.show');
                if (openDropdown) {
                    closeAllPhoneDropdowns();
                    // Focus the relevant button
                    if (openDropdown.id === 'phone-dropdown') {
                        document.getElementById('call-button')?.focus();
                    } else if (openDropdown.id === 'contacts-phone-dropdown') {
                        document.getElementById('contacts-call-button')?.focus();
                    }
                }
            }
        });
    }
    
    /**
     * Setup individual phone dropdown
     */
    function setupSinglePhoneDropdown(button, dropdown) {
        // Toggle dropdown on button click
        button.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            const isOpen = dropdown.classList.contains('show');
            
            // Close any other open dropdowns first
            closeAllPhoneDropdowns();
            
            if (!isOpen) {
                showSinglePhoneDropdown(button, dropdown);
            }
        });
        
        // Handle focus management for keyboard navigation
        const phoneOptions = dropdown.querySelectorAll('.phone-option');
        phoneOptions.forEach((option, index) => {
            option.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    const nextOption = phoneOptions[index + 1] || phoneOptions[0];
                    nextOption.focus();
                } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    const prevOption = phoneOptions[index - 1] || phoneOptions[phoneOptions.length - 1];
                    prevOption.focus();
                }
            });
        });
    }
    
    /**
     * Show single phone dropdown
     */
    function showSinglePhoneDropdown(button, dropdown) {
        dropdown.classList.add('show');
        button.classList.add('active');
        button.setAttribute('aria-expanded', 'true');
        
        // Focus first phone option
        const firstOption = dropdown.querySelector('.phone-option');
        if (firstOption) {
            setTimeout(() => firstOption.focus(), 100);
        }
    }
    
    /**
     * Close all phone dropdowns
     */
    function closeAllPhoneDropdowns() {
        const allDropdowns = document.querySelectorAll('.phone-dropdown');
        const allButtons = document.querySelectorAll('#call-button, #contacts-call-button');
        
        allDropdowns.forEach(dropdown => {
            dropdown.classList.remove('show');
        });
        
        allButtons.forEach(button => {
            button.classList.remove('active');
            button.setAttribute('aria-expanded', 'false');
        });
    }

    /**
     * Handle keyboard navigation
     */
    function handleKeyboardNavigation(e) {
        // Close mobile menu on escape
        if (e.key === 'Escape') {
            if (elements.navMenu?.classList.contains('show')) {
                toggleMobileMenu();
                elements.navToggle.focus();
                return;
            }
            if (state.isModalOpen) {
                closeModal();
                return;
            }
            if (state.isTooltipOpen) {
                hidePhoneTooltip();
                return;
            }
        }
        
        // Tab trapping in modal
        if (state.isModalOpen && e.key === 'Tab') {
            const focusableElements = elements.modal.querySelectorAll(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];

            if (e.shiftKey) {
                if (document.activeElement === firstElement) {
                    e.preventDefault();
                    lastElement.focus();
                }
            } else {
                if (document.activeElement === lastElement) {
                    e.preventDefault();
                    firstElement.focus();
                }
            }
        }
    }

    /**
     * Update mobile menu accessibility attributes
     */
    function updateMobileMenuAccessibility() {
        if (!elements.navToggle) return;
        
        const translation = translations[state.currentLanguage];
        const isOpen = elements.navMenu?.classList.contains('show');
        
        if (isOpen) {
            elements.navToggle.setAttribute('aria-label', translation.nav_menu_close);
        } else {
            elements.navToggle.setAttribute('aria-label', translation.nav_menu_open);
        }
    }

    /**
     * Toggle mobile menu
     */
    function toggleMobileMenu() {
        if (!elements.navToggle || !elements.navMenu) return;
        
        const isOpen = elements.navMenu.classList.contains('show');
        
        if (isOpen) {
            elements.navMenu.classList.remove('show');
            elements.navToggle.classList.remove('active');
            elements.navToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        } else {
            elements.navMenu.classList.add('show');
            elements.navToggle.classList.add('active');
            elements.navToggle.setAttribute('aria-expanded', 'true');
            // Prevent body scroll on mobile when menu is open
            if (window.innerWidth <= 768) {
                document.body.style.overflow = 'hidden';
            }
        }
        
        // Update accessibility attributes
        updateMobileMenuAccessibility();
    }

    /**
     * Handle window resize
     */
    function handleResize() {
        // Hide tooltip on resize
        if (state.isTooltipOpen) {
            hidePhoneTooltip();
        }
        
        // Close mobile menu on resize to desktop
        if (window.innerWidth > 768 && elements.navMenu?.classList.contains('show')) {
            toggleMobileMenu();
        }
        
        // Update mobile detection
        if (window.innerWidth < CONSTANTS.MOBILE_BREAKPOINT) {
            hidePhoneTooltip();
        }
    }

    /**
     * Handle motion preference changes
     */
    function handleMotionPreferenceChange(e) {
        state.reducedMotion = e.matches;
    }

    /**
     * Utility: Throttle function calls
     */
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    /**
     * Utility: Debounce function calls
     */
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Add additional CSS for form validation
    const style = document.createElement('style');
    style.textContent = `
        .form-input.error,
        .form-textarea.error {
            border-color: #EF4444;
            background-color: rgba(239, 68, 68, 0.05);
        }
        
        .form-error {
            color: #EF4444;
            font-size: 0.875rem;
            margin-top: 0.25rem;
            display: flex;
            align-items: center;
            gap: 0.25rem;
        }
        
        .form-error::before {
            content: "⚠";
        }
        
        @media (prefers-color-scheme: dark) {
            .form-input.error,
            .form-textarea.error {
                background-color: rgba(239, 68, 68, 0.1);
            }
        }
    `;
    document.head.appendChild(style);

    /**
     * Initialize theme settings
     */
    function initializeTheme() {
        // Add theme toggle to elements cache
        elements.themeToggle = document.getElementById('theme-toggle');
        
        // Apply saved theme
        if (state.currentTheme === 'bright') {
            document.documentElement.setAttribute('data-theme', 'bright');
        }
        
        // Setup theme toggle event listener
        if (elements.themeToggle) {
            elements.themeToggle.addEventListener('click', toggleTheme);
        }
    }

    /**
     * Toggle between themes
     */
    function toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'bright' ? 'default' : 'bright';
        
        if (newTheme === 'bright') {
            document.documentElement.setAttribute('data-theme', 'bright');
        } else {
            document.documentElement.removeAttribute('data-theme');
        }
        
        state.currentTheme = newTheme;
        localStorage.setItem('selectedTheme', newTheme);
        
        // Add animation feedback
        if (elements.themeToggle && !state.reducedMotion) {
            elements.themeToggle.style.transform = 'scale(0.9)';
            setTimeout(() => {
                elements.themeToggle.style.transform = '';
            }, 150);
        }
    }

    /**
     * Enhanced mobile touch handling
     */
    function setupMobileTouchHandling() {
        // Improve touch targets on mobile
        if ('ontouchstart' in window) {
            document.body.classList.add('touch-device');
            
            // Add touch-specific styles
            const touchStyle = document.createElement('style');
            touchStyle.textContent = `
                .touch-device .btn,
                .touch-device .contact-link,
                .touch-device .nav__link,
                .touch-device .theme-toggle,
                .touch-device .language-selector {
                    min-height: 44px;
                    min-width: 44px;
                }
                
                .touch-device .service-card:active,
                .touch-device .feature:active {
                    transform: scale(0.98);
                }
            `;
            document.head.appendChild(touchStyle);
        }
    }



})();