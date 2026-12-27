const localized = (uk, en, pl, de, fr) => ({
  uk,
  en,
  pl,
  de,
  fr
});

export const breadcrumbs = {
  home: localized(
      'Головна',
      'Home',
      'Strona główna',
      'Startseite',
      'Accueil'
  ),

  about: localized(
      'Про мене',
      'About me',
      'O mnie',
      'Über mich',
      'À propos de moi'
  ),

  projects: localized(
      'Проєкти',
      'Projects',
      'Projekty',
      'Projekte',
      'Projets'
  ),

  skills: localized(
      'Навички',
      'Skills',
      'Umiejętności',
      'Kompetenzen',
      'Compétences'
  ),

  contact: localized(
      'Контакти',
      'Contact',
      'Kontakt',
      'Kontakt',
      'Contact'
  )
};
