const SITE_URL = 'https://seryogagithub.github.io/resume-2.0/';

const PERSON_ID = `${SITE_URL}#person`;
const WEBSITE_ID = `${SITE_URL}#website`;

// Інформація про розробника
export const personSchema = {
  '@type': 'Person',
  '@id': PERSON_ID,

  name: 'Сергій Липянець',
  alternateName: 'Serhii Lypianets',

  url: `${SITE_URL}about`,

  jobTitle: 'Frontend / Full-stack Developer',

  knowsAbout: [
    'HTML5',
    'CSS3',
    'SCSS',
    'JavaScript',
    'Vue.js',
    'React.js',
    'Node.js',
    'Vite',
    'Full-stack Development',
    'Responsive Web Design'
  ],

  sameAs: [
    'https://github.com/SeryogaGitHub',
    'https://www.linkedin.com/in/serhii-lypianets-69844a195/'
  ]
};

// Інформація про вебсайт
export const websiteSchema = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,

  name: 'Serhii Lypianets — Web Developer',

  url: SITE_URL,

  inLanguage: [
    'uk',
    'en',
    'pl',
    'de',
    'fr'
  ],

  publisher: {
    '@id': PERSON_ID
  }
};

// Генерація структурованих даних
export function createStructuredData({
                                       canonical,
                                       title,
                                       description,
                                       locale,
                                       project,
                                       breadcrumbs = []
                                     }) {

  // Шлях без базової адреси та мовного префікса
  const route = new URL(canonical).pathname
      .replace(new URL(SITE_URL).pathname, '')
      .replace(/^(en|pl|de|fr)(\/|$)/, '')
      .replace(/\/$/, '');

  // Типи основних сторінок
  const pageTypes = {
    '': 'WebPage',
    about: 'ProfilePage',
    projects: 'CollectionPage',
    contact: 'ContactPage',
    skills: 'WebPage'
  };

  // Інформація про поточну сторінку
  const page = {
    '@type': pageTypes[route] || 'WebPage',
    '@id': `${canonical}#webpage`,

    url: canonical,

    name: title,

    description,

    inLanguage: locale,

    isPartOf: {
      '@id': WEBSITE_ID
    }
  };

  // Головна сторінка та сторінка про мене
  if (route === '' || route === 'about') {
    page.mainEntity = {
      '@id': PERSON_ID
    };
  }

  // Основні структуровані дані
  const graph = [
    personSchema,
    websiteSchema,
    page
  ];

  // CreativeWork: детальна сторінка проєкту
  if (project) {
    const projectId = `${project.url}#project`;

    const creativeWork = {
      '@type': 'CreativeWork',
      '@id': projectId,

      name: project.name,

      description: project.description,

      url: project.url,

      contributor: {
        '@id': PERSON_ID
      },

      // Зображення проєкту
      ...(project.image
          ? {
            image: project.image
          }
          : {})
    };

    // Пов'язуємо сторінку з проєктом
    page.mainEntity = {
      '@id': projectId
    };

    // Додаємо проєкт до загального графа
    graph.push(creativeWork);
  }

  // BreadcrumbList: навігаційна ієрархія
  if (breadcrumbs.length >= 2) {
    const breadcrumbId = `${canonical}#breadcrumb`;

    const breadcrumbList = {
      '@type': 'BreadcrumbList',
      '@id': breadcrumbId,

      itemListElement: breadcrumbs.map((item, index) => ({
        '@type': 'ListItem',

        position: index + 1,

        name: item.name,

        item: item.url
      }))
    };

    // Пов'язуємо сторінку з навігаційною ієрархією
    page.breadcrumb = {
      '@id': breadcrumbId
    };

    // Додаємо BreadcrumbList до загального графа
    graph.push(breadcrumbList);
  }

  // Повертаємо Schema.org JSON-LD
  return {
    '@context': 'https://schema.org',
    '@graph': graph
  };
}