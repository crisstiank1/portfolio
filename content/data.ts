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
  description?: Local;
  stack?: string[];
  url?: string;
  repo?: string;
  repoCreatedAt?: string;
  gallery?: {
    src: string | Local;
    thumbnail: string | Local;
    cover?: boolean;
    height: number;
    alt: Local;
    caption: Local;
  }[];
  role?: Local;
  overview?: Local;
  contributions?: { area: string; text: Local }[];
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
  { name: "FinTrack", image: "/finance.svg" },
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
