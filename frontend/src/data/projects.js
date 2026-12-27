const localized = (uk, en, pl, de, fr) => ({
  uk,
  en,
  pl,
  de,
  fr
});

export const projects = [
  {
    id: 1,
    title: 'culinary-school.mhp.com.ua',
    year: 2025,

    category: localized(
        'Вебсайт',
        'Website',
        'Strona internetowa',
        'Website',
        'Site web'
    ),

    description: localized(
        'Сайт кулінарної школи з сучасною структурою та анімаціями.',
        'A culinary school website with a modern structure and animations.',
        'Strona szkoły kulinarnej z nowoczesną strukturą i animacjami.',
        'Eine Website einer Kochschule mit moderner Struktur und Animationen.',
        'Site web d’une école de cuisine avec une structure moderne et des animations.'
    ),

    seo: {
      title: localized(
          'Сайт кулінарної школи MHP — портфоліо веброзробника',
          'MHP Culinary School Website — Web Developer Portfolio',
          'Strona szkoły kulinarnej MHP — portfolio web developera',
          'Website der MHP-Kochschule — Webentwickler-Portfolio',
          'Site de l’école culinaire MHP — portfolio développeur web'
      ),
      description: localized(
          'Розробка сайту кулінарної школи MHP із сучасною структурою, адаптивним дизайном та анімаціями.',
          'Development of the MHP Culinary School website with a modern structure, responsive design and animations.',
          'Realizacja strony szkoły kulinarnej MHP z nowoczesną strukturą, responsywnym designem i animacjami.',
          'Entwicklung der Website der MHP-Kochschule mit moderner Struktur, responsivem Design und Animationen.',
          'Développement du site de l’école culinaire MHP avec une structure moderne, un design adaptatif et des animations.'
      )
    },

    technologies: ['SCSS', 'JavaScript', 'HTML', 'Animation', 'NPM modules'],
    image: 'culinary-school.mhp.com.ua.webp',
    url: 'https://culinary-school.mhp.com.ua/'
  },

  {
    id: 2,
    title: 'foodservice.mhp.ua',
    year: 2025,

    category: localized(
        'Вебсайт',
        'Website',
        'Strona internetowa',
        'Website',
        'Site web'
    ),

    description: localized(
        'Корпоративний сайт у сфері харчового обслуговування з сучасною структурою та анімаціями.',
        'A corporate website in the food service industry with a modern structure and animations.',
        'Strona korporacyjna z branży gastronomicznej z nowoczesną strukturą i animacjami.',
        'Eine Unternehmenswebsite aus dem Bereich Foodservice mit moderner Struktur und Animationen.',
        'Site web d’entreprise dans le secteur de la restauration, avec une structure moderne et des animations.'
    ),

    seo: {
      title: localized(
          'Foodservice MHP — корпоративний вебсайт',
          'Foodservice MHP — Corporate Website',
          'Foodservice MHP — strona korporacyjna',
          'Foodservice MHP — Unternehmenswebsite',
          'Foodservice MHP — site web institutionnel'
      ),
      description: localized(
          'Розробка корпоративного сайту Foodservice MHP у сфері харчового обслуговування з адаптивним інтерфейсом. Допрацювання сторінок.',
          'Development of the Foodservice MHP corporate website in the food service industry with a responsive interface. Page improvements.',
          'Realizacja strony korporacyjnej Foodservice MHP z branży gastronomicznej z responsywnym interfejsem. Udoskonalanie podstron.',
          'Entwicklung der Foodservice-MHP-Unternehmenswebsite mit responsiver Benutzeroberfläche. Überarbeitung der Seiten.',
          'Développement du site institutionnel Foodservice MHP dans le secteur de la restauration avec une interface adaptative. Amélioration des pages.'
      )
    },

    technologies: ['SCSS', 'JavaScript', 'HTML', 'Animation', 'NPM modules'],
    image: 'foodservice.mhp.ua.webp',
    url: 'https://foodservice.mhp.ua/'
  },

  {
    id: 3,
    title: 'life.mhp4u.com.ua robota-v-mhp',
    year: 2026,

    category: localized(
        'Вебсайт',
        'Website',
        'Strona internetowa',
        'Website',
        'Site web'
    ),

    description: localized(
        'Сайт із вакансіями та інформацією про працевлаштування в компанії МХП.',
        'A website featuring job vacancies and employment information at MHP.',
        'Strona z ofertami pracy i informacjami o zatrudnieniu w firmie MHP.',
        'Eine Website mit Stellenangeboten und Informationen zu Karrieremöglichkeiten bei MHP.',
        'Site web présentant les offres d’emploi et les informations sur les possibilités de recrutement chez MHP.'
    ),

    seo: {
      title: localized(
          'Робота в MHP — сайт вакансій та кар’єрних можливостей',
          'Jobs at MHP — Careers and Vacancies Website',
          'Praca w MHP — strona ofert pracy i kariery',
          'Jobs bei MHP — Karriere- und Stellenwebsite',
          'Emplois chez MHP — site des offres et opportunités de carrière'
      ),
      description: localized(
          'Розробка сайту вакансій MHP з інформацією про працевлаштування та кар’єрні можливості.',
          'Development of the MHP jobs website featuring employment information and career opportunities.',
          'Realizacja strony z ofertami pracy w MHP oraz informacjami o możliwościach rozwoju kariery.',
          'Entwicklung der MHP-Karriereseite mit Informationen zu Stellenangeboten und beruflichen Möglichkeiten.',
          'Développement du site emploi de MHP présentant les offres et les possibilités de carrière.'
      )
    },

    technologies: ['SCSS', 'JavaScript', 'HTML', 'Animation', 'NPM modules'],
    image: 'life.mhp4u.com.ua-robota-v-mhp.webp',
    url: 'https://life.mhp4u.com.ua/robota-v-mhp/'
  },

  {
    id: 4,
    title: 'life.mhp4u.com.ua young-gen',
    year: 2026,

    category: localized(
        'Вебсайт',
        'Website',
        'Strona internetowa',
        'Website',
        'Site web'
    ),

    description: localized(
        'Сайт молодіжної програми з інформацією про можливості для молодих фахівців.',
        'A youth program website presenting opportunities for young professionals.',
        'Strona programu młodzieżowego przedstawiająca możliwości dla młodych specjalistów.',
        'Eine Website eines Nachwuchsprogramms mit Informationen zu Möglichkeiten für junge Fachkräfte.',
        'Site web d’un programme destiné aux jeunes, présentant des opportunités pour les jeunes professionnels.'
    ),

    seo: {
      title: localized(
          'Young Generation MHP — сайт молодіжної програми',
          'Young Generation MHP — Youth Program Website',
          'Young Generation MHP — strona programu dla młodych',
          'Young Generation MHP — Website des Nachwuchsprogramms',
          'Young Generation MHP — site du programme pour les jeunes'
      ),
      description: localized(
          'Розробка сайту молодіжної програми MHP з інформацією про можливості для молодих фахівців.',
          'Development of the MHP youth program website presenting opportunities for young professionals.',
          'Realizacja strony programu MHP prezentującej możliwości dla młodych specjalistów.',
          'Entwicklung der Website des MHP-Nachwuchsprogramms mit Möglichkeiten für junge Fachkräfte.',
          'Développement du site du programme jeunesse MHP présentant des opportunités pour les jeunes professionnels.'
      )
    },

    technologies: ['SCSS', 'JavaScript', 'HTML', 'Animation', 'NPM modules'],
    image: 'life.mhp4u.com.ua-young-gen.webp',
    url: 'https://life.mhp4u.com.ua/young-gen/'
  },

  {
    id: 5,
    title: 'mhpgromadi.org.ua',
    year: 2026,

    category: localized(
        'Вебсайт',
        'Website',
        'Strona internetowa',
        'Website',
        'Site web'
    ),

    description: localized(
        'Сайт проєкту МХП-Громаді з інформацією про соціальні ініціативи та підтримку громад.',
        'An MHP-Gromadi website featuring information about social initiatives and community support.',
        'Strona projektu MHP-Gromadi z informacjami o inicjatywach społecznych i wsparciu społeczności lokalnych.',
        'Eine Website des Projekts MHP-Gromadi mit Informationen zu sozialen Initiativen und zur Unterstützung lokaler Gemeinschaften.',
        'Site web du projet MHP-Gromadi présentant des informations sur les initiatives sociales et le soutien aux communautés locales.'
    ),

    seo: {
      title: localized(
          'МХП-Громаді — сайт соціальних ініціатив та підтримки громад',
          'MHP-Gromadi — Community Support Website',
          'MHP-Gromadi — strona inicjatyw społecznych i wsparcia społeczności',
          'MHP-Gromadi — Website für soziale Initiativen und Gemeinschaftsförderung',
          'MHP-Gromadi — site des initiatives sociales et du soutien aux communautés'
      ),
      description: localized(
          'Розробка сайту МХП-Громаді про соціальні ініціативи, розвиток і підтримку місцевих громад.',
          'Development of the MHP-Gromadi website about social initiatives, development and support for local communities.',
          'Realizacja strony MHP-Gromadi poświęconej inicjatywom społecznym, rozwojowi i wsparciu lokalnych społeczności.',
          'Entwicklung der MHP-Gromadi-Website zu sozialen Initiativen, Entwicklung und Unterstützung lokaler Gemeinschaften.',
          'Développement du site MHP-Gromadi consacré aux initiatives sociales, au développement et au soutien des communautés locales.'
      )
    },

    technologies: ['SCSS', 'JavaScript', 'HTML', 'Animation', 'NPM modules'],
    image: 'mhpgromadi.org.ua.webp',
    url: 'https://mhpgromadi.org.ua/'
  },

  {
    id: 6,
    title: 'Resume',
    year: 2020,

    category: localized(
        'Вебсайт',
        'Website',
        'Strona internetowa',
        'Website',
        'Site web'
    ),

    description: localized(
        'Персональний сайт-резюме для презентації професійного досвіду, навичок та виконаних проєктів.',
        'A personal resume website showcasing professional experience, skills and completed projects.',
        'Osobista strona CV prezentująca doświadczenie zawodowe, umiejętności i zrealizowane projekty.',
        'Eine persönliche Lebenslauf-Website zur Präsentation von Berufserfahrung, Fähigkeiten und abgeschlossenen Projekten.',
        'Site personnel de présentation du CV, mettant en valeur l’expérience professionnelle, les compétences et les projets réalisés.'
    ),

    seo: {
      title: localized(
          'Персональний сайт-резюме — портфоліо веброзробника',
          'Personal Resume Website — Web Developer Portfolio',
          'Osobista strona CV — portfolio web developera',
          'Persönliche Lebenslauf-Website — Webentwickler-Portfolio',
          'Site CV personnel — portfolio développeur web'
      ),
      description: localized(
          'Розробка персонального сайту-резюме для презентації професійного досвіду, навичок та виконаних проєктів.',
          'Development of a personal resume website showcasing professional experience, skills and completed projects.',
          'Realizacja osobistej strony CV prezentującej doświadczenie zawodowe, umiejętności i wykonane projekty.',
          'Entwicklung einer persönlichen Lebenslauf-Website zur Präsentation von Berufserfahrung, Fähigkeiten und Projekten.',
          'Développement d’un site CV personnel présentant l’expérience professionnelle, les compétences et les projets réalisés.'
      )
    },

    technologies: ['SCSS', 'ReactJs', 'Animation', 'NPM modules'],
    image: 'resume.webp',
    url: 'https://seryogagithub.github.io/#/'
  },

  {
    id: 7,
    title: 'resume-2.0',
    year: 2026,

    category: localized(
        'Вебзастосунок',
        'Web Application',
        'Aplikacja internetowa',
        'Webanwendung',
        'Application web'
    ),

    description: localized(
        'Персональний вебзастосунок-портфоліо з багатомовним інтерфейсом, інформацією про навички, досвід і реалізовані проєкти. Для SEO-оптимізації використано модуль Single Page SSG, що також сприяє покращенню показників PageSpeed Insights. Портфоліо слугує як резюме, так і візуальним прикладом моїх робіт.',
        'A personal portfolio web application with a multilingual interface featuring information about skills, experience and completed projects. The Single Page SSG module is used for SEO optimization and to improve PageSpeed Insights scores. The portfolio serves both as a résumé and as a visual showcase of my work.',
        'Osobista aplikacja internetowa typu portfolio z wielojęzycznym interfejsem, zawierająca informacje o umiejętnościach, doświadczeniu i zrealizowanych projektach. Do optymalizacji SEO wykorzystano moduł Single Page SSG, który pomaga również poprawić wyniki PageSpeed Insights. Portfolio pełni zarówno funkcję CV, jak i wizualnej prezentacji moich prac.',
        'Eine persönliche Portfolio-Webanwendung mit mehrsprachiger Benutzeroberfläche und Informationen zu Fähigkeiten, Berufserfahrung und umgesetzten Projekten. Zur SEO-Optimierung wird das Modul Single Page SSG eingesetzt, das auch zur Verbesserung der PageSpeed-Insights-Werte beiträgt. Das Portfolio dient sowohl als Lebenslauf als auch als visuelle Präsentation meiner Arbeit.',
        'Une application web de portfolio personnelle avec une interface multilingue présentant mes compétences, mon expérience et mes projets réalisés. Le module Single Page SSG est utilisé pour l’optimisation SEO et contribue également à améliorer les scores PageSpeed Insights. Le portfolio sert à la fois de CV et de vitrine visuelle de mes réalisations.'
    ),

    seo: {
      title: localized(
          'Resume 2.0 — багатомовне вебпортфоліо на Vue.js',
          'Resume 2.0 — Multilingual Vue.js Portfolio',
          'Resume 2.0 — wielojęzyczne portfolio Vue.js',
          'Resume 2.0 — mehrsprachiges Vue.js-Portfolio',
          'Resume 2.0 — portfolio multilingue Vue.js'
      ),
      description: localized(
          'Розробка персонального вебпортфоліо на Vue.js із багатомовним інтерфейсом, інформацією про навички, досвід та проєкти.',
          'Development of a personal Vue.js portfolio with a multilingual interface, skills, experience and project information.',
          'Realizacja osobistego portfolio Vue.js z wielojęzycznym interfejsem oraz informacjami o umiejętnościach, doświadczeniu i projektach.',
          'Entwicklung eines persönlichen Vue.js-Portfolios mit mehrsprachiger Benutzeroberfläche sowie Informationen zu Fähigkeiten, Erfahrung und Projekten.',
          'Développement d’un portfolio personnel Vue.js avec une interface multilingue et des informations sur les compétences, l’expérience et les projets.'
      )
    },

    technologies: ['SCSS', 'VueJs', 'Animation', 'NPM modules'],
    image: 'resume-2.0.webp',
    url: 'https://seryogagithub.github.io/resume-2.0/'
  },

  {
    id: 8,
    title: 'ryaba.ua',
    year: 2024,

    category: localized(
        'Вебсайт',
        'Website',
        'Strona internetowa',
        'Website',
        'Site web'
    ),

    description: localized(
        'Корпоративний вебсайт бренду «Ряба» з сучасною структурою та адаптивним інтерфейсом. Сторінка якості.',
        'A corporate website for the Ryaba brand featuring a modern structure and responsive interface. Quality page.',
        'Strona korporacyjna marki Ryaba z nowoczesną strukturą i responsywnym interfejsem. Strona jakości.',
        'Eine Unternehmenswebsite der Marke Ryaba mit moderner Struktur und responsiver Benutzeroberfläche. Qualitätsseite.',
        'Site web institutionnel de la marque Ryaba, avec une structure moderne et une interface adaptative. Page qualité.'
    ),

    seo: {
      title: localized(
          'Ряба — корпоративний сайт бренду',
          'Ryaba — Corporate Brand Website',
          'Ryaba — strona korporacyjna marki',
          'Ryaba — Unternehmenswebsite der Marke',
          'Ryaba — site institutionnel de la marque'
      ),
      description: localized(
          'Корпоративний вебсайт бренду «Ряба» з сучасною структурою та адаптивним інтерфейсом. Сторінка якості.',
          'A corporate website for the Ryaba brand featuring a modern structure and responsive interface. Quality page.',
          'Strona korporacyjna marki Ryaba z nowoczesną strukturą i responsywnym interfejsem. Strona jakości.',
          'Eine Unternehmenswebsite der Marke Ryaba mit moderner Struktur und responsiver Benutzeroberfläche. Qualitätsseite.',
          'Site web institutionnel de la marque Ryaba, avec une structure moderne et une interface adaptative. Page qualité.'
      ),
    },

    technologies: ['SCSS', 'JavaScript', 'HTML', 'Animation', 'NPM modules'],
    image: 'ryaba.ua.webp',
    url: 'https://ryaba.ua/yakist/'
  },

  {
    id: 9,
    title: 'superfileo.com.ua',
    year: 2026,

    category: localized(
        'Вебсайт',
        'Website',
        'Strona internetowa',
        'Website',
        'Site web'
    ),

    description: localized(
        'Вебсайт із сучасною структурою, адаптивною версткою та інтерактивними елементами.',
        'A website featuring a modern structure, responsive layout and interactive elements.',
        'Strona internetowa z nowoczesną strukturą, responsywnym układem i elementami interaktywnymi.',
        'Eine Website mit moderner Struktur, responsivem Layout und interaktiven Elementen.',
        'Site web avec une structure moderne, une mise en page adaptative et des éléments interactifs.'
    ),

    seo: {
      title: localized(
          'Superfileo — розробка та адаптивний вебсайт',
          'Superfileo — Website Development',
          'Superfileo — realizacja strony internetowej',
          'Superfileo — Websiteentwicklung',
          'Superfileo — développement de site web'
      ),
      description: localized(
          'Розробка вебсайту Superfileo з адаптивною версткою, сучасною структурою та інтерактивними елементами.',
          'Development of the Superfileo website with responsive layout, modern structure and interactive elements.',
          'Realizacja strony Superfileo z responsywnym układem, nowoczesną strukturą i elementami interaktywnymi.',
          'Entwicklung der Superfileo-Website mit responsivem Layout, moderner Struktur und interaktiven Elementen.',
          'Développement du site Superfileo avec une mise en page adaptative, une structure moderne et des éléments interactifs.'
      )
    },

    technologies: ['SCSS', 'JavaScript', 'HTML', 'FullPage', 'Animation', 'NPM modules'],
    image: 'superfileo.com.ua.webp',
    url: 'https://superfileo.com.ua/'
  },

  {
    id: 10,
    title: 'syntech.software',
    year: 2026,

    category: localized(
        'Вебсайт',
        'Website',
        'Strona internetowa',
        'Website',
        'Site web'
    ),

    description: localized(
        'Сайт IT-компанії з презентацією послуг, сучасним дизайном та адаптивним інтерфейсом.',
        'An IT company website presenting its services through a modern design and responsive interface.',
        'Strona firmy IT prezentująca usługi za pomocą nowoczesnego projektu i responsywnego interfejsu.',
        'Eine Website eines IT-Unternehmens zur Präsentation seiner Dienstleistungen mit modernem Design und responsiver Benutzeroberfläche.',
        'Site web d’une entreprise informatique présentant ses services dans un design moderne avec une interface adaptative.'
    ),

    seo: {
      title: localized(
          'Syntech Software — сайт IT-компанії',
          'Syntech Software — IT Company Website',
          'Syntech Software — strona firmy IT',
          'Syntech Software — Website eines IT-Unternehmens',
          'Syntech Software — site web d’entreprise informatique'
      ),
      description: localized(
          'Розробка сайту IT-компанії Syntech Software для презентації послуг із сучасним дизайном та адаптивним інтерфейсом.',
          'Development of the Syntech Software IT company website presenting services with modern design and a responsive interface.',
          'Realizacja strony firmy IT Syntech Software prezentującej usługi z nowoczesnym designem i responsywnym interfejsem.',
          'Entwicklung der Syntech-Software-Website zur Präsentation von IT-Dienstleistungen mit modernem Design und responsiver Benutzeroberfläche.',
          'Développement du site de Syntech Software présentant ses services informatiques avec un design moderne et une interface adaptative.'
      )
    },

    technologies: ['SCSS', 'JavaScript', 'HTML', 'Animation', 'NPM modules'],
    image: 'syntech.software.webp',
    url: 'https://syntech.software/'
  },

  {
    id: 11,
    title: 'toplead.com.ua',
    year: 2026,

    category: localized(
        'Вебсайт',
        'Website',
        'Strona internetowa',
        'Website',
        'Site web'
    ),

    description: localized(
        'Корпоративний сайт із презентацією послуг, сучасною структурою та адаптивною версткою.',
        'A corporate website presenting services through a modern structure and responsive layout.',
        'Strona korporacyjna prezentująca usługi z nowoczesną strukturą i responsywnym układem.',
        'Eine Unternehmenswebsite zur Präsentation von Dienstleistungen mit moderner Struktur und responsivem Layout.',
        'Site web institutionnel présentant des services avec une structure moderne et une mise en page adaptative.'
    ),

    seo: {
      title: localized(
          'TopLead — корпоративний вебсайт',
          'TopLead — Corporate Website',
          'TopLead — strona korporacyjna',
          'TopLead — Unternehmenswebsite',
          'TopLead — site web institutionnel'
      ),
      description: localized(
          'Розробка корпоративного сайту TopLead із презентацією послуг, сучасною структурою та адаптивною версткою.',
          'Development of the TopLead corporate website presenting services through a modern structure and responsive layout.',
          'Realizacja strony korporacyjnej TopLead prezentującej usługi z nowoczesną strukturą i responsywnym układem.',
          'Entwicklung der TopLead-Unternehmenswebsite zur Präsentation von Dienstleistungen mit moderner Struktur und responsivem Layout.',
          'Développement du site institutionnel TopLead présentant ses services avec une structure moderne et une mise en page adaptative.'
      )
    },

    technologies: ['SCSS', 'JavaScript', 'HTML', 'Animation', 'NPM modules'],
    image: 'toplead.com.ua.webp',
    url: 'https://toplead.com.ua/'
  },

  {
    id: 12,
    title: 'treran.com',
    year: 2026,

    category: localized(
        'Вебсайт',
        'Website',
        'Strona internetowa',
        'Website',
        'Site web'
    ),

    description: localized(
        'Вебсайт із сучасним дизайном, структурованою подачею інформації та адаптивним інтерфейсом. Допрацювання сторінок.',
        'A website featuring modern design, structured content presentation and a responsive interface. Page improvements.',
        'Strona internetowa z nowoczesnym designem, uporządkowaną prezentacją treści i responsywnym interfejsem. Udoskonalanie podstron.',
        'Eine Website mit modernem Design, strukturierter Inhaltsdarstellung und responsiver Benutzeroberfläche. Überarbeitung der Seiten.',
        'Site web au design moderne, avec une présentation structurée des informations et une interface adaptative. Amélioration des pages.'
    ),

    seo: {
      title: localized(
          'Treran — розробка адаптивного вебсайту',
          'Treran — Responsive Website Development',
          'Treran — realizacja responsywnej strony internetowej',
          'Treran — Entwicklung einer responsiven Website',
          'Treran — développement d’un site web adaptatif'
      ),
      description: localized(
          'Вебсайт із сучасним дизайном, структурованою подачею інформації та адаптивним інтерфейсом. Допрацювання сторінок.',
          'A website featuring modern design, structured content presentation and a responsive interface. Page improvements.',
          'Strona internetowa z nowoczesnym designem, uporządkowaną prezentacją treści i responsywnym interfejsem. Udoskonalanie podstron.',
          'Eine Website mit modernem Design, strukturierter Inhaltsdarstellung und responsiver Benutzeroberfläche. Überarbeitung der Seiten.',
          'Site web au design moderne, avec une présentation structurée des informations et une interface adaptative. Amélioration des pages.'
      ),
    },

    technologies: ['SCSS', 'JavaScript', 'HTML', 'Animation', 'NPM modules'],
    image: 'treran.com.webp',
    url: 'https://treran.com/'
  },

  {
    id: 13,
    title: 'zakononline.ua',
    year: 2026,

    category: localized(
        'Вебсайт',
        'Website',
        'Strona internetowa',
        'Website',
        'Site web'
    ),

    description: localized(
        'Юридичний вебсайт із доступом до правової інформації та сучасним інтерфейсом. Увесь UI та частина функціоналу реалізовані на Vue.js.',
        'A legal website providing access to legal information through a modern interface. The entire UI and part of the functionality are implemented in Vue.js.',
        'Serwis prawniczy zapewniający dostęp do informacji prawnych za pośrednictwem nowoczesnego interfejsu. Cały interfejs użytkownika i część funkcjonalności zostały zrealizowane w Vue.js.',
        'Eine juristische Website mit Zugang zu Rechtsinformationen über eine moderne Benutzeroberfläche. Die gesamte Benutzeroberfläche und ein Teil der Funktionalität wurden mit Vue.js umgesetzt.',
        'Site web juridique donnant accès à des informations légales grâce à une interface moderne. Toute l’interface utilisateur et une partie des fonctionnalités sont développées avec Vue.js.'
    ),

    seo: {
      title: localized(
          'ZakonOnline — юридичний вебсайт',
          'ZakonOnline — Legal Website',
          'ZakonOnline — serwis prawniczy',
          'ZakonOnline — juristische Website',
          'ZakonOnline — site web juridique'
      ),
      description: localized(
          'Юридичний вебсайт із доступом до правової інформації та сучасним інтерфейсом. Увесь UI та частина функціоналу реалізовані на Vue.js.',
          'A legal website providing access to legal information through a modern interface. The entire UI and part of the functionality are implemented in Vue.js.',
          'Serwis prawniczy zapewniający dostęp do informacji prawnych za pośrednictwem nowoczesnego interfejsu. Cały interfejs użytkownika i część funkcjonalności zostały zrealizowane w Vue.js.',
          'Eine juristische Website mit Zugang zu Rechtsinformationen über eine moderne Benutzeroberfläche. Die gesamte Benutzeroberfläche und ein Teil der Funktionalität wurden mit Vue.js umgesetzt.',
          'Site web juridique donnant accès à des informations légales grâce à une interface moderne. Toute l’interface utilisateur et une partie des fonctionnalités sont développées avec Vue.js.'
      )
    },

    technologies: ['SCSS', 'JavaScript', 'HTML', 'Animation', 'VueJs', 'NPM modules'],
    image: 'zakononline.ua.webp',
    url: 'https://zakononline.ua/'
  },
  {
    id: 14,
    title: 'zr-code.com',
    year: 2026,

    category: localized(
        'Вебсайт',
        'Website',
        'Strona internetowa',
        'Website',
        'Site web'
    ),

    description: localized(
        'Сайт із сучасним дизайном, структурованою подачею інформації та адаптивною версткою.',
        'A website featuring modern design, structured content presentation and responsive layout.',
        'Strona internetowa z nowoczesnym designem, uporządkowaną prezentacją treści i responsywnym układem.',
        'Eine Website mit modernem Design, strukturierter Inhaltsdarstellung und responsivem Layout.',
        'Site web au design moderne, avec une présentation structurée des informations et une mise en page adaptative.'
    ),

    seo: {
      title: localized(
          'ZR Code — розробка вебсайту',
          'ZR Code — Website Development',
          'ZR Code — realizacja strony internetowej',
          'ZR Code — Websiteentwicklung',
          'ZR Code — développement de site web'
      ),
      description: localized(
          'Розробка сайту ZR Code із сучасним дизайном, структурованою подачею інформації та адаптивною версткою.',
          'Development of the ZR Code website with modern design, structured content presentation and responsive layout.',
          'Realizacja strony ZR Code z nowoczesnym designem, uporządkowaną prezentacją informacji i responsywnym układem.',
          'Entwicklung der ZR-Code-Website mit modernem Design, strukturierter Inhaltsdarstellung und responsivem Layout.',
          'Développement du site ZR Code avec un design moderne, une présentation structurée des informations et une mise en page adaptative.'
      )
    },

    technologies: ['SCSS', 'JavaScript', 'HTML', 'Animation', 'NPM modules'],
    image: 'zr-code.com.webp',
    url: 'https://zr-code.com/'
  },
  {
    id: 15,
    title: 'procurementconference.mhp.ua',
    year: 2026,

    category: localized(
        'Вебсайт',
        'Website',
        'Strona internetowa',
        'Website',
        'Site web'
    ),

    description: localized(
        'Промосайт міжнародної конференції MHP Procurement Conference 2026 «Україна у глобальних закупівлях». Представлення програми заходу, спікерів, актуальних тем закупівель, логістики та міжнародного бізнесу.',
        'Promotional website for MHP Procurement Conference 2026, «Ukraine in Global Procurement». Featuring the event programme, speakers, procurement trends, logistics and international business topics.',
        'Strona promocyjna konferencji MHP Procurement Conference 2026 «Ukraina w globalnych zakupach». Prezentacja programu wydarzenia, prelegentów oraz aktualnych zagadnień związanych z zakupami, logistyką i międzynarodowym biznesem.',
        'Werbewebsite der MHP Procurement Conference 2026 «Ukraine im globalen Einkauf». Präsentation des Veranstaltungsprogramms, der Referenten sowie aktueller Themen rund um Beschaffung, Logistik und internationales Geschäft.',
        'Site promotionnel de la conférence MHP Procurement Conference 2026 «L’Ukraine dans les achats mondiaux». Présentation du programme, des intervenants et des enjeux liés aux achats, à la logistique et au commerce international.'
    ),

    seo: {
      title: localized(
          'MHP Procurement Conference 2026 — конференція із закупівель',
          'MHP Procurement Conference 2026 — Global Procurement Conference',
          'MHP Procurement Conference 2026 — konferencja zakupowa',
          'MHP Procurement Conference 2026 — Konferenz für Einkauf',
          'MHP Procurement Conference 2026 — conférence sur les achats'
      ),

      description: localized(
          'Сайт міжнародної конференції MHP Procurement Conference 2026. Програма заходу, спікери, глобальні закупівлі, логістика та міжнародний нетворкінг.',
          'Official website of MHP Procurement Conference 2026. Event programme, speakers, global procurement, logistics and international networking.',
          'Oficjalna strona konferencji MHP Procurement Conference 2026. Program wydarzenia, prelegenci, globalne zakupy, logistyka i networking.',
          'Website der MHP Procurement Conference 2026. Veranstaltungsprogramm, Referenten, globaler Einkauf, Logistik und internationales Networking.',
          'Site officiel de la MHP Procurement Conference 2026. Programme, intervenants, achats mondiaux, logistique et réseautage international.'
      )
    },

    technologies: ['SCSS', 'JavaScript', 'HTML', 'Animation', 'NPM modules'],
    image: 'procurementconference.mhp.ua.webp',
    url: 'https://procurementconference.mhp.ua/'
  },
  {
    id: 16,
    title: 'Lawvare',
    year: 2026,

    category: localized(
        'Промосайт',
        'Promotional Website',
        'Strona promocyjna',
        'Promotionswebsite',
        'Site promotionnel'
    ),

    description: localized(
        'Промосайт юридичних послуг Lawvare із сучасним адаптивним інтерфейсом. Представлення напрямів юридичної практики, прикладів справ, відгуків клієнтів та можливостей співпраці. Frontend-розробка на Vue.js із використанням інтерактивних компонентів, слайдерів та анімацій.',

        'Promotional website for Lawvare legal services featuring a modern responsive interface. Showcasing legal practice areas, case studies, client testimonials and collaboration opportunities. Frontend development using Vue.js, interactive components, sliders and animations.',

        'Strona promocyjna usług prawnych Lawvare z nowoczesnym, responsywnym interfejsem. Prezentacja obszarów praktyki prawnej, przykładów spraw, opinii klientów oraz możliwości współpracy. Frontend oparty na Vue.js z interaktywnymi komponentami, sliderami i animacjami.',

        'Werbewebsite für die Rechtsdienstleistungen von Lawvare mit einer modernen, responsiven Benutzeroberfläche. Präsentation juristischer Tätigkeitsbereiche, Fallbeispiele, Kundenbewertungen und Möglichkeiten zur Zusammenarbeit. Frontend-Entwicklung mit Vue.js, interaktiven Komponenten, Slidern und Animationen.',

        'Site promotionnel des services juridiques de Lawvare doté d’une interface moderne et responsive. Présentation des domaines de pratique juridique, des études de cas, des témoignages clients et des possibilités de collaboration. Développement frontend avec Vue.js, composants interactifs, carrousels et animations.'
    ),

    seo: {
      title: localized(
          'Lawvare — промосайт юридичних послуг | Vue.js',
          'Lawvare — Legal Services Website | Vue.js',
          'Lawvare — strona usług prawnych | Vue.js',
          'Lawvare — Website für Rechtsdienstleistungen | Vue.js',
          'Lawvare — site de services juridiques | Vue.js'
      ),

      description: localized(
          'Frontend-розробка адаптивного промосайту Lawvare для юридичних послуг. Vue.js, SCSS, інтерактивні компоненти, слайдери та анімації.',

          'Frontend development of the responsive Lawvare legal services website using Vue.js, SCSS, interactive components, sliders and animations.',

          'Frontend responsywnej strony usług prawnych Lawvare z wykorzystaniem Vue.js, SCSS, interaktywnych komponentów, sliderów i animacji.',

          'Frontend-Entwicklung der responsiven Lawvare-Website für Rechtsdienstleistungen mit Vue.js, SCSS, interaktiven Komponenten, Slidern und Animationen.',

          'Développement frontend du site responsive de services juridiques Lawvare avec Vue.js, SCSS, composants interactifs, carrousels et animations.'
      )
    },

    technologies: [
      'SCSS',
      'JavaScript',
      'HTML',
      'Responsive Design',
      'CSS Animation',
      'NPM modules',
      'VueJs'
    ],

    image: 'lawvare.webp',
    url: 'https://seryogagithub.github.io/lawyer/'
  },
  {
    id: 17,
    title: 'myasomarket.com.ua/secrets',
    year: 2026,

    category: localized(
        'Промосторінка',
        'Landing page',
        'Strona promocyjna',
        'Landingpage',
        'Page promotionnelle'
    ),

    description: localized(
        'Промосторінка торгової марки «Секрети Шефа» мережі «М’ясомаркет». Презентація асортименту продукції, кулінарних рішень, соусів, приправ, маринадів, товарів для приготування їжі та команди професійних бренд-шефів МХП.',
        'Promotional landing page for the Secrets of the Chef brand by Myasomarket. Showcasing the product range, culinary solutions, sauces, seasonings, marinades, cooking accessories and the MHP team of professional brand chefs.',
        'Strona promocyjna marki «Sekrety Szefa Kuchni» sieci Myasomarket. Prezentacja asortymentu produktów, rozwiązań kulinarnych, sosów, przypraw, marynat, akcesoriów kuchennych oraz zespołu profesjonalnych szefów kuchni MHP.',
        'Landingpage der Marke «Geheimnisse des Küchenchefs» von Myasomarket. Präsentation des Produktsortiments, kulinarischer Lösungen, Saucen, Gewürze, Marinaden, Küchenzubehör und des professionellen Küchenteams von MHP.',
        'Page promotionnelle de la marque «Secrets du Chef» du réseau Myasomarket. Présentation de la gamme de produits, des solutions culinaires, des sauces, des épices, des marinades, des accessoires de cuisine et de l’équipe de chefs professionnels de MHP.'
    ),

    seo: {
      title: localized(
          'Секрети Шефа — промосторінка бренду М’ясомаркет',
          'Secrets of the Chef — Myasomarket Brand Landing Page',
          'Sekrety Szefa Kuchni — strona promocyjna Myasomarket',
          'Geheimnisse des Küchenchefs — Myasomarket Landingpage',
          'Secrets du Chef — page promotionnelle Myasomarket'
      ),

      description: localized(
          'Промосторінка бренду «Секрети Шефа». Каталог кулінарної продукції, соуси, приправи, маринади, товари для приготування їжі та команда бренд-шефів МХП.',
          'Secrets of the Chef brand landing page. Culinary product catalogue, sauces, seasonings, marinades, cooking accessories and the MHP team of brand chefs.',
          'Strona promocyjna marki «Sekrety Szefa Kuchni». Katalog produktów kulinarnych, sosy, przyprawy, marynaty, akcesoria kuchenne i zespół szefów kuchni MHP.',
          'Landingpage der Marke «Geheimnisse des Küchenchefs». Produktkatalog, Saucen, Gewürze, Marinaden, Küchenzubehör und das Küchenteam von MHP.',
          'Page promotionnelle de la marque «Secrets du Chef». Catalogue de produits culinaires, sauces, épices, marinades, accessoires de cuisine et équipe de chefs MHP.'
      )
    },

    technologies: [
      'SCSS',
      'JavaScript',
      'HTML',
      'Animation',
      'NPM modules'
    ],

    image: 'myasomarket.com.ua-secrets.webp',
    url: 'https://myasomarket.com.ua/secrets'
  },
  {
    id: 18,
    title: 'Teex',
    year: 2026,

    category: localized(
        'Промосайт',
        'Promotional website',
        'Strona promocyjna',
        'Promotion-Website',
        'Site promotionnel'
    ),

    description: localized(
        'Адаптивний промосайт колекції домашнього одягу. Презентація продукції, її переваг, відгуків покупців та інформації про екологічність виробництва.',
        'A responsive promotional website for a loungewear collection. Showcasing products, their benefits, customer reviews, and information about sustainable production.',
        'Responsywna strona promocyjna kolekcji odzieży domowej. Prezentacja produktów, ich zalet, opinii klientów oraz informacji o zrównoważonej produkcji.',
        'Eine responsive Promotion-Website für eine Loungewear-Kollektion. Präsentation der Produkte, ihrer Vorteile, Kundenbewertungen und Informationen zur nachhaltigen Produktion.',
        'Site promotionnel adaptatif pour une collection de vêtements d’intérieur. Présentation des produits, de leurs avantages, des avis clients et des informations sur la production durable.'
    ),

    seo: {
      title: localized(
          'Teex — промосайт колекції домашнього одягу',
          'Teex — Loungewear Promotional Website',
          'Teex — strona promocyjna odzieży domowej',
          'Teex — Promotion-Website für Loungewear',
          'Teex — site promotionnel de vêtements d’intérieur'
      ),

      description: localized(
          'Розробка адаптивного промосайту Teex для презентації колекції домашнього одягу з використанням сучасних frontend-технологій.',
          'Development of the responsive Teex promotional website for showcasing a loungewear collection using modern frontend technologies.',
          'Stworzenie responsywnej strony promocyjnej Teex prezentującej kolekcję odzieży domowej przy wykorzystaniu nowoczesnych technologii frontendowych.',
          'Entwicklung einer responsiven Promotion-Website für die Teex-Loungewear-Kollektion mit modernen Frontend-Technologien.',
          'Développement du site promotionnel adaptatif Teex pour présenter une collection de vêtements d’intérieur à l’aide de technologies frontend modernes.'
      )
    },

    technologies: [
      'HTML',
      'SCSS',
      'JavaScript',
      'Handlebars',
      'Vite',
      'NPM modules'
    ],

    image: 'teex.webp',
    url: 'https://seryogagithub.github.io/teex/'
  },
];
