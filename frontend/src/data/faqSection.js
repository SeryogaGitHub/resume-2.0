
const localized = (uk, en, pl, de, fr) => ({
  uk,
  en,
  pl,
  de,
  fr
});

export const faqSection = {
  title: localized(
      'Запитання',
      'FAQs',
      'FAQ',
      'FAQ',
      'FAQ'
  ),

  subtitle: localized(
      'Залишилися запитання?',
      'Still have questions?',
      'Masz jeszcze pytania?',
      'Noch Fragen?',
      'Vous avez encore des questions ?'
  ),

  items: [
    {
      id: 1,
      title: localized(
          'Який у вас досвід та спеціалізація у веброзробці?',
          'What is your experience and specialization in web development?',
          'Jakie masz doświadczenie i specjalizację w tworzeniu stron internetowych?',
          'Welche Erfahrung und Spezialisierung haben Sie in der Webentwicklung?',
          'Quelle est votre expérience et votre spécialisation dans le développement web ?'
      ),
      description: localized(
          'Маю понад 13 років досвіду у веброзробці. Моя основна спеціалізація — Frontend-розробка, найчастіше з використанням JavaScript, Vue.js або React.js. Завдяки зменшенню робочого навантаження маю більше часу для поглиблення знань і практичної роботи з Node.js. Моя основна мета — розвиватися в напрямі Full-stack-розробки.',

          'I have over 13 years of experience in web development. My main specialization is frontend development, primarily using JavaScript, Vue.js, or React.js. With a reduced workload, I have more time to deepen my knowledge and gain practical experience with Node.js. My main goal is to grow as a full-stack developer.',

          'Mam ponad 13 lat doświadczenia w tworzeniu stron internetowych. Moją główną specjalizacją jest frontend development, przede wszystkim z wykorzystaniem JavaScript, Vue.js lub React.js. Dzięki mniejszemu obciążeniu pracą mam więcej czasu na pogłębianie wiedzy i zdobywanie praktycznego doświadczenia z Node.js. Moim głównym celem jest rozwój w kierunku full-stack development.',

          'Ich habe über 13 Jahre Erfahrung in der Webentwicklung. Meine Hauptspezialisierung ist die Frontend-Entwicklung, insbesondere mit JavaScript, Vue.js oder React.js. Aufgrund der geringeren Arbeitsbelastung habe ich mehr Zeit, meine Kenntnisse zu vertiefen und praktische Erfahrungen mit Node.js zu sammeln. Mein Hauptziel ist die Weiterentwicklung in Richtung Full-Stack-Entwicklung.',

          'J’ai plus de 13 ans d’expérience dans le développement web. Ma spécialisation principale est le développement frontend, principalement avec JavaScript, Vue.js ou React.js. Grâce à une charge de travail réduite, je dispose de davantage de temps pour approfondir mes connaissances et acquérir une expérience pratique avec Node.js. Mon objectif principal est d’évoluer vers le développement full-stack.'
      )
    },

    {
      id: 2,
      title: localized(
          'З якими технологіями та інструментами ви працюєте?',
          'Which technologies and tools do you work with?',
          'Z jakimi technologiami i narzędziami pracujesz?',
          'Mit welchen Technologien und Werkzeugen arbeiten Sie?',
          'Avec quelles technologies et quels outils travaillez-vous ?'
      ),
      description: localized(
          'Мій основний технологічний стек включає Vue.js, React.js, JavaScript, Vite, HTML5, SCSS та Git. За потреби працюю з Node.js, WordPress та OpenCart. Також опановував інші технології, фреймворки, бібліотеки та системи керування контентом під час роботи над проєктами, проте через їх рідше використання маю менше практичного досвіду роботи з ними.',

          'My main technology stack includes Vue.js, React.js, JavaScript, Vite, HTML5, SCSS, and Git. When required, I also work with Node.js, WordPress, and OpenCart. I have learned other technologies, frameworks, libraries, and content management systems while working on various projects, although my practical experience with them is more limited due to less frequent use.',

          'Mój główny stack technologiczny obejmuje Vue.js, React.js, JavaScript, Vite, HTML5, SCSS oraz Git. W razie potrzeby pracuję również z Node.js, WordPress i OpenCart. Podczas realizacji projektów poznawałem także inne technologie, frameworki, biblioteki i systemy zarządzania treścią, jednak ze względu na ich rzadsze wykorzystanie mam z nimi mniejsze doświadczenie praktyczne.',

          'Mein Technologie-Stack umfasst Vue.js, React.js, JavaScript, Vite, HTML5, SCSS und Git. Bei Bedarf arbeite ich auch mit Node.js, WordPress und OpenCart. Während verschiedener Projekte habe ich weitere Technologien, Frameworks, Bibliotheken und Content-Management-Systeme kennengelernt. Aufgrund ihrer selteneren Nutzung verfüge ich jedoch über weniger praktische Erfahrung damit.',

          'Ma stack technologique principale comprend Vue.js, React.js, JavaScript, Vite, HTML5, SCSS et Git. Selon les besoins, je travaille également avec Node.js, WordPress et OpenCart. Au cours de différents projets, j’ai aussi appris à utiliser d’autres technologies, frameworks, bibliothèques et systèmes de gestion de contenu, bien que mon expérience pratique soit plus limitée en raison de leur utilisation moins fréquente.'
      )
    },

    {
      id: 3,
      title: localized(
          'Які типи проєктів ви розробляєте?',
          'What types of projects do you develop?',
          'Jakiego rodzaju projekty realizujesz?',
          'Welche Arten von Projekten entwickeln Sie?',
          'Quels types de projets développez-vous ?'
      ),
      description: localized(
          'Працюю над проєктами різного масштабу — від невеликих односторінкових сайтів до багатосторінкових вебресурсів зі складними інтерфейсами, інтерактивними компонентами, анімаціями та підтримкою багатомовності.',

          'I work on projects of various sizes, from small single-page websites to multi-page web platforms with complex interfaces, interactive components, animations, and multilingual support.',

          'Realizuję projekty o różnej skali — od niewielkich jednostronicowych witryn po rozbudowane serwisy internetowe ze złożonymi interfejsami, interaktywnymi komponentami, animacjami i obsługą wielu języków.',

          'Ich arbeite an Projekten unterschiedlicher Größenordnung – von kleinen einseitigen Websites bis hin zu umfangreichen mehrseitigen Webplattformen mit komplexen Benutzeroberflächen, interaktiven Komponenten, Animationen und mehrsprachiger Unterstützung.',

          'Je travaille sur des projets de différentes tailles, allant de petits sites à page unique à des plateformes web multipages comportant des interfaces complexes, des composants interactifs, des animations et une prise en charge multilingue.'
      )
    },

    {
      id: 4,
      title: localized(
          'Коли ви готові розпочати роботу та як з вами зв’язатися?',
          'When are you available to start, and how can I contact you?',
          'Kiedy możesz rozpocząć pracę i jak można się z Tobą skontaktować?',
          'Wann können Sie mit der Arbeit beginnen und wie kann man Sie kontaktieren?',
          'Quand êtes-vous disponible pour commencer et comment vous contacter ?'
      ),
      description: localized(
          'Готовий розпочати роботу після завершення поточного проєкту. Наразі моїми пріоритетами залишаються постійна зайнятість і довгострокова співпраця. За необхідності готовий розпочати роботу раніше, навіть наступного дня після узгодження умов, особливо якщо йдеться про довгострокове працевлаштування. Контактні дані доступні в розділі «Контакти».',

          'I am available to start after completing my current project. My current priorities are permanent employment and long-term collaboration. If necessary, I am ready to start earlier, even the day after agreeing on the terms, especially for long-term employment. My contact details are available in the Contact section.',

          'Jestem gotowy rozpocząć pracę po zakończeniu obecnego projektu. Moimi priorytetami pozostają stałe zatrudnienie i długoterminowa współpraca. W razie potrzeby mogę rozpocząć pracę wcześniej, nawet następnego dnia po uzgodnieniu warunków, szczególnie w przypadku długoterminowego zatrudnienia. Dane kontaktowe są dostępne w sekcji Kontakt.',

          'Ich bin bereit, nach Abschluss meines aktuellen Projekts mit der Arbeit zu beginnen. Meine derzeitigen Prioritäten sind eine Festanstellung und eine langfristige Zusammenarbeit. Bei Bedarf kann ich früher beginnen, sogar am nächsten Tag nach Vereinbarung der Bedingungen, insbesondere bei einer langfristigen Beschäftigung. Meine Kontaktdaten finden Sie im Bereich Kontakt.',

          'Je suis disponible pour commencer après la réalisation de mon projet actuel. Mes priorités sont un emploi stable et une collaboration à long terme. Si nécessaire, je peux commencer plus tôt, voire dès le lendemain après accord sur les conditions, notamment dans le cadre d’un emploi à long terme. Mes coordonnées sont disponibles dans la rubrique Contact.'
      )
    },

    {
      id: 5,
      title: localized(
          'Якими мовами ви володієте?',
          'Which languages do you speak?',
          'Jakimi językami się posługujesz?',
          'Welche Sprachen sprechen Sie?',
          'Quelles langues parlez-vous ?'
      ),
      description: localized(
          'Вільно володію українською та російською мовами. Рівень англійської — B1–B2 (Intermediate — Upper-Intermediate).',

          'I am fluent in Ukrainian and Russian. My English proficiency is B1–B2 (Intermediate to Upper-Intermediate).',

          'Biegle posługuję się językiem ukraińskim i rosyjskim. Mój poziom znajomości języka angielskiego to B1–B2 (Intermediate – Upper-Intermediate).',

          'Ich spreche fließend Ukrainisch und Russisch. Meine Englischkenntnisse entsprechen dem Niveau B1–B2 (Intermediate bis Upper-Intermediate).',

          'Je parle couramment ukrainien et russe. Mon niveau d’anglais est B1–B2 (Intermediate à Upper-Intermediate).'
      )
    },

    {
      id: 6,
      title: localized(
          'Чи маєте ви знання та досвід у SEO-оптимізації вебсайтів?',
          'Do you have knowledge and experience in website SEO optimization?',
          'Czy masz wiedzę i doświadczenie w optymalizacji SEO stron internetowych?',
          'Verfügen Sie über Kenntnisse und Erfahrung in der SEO-Optimierung von Websites?',
          'Avez-vous des connaissances et de l’expérience en optimisation SEO des sites web ?'
      ),
      description: localized(
          'Не маю значного комерційного досвіду роботи саме на посаді SEO-спеціаліста, проте під час Frontend-розробки завжди приділяв увагу технічній оптимізації, продуктивності та показникам Google. Наразі маю знання та практичні навички з технічної SEO-оптимізації, GEO, роботи з Google Search Console, Google PageSpeed Insights, Schema.org та JSON-LD, sitemap.xml, robots.txt, canonical, hreflang і оптимізації швидкості завантаження вебсайтів. Активно застосовую та вдосконалюю ці знання, займаючись оптимізацією, індексацією та просуванням власного багатомовного сайту-резюме.',

          'I do not have extensive commercial experience specifically as an SEO specialist. However, throughout my frontend development career, I have always paid attention to technical optimization, performance, and Google metrics. I currently have knowledge and practical skills in technical SEO, GEO, Google Search Console, Google PageSpeed Insights, Schema.org and JSON-LD, sitemap.xml, robots.txt, canonical, hreflang, and website loading speed optimization. I actively apply and improve these skills by optimizing, indexing, and promoting my own multilingual portfolio website.',

          'Nie mam dużego doświadczenia komercyjnego na stanowisku specjalisty SEO, jednak podczas pracy jako frontend developer zawsze zwracałem uwagę na optymalizację techniczną, wydajność oraz wskaźniki Google. Obecnie posiadam wiedzę i praktyczne umiejętności w zakresie technicznego SEO, GEO, Google Search Console, Google PageSpeed Insights, Schema.org i JSON-LD, sitemap.xml, robots.txt, canonical, hreflang oraz optymalizacji szybkości ładowania stron. Aktywnie rozwijam te umiejętności poprzez optymalizację, indeksowanie i promowanie własnego wielojęzycznego portfolio.',

          'Ich verfüge über keine umfangreiche Berufserfahrung speziell als SEO-Spezialist. Während meiner Tätigkeit als Frontend-Entwickler habe ich jedoch stets auf technische Optimierung, Performance und Google-Kennzahlen geachtet. Derzeit verfüge ich über Kenntnisse und praktische Fähigkeiten in den Bereichen technische SEO, GEO, Google Search Console, Google PageSpeed Insights, Schema.org und JSON-LD, sitemap.xml, robots.txt, canonical, hreflang sowie Ladezeitoptimierung. Diese Kenntnisse wende ich aktiv bei der Optimierung, Indexierung und Förderung meiner eigenen mehrsprachigen Portfolio-Website an.',

          'Je ne possède pas une grande expérience professionnelle spécifiquement en tant que spécialiste SEO. Cependant, dans le cadre de mon activité de développeur frontend, j’ai toujours accordé une attention particulière à l’optimisation technique, aux performances et aux indicateurs Google. Je possède actuellement des connaissances et des compétences pratiques en SEO technique, GEO, Google Search Console, Google PageSpeed Insights, Schema.org et JSON-LD, sitemap.xml, robots.txt, canonical, hreflang et optimisation de la vitesse de chargement. Je développe activement ces compétences en optimisant, en indexant et en promouvant mon propre portfolio multilingue.'
      )
    },

    {
      id: 7,
      title: localized(
          'Які формати роботи та співпраці ви розглядаєте?',
          'What types of employment and collaboration are you considering?',
          'Jakie formy zatrudnienia i współpracy rozważasz?',
          'Welche Arbeits- und Kooperationsformen kommen für Sie infrage?',
          'Quels types d’emploi et de collaboration envisagez-vous ?'
      ),
      description: localized(
          'Моїм пріоритетом є постійне офіційне працевлаштування та довгострокова співпраця з можливістю професійного розвитку й кар’єрного зростання, бажано з релокацією за кордон. Розглядаю як віддалену роботу, так і роботу в офісі. У зв’язку з тяжкою травмою коліна маю незначні обмеження пересування, що залежать від погодних умов.',

          'My priority is permanent, formal employment and long-term collaboration with opportunities for professional development and career growth, preferably with relocation abroad. I am open to both remote and office-based work. Due to a serious knee injury, I have minor mobility limitations that vary depending on weather conditions.',

          'Moim priorytetem jest stałe, formalne zatrudnienie oraz długoterminowa współpraca z możliwością rozwoju zawodowego i awansu, najlepiej z relokacją za granicę. Rozważam zarówno pracę zdalną, jak i pracę w biurze. Ze względu na poważny uraz kolana mam niewielkie ograniczenia w poruszaniu się, zależne od warunków pogodowych.',

          'Meine Priorität ist eine unbefristete, reguläre Beschäftigung sowie eine langfristige Zusammenarbeit mit Möglichkeiten zur beruflichen Weiterentwicklung und zum Karriereaufstieg, vorzugsweise mit einem Umzug ins Ausland. Ich bin sowohl für Remote-Arbeit als auch für die Arbeit im Büro offen. Aufgrund einer schweren Knieverletzung habe ich leichte Bewegungseinschränkungen, die von den Wetterbedingungen abhängen.',

          'Ma priorité est un emploi stable et déclaré ainsi qu’une collaboration à long terme offrant des possibilités de développement professionnel et d’évolution de carrière, idéalement avec une relocation à l’étranger. J’envisage aussi bien le télétravail que le travail au bureau. En raison d’une grave blessure au genou, je présente de légères limitations de mobilité qui varient selon les conditions météorologiques.'
      )
    },

    {
      id: 8,
      title: localized(
          'Чому ви залишили попереднє місце роботи та які були ваші обов’язки?',
          'Why did you leave your previous job, and what were your responsibilities?',
          'Dlaczego odszedłeś z poprzedniej pracy i jakie były Twoje obowiązki?',
          'Warum haben Sie Ihre vorherige Arbeitsstelle verlassen und welche Aufgaben hatten Sie?',
          'Pourquoi avez-vous quitté votre précédent emploi et quelles étaient vos responsabilités ?'
      ),
      description: localized(
          'На попередньому місці роботи обіймав посаду Frontend Developer із жовтня 2018 року до вересня 2026 року — майже 8 років. На жаль, достатніх практичних можливостей для розвитку в напрямі Full-stack-розробки не було. Окрім основної спеціалізації, за нагальної потреби виконував обов’язки контент-менеджера, дизайнера, SEO-спеціаліста та тестувальника. Ракетні обстріли негативно вплинули на кількість основних довгострокових проєктів. Менеджер фінансово компенсував наступні два місяці. Домовилися залишатися на зв’язку з перспективою відновлення співпраці в разі стабілізації робочого процесу.',

          'I worked as a Frontend Developer at my previous company from October 2018 to September 2026, for almost eight years. Unfortunately, there were limited practical opportunities to develop my full-stack skills. In addition to my main specialization, when urgently required, I performed tasks related to content management, design, SEO, and testing. Missile attacks negatively impacted the number of major long-term projects. My manager provided financial compensation for the following two months. We agreed to stay in touch with the possibility of resuming our collaboration once operations stabilize.',

          'W poprzedniej firmie pracowałem jako Frontend Developer od października 2018 roku do września 2026 roku, czyli przez prawie osiem lat. Niestety nie miałem wystarczających możliwości praktycznego rozwoju w kierunku full-stack development. Oprócz głównej specjalizacji, w razie pilnej potrzeby wykonywałem również zadania związane z zarządzaniem treścią, projektowaniem, SEO i testowaniem. Ataki rakietowe negatywnie wpłynęły na liczbę głównych projektów długoterminowych. Menedżer zapewnił mi rekompensatę finansową za kolejne dwa miesiące. Uzgodniliśmy, że pozostaniemy w kontakcie z możliwością wznowienia współpracy po ustabilizowaniu procesu pracy.',

          'Bei meinem vorherigen Arbeitgeber war ich von Oktober 2018 bis September 2026, also fast acht Jahre lang, als Frontend-Entwickler tätig. Leider gab es nur begrenzte praktische Möglichkeiten zur Weiterentwicklung im Full-Stack-Bereich. Neben meiner Hauptspezialisierung übernahm ich bei dringendem Bedarf auch Aufgaben im Content-Management, Design, SEO und Testing. Raketenangriffe wirkten sich negativ auf die Anzahl der wichtigsten langfristigen Projekte aus. Mein Manager gewährte mir eine finanzielle Entschädigung für die folgenden zwei Monate. Wir vereinbarten, in Kontakt zu bleiben und die Zusammenarbeit möglicherweise wieder aufzunehmen, sobald sich die Arbeitsabläufe stabilisieren.',

          'J’ai travaillé comme développeur frontend dans mon entreprise précédente d’octobre 2018 à septembre 2026, soit près de huit ans. Malheureusement, les possibilités pratiques de développement de mes compétences full-stack étaient limitées. En complément de ma spécialisation principale, j’assurais également, en cas de besoin urgent, des tâches liées à la gestion de contenu, au design, au SEO et aux tests. Les frappes de missiles ont eu un impact négatif sur le nombre de projets principaux à long terme. Mon responsable m’a accordé une compensation financière pour les deux mois suivants. Nous avons convenu de rester en contact avec la possibilité de reprendre notre collaboration une fois l’activité stabilisée.'
      )
    }
  ]
};
