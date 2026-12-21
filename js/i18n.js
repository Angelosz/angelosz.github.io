/*
  English / Spanish

  The English text is written directly in the HTML pages. Elements that
  can be translated carry data-i18n="some.key", and this file holds the
  Spanish text for each key.

    <h2 data-i18n="proj.other.title">Other projects</h2>

  Attributes (alt text, aria-label, the page description) use
  data-i18n-attr="attribute:key", with several pairs separated by ";".

    <img alt="..." data-i18n-attr="alt:proj.cell.alt">

  To change a Spanish text, edit it in the ES list below. To add a new
  translatable text, put a new data-i18n key on the element and add the
  same key to ES. The key must be written exactly the same in both places.

  The language is chosen in this order: ?lang=es or ?lang=en in the web
  address, the last language picked with the EN/ES buttons, the browser's
  language (Spanish if it starts with "es", English otherwise).
*/
(() => {
  const STORAGE_KEY = 'lang';
  const SUPPORTED = ['en', 'es'];
  const root = document.documentElement;

  // ---------------------------------------------------------------
  // Spanish texts
  // ---------------------------------------------------------------
  const ES = {
    // Page and menu
    'meta.title.home': 'Ángel Cabrera Gil – Desarrollador de videojuegos y aplicaciones',
    'meta.desc.home': 'Portfolio de Ángel Cabrera Gil, desarrollador de software y videojuegos con Unreal Engine, Unity, Android y C++.',
    'meta.title.projects': 'Proyectos – Ángel Cabrera Gil',
    'meta.desc.projects': 'Juegos y aplicaciones de Ángel Cabrera Gil: Triportation VR, CatBattles: Adventures y proyectos en Unreal Engine y Unity.',
    'meta.title.engine': 'Motor de videojuegos – Ángel Cabrera Gil',
    'meta.desc.engine': 'Un pequeño motor de videojuegos 2D escrito en C++ por Ángel Cabrera Gil, y los juegos hechos con él.',
    'skip': 'Saltar al contenido',
    'nav.main': 'Principal',
    'nav.about': 'Sobre mí',
    'nav.projects': 'Proyectos',
    'nav.engine': 'Motor',
    'nav.contact': 'Contacto',
    'lang.label': 'Idioma',
    'role': 'Desarrollador de videojuegos y aplicaciones',

    // Home: top and links to the other pages
    'home.hero.intro': 'Creo videojuegos en Unreal Engine y Unity, y aplicaciones para Android. Ahora también estoy construyendo mi propio motor de videojuegos 2D en C++.',
    'home.explore': 'Explora mi trabajo',
    'home.projects.title': 'Proyectos',
    'home.projects.text': 'Juegos y aplicaciones, desde un juego de Android publicado hasta prototipos en Unreal Engine y Unity.',
    'home.projects.cta': 'Ver todos los proyectos',
    'home.engine.title': 'Motor de videojuegos',
    'home.engine.status': 'En curso',
    'home.engine.text': 'Un pequeño motor en C++ para hacer juegos 2D.',
    'home.engine.cta': 'Sigue el motor',

    // Home: about
    'home.about.title': 'Sobre mí',
    'home.about.lede': 'Soy desarrollador de software especializado en programación de videojuegos, con experiencia en Unreal Engine y en el desarrollo de aplicaciones Android. También tengo experiencia en desarrollo web, manejo de datos y trabajo con frameworks ya hechos.',
    'home.about.p2': 'Actualmente estoy cursando un máster en Desarrollo de Videojuegos en Voxel School. Sigo creando proyectos personales mientras aprendo más C++ y cómo se construyen los motores y las herramientas para videojuegos.',
    'home.about.p3': 'Aprendo construyendo. Muchos de mis proyectos empiezan con un juego que me gusta y quiero entender desde dentro, y participo en game jams como la Canary Game Island 2024.',
    'home.about.p4': 'Me gusta transmitir lo que sé: he liderado y asesorado a compañeros, y he dado clases de Unreal Engine a estudiantes de distintas instituciones.',
    'home.tools.title': 'Con qué trabajo',
    'home.tools.android': 'Android y Kotlin',
    'home.tools.android.what': 'CatBattles: Adventures, con Jetpack Compose y Room',
    'home.tools.cpp.what': 'Mi propio motor de videojuegos 2D, en curso',

    // Home: experience
    'home.exp.title': 'Experiencia',
    'home.exp1.role': 'Juego para Android, proyecto independiente',
    'home.exp1.sub': 'CatBattles: Adventures, publicado en Google Play',
    'home.exp1.b1': 'Desarrollé un juego de estrategia por turnos completo con mecánicas de rol.',
    'home.exp1.b2': 'Implementé la lógica de combate, las habilidades y la progresión de los personajes.',
    'home.exp1.b3': 'Utilicé Kotlin, Jetpack Compose, Room Database y LiveData/Flow.',
    'home.exp1.b4': 'Optimicé el rendimiento y diseñé la experiencia de usuario.',
    'home.exp2.role': 'Desarrollador de software',
    'home.exp2.sub': 'Wise Dreams. Triportation VR, una visita virtual 3D inmersiva para el turismo en las Islas Canarias, hecha con Unreal Engine.',
    'home.exp2.b1': 'Diseñé e implementé los sistemas principales del juego y la lógica de la interfaz de usuario de una experiencia guiada de realidad virtual en 3D.',
    'home.exp2.b2': 'Desarrollé sistemas con Unreal Engine, C++ y programación visual con Blueprint.',
    'home.exp2.b3': 'Lideré y asesoré al equipo de desarrollo en flujos de trabajo con Blueprint y en desarrollo con C++.',
    'home.exp2.b4': 'Diseñé la arquitectura del proyecto y colaboré con otros departamentos en proyectos web y de software.',
    'home.exp2.b5': 'Usé Subversion para el control de versiones.',
    'home.exp2.result': 'Resultado: los sistemas principales que desarrollé para Triportation VR se usaron en el proyecto de demostración de la empresa, lo que ayudó a atraer nueva inversión.',
    'home.exp2.link': 'Ver el proyecto',
    'home.exp3.role': 'Artista de miniaturas autónomo',
    'home.exp3.text': 'Trabajé por cuenta propia, creando y vendiendo figuras pintadas a mano y aceptando encargos personalizados. Construí una audiencia activa en internet y me encargué de todas las partes del negocio, desde el trato con los clientes hasta el marketing.',

    // Home: education and skills
    'home.edu.title': 'Formación y habilidades',
    'home.edu.h': 'Formación',
    'home.edu1': 'Máster en Desarrollo de Videojuegos',
    'home.edu1.note': 'En curso',
    'home.edu2': 'Técnico Superior en Desarrollo de Videojuegos y Realidad Virtual',
    'home.edu3': 'Técnico Superior en Desarrollo de Aplicaciones Web (DAW)',
    'home.cert.h': 'Certificados y cursos',
    'home.course1': 'Android Compose Basics (100 horas)',
    'home.course.google': 'Curso oficial de Google',
    'home.skills.h': 'Habilidades',
    'home.skills.lang': 'Lenguajes de programación',
    'home.skills.game': 'Desarrollo de videojuegos',
    'home.skills.game.v': 'Unity, Unreal Engine, programación visual con Blueprint, realidad virtual',
    'home.skills.android': 'Desarrollo Android',
    'home.skills.tools': 'Herramientas y tecnologías',
    'home.langs.h': 'Idiomas',
    'home.langs.es': 'Español',
    'home.langs.native': 'Nativo',
    'home.langs.en': 'Inglés',
    'home.langs.pro': 'Profesional',

    // Home: contact
    'home.contact.title': 'Contacto',
    'home.contact.lede': 'Escríbeme, o encuentra mi trabajo en estos sitios.',
    'home.contact.email': 'Correo electrónico',
    'home.contact.linkedin': 'Perfil profesional',
    'home.contact.github': 'Código fuente',
    'home.contact.itch': 'Game jams y prototipos',

    // Labels shared by several pages
    'facts.art': 'Arte',
    'facts.builtwith': 'Hecho con',
    'facts.engine': 'Motor',
    'facts.idea': 'Idea',
    'facts.language': 'Lenguaje',
    'facts.madefor': 'Hecho para',
    'facts.platform': 'Plataforma',
    'facts.result': 'Resultado',
    'facts.role': 'Mi papel',
    'facts.status': 'Estado',
    'facts.studio': 'Estudio',
    'facts.whyhere': 'Por qué está aquí',
    'facts.year': 'Año',
    'video.play': 'Reproducir vídeo',

    // Projects page
    'proj.title': 'Proyectos',
    'proj.lede': 'Un juego de Android publicado, mi trabajo en un producto de realidad virtual y proyectos que hice para aprender.',
    'proj.work.title': 'Trabajo profesional',
    'proj.tri.alt': 'El mapa del mundo que se usa para elegir un destino en Triportation',
    'proj.tri.lede': 'Un programa de realidad virtual que lleva a la gente a algunos de los destinos turísticos más fascinantes del mundo desde su propia casa. Hecho con Unreal Engine para una experiencia inmersiva e interactiva.',
    'proj.tri.engine': 'Unreal Engine, C++ y Blueprint',
    'proj.tri.platform': 'Realidad virtual',
    'proj.tri.role': 'Diseño y desarrollo de sistemas, reescritura completa, mentoría',
    'proj.tri.result': 'Se usó como proyecto de demostración de la empresa, lo que ayudó a atraer nueva inversión',
    'proj.tri.p1': 'Diseñé (código y datos) y desarrollé los sistemas principales del proyecto, y llevé a cabo una reescritura completa de todo el proyecto.',
    'proj.tri.p2': 'No puedo compartir muchos detalles. Me encargué de la selección de destinos, que se muestra en el mapa, y de cómo interactúan los jugadores con los tours.',
    'proj.tri.p3': 'También asesoré a muchos de mis compañeros y di clases de Unreal Engine a estudiantes de distintas instituciones.',

    'proj.latest.title': 'Último proyecto',
    'proj.cat.lede': 'Un juego de Android sobre coleccionar gatos y combatir con ellos, al estilo de Pokémon.',
    'proj.cat.play': 'Encuéntralo en Google Play',
    'proj.cat.src': 'Código fuente en GitHub',
    'proj.cat.alt1': 'Pantalla de inicio de CatBattles: Adventures',
    'proj.cat.alt2': 'Pantalla de selección de campaña de CatBattles: Adventures',
    'proj.cat.alt3': 'Pantalla de la enciclopedia de CatBattles: Adventures',
    'proj.cat.cap1': 'Pantalla de inicio',
    'proj.cat.cap2': 'Selección de campaña',
    'proj.cat.cap3': 'Enciclopedia',

    'proj.other.title': 'Otros proyectos',
    'proj.filter.label': 'Filtrar proyectos por motor',
    'proj.filter.all': 'Todos',
    'proj.filter.android': 'Android y Kotlin',
    'proj.filter.cpp': 'Motor en C++',
    'proj.download': 'Descargar (Google Drive)',

    'proj.cell.alt': 'Captura de Cell by Cell, un juego idle hecho con Unreal Engine 5',
    'proj.cell.sum': 'Un juego idle en el que construyes estructuras para conseguir recursos. Para completar el mapa, tienes que explorar todas las celdas.',
    'proj.cell.idea': 'Un juego idle al que jugaba en el móvil, y pensé que sería divertido hacerlo y aprender con ello',
    'proj.cell.art': 'Hecho por mí',

    'proj.back.alt': 'Captura de Back From Hell, un juego de game jam hecho con Unity',
    'proj.back.sum': 'Un pequeño juego al estilo Isaac, hecho para la game jam Canary Game Island 2024.',
    'proj.back.madefor': 'Canary Game Island 2024, una game jam',
    'proj.back.why': 'Empezó como un juego para una game jam, y me gustó lo suficiente como para destacarlo',
    'proj.back.itch': 'Página en itch.io',

    'proj.hero.sum': 'Un juego al estilo Zelda. El primer nivel está disponible para descargar.',
    'proj.hero.v1': 'The Hero, vídeo 1',
    'proj.hero.v2': 'The Hero, vídeo 2',

    'proj.defend.sum': 'La base de un juego de tower defense.',
    'proj.defend.v': 'Vídeo de Defend the Realm',
    'proj.adv.sum': 'Un concepto para un juego móvil.',
    'proj.adv.v': 'Vídeo de The Adventurer',

    'proj.more.before': 'Hay más juegos de game jam en',
    'proj.more.link': 'mi página de itch.io',

    // Engine page
    'engine.title': 'Motor de videojuegos',
    'engine.lede': 'Un pequeño motor de videojuegos escrito en C++ para hacer juegos 2D.',
    'engine.about.title': 'Sobre el motor',
    'engine.alt': 'Ilustración de un editor de mapas de tiles, una de las herramientas para hacer juegos 2D',
    'engine.madefor': 'Juegos 2D',
    'engine.status': 'En desarrollo',
    'engine.p1': 'Estoy construyendo este motor por mi cuenta. Es una forma de aprender más C++ y de entender cómo se construyen los motores y las herramientas para hacer videojuegos.',
    'engine.games.title': 'Juegos hechos con él',
    'engine.games.empty': 'El primer juego hecho con el motor aparecerá aquí.',
    'engine.follow.title': 'Sigue el progreso',
    'engine.follow.lede': 'Las nuevas versiones y juegos se compartirán aquí, en GitHub y en itch.io.',
  };

  // Texts that js/main.js creates itself (buttons, announcements).
  // {n} and {title} are replaced by the script.
  const UI = {
    en: {
      'ui.seeMore': 'See more',
      'ui.seeLess': 'See less',
      'ui.showMore': 'Show more projects',
      'ui.showFewer': 'Show fewer projects',
      'ui.showing.one': 'Showing 1 project',
      'ui.showing.many': 'Showing {n} projects',
      'video.aria': "Play {title} (opens YouTube if it can't play here)",
    },
    es: {
      'ui.seeMore': 'Ver más',
      'ui.seeLess': 'Ver menos',
      'ui.showMore': 'Mostrar más proyectos',
      'ui.showFewer': 'Mostrar menos proyectos',
      'ui.showing.one': 'Mostrando 1 proyecto',
      'ui.showing.many': 'Mostrando {n} proyectos',
      'video.aria': 'Reproducir {title} (abre YouTube si no se puede reproducir aquí)',
    },
  };

  // ---------------------------------------------------------------
  // Machinery
  // ---------------------------------------------------------------
  const originalText = new WeakMap(); // element -> its English text
  const originalAttrs = new WeakMap(); // element -> { attribute: English value }

  const supported = (value) => (SUPPORTED.includes(value) ? value : null);

  const fromBrowser = () => {
    const list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
    for (const tag of list) {
      const match = /^(en|es)/i.exec(tag || '');
      if (match) return match[1].toLowerCase();
    }
    return 'en';
  };

  const fromStorage = () => {
    try { return supported(localStorage.getItem(STORAGE_KEY)); } catch (e) { return null; }
  };

  const remember = (lang) => {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* private mode: fine */ }
  };

  const fromAddress = () => supported(new URLSearchParams(location.search).get('lang'));

  const state = { lang: 'en' };

  function translateText(lang) {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      if (!originalText.has(el)) originalText.set(el, el.textContent);
      const spanish = ES[el.dataset.i18n];
      el.textContent = lang === 'es' && spanish !== undefined ? spanish : originalText.get(el);
    });
  }

  function translateAttributes(lang) {
    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      let originals = originalAttrs.get(el);
      if (!originals) {
        originals = {};
        originalAttrs.set(el, originals);
      }
      el.dataset.i18nAttr.split(';').forEach((pair) => {
        const [attr, key] = pair.split(':').map((part) => part.trim());
        if (!attr || !key) return;
        if (!(attr in originals)) originals[attr] = el.getAttribute(attr) || '';
        const spanish = ES[key];
        el.setAttribute(attr, lang === 'es' && spanish !== undefined ? spanish : originals[attr]);
      });
    });
  }

  function apply(lang) {
    state.lang = lang;
    root.lang = lang;
    translateText(lang);
    translateAttributes(lang);
    document.querySelectorAll('[data-lang]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
    });
  }

  // Text for a key in the current language. The second value is what to use
  // when the key has no text.
  function t(key, fallback) {
    const own = UI[state.lang] && UI[state.lang][key];
    if (own !== undefined) return own;
    if (state.lang === 'es' && ES[key] !== undefined) return ES[key];
    return fallback !== undefined ? fallback : key;
  }

  function set(lang, options) {
    if (!supported(lang)) return;
    const changed = lang !== state.lang;
    apply(lang);
    if (!(options && options.remember === false)) remember(lang);

    // Keep ?lang= in the address in step, so reloading does not undo the choice.
    if (new URLSearchParams(location.search).has('lang') && window.history && history.replaceState) {
      const url = new URL(location.href);
      url.searchParams.set('lang', lang);
      history.replaceState(null, '', url);
    }

    if (changed) document.dispatchEvent(new CustomEvent('i18n:change', { detail: { lang } }));
  }

  window.I18N = {
    t,
    set,
    get lang() { return state.lang; },
    keys: () => Object.keys(ES),
  };

  const fromLink = fromAddress();
  if (fromLink) remember(fromLink);
  apply(fromLink || fromStorage() || fromBrowser());

  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.addEventListener('click', () => set(button.dataset.lang));
  });

  // Shows the page again (see the small script in the <head> of each page).
  root.classList.remove('i18n-pending');
})();
