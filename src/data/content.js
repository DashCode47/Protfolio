import blu from '../assets/blu.webp';
import bluBenefits from '../assets/blu-benefits.webp';
import dinersWeb from '../assets/diners-web.webp';
import chatAnalizer from '../assets/chatanalizer.webp';
import fitzo from '../assets/fitzo.webp';

// Every visible string is { en, es }. App picks one with t().
const both = (text) => ({ en: text, es: text });

export const email = 'daviddev47@hotmail.com';
export const linkedin = 'https://www.linkedin.com/in/david-lozada471/';
export const github = 'https://github.com/DashCode47';

export const ui = {
  pageTitle: { en: 'David Lozada, Full-Stack AI Engineer', es: 'David Lozada, Ingeniero Full-Stack de IA' },
  portrait: { en: 'David sitting in a white chair, reading a book', es: 'David leyendo un libro en una silla blanca' },
  lead: {
    en: 'Full-stack AI engineer. I build the app you tap, the API it calls, and the model and banking core behind it.',
    es: 'Ingeniero full-stack de IA. Construyo la app que tocas, la API que llama, y el modelo y el core bancario que hay detrás.',
  },
  cv: { en: 'Download CV', es: 'Descargar CV' },
  facts: [
    { en: 'Now at ioet. 5+ years in fintech and SaaS.', es: 'Ahora en ioet. Más de 5 años en fintech y SaaS.' },
    { en: 'Quito, UTC−5: New York time in winter, Chicago time in summer.', es: 'Quito, UTC−5: hora de Nueva York en invierno y de Chicago en verano.' },
    { en: 'English, Spanish and Russian.', es: 'Inglés, español y ruso.' },
  ],
  otherLanguage: { en: 'Leer en español', es: 'Read in English' },
  tap: { en: 'Tap', es: 'Toca' },
  tapLabel: { en: 'Tap to follow the request through the stack', es: 'Toca para seguir la petición por todo el stack' },
  layersNav: { en: 'Layers', es: 'Capas' },
  code: { en: 'Code', es: 'Código' },
  history: { en: 'Work history', es: 'Experiencia' },
  closing: {
    en: 'If your team needs someone who can work on every layer of this, write to me.',
    es: 'Si tu equipo necesita a alguien que trabaje en todas estas capas, escríbeme.',
  },
};

// The four layers the request passes through. Facts come from David's CV and public repos.
export const layers = [
  {
    id: 'screen',
    title: { en: 'Screen', es: 'Pantalla' },
    stack: 'React Native, React, Next.js',
    lead: {
      en: 'Banking and tax apps that people in Ecuador carry in their pocket.',
      es: 'Apps de banca e impuestos que la gente en Ecuador lleva en el bolsillo.',
    },
    items: [
      {
        name: both('Blu, Diners Club'),
        text: {
          en: 'The card app for iOS and Android. At Technisys, I built the layer that keeps balances and catalogs in sync with the services behind them.',
          es: 'La app de tarjetas para iOS y Android. En Technisys construí la capa que mantiene saldos y catálogos sincronizados con los servicios que hay detrás.',
        },
        image: { src: blu, width: 1320, height: 747, alt: { en: 'Three Blu app screens: welcome, card balance and quick actions', es: 'Tres pantallas de Blu: bienvenida, saldo de la tarjeta y accesos rápidos' } },
        link: { label: both('Google Play'), href: 'https://play.google.com/store/apps/details?id=com.blu.de.diners.club' },
      },
      {
        name: both('Blu Benefits, Diners Club'),
        text: {
          en: 'A loyalty app I delivered end to end at Centro Hub, from the API contracts to the screens where people redeem points. It has',
          es: 'Una app de fidelización que entregué de principio a fin en Centro Hub, desde los contratos de API hasta las pantallas donde se canjean los puntos. Tiene',
        },
        strong: { en: 'more than 100,000 users.', es: 'más de 100.000 usuarios.' },
        image: { src: bluBenefits, width: 424, height: 292, alt: { en: 'Three Blu Benefits screens: offers, campaigns and card benefits', es: 'Tres pantallas de Blu Benefits: ofertas, campañas y beneficios de la tarjeta' } },
      },
      {
        name: { en: 'Diners Club on the web', es: 'Diners Club en la web' },
        text: {
          en: 'The web app for managing cards, which I worked on at Technisys: a React interface on Spring Boot, connected to internal APIs and outside services.',
          es: 'La aplicación web para gestionar tarjetas, en la que trabajé en Technisys: interfaz en React sobre Spring Boot, conectada a APIs internas y servicios externos.',
        },
        image: { src: dinersWeb, width: 1408, height: 532, alt: { en: 'Diners Club Ecuador home page', es: 'Página de inicio de Diners Club Ecuador' } },
        link: { label: both('dinersclub.com.ec'), href: 'https://www.dinersclub.com.ec' },
      },
      {
        name: both('Declara, Facilito'),
        text: {
          en: 'A tax app for iOS and Android that checks sensitive data step by step as people enter it.',
          es: 'Una app de impuestos para iOS y Android que verifica los datos sensibles paso a paso mientras se ingresan.',
        },
      },
    ],
  },
  {
    id: 'api',
    title: both('API'),
    stack: 'FastAPI, NestJS, Spring Boot',
    lead: { en: 'The services that answer when the screen asks.', es: 'Los servicios que responden cuando la pantalla pregunta.' },
    items: [
      {
        name: { en: 'ioet, 2026 to now', es: 'ioet, 2026 a hoy' },
        text: {
          en: 'REST APIs in FastAPI on AWS, and the front-end architecture of an internal platform that I set up from scratch in React and TypeScript. Playwright tests run in CI/CD before anything ships.',
          es: 'APIs REST en FastAPI sobre AWS, y la arquitectura frontend de una plataforma interna que armé desde cero en React y TypeScript. Las pruebas de Playwright corren en CI/CD antes de cada entrega.',
        },
      },
      {
        name: both('Centro Hub, 2025'),
        text: {
          en: 'I led a team of four and designed APIs on PostgreSQL and Redis. Better data modeling and caching made data retrieval',
          es: 'Lideré un equipo de cuatro personas y diseñé APIs sobre PostgreSQL y Redis. Con mejor modelado de datos y caché, la consulta de datos fue',
        },
        strong: { en: '20–30% faster.', es: 'un 20–30% más rápida.' },
      },
      {
        name: both('Kruger, 2022–2023'),
        text: {
          en: 'REST services in Spring Boot. I added automated tests, linters and SonarQube, which led to',
          es: 'Servicios REST en Spring Boot. Agregué pruebas automáticas, linters y SonarQube, y el resultado fue',
        },
        strong: { en: '30% fewer production errors.', es: 'un 30% menos de errores en producción.' },
      },
    ],
  },
  {
    id: 'model',
    title: { en: 'Model', es: 'Modelo' },
    stack: 'LangChain, Pinecone, OpenAI',
    lead: { en: 'Language models doing a specific job inside a product.', es: 'Modelos de lenguaje con una tarea concreta dentro de un producto.' },
    items: [
      {
        name: { en: 'RAG chatbot, Centro Hub', es: 'Chatbot RAG, Centro Hub' },
        text: {
          en: 'A chatbot in Python that looks up the answer in documents before it replies, built with LangChain, embeddings and a Pinecone vector database.',
          es: 'Un chatbot en Python que busca la respuesta en documentos antes de contestar, hecho con LangChain, embeddings y la base vectorial Pinecone.',
        },
      },
      {
        name: both('ChatAnalizer'),
        text: {
          en: 'Upload a WhatsApp chat and it finds the mood, the arguments and the key moments, then Llama 3.3 writes the story of the relationship. React and FastAPI.',
          es: 'Sube un chat de WhatsApp y encuentra el tono, las discusiones y los momentos clave. Después, Llama 3.3 escribe la historia de la relación. React y FastAPI.',
        },
        image: { src: chatAnalizer, width: 920, height: 214, alt: { en: 'ChatAnalizer headline: discover the story of your relationship', es: 'Titular de ChatAnalizer: descubre la historia de tu relación' } },
        link: { label: { en: 'Try it', es: 'Probar' }, href: 'https://chat-analizer-api.vercel.app/' },
        code: 'https://github.com/DashCode47/ChatAnalizer',
      },
      {
        name: both('Fitzo'),
        text: {
          en: 'My own product for gyms: routines, nutrition plans and capacity, with live updates over WebSockets and the OpenAI API.',
          es: 'Mi propio producto para gimnasios: rutinas, planes de nutrición y aforo, con actualizaciones en vivo por WebSockets y la API de OpenAI.',
        },
        image: { src: fitzo, width: 1408, height: 686, alt: { en: 'Fitzo home page', es: 'Página de inicio de Fitzo' } },
        link: { label: { en: 'Visit', es: 'Visitar' }, href: 'https://fitzo-one.vercel.app/' },
      },
    ],
  },
  {
    id: 'core',
    title: { en: 'Core', es: 'Core' },
    stack: 'Java, Spring Boot',
    lead: { en: 'The part of a bank that is not allowed to be wrong.', es: 'La parte de un banco que no puede equivocarse.' },
    items: [
      {
        name: both('Galileo–Technisys, 2023–2025'),
        text: {
          en: 'Banking features used by millions of people, built in a team of 15: business logic, operations that stay safe under concurrency, biometric sign-in and links to outside financial services. Code reviews helped us deliver',
          es: 'Funciones bancarias que usan millones de personas, hechas en un equipo de 15: lógica de negocio, operaciones seguras bajo concurrencia, acceso biométrico e integración con servicios financieros externos. Las revisiones de código nos ayudaron a entregar',
        },
        strong: { en: '10% sooner.', es: 'un 10% antes.' },
      },
    ],
  },
];

export const history = [
  { dates: { en: 'Jan 2026 – now', es: 'Ene 2026 – hoy' }, place: 'ioet', role: { en: 'Full-stack engineer, remote', es: 'Ingeniero full-stack, remoto' } },
  { dates: { en: 'Jan – Oct 2025', es: 'Ene – oct 2025' }, place: 'Centro Hub', role: { en: 'Technical consultant, hybrid', es: 'Consultor técnico, híbrido' } },
  { dates: { en: 'Sep 2023 – Jan 2025', es: 'Sep 2023 – ene 2025' }, place: 'Galileo–Technisys', role: { en: 'Full-stack developer', es: 'Desarrollador full-stack' } },
  { dates: { en: 'Nov 2022 – May 2023', es: 'Nov 2022 – may 2023' }, place: 'Kruger', role: { en: 'Software developer, remote', es: 'Desarrollador de software, remoto' } },
  { dates: { en: 'May 2020 – Jul 2022', es: 'May 2020 – jul 2022' }, place: 'Zaycev Design', role: { en: 'Software developer, remote. SaaS products and mobile apps.', es: 'Desarrollador de software, remoto. Productos SaaS y apps móviles.' } },
  {
    dates: { en: 'Degree, Jun 2023', es: 'Título, jun 2023' },
    place: 'Kazan Federal University',
    role: { en: "Bachelor's in Software Engineering", es: 'Grado en Ingeniería de Software' },
    link: { label: { en: 'Student project: My Dormitory, a React Native app', es: 'Proyecto de estudiante: My Dormitory, una app en React Native' }, href: 'https://github.com/DashCode47/Kursobaya-' },
  },
];
