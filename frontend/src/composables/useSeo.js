import { computed, toValue } from 'vue';
import { useRoute } from 'vue-router';
import { useHead } from '@unhead/vue';

import { createStructuredData } from '@scripts/structuredData';
import { seo } from '@data/seo';
import { breadcrumbs } from '@data/breadcrumbs';

const siteOrigin = 'https://seryogagithub.github.io';

const locales = {
  uk: 'uk_UA',
  en: 'en_US',
  pl: 'pl_PL',
  de: 'de_DE',
  fr: 'fr_FR'
};

const supportedLocales = Object.keys(locales);

// Отримання локалізованого значення
function getLocalized(value, locale) {
  if (typeof value === 'string' || Array.isArray(value)) {
    return value;
  }

  return value?.[locale];
}

export function useSeo(page = 'home', options = {}) {
  const route = useRoute();

  const head = computed(() => {

    // Визначаємо тип сторінки
    const isProject = page === 'project';

    // Поточний проєкт
    const project = isProject
        ? toValue(options.project)
        : null;

    // Джерело SEO-даних
    const content = isProject
        ? project
        : seo[page];

    // Визначаємо мову безпосередньо з URL
    const routeLocale = route.params.locale;

    const currentLocale = supportedLocales.includes(routeLocale)
        ? routeLocale
        : 'uk';

    // Неіснуюча сторінка або проєкт
    if (!content) {
      if (!isProject) return {};

      return {
        title: '404 — Page Not Found',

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

    // Назва проєкту
    const projectName = isProject
        ? getLocalized(project.title, currentLocale)
        : undefined;

    // Опис проєкту
    const projectDescription = isProject
        ? getLocalized(project.description, currentLocale)
        : undefined;

    // SEO-заголовок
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

    // SEO-опис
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

    // Ключові слова
    const keywords = getLocalized(
        toValue(options.keywords),
        currentLocale
    ) ?? getLocalized(
        project?.seo?.keywords,
        currentLocale
    ) ?? getLocalized(
        content.keywords,
        currentLocale
    );

    const keywordsContent = Array.isArray(keywords)
        ? keywords.join(', ')
        : keywords;

    // Шлях без мовного префікса
    const cleanPath = route.path.replace(
        /^\/(en|pl|de|fr)(?=\/|$)/,
        ''
    ) || '/';

    // Базова адреса сайту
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

    // Канонічна адреса поточної сторінки
    const canonicalUrl = localizedUrl(currentLocale);

    // Альтернативні мовні адреси
    const alternateLinks = supportedLocales.map(language => ({
      rel: 'alternate',
      hreflang: language,
      href: localizedUrl(language)
    }));

    // Мова за замовчуванням
    alternateLinks.push({
      rel: 'alternate',
      hreflang: 'x-default',
      href: localizedUrl('uk')
    });

    // Основна українська адреса поточної сторінки
    const defaultCanonical = localizedUrl('uk');

    // BreadcrumbList: навігаційна ієрархія
    const breadcrumbItems = [];

    // Головна сторінка
    const homeBreadcrumb = {
      name: breadcrumbs.home[currentLocale],
      url: localizedUrl(currentLocale, '/')
    };

    // Детальна сторінка проєкту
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
    }

    // Звичайні сторінки, крім головної
    else if (page !== 'home' && breadcrumbs[page]) {
      breadcrumbItems.push(
          homeBreadcrumb,
          {
            name: breadcrumbs[page][currentLocale],
            url: canonicalUrl
          }
      );
    }

    // SEO-зображення
    const image = getLocalized(
        toValue(options.image),
        currentLocale
    );

    // Формування абсолютної адреси зображення
    const resolvedImage = image
        ? new URL(image, baseUrl)
        : undefined;

    const imageUrl = resolvedImage &&
    ['http:', 'https:'].includes(resolvedImage.protocol)
        ? resolvedImage.href
        : undefined;

    // Генеруємо структуровані дані JSON-LD
    const structuredData = createStructuredData({
      canonical: canonicalUrl,
      title,
      description,
      locale: currentLocale,

      // Навігаційна ієрархія
      breadcrumbs: breadcrumbItems,

      // Інформація про проєкт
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

      // Мова HTML-документа
      htmlAttrs: {
        lang: currentLocale
      },

      // Schema.org JSON-LD
      script: [
        {
          key: 'structured-data',
          type: 'application/ld+json',
          innerHTML: JSON.stringify(structuredData)
              .replace(/</g, '\\u003c')
        }
      ],

      // Canonical та Hreflang
      link: [
        {
          rel: 'canonical',
          href: canonicalUrl
        },
        ...alternateLinks
      ],

      meta: [

        // Основний SEO-опис
        {
          name: 'description',
          content: description
        },

        // Ключові слова
        ...(keywordsContent
            ? [{
              name: 'keywords',
              content: keywordsContent
            }]
            : []),

        // Індексація сторінок проєктів
        ...(isProject
            ? [{
              name: 'robots',
              content: 'index, follow'
            }]
            : []),

        // Open Graph
        {
          property: 'og:type',
          content: 'website'
        },
        {
          property: 'og:site_name',
          content: 'Serhii Lypianets — Web Developer'
        },
        {
          property: 'og:title',
          content: title
        },
        {
          property: 'og:description',
          content: description
        },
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
          content: 'summary_large_image'
        },
        {
          name: 'twitter:title',
          content: title
        },
        {
          name: 'twitter:description',
          content: description
        },

        // Зображення Open Graph та Twitter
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