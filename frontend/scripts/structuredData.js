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
    'Git',
    'Frontend Development',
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
  inLanguage: ['uk', 'en', 'pl', 'de', 'fr'],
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
                                       breadcrumbs = [],
                                       faq = [],
                                       faqTitle
                                     }) {
  // Шлях без базової адреси та мовного префікса
  const basePath = new URL(SITE_URL).pathname;
  const pathname = new URL(canonical).pathname;

  const route = (
      pathname.startsWith(basePath)
          ? pathname.slice(basePath.length)
          : pathname
  )
      .replace(/^\/+/, '')
      .replace(/^(en|pl|de|fr)(\/|$)/, '')
      .replace(/\/+$/, '');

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

      ...(project.image
          ? { image: project.image }
          : {})
    };

    page.mainEntity = {
      '@id': projectId
    };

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

    page.breadcrumb = {
      '@id': breadcrumbId
    };

    graph.push(breadcrumbList);
  }

  // FAQ: секція головної сторінки, а не окрема FAQPage
  if (route === '' && Array.isArray(faq) && faq.length > 0) {
    page.hasPart = {
      '@type': 'WebPageElement',
      '@id': `${canonical}#faq`,

      ...(faqTitle
          ? { name: faqTitle }
          : {}),

      inLanguage: locale,

      hasPart: faq.map(item => ({
        '@type': 'Question',
        name: item.question,

        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer
        }
      }))
    };
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph
  };
}