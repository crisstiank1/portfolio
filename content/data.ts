export const email = "cristianruedav07@gmail.com";
export const socials = [
  ["GitHub", "https://github.com/crisstiank1"],
  ["LinkedIn", "https://linkedin.com/in/cristianruedav"],
];
export const categories = [
  ["Java", "Spring Boot", "C#"],
  ["Vue.js", "JavaScript"],
  ["SQL", "PostgreSQL"],
  ["AWS", "Docker"],
  ["GitHub"],
];
export const featured = [
  "Java",
  "Spring Boot",
  "Docker",
  "AWS",
  "SQL",
  "Vue.js",
];
export type Local = { es: string; en: string };
type Project = {
  name: string;
  image: string;

  upcoming?: Local;
  description?: Local;
  stack?: string[];
  url?: string;
  repo?: string;
  repoCreatedAt?: string;
  gallery?: (
    | { cover: "fintrack"; alt: Local; caption: Local }
    | {
        src: string | Local;
        thumbnail: string | Local;
        cover?: true;
        height: number;
        alt: Local;
        caption: Local;
      }
  )[];
  role?: Local;
  overview?: Local;
  contributions?: { area: string | Local; text: Local }[];
  technologies?: { name: string; icon: string }[];
  status?: Local;
};
export const projects: Project[] = [
  {
    name: "DocuCloud",
    repoCreatedAt: "2025-09-30T19:07:42Z",
    image: "/docucloud/05-480.webp",
    description: {
      es: "Organiza archivos, clasifícalos por nombre y elige quién puede verlos o editarlos.",
      en: "Organize files, categorize them by name and choose who can view or edit them.",
    },
    stack: ["Vue 3", "Spring Boot", "AWS S3"],
    status: {
      es: "Proyecto en equipo · SENA ADSO",
      en: "Team project · SENA ADSO",
    },
    role: {
      es: "Lideré el proyecto y diseñé la arquitectura del backend. Me encargué de definir los requisitos, elaborar la documentación técnica y crear los diagramas del sistema.",
      en: "I led the project and designed the backend architecture. I defined the requirements, wrote the technical documentation and created the system diagrams.",
    },
    overview: {
      es: "DocuCloud reúne los archivos en una biblioteca donde cada usuario puede organizarlos, buscarlos y decidir quién puede verlos o editarlos.",
      en: "DocuCloud brings files into one library where users can organize them, search for them and choose who can view or edit them.",
    },
    contributions: [
      {
        area: "Backend",
        text: {
          es: "Con Spring Boot gestioné los permisos de acceso y generé URLs prefirmadas para transferir archivos directamente entre el navegador y Amazon S3.",
          en: "I used Spring Boot to manage access permissions and generate presigned URLs for direct file transfers between the browser and Amazon S3.",
        },
      },
      {
        area: "Frontend",
        text: {
          es: "En Vue y TypeScript trabajé en la biblioteca de archivos, la búsqueda con filtros y la selección de permisos al compartir documentos.",
          en: "I worked on the file library, search filters and sharing permissions in Vue and TypeScript.",
        },
      },
      {
        area: "Python",
        text: {
          es: "Trabajé en el microservicio de FastAPI que analiza el nombre del archivo y sugiere una categoría. El usuario puede revisar el nivel de confianza y corregir la sugerencia.",
          en: "I worked on the FastAPI service that analyzes file names and suggests categories. Users can review the confidence score and correct the suggestion.",
        },
      },
    ],
    technologies: [
      { name: "Vue 3", icon: "/vuejs.svg" },
      { name: "TypeScript", icon: "/docucloud/typescript.svg" },
      { name: "Vite", icon: "/docucloud/vitejs.svg" },
      { name: "Tailwind CSS", icon: "/docucloud/tailwindcss.svg" },
      { name: "Java 21", icon: "/java.svg" },
      { name: "Spring Boot 3", icon: "/docucloud/springboot.svg" },
      { name: "Spring Security", icon: "/docucloud/springsecurity.svg" },
      { name: "JWT", icon: "/docucloud/jwt.svg" },
      { name: "PostgreSQL", icon: "/postgresql.svg" },
      { name: "Redis", icon: "/docucloud/redis.svg" },
      { name: "Python", icon: "/docucloud/python.svg" },
      { name: "FastAPI", icon: "/docucloud/fastapi.svg" },
      { name: "spaCy", icon: "/docucloud/spacy.svg" },
      { name: "scikit-learn", icon: "/docucloud/scikitlearn.svg" },
      { name: "AWS S3", icon: "/docucloud/amazons3.svg" },
      { name: "Docker", icon: "/docker.svg" },
    ],
    repo: "https://github.com/crisstiank1/DocuCloud-app",
    gallery: [
      {
        cover: true,
        src: {
          es: "/docucloud/presentation-es.webp",
          en: "/docucloud/presentation-en.webp",
        },
        thumbnail: {
          es: "/docucloud/thumb-es.webp",
          en: "/docucloud/thumb-en.webp",
        },
        height: 900,
        alt: {
          es: "Portada de DocuCloud con el logo de la nube y el documento",
          en: "DocuCloud cover with its cloud and document logo",
        },
        caption: {
          es: "DocuCloud · Archivos en la nube",
          en: "DocuCloud · Files in the cloud",
        },
      },
      {
        src: "/docucloud/05-1600.webp",
        thumbnail: "/docucloud/05-480.webp",
        height: 900,
        alt: {
          es: "Panel principal con archivos recientes, favoritos y espacio utilizado",
          en: "Dashboard showing recent files, favorites and storage usage",
        },
        caption: {
          es: "El panel muestra los archivos recientes y el espacio disponible. La búsqueda incluye filtros, sugerencias e historial.",
          en: "The dashboard shows recent files and available space. Search includes filters, suggestions and history.",
        },
      },
      {
        src: "/docucloud/08-1600.webp",
        thumbnail: "/docucloud/08-480.webp",
        height: 900,
        alt: {
          es: "Documentos con categoría, nivel de confianza y selector de corrección",
          en: "Documents with predicted categories, confidence scores and manual overrides",
        },
        caption: {
          es: "El clasificador sugiere una categoría a partir del nombre del archivo. Puedes revisar el nivel de confianza y corregir la categoría.",
          en: "The classifier suggests a category based on the file name. You can review its confidence score and change the category.",
        },
      },
      {
        src: "/docucloud/10-1600.webp",
        thumbnail: "/docucloud/10-480.webp",
        height: 900,
        alt: {
          es: "Panel de DocuCloud en modo oscuro con accesos a archivos y carpetas",
          en: "DocuCloud dashboard in dark mode with shortcuts to files and folders",
        },
        caption: {
          es: "El modo oscuro conserva los accesos a archivos, categorías y documentos compartidos.",
          en: "Dark mode keeps files, categories and shared documents within reach.",
        },
      },
      {
        src: "/docucloud/09-1600.webp",
        thumbnail: "/docucloud/09-480.webp",
        height: 1200,
        alt: {
          es: "Opciones para compartir por correo o enlace con permisos, contraseña y vencimiento",
          en: "Sharing settings for email and links, with permissions, password and expiration",
        },
        caption: {
          es: "Por correo puedes dar acceso de lectura o de lectura y escritura. También puedes proteger un enlace con contraseña y fijar su vencimiento.",
          en: "Email invitations grant read-only or read and write access. You can also protect a link with a password and set an expiration date.",
        },
      },
      {
        src: "/docucloud/01-1600.webp",
        thumbnail: "/docucloud/01-480.webp",
        height: 900,
        alt: {
          es: "Página de inicio de DocuCloud con opciones de registro e inicio de sesión",
          en: "DocuCloud home page with sign-up and sign-in options",
        },
        caption: {
          es: "Puedes iniciar sesión con Google o con tu correo y recuperar tu contraseña. Los administradores gestionan usuarios y consultan el registro de actividad.",
          en: "You can sign in with Google or email and reset your password. Administrators manage users and review the activity log.",
        },
      },
    ],
  },
  {
    name: "FinTrack",
    image: "/fintrack/12-480.webp",
    repoCreatedAt: "2026-09-06T18:10:54Z",
    description: {
      es: "Registra ingresos y gastos, controla tus presupuestos y planifica el mes en varias monedas.",
      en: "Track income and expenses, manage budgets and plan your month across currencies.",
    },
    stack: ["React 19", "TypeScript", "Supabase"],
    status: {
      es: "Aplicación web de finanzas personales · Full stack",
      en: "Personal finance web app · Full stack",
    },
    overview: {
      es: "Llevar las finanzas en hojas de cálculo toma tiempo y puede dar lugar a errores. Desarrollé FinTrack para reunir cuentas, movimientos, presupuestos y el plan mensual en un solo lugar.",
      en: "Tracking finances in spreadsheets takes time and leaves room for errors. I built FinTrack to bring accounts, transactions, budgets and monthly planning together.",
    },
    role: {
      es: "Puedes importar extractos CSV con detección de posibles duplicados y revisar los movimientos recurrentes en hojas de borradores. Tú revisas y confirmas cada movimiento antes de registrarlo.",
      en: "CSV imports flag potential duplicates, and recurring transactions appear on draft sheets. You review and confirm each transaction before it is recorded.",
    },
    contributions: [
      {
        area: { es: "Seguridad", en: "Security" },
        text: {
          es: "Configuré Row Level Security en las 18 tablas para que cada usuario solo acceda a sus datos y audité los permisos de las funciones SQL.",
          en: "I configured Row Level Security on all 18 tables so users can only access their own data and audited SQL function permissions.",
        },
      },
      {
        area: { es: "Precisión", en: "Precision" },
        text: {
          es: "Guardo los importes como enteros en la unidad mínima de cada moneda para evitar errores de coma flotante.",
          en: "I store amounts as integers in each currency’s smallest unit to avoid floating-point errors.",
        },
      },
      {
        area: {
          es: "Pruebas e integración continua",
          en: "Testing and continuous integration",
        },
        text: {
          es: "Las 1777 pruebas automatizadas incluyen controles de accesibilidad con axe. En cada cambio, GitHub Actions ejecuta el linter, verifica los tipos, corre las pruebas y compila la aplicación. También valida las migraciones en una base de datos PostgreSQL limpia y ejecuta pruebas SQL de permisos y concurrencia.",
          en: "The 1,777 automated tests include accessibility checks with axe. On every change, GitHub Actions runs lint, type checks, tests and the build. It also validates migrations on a clean PostgreSQL database and runs SQL tests for permissions and concurrency.",
        },
      },
    ],
    technologies: [
      { name: "React 19", icon: "/fintrack/react.svg" },
      { name: "TypeScript", icon: "/docucloud/typescript.svg" },
      { name: "Tailwind CSS", icon: "/docucloud/tailwindcss.svg" },
      { name: "TanStack Query", icon: "/fintrack/reactquery.svg" },
      { name: "Supabase", icon: "/fintrack/supabase.svg" },
      { name: "PostgreSQL", icon: "/postgresql.svg" },
      { name: "Cloudflare Workers", icon: "/fintrack/cloudflareworkers.svg" },
      { name: "GitHub Actions", icon: "/fintrack/githubactions.svg" },
      { name: "Vitest", icon: "/fintrack/vitest.svg" },
    ],
    url: "https://fintrack.win",
    repo: "https://github.com/crisstiank1/FinTrack",
    gallery: [
      {
        cover: "fintrack",
        alt: { es: "Presentación de FinTrack", en: "FinTrack introduction" },
        caption: { es: "Finanzas personales", en: "Personal finance" },
      },
      {
        src: "/fintrack/02-1600.webp",
        thumbnail: "/fintrack/02-480.webp",
        height: 900,
        alt: {
          es: "Panel mensual con saldos, ingresos, gastos y ahorro",
          en: "Monthly dashboard with balances, income, expenses and savings",
        },
        caption: {
          es: "El resumen compara el ahorro y los gastos con los del mes anterior.",
          en: "The dashboard compares savings and spending with the previous month.",
        },
      },
      {
        src: "/fintrack/03-1600.webp",
        thumbnail: "/fintrack/03-480.webp",
        height: 900,
        alt: {
          es: "Gráficas de ingresos y gastos con alertas de presupuesto",
          en: "Income and expense charts with budget alerts",
        },
        caption: {
          es: "Las gráficas desglosan los gastos por categoría y señalan los presupuestos superados.",
          en: "Charts break down spending by category and flag budgets that have been exceeded.",
        },
      },
      {
        src: "/fintrack/07-1600.webp",
        thumbnail: "/fintrack/07-480.webp",
        height: 900,
        alt: {
          es: "Plan mensual con ingresos previstos y dinero disponible",
          en: "Monthly plan showing expected income and available funds",
        },
        caption: {
          es: "El plan mensual muestra cuánto dinero queda por asignar después de cubrir los gastos previstos.",
          en: "The monthly plan shows how much is left to allocate after planned expenses.",
        },
      },
      {
        src: "/fintrack/08-1600.webp",
        thumbnail: "/fintrack/08-480.webp",
        height: 900,
        alt: {
          es: "Reparto del ingreso con importes previstos y reales por categoría",
          en: "Income allocation with planned and actual amounts by category",
        },
        caption: {
          es: "Compara lo que planeaste gastar con lo que gastaste en cada categoría.",
          en: "Compare planned and actual spending in each category.",
        },
      },
      {
        src: "/fintrack/06-1600.webp",
        thumbnail: "/fintrack/06-480.webp",
        height: 900,
        alt: {
          es: "Presupuestos por categoría con barras de consumo y alertas",
          en: "Category budgets with spending bars and alerts",
        },
        caption: {
          es: "Cada barra muestra cuánto llevas gastado y te avisa si superas el límite.",
          en: "Each bar shows how much you have spent and warns you when you go over budget.",
        },
      },
      {
        src: "/fintrack/09-1600.webp",
        thumbnail: "/fintrack/09-480.webp",
        height: 900,
        alt: {
          es: "Vista previa de un extracto CSV con posibles duplicados señalados",
          en: "CSV statement preview with potential duplicates flagged",
        },
        caption: {
          es: "Antes de importar un extracto puedes revisar las filas y excluir posibles duplicados.",
          en: "Review rows and exclude potential duplicates before importing a statement.",
        },
      },
      {
        src: "/fintrack/05-1600.webp",
        thumbnail: "/fintrack/05-480.webp",
        height: 900,
        alt: {
          es: "Lista de movimientos y opciones para registrar transferencias entre cuentas",
          en: "Transaction list and controls for transfers between accounts",
        },
        caption: {
          es: "Registra ingresos, gastos y transferencias entre cuentas sin mezclar los totales de distintas monedas.",
          en: "Record income, expenses and transfers between accounts while keeping currency totals separate.",
        },
      },
      {
        src: "/fintrack/11-1600.webp",
        thumbnail: "/fintrack/11-480.webp",
        height: 900,
        alt: {
          es: "Libro financiero con filtros y opción de exportar a CSV",
          en: "Financial ledger with filters and CSV export",
        },
        caption: {
          es: "Filtra los movimientos del libro y exporta los resultados a CSV.",
          en: "Filter ledger entries and export the results to CSV.",
        },
      },
      {
        src: "/fintrack/10-1600.webp",
        thumbnail: "/fintrack/10-480.webp",
        height: 900,
        alt: {
          es: "Hoja de borradores con movimientos pendientes de confirmación",
          en: "Draft sheet with transactions awaiting confirmation",
        },
        caption: {
          es: "Los movimientos recurrentes aparecen como borradores. Solo se registran cuando los confirmas.",
          en: "Recurring transactions appear as drafts. They are recorded only after you confirm them.",
        },
      },
      {
        src: "/fintrack/04-1600.webp",
        thumbnail: "/fintrack/04-480.webp",
        height: 900,
        alt: {
          es: "Cuentas agrupadas por moneda con sus saldos respectivos",
          en: "Accounts grouped by currency with individual balances",
        },
        caption: {
          es: "Consulta el saldo de cada cuenta en su moneda original.",
          en: "Check each account balance in its original currency.",
        },
      },
      {
        src: "/fintrack/12-1600.webp",
        thumbnail: "/fintrack/12-480.webp",
        height: 900,
        alt: {
          es: "Panel principal de FinTrack en modo oscuro",
          en: "FinTrack dashboard in dark mode",
        },
        caption: {
          es: "Puedes alternar entre los modos claro y oscuro en escritorio y móvil.",
          en: "Switch between light and dark modes on desktop and mobile.",
        },
      },
      {
        src: "/fintrack/01-1600.webp",
        thumbnail: "/fintrack/01-480.webp",
        height: 900,
        alt: {
          es: "Inicio de sesión de FinTrack con correo y contraseña",
          en: "FinTrack sign-in screen with email and password fields",
        },
        caption: {
          es: "El acceso a las cuentas personales se gestiona con Supabase Auth.",
          en: "Supabase Auth handles sign-in for personal accounts.",
        },
      },
    ],
    upcoming: {
      es: "Próximamente: FinTrack Coach, un asistente con IA que responderá preguntas sobre tus finanzas, con consentimiento explícito y límite de uso.",
      en: "Coming soon: FinTrack Coach, an AI assistant that will answer questions about your finances with your explicit consent and a usage limit.",
    },
  },
];
type RecordItem = {
  name: string;
  institution: string;
  date: string;
  description?: Local;
  url?: string;
  logo?: string;
  credential?: string;
  status: Local;
};
export const education: RecordItem[] = [];
export const certificates: (RecordItem & { earned: boolean })[] = [];
