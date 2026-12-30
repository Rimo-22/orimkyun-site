/* ORIM KYUN — script.js v1.4 | 06.04.2026 */

const bookLinks = {
  // ebook / print: direkte Amazon-Links. print:null -> Button bleibt verborgen.
  de: { active:true,  ctaKey:'book.cta.ebook',
        ebook:'https://www.amazon.de/dp/B0GQRFBQFQ',
        print:null,   // Taschenbuch 5,5 x 8,5 noch nicht erschienen - Link hier eintragen, Button erscheint dann von selbst
        cover:'assets/books/kustodoiny/cover-de.jpg?v=20261230' },
  en: { active:true,  ctaKey:'book.cta.ebook',
        ebook:'https://www.amazon.com/dp/B0HXZMXNGR',
        print:'https://www.amazon.com/dp/3913068031',
        cover:'assets/books/kustodoiny/cover-en.jpg?v=20261230' },
  fr: { active:true,  ctaKey:'book.cta.ebook',
        ebook:'https://www.amazon.fr/dp/B0HW619F7S',
        print:'https://www.amazon.fr/dp/3913068015',
        cover:'assets/books/kustodoiny/cover-fr.jpg?v=20261230' },
  ua: { active:true,  ctaKey:'book.cta.ebook',
        ebook:'https://books2read.com/kustodoiny',   // 8 Shops, kein Kindle (KDP kann kein UA-eBook)
        print:'https://www.amazon.de/dp/3913068007',
        cover:'assets/books/kustodoiny/cover-ua.jpg?v=20261230' },
  ru: { active:true,  ctaKey:'book.cta.ebook',
        ebook:'https://books2read.com/u/mqy6OZ',   // 6 Shops, kein Kindle
        print:null,   // kein Print geplant
        cover:'assets/books/kustodoiny/cover-ru.jpg?v=20261230' },
  es: { active:false, cover:'assets/books/kustodoiny/cover-es.jpg?v=20261230' }
};

const SUPPORTED = ['en','de','ua','fr','ru','es'];

function detectLang() {
  const saved = localStorage.getItem('ok-lang');
  if (saved && SUPPORTED.includes(saved)) return saved;
  const browser = (navigator.language || 'en').toLowerCase().split('-')[0];
  const mapped  = browser === 'uk' ? 'ua' : browser;
  return SUPPORTED.includes(mapped) ? mapped : 'en';
}

const T = {"en": {"nav.book": "Book", "nav.media": "Media", "nav.author": "Author", "nav.contact": "Contact", "hero.name": "Orim Kyun", "hero.role": "Science Fiction Author", "hero.tagline": "Thirteen worlds. One origin. A threat nothing can withstand.", "hero.cta": "Discover the Book", "book.section": "Book", "book.title": "THE KUSTODOINY", "book.description": "Daniel lives an ordinary life—until a mysterious signal changes everything.\n\nHe learns that humanity is not alone. Not in the universe. Not even on Earth. Long before human history began, the Gayana civilization scattered the seeds of life across thirteen planets. Now that heritage is calling its guardians.\n\nTogether with four other ordinary young people from Berlin, New York, Seoul, and Buenos Aires, Daniel begins his training on Altera, a world beyond the stars, among the Kustodoiny—the guardians of the Origin. But what was meant to be preparation quickly becomes a fight for survival. Because something ancient has awakened.\n\nAnd it knows no mercy.", "book.cta": "View the Book", "book.coming_soon": "Coming Soon", "media.section": "Media", "media.intro": "Selected visual and video material.", "author.section": "Author", "author.name": "Orim Kyun", "author.bio": "Orim Kyun is the pen name of a European science fiction author who sees the world through the lens of multiple languages and cultures. More than ten years ago, an idea found him — and refused to let go until it made him pick up the pen. With the Gayana Heritage Series, he builds a universe where Earth was never alone — and those who discover the truth are never the same again. As a writer, he seeks the point where the vastness of the cosmos meets an ordinary person. THE KUSTODOINY — and this is only the beginning.", "contact.section": "Contact", "contact.line": "For official inquiries and communication.", "footer.copyright": "© Orim Kyun", "media.trailer.title": "Official Trailer", "media.channel.text": "More videos on the official YouTube channel", "media.channel.btn": "Visit Channel", "privacy.label": "Privacy Policy", "waitlist.message": "The English edition will be available soon.", "waitlist.placeholder": "Your email", "waitlist.button": "Notify me", "waitlist.success": "Thank you. We will notify you as soon as it is available.", "waitlist.consent": "I’d like to be notified when the book is released.", "waitlist.heading": "The English edition will be available soon.", "waitlist.microtext": "No promotional emails. No mailing list. Your email will not be shared with third parties.", "privacy.url": "privacy-policy.html", "contact.label": "Contact", "contact.title": "Contact", "contact.intro": "For reader messages, press inquiries and rights or translation requests.", "contact.label.name": "Name", "contact.label.email": "E-mail", "contact.label.subject": "Subject", "contact.subject.reader": "Reader message", "contact.subject.press": "Press & media", "contact.subject.rights": "Rights & translation", "contact.subject.other": "Other", "contact.label.message": "Message", "contact.button": "Send message", "contact.success": "Thank you. Your message has been sent — a reply will go to the address you provided.", "contact.error": "The message could not be sent. Please write directly to contact@orimkyun.com.", "contact.privacy.note": "Your details are used only to answer your message.", "contact.direct": "Or write directly:", "contact.formlink": "Contact form", "book.cta.ebook": "eBook (Kindle)", "book.cta.print": "Paperback", "book.series_note": "Awakening is Book 1 of the Gayana Heritage series: a space opera in which friendship and courage matter as much as the stars. A larger story begins here."}, "de": {"nav.book": "Buch", "nav.media": "Medien", "nav.author": "Autor", "nav.contact": "Kontakt", "hero.name": "Orim Kyun", "hero.role": "Science-Fiction-Autor", "hero.tagline": "Dreizehn Welten. Ein Ursprung. Eine Bedrohung, die alles verschlingen wird.", "hero.cta": "Zum Buch", "book.section": "Buch", "book.title": "DIE KUSTODOINY", "book.description": "Daniel führt ein ganz normales Leben – bis ein mysteriöses Signal alles verändert.\n\nEr erfährt, dass die Menschheit nicht allein ist. Nicht im Universum und nicht einmal auf der Erde. Lange bevor die Geschichte der Menschheit begann, säte eine uralte Zivilisation – die Gayaner – auf dreizehn Planeten Leben. Nun ruft ihr Erbe seine Wächter zusammen.\n\nAuf Altera, einer Welt jenseits der Sterne, beginnt Daniel gemeinsam mit vier anderen jungen Menschen aus Berlin, New York, Seoul und Buenos Aires seine Ausbildung bei den Kustodoiny – den Hütern des Ursprungs. Doch aus dem Training wird schnell ein Kampf ums Überleben. Denn etwas Altes ist erwacht.\n\nUnd es kennt kein Erbarmen.", "book.cta": "Buch ansehen", "book.coming_soon": "Demnächst verfügbar", "media.section": "Medien", "media.intro": "Ausgewähltes visuelles und videobasiertes Material.", "author.section": "Autor", "author.name": "Orim Kyun", "author.bio": "Orim Kyun ist das Pseudonym eines europäischen Science-Fiction-Autors, der die Welt durch das Prisma mehrerer Sprachen und Kulturen betrachtet. Vor mehr als zehn Jahren fand ihn eine Idee — und ließ nicht mehr los, bis sie ihn zum Schreiben zwang. Mit der Gayana-Erbe-Reihe erschafft er ein Universum, in dem die Erde nie allein war — und diejenigen, die das erfahren, nie mehr dieselben sein werden. Als Autor sucht er den Punkt, an dem die Weite des Universums auf den gewöhnlichen Menschen trifft. DIE KUSTODOINY — und das ist erst der Anfang.", "contact.section": "Kontakt", "contact.line": "Für offizielle Anfragen und Kommunikation.", "footer.copyright": "© Orim Kyun", "media.trailer.title": "Offizieller Trailer", "media.channel.text": "Weitere Videos auf dem offiziellen YouTube-Kanal", "media.channel.btn": "Zum Kanal", "privacy.label": "Datenschutz", "waitlist.message": "Noch nicht auf Englisch verfügbar.", "waitlist.placeholder": "Ihre E-Mail-Adresse", "waitlist.button": "Benachrichtigen", "waitlist.success": "Danke. Wir benachrichtigen Sie, wenn verfügbar.", "waitlist.consent": "Ich stimme dem Erhalt von Veröffentlichungsbenachrichtigungen zu.", "privacy.url": "datenschutz.html", "contact.label": "Kontakt", "contact.title": "Kontakt", "contact.intro": "Für Lesernachrichten, Presseanfragen sowie Rechte- und Übersetzungsanfragen.", "contact.label.name": "Name", "contact.label.email": "E-Mail", "contact.label.subject": "Betreff", "contact.subject.reader": "Lesernachricht", "contact.subject.press": "Presse & Medien", "contact.subject.rights": "Rechte & Übersetzung", "contact.subject.other": "Sonstiges", "contact.label.message": "Nachricht", "contact.button": "Nachricht senden", "contact.success": "Danke. Ihre Nachricht wurde gesendet — die Antwort geht an die angegebene Adresse.", "contact.error": "Die Nachricht konnte nicht gesendet werden. Bitte schreiben Sie direkt an contact@orimkyun.com.", "contact.privacy.note": "Ihre Angaben werden ausschließlich zur Beantwortung Ihrer Nachricht verwendet.", "contact.direct": "Oder direkt per E-Mail:", "contact.formlink": "Kontaktformular", "book.cta.ebook": "eBook (Kindle)", "book.cta.print": "Taschenbuch", "book.series_note": "Erwachen ist der erste Band der Gayana-Erbe-Reihe: eine Space Opera über Freundschaft, Mut und den Aufbruch zu den Sternen. Ein großes Abenteuer beginnt."}};

Object.assign(T, {"ua": {"nav.book": "Книга", "nav.media": "Медіа", "nav.author": "Автор", "nav.contact": "Контакт", "hero.name": "Орім Кюн", "hero.role": "Автор наукової фантастики", "hero.tagline": "Тринадцять світів. Один захист. Нове покоління вступає в гру.", "hero.cta": "Відкрити книгу", "book.section": "Книга", "book.title": "КУСТОДОЇНИ", "book.description": "КУСТОДОЇНИ — науково-фантастичний роман, що відкриває всесвіт, який існує поруч із нашим. Цивілізація Гаяна розселила людство по тринадцяти планетах і залишила систему захисту від загроз із глибин космосу. Земля серед них. Система витримала тисячоліття — але лише разом із людьми вона стає по-справжньому досконалою. Захисники з усіх світів несуть цю ношу вже не перше покоління. Тепер хлопець із Києва разом з іншими з Берліна, Нью-Йорка, Сеула та Буенос-Айреса вирушає на далеку планету Альтера. Там, за допомогою технологій з'єднання свідомості та доповненої реальності, вони мають стати тим, чого система потребує. Але всесвіт приховує таємниці, темніші за будь-які очікування. І не всі загрози приходять ззовні. Перша книга серії «Спадщина Гаяни».", "book.cta": "Переглянути книгу", "book.coming_soon": "Незабаром", "media.section": "Медіа", "media.intro": "Вибрані візуальні та відеоматеріали.", "author.section": "Автор", "author.name": "Орім Кюн", "author.bio": "Орім Кюн — псевдонім європейського автора наукової фантастики, який дивиться на світ крізь призму кількох мов і культур. Більше ніж десять років тому одна ідея знайшла його — і не відпустила, поки не змусила взятись за перо. Серією «Спадщина Гаяни» він будує всесвіт, де Земля ніколи не була самотньою — а ті, хто це дізнається, вже ніколи не будуть колишніми. Як автор він шукає точку, де масштаб всесвіту зустрічає звичайну людину. КУСТОДОЇНИ — і це лише початок.", "contact.section": "Контакт", "contact.line": "Для офіційних звернень і комунікації.", "footer.copyright": "© Orim Kyun", "privacy.label": "Політика конфіденційності", "media.trailer.title": "Офіційний трейлер", "media.channel.text": "Більше відео на офіційному каналі YouTube", "media.channel.btn": "Перейти на канал", "waitlist.message": "Ще недоступно цією мовою.", "waitlist.placeholder": "Ваша електронна адреса", "waitlist.button": "Повідомити мене", "waitlist.success": "Дякую. Ми повідомимо, коли стане доступно.", "waitlist.consent": "Я погоджуюсь отримувати повідомлення.", "privacy.url": "privacy-ua.html", "contact.label": "Контакт", "contact.title": "Контакт", "contact.intro": "Для читацьких листів, запитів преси та питань щодо прав і перекладів.", "contact.label.name": "Ім'я", "contact.label.email": "E-mail", "contact.label.subject": "Тема", "contact.subject.reader": "Читацький лист", "contact.subject.press": "Преса та медіа", "contact.subject.rights": "Права та переклади", "contact.subject.other": "Інше", "contact.label.message": "Повідомлення", "contact.button": "Надіслати", "contact.success": "Дякую. Повідомлення надіслано — відповідь надійде на вказану адресу.", "contact.error": "Не вдалося надіслати повідомлення. Напишіть, будь ласка, напряму на contact@orimkyun.com.", "contact.privacy.note": "Ваші дані використовуються лише для відповіді на ваше повідомлення.", "contact.direct": "Або напишіть напряму:", "contact.formlink": "Контактна форма", "book.cta.ebook": "Електронна книга", "book.cta.print": "Паперова книга"}, "fr": {"nav.book": "Livre", "nav.media": "Médias", "nav.author": "Auteur", "nav.contact": "Contact", "hero.name": "Orim Kyun", "hero.role": "Auteur de science-fiction", "hero.tagline": "Treize mondes. Une seule origine. Une menace à laquelle rien ne peut résister.", "hero.cta": "Découvrir le livre", "book.section": "Livre", "book.title": "LES KUSTODOINY", "book.description": "Daniel mène une vie ordinaire – jusqu’au jour où un mystérieux signal change tout.\n\nIl découvre que l’humanité n’est pas seule. Ni dans l’univers, ni même sur Terre. Bien avant l’aube de l’humanité, la civilisation de Gayana a semé la vie sur treize planètes. Aujourd’hui, cet héritage appelle ses gardiens.\n\nAvec quatre autres jeunes gens ordinaires, venus de Berlin, New York, Séoul et Buenos Aires, Daniel entame sa formation sur Altera, monde par-delà les étoiles, parmi les Kustodoiny, gardiens de l’Origine. Mais ce qui ne devait être qu’un entraînement se transforme bientôt en lutte pour la survie. Car quelque chose d’ancien s’est éveillé.\n\nQuelque chose qui ignore la pitié.", "book.cta": "Voir le livre", "book.coming_soon": "Bientôt disponible", "media.section": "Médias", "media.intro": "Sélection de contenus visuels et vidéo.", "author.section": "Auteur", "author.name": "Orim Kyun", "author.bio": "Orim Kyun est le pseudonyme d’un auteur européen de science-fiction qui regarde le monde à travers le prisme de plusieurs langues et cultures. Il y a plus de dix ans, une idée l’a trouvé — et ne l’a plus lâché jusqu’à ce qu’elle le pousse à écrire. Avec la série « L’Héritage Gayana », il bâtit un univers où la Terre n’a jamais été seule — et où ceux qui le découvrent ne seront plus jamais les mêmes. En tant qu’auteur, il cherche le point où l’immensité du cosmos rencontre l’être humain ordinaire. LES KUSTODOINY — et ce n’est que le début.", "contact.section": "Contact", "contact.line": "Pour les demandes officielles et la communication.", "footer.copyright": "© Orim Kyun", "media.trailer.title": "Bande-annonce officielle", "media.channel.text": "Plus de vidéos sur la chaîne YouTube officielle", "media.channel.btn": "Visiter la chaîne", "privacy.label": "Politique de confidentialité", "waitlist.message": "L’édition française sera bientôt disponible.", "waitlist.placeholder": "Votre adresse e-mail", "waitlist.button": "M’avertir", "waitlist.success": "Merci. Nous vous informerons dès que le livre sera disponible.", "waitlist.consent": "Je souhaite recevoir une notification lorsque le livre paraîtra.", "waitlist.heading": "L’édition française sera bientôt disponible.", "waitlist.microtext": "Aucun e-mail promotionnel. Aucune liste de diffusion. Votre adresse e-mail n’est pas communiquée à des tiers.", "privacy.url": "privacy-fr.html", "contact.label": "Contact", "contact.title": "Contact", "contact.intro": "Pour les messages de lecteurs, les demandes presse et les questions de droits et de traduction.", "contact.label.name": "Nom", "contact.label.email": "E-mail", "contact.label.subject": "Objet", "contact.subject.reader": "Message de lecteur", "contact.subject.press": "Presse et médias", "contact.subject.rights": "Droits et traduction", "contact.subject.other": "Autre", "contact.label.message": "Message", "contact.button": "Envoyer", "contact.success": "Merci. Votre message a été envoyé — la réponse sera adressée à l’adresse indiquée.", "contact.error": "Le message n’a pas pu être envoyé. Merci d’écrire directement à contact@orimkyun.com.", "contact.privacy.note": "Vos données sont utilisées uniquement pour répondre à votre message.", "contact.direct": "Ou écrivez directement :", "contact.formlink": "Formulaire de contact", "book.cta.ebook": "eBook (Kindle)", "book.cta.print": "Broché", "book.series_note": "L’Éveil est le premier livre de la série « L’Héritage Gayana » : un space opera où l’amitié et le courage comptent autant que les étoiles. Une grande aventure commence."}, "ru": {"nav.book": "Книга", "nav.media": "Медиа", "nav.author": "Автор", "nav.contact": "Контакт", "hero.name": "Орим Кюн", "hero.role": "Автор научной фантастики", "hero.tagline": "Тринадцать миров. Одна защита. Новое поколение вступает в игру.", "hero.cta": "Открыть книгу", "book.section": "Книга", "book.title": "КУСТОДОИНЫ", "book.description": "КУСТОДОИНЫ — научно-фантастический роман, открывающий вселенную, которая существует рядом с нашей. Цивилизация Гаяна расселила человечество по тринадцати планетам и оставила систему защиты от угроз из глубин космоса. Земля — одна из них. Система выдержала тысячелетия — но лишь вместе с людьми она обретает истинную силу. Поколение за поколением защитники со всех тринадцати миров несут эту вахту. Теперь парень из Киева вместе с другими из Берлина, Нью-Йорка, Сеула и Буэнос-Айреса отправляется на далёкую планету Альтера. Там, с помощью технологий сопряжения сознания и дополненной реальности, им предстоит стать тем, в чём система нуждается. Но вселенная хранит тайны темнее любых ожиданий. И не все угрозы приходят извне. Первая книга серии «Наследие Гаяны».", "book.cta": "Смотреть книгу", "book.coming_soon": "Скоро", "media.section": "Медиа", "media.intro": "Избранные визуальные и видеоматериалы.", "author.section": "Автор", "author.name": "Орим Кюн", "author.bio": "Орим Кюн — псевдоним европейского автора научной фантастики, который смотрит на мир сквозь призму нескольких языков и культур. Более десяти лет назад одна идея нашла его — и не отпускала, пока не заставила взяться за перо. Серией «Наследие Гаяны» он строит вселенную, в которой Земля никогда не была одинока — а те, кто это узнаёт, уже никогда не будут прежними. Как автор он ищет точку, где масштаб вселенной встречает обычного человека. КУСТОДОИНЫ — и это лишь начало.", "contact.section": "Контакт", "contact.line": "Для официальных обращений и коммуникации.", "footer.copyright": "© Orim Kyun", "media.trailer.title": "Официальный трейлер", "media.channel.text": "Больше видео на официальном канале YouTube", "media.channel.btn": "Перейти на канал", "privacy.label": "Политика конфиденциальности", "waitlist.message": "Русская версия книги скоро будет доступна.", "waitlist.placeholder": "Ваш e-mail", "waitlist.button": "Сообщить мне", "waitlist.success": "Спасибо. Мы сообщим, как только книга станет доступна.", "waitlist.consent": "Хочу получить уведомление, когда книга выйдет.", "waitlist.heading": "Русская версия книги скоро будет доступна.", "waitlist.microtext": "Без рекламных писем и рассылок. Ваш e-mail не передаётся третьим лицам.", "privacy.url": "privacy-ru.html", "contact.label": "Контакт", "contact.title": "Контакт", "contact.intro": "Для читательских писем, запросов прессы и вопросов о правах и переводах.", "contact.label.name": "Имя", "contact.label.email": "E-mail", "contact.label.subject": "Тема", "contact.subject.reader": "Читательское письмо", "contact.subject.press": "Пресса и медиа", "contact.subject.rights": "Права и переводы", "contact.subject.other": "Другое", "contact.label.message": "Сообщение", "contact.button": "Отправить", "contact.success": "Спасибо. Сообщение отправлено — ответ придёт на указанный адрес.", "contact.error": "Не удалось отправить сообщение. Пожалуйста, напишите напрямую на contact@orimkyun.com.", "contact.privacy.note": "Ваши данные используются только для ответа на ваше сообщение.", "contact.direct": "Или напишите напрямую:", "contact.formlink": "Контактная форма", "book.cta.ebook": "Электронная книга", "book.cta.print": "Бумажная книга"}, "es": {"nav.book": "Libro", "nav.media": "Medios", "nav.author": "Autor", "nav.contact": "Contacto", "hero.name": "Orim Kyun", "hero.role": "Autor de ciencia ficción", "hero.tagline": "Trece mundos. Una sola defensa. Una nueva generación entra en acción.", "hero.cta": "Descubrir el libro", "book.section": "Libro", "book.title": "LOS KUSTODOINY", "book.description": "LOS KUSTODOINY es una novela de ciencia ficción que abre las puertas a un universo que existe junto al nuestro. La civilización Gayana dispersó a la humanidad por trece planetas y dejó tras de sí un sistema de defensa contra las amenazas que acechan desde las profundidades del espacio. La Tierra es uno de ellos. El sistema ha resistido milenios, pero solo junto a los humanos alcanza su verdadero potencial. Generación tras generación, protectores de los trece mundos han sostenido esta vigilia. Ahora, un joven de Kyiv, junto a otros de Berlín, Nueva York, Seúl y Buenos Aires, parte hacia el lejano planeta Altera. Allí, mediante tecnologías de enlace de conciencia y realidad aumentada, deberán convertirse en lo que el sistema necesita. Pero el universo guarda secretos más oscuros de lo que cualquiera podría haber imaginado. Y no todas las amenazas vienen de fuera. Primer libro de la serie «Herencia de Gayana».", "book.cta": "Ver el libro", "book.coming_soon": "Próximamente", "media.section": "Medios", "media.intro": "Selección de material visual y de video.", "author.section": "Autor", "author.name": "Orim Kyun", "author.bio": "Orim Kyun es el seudónimo de un autor europeo de ciencia ficción que observa el mundo a través del prisma de varios idiomas y culturas. Hace más de diez años, una idea lo encontró — y no lo soltó hasta obligarlo a escribir. Con la serie «Herencia de Gayana» construye un universo en el que la Tierra nunca estuvo sola — y quienes lo descubren jamás vuelven a ser los mismos. Como autor, busca el punto donde la inmensidad del cosmos se encuentra con una persona común. LOS KUSTODOINY — y esto es solo el comienzo.", "contact.section": "Contacto", "contact.line": "Para consultas oficiales y comunicación.", "footer.copyright": "© Orim Kyun", "media.trailer.title": "Tráiler oficial", "media.channel.text": "Más videos en el canal oficial de YouTube", "media.channel.btn": "Visitar el canal", "privacy.label": "Política de privacidad", "waitlist.message": "La edición en español estará disponible pronto.", "waitlist.placeholder": "Tu correo electrónico", "waitlist.button": "Avisarme", "waitlist.success": "Gracias. Te avisaremos en cuanto esté disponible.", "waitlist.consent": "Quiero recibir un aviso cuando se publique el libro.", "waitlist.heading": "La edición en español estará disponible pronto.", "waitlist.microtext": "Sin correos promocionales. Sin suscripciones. Tu correo no se comparte con terceros.", "privacy.url": "privacy-es.html", "contact.label": "Contacto", "contact.title": "Contacto", "contact.intro": "Para mensajes de lectores, consultas de prensa y solicitudes de derechos y traducción.", "contact.label.name": "Nombre", "contact.label.email": "Correo electrónico", "contact.label.subject": "Asunto", "contact.subject.reader": "Mensaje de lector", "contact.subject.press": "Prensa y medios", "contact.subject.rights": "Derechos y traducción", "contact.subject.other": "Otro", "contact.label.message": "Mensaje", "contact.button": "Enviar mensaje", "contact.success": "Gracias. Tu mensaje ha sido enviado — recibirás una respuesta en la dirección indicada.", "contact.error": "No se pudo enviar el mensaje. Por favor, escribe directamente a contact@orimkyun.com.", "contact.privacy.note": "Tus datos se utilizan únicamente para responder a tu mensaje.", "contact.direct": "O escribe directamente:", "contact.formlink": "Formulario de contacto", "book.cta.ebook": "eBook (Kindle)", "book.cta.print": "Edición impresa"}});

let currentLang = 'en';

function applyLang(lang) {
  currentLang = lang;
  const t = T[lang];
  if (!t) return;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.textContent = t[key];
  });

  // Buchbeschreibung: Absaetze aus \n\n bauen (kein innerHTML)
  const descEl = document.getElementById('book-desc');
  if (descEl) {
    descEl.textContent = '';
    (t['book.description'] || '').split('\n\n').forEach(par => {
      const s = par.trim();
      if (!s) return;
      const p = document.createElement('p');
      p.className = 'book-desc-p';
      p.textContent = s;
      descEl.appendChild(p);
    });
  }
  const noteEl = document.getElementById('book-series-note');
  if (noteEl) {
    const note = t['book.series_note'];
    noteEl.textContent   = note || '';
    noteEl.style.display = note ? 'block' : 'none';
  }
  document.documentElement.setAttribute('lang', lang === 'ua' ? 'uk' : lang);
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });
  // YouTube — встановлюємо мову тільки якщо iframe ще не завантажений
  const ytLangMap = {'en':'en','de':'de','ua':'uk','fr':'fr','ru':'ru','es':'es'};
  const ytLang = ytLangMap[lang] || 'en';
  const ytFrame = document.getElementById('yt-trailer');
  if (ytFrame && !ytFrame.dataset.loaded) {
    ytFrame.src = 'https://www.youtube.com/embed/43EBU-mqbJg?rel=0&modestbranding=1&cc_load_policy=1&hl=' + ytLang;
    ytFrame.dataset.loaded = 'true';
    ytFrame.dataset.lang = ytLang;
  } else if (ytFrame && ytFrame.dataset.lang !== ytLang) {
    // Мова змінилась — оновлюємо тільки якщо справді інша
    ytFrame.src = 'https://www.youtube.com/embed/43EBU-mqbJg?rel=0&modestbranding=1&cc_load_policy=1&hl=' + ytLang;
    ytFrame.dataset.lang = ytLang;
  }

  // Waitlist — оновлюємо hidden language поле
  const wlLang = document.getElementById('waitlist-lang');
  if (wlLang) wlLang.value = lang;

  const coverEl = document.getElementById('book-cover-img');
  const info = bookLinks[lang];
  if (coverEl && info && info.cover) coverEl.src = info.cover;
  if (coverEl && t['book.title']) coverEl.alt = t['book.title'];
  // Footer legal — Impressum завжди видимий
  // Посилання на Privacy динамічне: правильний файл і назва по мові
  // Waitlist privacy link — оновлюємо по мові
  const wlPrivLink = document.getElementById('waitlist-privacy-link');
  if (wlPrivLink) {
    wlPrivLink.href        = t['privacy.url']   || 'privacy-policy.html';
    wlPrivLink.textContent = t['privacy.label'] || 'Privacy Policy';
  }

  // Contact page — hidden language field, privacy link, page title
  const cfLang = document.getElementById('contact-lang');
  if (cfLang) cfLang.value = lang;

  const cfPriv = document.getElementById('contact-privacy-link');
  if (cfPriv) {
    cfPriv.href        = t['privacy.url']   || 'privacy-policy.html';
    cfPriv.textContent = t['privacy.label'] || 'Privacy Policy';
  }

  if (document.getElementById('contact-form') && t['contact.title']) {
    document.title = t['contact.title'] + ' \u2014 Orim Kyun';
  }

  const elDatenschutz = document.getElementById('footer-datenschutz');
  const elPrivacy     = document.getElementById('footer-privacy');
  const isDE = lang === 'de';
  if (elDatenschutz) elDatenschutz.style.display = isDE ? 'inline' : 'none';
  if (elPrivacy) {
    elPrivacy.style.display = isDE ? 'none' : 'inline';
    elPrivacy.href        = t['privacy.url']   || 'privacy-policy.html';
    elPrivacy.textContent = t['privacy.label'] || 'Privacy Policy';
  }

  const bookCta      = document.getElementById('book-cta');
  const bookCtaPrint = document.getElementById('book-cta-print');
  const waitlistWrap = document.getElementById('waitlist-wrap');
  if (!bookCta) return;
  if (info && info.active) {
    bookCta.href = info.ebook;
    bookCta.target = '_blank';
    bookCta.rel = 'noopener noreferrer';
    bookCta.textContent = t[info.ctaKey] || t['book.cta'] || 'View the Book';
    bookCta.removeAttribute('data-coming-soon');
    bookCta.style.display = 'inline-block';
    if (bookCtaPrint) {
      if (info.print) {
        bookCtaPrint.href = info.print;
        bookCtaPrint.target = '_blank';
        bookCtaPrint.rel = 'noopener noreferrer';
        bookCtaPrint.textContent = t['book.cta.print'] || 'Paperback';
        bookCtaPrint.style.display = 'inline-block';
      } else {
        bookCtaPrint.style.display = 'none';
      }
    }
    if (waitlistWrap) waitlistWrap.style.display = 'none';
  } else {
    bookCta.style.display = 'none';
    if (bookCtaPrint) bookCtaPrint.style.display = 'none';
    if (waitlistWrap) {
      waitlistWrap.style.display = 'block';
      const heading = waitlistWrap.querySelector('.waitlist-heading');
      const inp     = waitlistWrap.querySelector('.waitlist-input');
      const btn     = waitlistWrap.querySelector('.waitlist-btn');
      const con     = waitlistWrap.querySelector('.waitlist-consent-label');
      const micro   = waitlistWrap.querySelector('.waitlist-microtext');
      if (heading) heading.textContent = t['waitlist.heading']   || '';      if (inp)     inp.placeholder     = t['waitlist.placeholder']|| 'Your email';
      if (btn)     btn.textContent     = t['waitlist.button']    || 'Notify me';
      if (con)     con.textContent     = t['waitlist.consent']   || '';
      if (micro)   micro.textContent   = t['waitlist.microtext'] || '';
    }
  }
}

function setLang(lang) { applyLang(lang); localStorage.setItem('ok-lang', lang); }

const hamburger = document.getElementById('hamburger');
const navbar    = document.getElementById('navbar');

if (hamburger && navbar) {
  hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    navbar.classList.toggle('nav-open');
  });
}

// Закриття меню при кліку на посилання
document.querySelectorAll('.nav-links a').forEach(l =>
  l.addEventListener('click', () => navbar.classList.remove('nav-open'))
);

// Закриття меню при кліку поза navbar
document.addEventListener('click', (e) => {
  if (navbar && navbar.classList.contains('nav-open') && !navbar.contains(e.target)) {
    navbar.classList.remove('nav-open');
  }
});
window.addEventListener('scroll', () => {
  if (navbar) navbar.style.background = window.scrollY > 60 ? 'rgba(7,9,12,0.97)' : 'rgba(7,9,12,0.88)';
}, { passive: true });

/* ── WAITLIST FORM + INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  applyLang(detectLang());

  initWaitlistForm();
  initContactForm();
});

function initWaitlistForm() {
  const waitlistForm = document.getElementById('waitlist-form');
  if (!waitlistForm) return;

  waitlistForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const t         = T[currentLang] || T['en'];
    const consentCb = document.getElementById('waitlist-consent-cb');
    const consentLbl = waitlistForm.querySelector('.waitlist-consent');

    if (!consentCb || !consentCb.checked) {
      if (consentLbl) {
        consentLbl.classList.remove('shake');
        void consentLbl.offsetWidth;
        consentLbl.classList.add('shake');
        consentLbl.addEventListener('animationend',
          () => consentLbl.classList.remove('shake'),
          { once: true }
        );
      }
      return;
    }

    try {
      const res = await fetch(waitlistForm.action, {
        method:  'POST',
        body:    new FormData(waitlistForm),
        headers: { 'Accept': 'application/json' }
      });
      if (res.ok) {
        waitlistForm.style.display = 'none';
        const succ = document.getElementById('waitlist-success');
        if (succ) {
          succ.textContent   = t['waitlist.success'] || 'Thank you!';
          succ.style.display = 'block';
        }
      }
    } catch (err) { console.warn('Waitlist error:', err); }
  });
}

/* ── CONTACT FORM ── */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const btn      = form.querySelector('.cf-btn');
  const succEl   = document.getElementById('contact-success');
  const errEl    = document.getElementById('contact-error');
  const subjSel  = document.getElementById('contact-subject');
  const subjLine = document.getElementById('contact-subject-line');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const t = T[currentLang] || T['en'];

    // Betreffzeile der E-Mail: Kategorie + Sprache -> einfaches Filtern im Postfach
    if (subjLine) {
      const cat = subjSel ? subjSel.value : 'Other';
      subjLine.value = 'Kontakt [' + cat + '] [' + currentLang.toUpperCase() + '] — Orim Kyun';
    }

    if (errEl) errEl.style.display = 'none';
    if (btn) { btn.disabled = true; btn.style.opacity = '0.5'; }

    try {
      const res = await fetch(form.action, {
        method:  'POST',
        body:    new FormData(form),
        headers: { 'Accept': 'application/json' }
      });
      if (res.ok) {
        form.style.display = 'none';
        if (succEl) {
          succEl.textContent   = t['contact.success'] || 'Thank you.';
          succEl.style.display = 'block';
        }
        return;
      }
      throw new Error('HTTP ' + res.status);
    } catch (err) {
      console.warn('Contact form error:', err);
      if (errEl) {
        errEl.textContent   = t['contact.error'] || 'The message could not be sent.';
        errEl.style.display = 'block';
      }
    } finally {
      if (btn) { btn.disabled = false; btn.style.opacity = ''; }
    }
  });
}
