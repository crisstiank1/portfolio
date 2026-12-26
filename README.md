# Cristian Rueda · Full Stack Developer

Portafolio bilingüe para presentar experiencia, tecnologías y proyectos. La interfaz sigue la composición V5. Las ilustraciones de la ciudad y del paisaje japonés se adaptaron a partir de las referencias. El retrato utiliza un recorte del avatar proporcionado. El monograma vectorial interpreta la opción 3, Cyber HUD.

## Desarrollo

Usa Node.js 24 y npm 11. En Windows con restricciones de PowerShell se puede usar npm.cmd. Para comenzar desde el repositorio clonado:

```sh
git switch dev
npm ci
npm run dev
```

Abre http://localhost:3000. El sitio funciona sin credenciales, API, base de datos ni variables de entorno de aplicación.

| Comando                         | Función                                                                    |
| ------------------------------- | -------------------------------------------------------------------------- |
| npm run dev                     | Desarrollo con recarga local                                               |
| npm run lint                    | ESLint de Next.js y TypeScript                                             |
| npm run check                   | Comprobación de tipos                                                      |
| npm run format                  | Prettier                                                                   |
| npm run build                   | Compilación optimizada                                                     |
| npm run start                   | Servidor del build                                                         |
| npx playwright install chromium | Instala el navegador de prueba                                             |
| npm test                        | Ejecuta Playwright sobre el build en un servidor propio, puerto 3145 libre |
| npm audit                       | Revisa el árbol de dependencias                                            |

## Arquitectura

- `app/` contiene App Router, metadatos, icono, robots, sitemap y estilos. La página lee la preferencia de idioma en servidor y comprueba la existencia del PDF. El español es el idioma inicial. La cookie language guarda la preferencia durante un año.
- `components/` contiene presentación, navegación, secciones, carrusel y ventanas nativas. Motion controla las transiciones de contenido. CSS, Tailwind y Lucide definen la interfaz. Las fuentes se sirven localmente desde Fontsource.
- `content/messages.ts` centraliza textos ES/EN. `content/data.ts` reúne tecnologías, redes, proyectos, formación y certificaciones.
- `public/` aloja WebP, SVG e imagen social. Devicon aporta los iconos de marcas y su licencia. Se usa un único paisaje urbano por encima del cual se ubican retrato y editor independientes.
- `tests/` cubre navegación, idiomas, diálogos, teclado, gestos, portapapeles, estados pendientes y adaptación entre 320 y 1920 px.

## Edición

Completar las fichas de ambos proyectos con descripción localizada, tecnologías verificadas, galería, estado y enlaces HTTPS. Las ilustraciones actuales representan vistas provisionales. Añadir la trayectoria en education y las credenciales en certificates con earned para distinguir las obtenidas de las que están en preparación. Consultar los tipos de datos antes de añadir entradas. Actualizar los recursos de marca public/cr.webp y public/hud.webp y el favicon app/icon.png juntos.

Guardar el CV definitivo en `public/cv/Cristian-Rueda.pdf` y volver a construir. Hasta entonces, el botón muestra el estado de disponibilidad. El envío abre el cliente de correo del visitante. La copia usa el portapapeles en contexto seguro y ofrece selección manual en caso de bloqueo.

## Revisión y despliegue

El trabajo se integra en dev. GitHub Actions ejecuta validate en cada push a dev y PR hacia main, con permisos de lectura. La regla de main requiere PR, validación y resolución de conversaciones, y bloquea borrado y force push. Comprobar siempre `git status -sb` antes de confirmar o subir.

El proyecto portfolio pertenece al equipo crisstiank1s-projects. Usa el preset Next.js con los comandos del framework. Vercel gestiona el HTTPS del Preview. La integración de GitHub está vinculada a portfolio. La rama main corresponde a Production y los cambios enviados a dev generan despliegues Preview. Revisar el estado en GitHub y en Deployments de Vercel. El primer Preview se lanzó por CLI. Mantener .env.local y .vercel fuera del control de versiones.

Antes de producción, revisar el Preview, recibir autorización y abrir un PR desde dev a main. Conservar el bloqueo de indexación de next.config.ts, app/layout.tsx y app/robots.ts hasta la aprobación del contenido. Después, restringir la indexación a producción, definir la URL canónica, ajustar metadataBase y sitemap al dominio final y comprobar respuestas HTTPS. Los encabezados actuales limitan el enmarcado, los permisos y el envío de referencias. El cliente recibe únicamente datos públicos. Evitar datos sensibles en public, los textos y las variables NEXT_PUBLIC.

Sin dominio propio. Cuando se apruebe, añadir el dominio y www en Vercel, conservar MX, TXT y registros de otros servicios, validar la propiedad, aplicar los registros que indique el panel y comprobar certificado, resolución y redirección canónica. Una migración de nameservers externos requiere aprobación previa.

## Verificación de la primera versión

ESLint, tipos y build pasaron localmente. Playwright ejecutó diez pruebas en Chromium en escritorio y móvil. La auditoría de npm indicó cero vulnerabilidades. La medición local con PerformanceObserver en una carga por tamaño del build optimizado dio los siguientes valores. Sin limitación simulada de CPU o red, con un navegador compartido y contextos separados.

| Ventana    |    LCP |    CLS |   TTFB |
| ---------- | -----: | -----: | -----: |
| 1440 × 960 | 280 ms | 0,0013 | 109 ms |
| 390 × 844  | 136 ms | 0,0064 |  13 ms |

Cada carga transfirió unos 839 kB de recursos según Resource Timing. Las cifras dependen de la máquina y la caché. Queda medir con tráfico real e incorporar el CV y la información profesional confirmada antes de autorizar producción.
