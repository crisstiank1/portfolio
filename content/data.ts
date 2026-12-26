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
  architecture?: Local;
  technologies?: string[];
  status?: Local;
};
export const projects: Project[] = [
  {
    name: "DocuCloud",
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
      es: "Fui líder del proyecto y arquitecto backend. Desarrollé DocuCloud en equipo con Emmanuel Seguro, Oscar Petro y Mateo Vásquez.",
      en: "I was the project lead and backend architect. I built DocuCloud with Emmanuel Seguro, Oscar Petro, and Mateo Vásquez.",
    },
    overview: {
      es: "DocuCloud reúne los documentos en una biblioteca para encontrar archivos dispersos, evitar copias innecesarias y controlar el acceso. Cada usuario puede subir archivos de hasta 50 MB, organizarlos en carpetas, añadir etiquetas y marcar favoritos.",
      en: "DocuCloud brings scattered documents into one library so users can find files, avoid unnecessary copies and control access. Users can upload files up to 50 MB, organize them in folders, add tags and mark favorites.",
    },
    architecture: {
      es: "El navegador transfiere los archivos directamente a Amazon S3 mediante URLs prefirmadas. El backend gestiona los permisos y consulta un microservicio en Python para sugerir categorías.",
      en: "The browser transfers files directly to Amazon S3 using presigned URLs. The backend manages permissions and calls a Python microservice to suggest categories.",
    },
    technologies: [
      "Vue 3",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Java 21",
      "Spring Boot 3",
      "Spring Security",
      "JWT",
      "PostgreSQL",
      "Redis",
      "Python",
      "FastAPI",
      "spaCy",
      "scikit-learn",
      "AWS S3",
      "Docker",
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
