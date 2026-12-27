import { computed, toValue } from 'vue';
import { useRoute } from 'vue-router';
import { useHead } from '@unhead/vue';

import { createStructuredData } from '@scripts/structuredData';
import { seo } from '@data/seo';
import { breadcrumbs } from '@data/breadcrumbs';

const siteOrigin = 'https://seryogagithub.github.io';
const siteName = 'Serhii Lypianets — Web Developer';

const locales = {
  uk: 'uk_UA',
  en: 'en_US',
  pl: 'pl_PL',
  de: 'de_DE',
  fr: 'fr_FR'
};

const supportedLocales = Object.keys(locales);

// Отримання локалізованого непорожнього тексту
function getLocalized(value, locale) {
  const text = typeof value === 'string'
      ? value
      : value?.[locale];

  return typeof text === 'string' && text.trim()
      ? text
      : undefined;
}

// Абсолютна HTTP(S)-адреса SEO-зображення
function getImageUrl(image, baseUrl) {
  if (!image) return undefined;

  try {
    const url = new URL(image, baseUrl);

    return ['http:', 'https:'].includes(url.protocol)
        ? url.href
        : undefined;
  } catch {
    return undefined;
  }
}

export function useSeo(page = 'home', options = {}) {
  const route = useRoute();

  const head = computed(() => {
    const isProject = page === 'project';

    // Поточний проєкт або статичні SEO-дані
    const project = isProject
        ? toValue(options.project)
        : null;

    const content = isProject
        ? project
        : seo[page];

    // Мова поточного маршруту
    const routeLocale = route.params.locale;

    const currentLocale = supportedLocales.includes(routeLocale)
        ? routeLocale
        : 'uk';

    // 404: не генеруємо JSON-LD, canonical і hreflang
    if (page === 'notFound' || !content) {
      return {
        title: getLocalized(seo.notFound?.title, currentLocale)
            ?? '404 — Page Not Found',

        htmlAttrs: {
          lang: currentLocale
        },

        meta: [
          {
            name: 'robots',
            content: 'noindex, follow'
          }
        ]
      };
    }

    // Назва й опис проєкту
    const projectName = isProject
        ? getLocalized(project.title, currentLocale)
        : undefined;

    const projectDescription = isProject
        ? getLocalized(project.description, currentLocale)
        : undefined;

    // SEO-заголовок: власні метадані мають пріоритет
    const title = getLocalized(
        toValue(options.title),
        currentLocale
    ) ?? getLocalized(
        project?.seo?.title,
        currentLocale
    ) ?? (
        isProject && projectName
            ? `${projectName} — Serhii Lypianets`
            : getLocalized(content.title, currentLocale)
    );

    // SEO-опис: пропускаємо порожні значення
    const description = getLocalized(
        toValue(options.description),
        currentLocale
    ) ?? getLocalized(
        project?.seo?.description,
        currentLocale
    ) ?? getLocalized(
        content.description,
        currentLocale
    );

    // Шлях без мовного префікса та кінцевого слеша
    const cleanPath = route.path
        .replace(/^\/(en|pl|de|fr)(?=\/|$)/, '')
        .replace(/\/+$/, '') || '/';

    const baseUrl = new URL(
        import.meta.env.BASE_URL,
        siteOrigin
    );

    // Формування URL для потрібної мови
    const localizedUrl = (
        language,
        pathname = cleanPath
    ) => {
      const path = language === 'uk'
          ? pathname.slice(1)
          : `${language}${pathname === '/' ? '' : pathname}`;

      return new URL(path, baseUrl).href;
    };

    // Самопосилальний canonical для кожної мовної версії
    const canonicalUrl = localizedUrl(currentLocale);

    // Українська адреса зберігає стабільний @id проєкту
    const defaultCanonical = localizedUrl('uk');

    // Альтернативні мовні адреси
    const alternateLinks = supportedLocales.map(language => ({
      rel: 'alternate',
      hreflang: language,
      href: localizedUrl(language)
    }));

    alternateLinks.push({
      rel: 'alternate',
      hreflang: 'x-default',
      href: defaultCanonical
    });

    // BreadcrumbList: навігаційна ієрархія
    const breadcrumbItems = [];

    const homeBreadcrumb = {
      name: breadcrumbs.home[currentLocale],
      url: localizedUrl(currentLocale, '/')
    };

    if (isProject && projectName) {
      breadcrumbItems.push(
          homeBreadcrumb,
          {
            name: breadcrumbs.projects[currentLocale],
            url: localizedUrl(currentLocale, '/projects')
          },
          {
            name: projectName,
            url: canonicalUrl
          }
      );
    } else if (page !== 'home' && breadcrumbs[page]) {
      breadcrumbItems.push(
          homeBreadcrumb,
          {
            name: breadcrumbs[page][currentLocale],
            url: canonicalUrl
          }
      );
    }

    // SEO-зображення
    const imageUrl = getImageUrl(
        getLocalized(toValue(options.image), currentLocale),
        baseUrl
    );

    // FAQ: використовуємо те саме джерело, що й FAQSection.vue
    const faqSource = page === 'home'
        ? toValue(options.faq)
        : undefined;

    const faqItems = Array.isArray(faqSource)
        ? faqSource
            .map(item => ({
              question: getLocalized(item.title, currentLocale),
              answer: getLocalized(item.description, currentLocale)
            }))
            .filter(item => item.question && item.answer)
        : [];

    const faqTitle = page === 'home'
        ? getLocalized(toValue(options.faqTitle), currentLocale)
        : undefined;

    // Schema.org JSON-LD
    const structuredData = createStructuredData({
      canonical: canonicalUrl,
      title,
      description,
      locale: currentLocale,
      breadcrumbs: breadcrumbItems,

      faq: faqItems,
      faqTitle,

      project: isProject
          ? {
            name: projectName,
            description: projectDescription,
            url: defaultCanonical,
            image: imageUrl
          }
          : undefined
    });

    return {
      title,

      htmlAttrs: {
        lang: currentLocale
      },

      // Екрануємо "<", щоб текст не міг передчасно закрити script
      script: [
        {
          key: 'structured-data',
          type: 'application/ld+json',
          innerHTML: JSON.stringify(structuredData)
              .replace(/</g, '\\u003c')
        }
      ],

      link: [
        {
          rel: 'canonical',
          href: canonicalUrl
        },
        ...alternateLinks
      ],

      meta: [
        // SEO-опис
        ...(description
            ? [{
              name: 'description',
              content: description
            }]
            : []),

        // Open Graph
        {
          property: 'og:type',
          content: 'website'
        },
        {
          property: 'og:site_name',
          content: siteName
        },
        {
          property: 'og:title',
          content: title
        },
        ...(description
            ? [{
              property: 'og:description',
              content: description
            }]
            : []),
        {
          property: 'og:url',
          content: canonicalUrl
        },
        {
          property: 'og:locale',
          content: locales[currentLocale]
        },

        // Альтернативні мови Open Graph
        ...Object.entries(locales)
            .filter(([language]) => language !== currentLocale)
            .map(([language, value]) => ({
              key: `og-locale-${language}`,
              property: 'og:locale:alternate',
              content: value
            })),

        // Twitter Card
        {
          name: 'twitter:card',
          content: imageUrl ? 'summary_large_image' : 'summary'
        },
        {
          name: 'twitter:title',
          content: title
        },
        ...(description
            ? [{
              name: 'twitter:description',
              content: description
            }]
            : []),

        ...(imageUrl
            ? [
              {
                property: 'og:image',
                content: imageUrl
              },
              {
                name: 'twitter:image',
                content: imageUrl
              }
            ]
            : [])
      ]
    };
  });

  useHead(head);
}
