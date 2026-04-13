import {
  BookCheck,
  BookOpenCheck,
  LibraryBig,
  Sparkles,
  SquaresIntersect,
  Trophy,
} from "lucide-react";
import user1 from "../assets/profile-pictures/user1.jpg";
import user2 from "../assets/profile-pictures/user2.jpg";
import user7 from "../assets/profile-pictures/user7.avif";
import user8 from "../assets/profile-pictures/user8.jpg";
import user5 from "../assets/profile-pictures/user5.jpg";
import user6 from "../assets/profile-pictures/user6.jpg";

export const navItems = [
  { label: "Inicio", href: "#home" },
  { label: "Beneficios", href: "#features" },
  { label: "Experiencia", href: "#workflow" },
  { label: "Precios", href: "#pricing" },
  { label: "Testimonios", href: "#testimonials" },
];

export const testimonials = [
  {
    user: "Laura Méndez",
    company: "Diseñadora gráfica",
    image: user2,
    text: "Antes leía muy poco porque no sabía qué elegir. Desde que me uní al club, cada libro me engancha y siento que realmente aprovecho lo que leo. Las reuniones también me ayudaron a ver ideas que nunca habría notado sola.",
  },
  {
    user: "Andrés Rojas",
    company: "Desarrollador web",
    image: user1,
    text: "Me uní por curiosidad y terminé quedándome por la comunidad. No es solo leer, es entender mejor cada libro. Los resúmenes y discusiones hacen que todo tenga mucho más sentido.",
  },
  {
    user: "Camila Torres",
    company: "Estudiante de arquitectura",
    image: user8,
    text: "Lo que más me gusta es que cada mes es diferente. He descubierto libros que jamás habría escogido por mi cuenta. Además, los ejercicios y reflexiones me han ayudado incluso en la universidad.",
  },
  {
    user: "Sofía Herrera",
    company: "Escritora independiente",
    image: user7,
    text: "El club me ayudó a volver a escribir con constancia. Los concursos y la asesoría han sido clave para mejorar mi estilo y atreverme a compartir mi trabajo.",
  },
  {
    user: "Daniel Vega",
    company: "Chef",
    image: user5,
    text: "Paso mucho tiempo trabajando y casi no leía. Este club hizo que la lectura volviera a ser parte de mi rutina. Es como un espacio personal que realmente disfruto cada mes.",
  },
  {
    user: "Marta López",
    company: "Profesora de secundaria",
    image: user6,
    text: "Recomiendo mucho este club a mis alumnos y colegas. No solo fomenta la lectura, también crea conversación y pensamiento crítico. Es una experiencia muy completa.",
  },
];

export const features = [
  {
    icon: <LibraryBig />,
    text: "Selección Currada Mensual",
    description:
      "Cada mes recibes un libro cuidadosamente elegido para inspirarte, enseñarte y sorprenderte. No pierdes tiempo buscando — nosotros filtramos lo mejor para ti.",
  },
  {
    icon: <BookOpenCheck />,
    text: "Lecturas Guiadas",
    description:
      "Acompañamos cada libro con ideas clave, reflexiones y puntos de análisis. No solo lees, entiendes y aplicas lo aprendido.",
  },
  {
    icon: <SquaresIntersect />,
    text: "Encuentros del Club",
    description:
      "Participa en reuniones virtuales donde se discuten los libros del mes. Comparte opiniones, escucha nuevas perspectivas y conecta con otros lectores.",
  },
  {
    icon: <Trophy />,
    text: "Concursos Creativos",
    description:
      "Pon a prueba tu creatividad con retos de escritura y lectura. Participa para ganar premios, reconocimiento o simplemente divertirte creando.",
  },
  {
    icon: <BookCheck />,
    text: "Asesoría Literaria",
    description:
      "Recibe orientación si quieres escribir o publicar. Desde ideas hasta estructura, te ayudamos a llevar tus proyectos al siguiente nivel.",
  },
  {
    icon: <Sparkles />,
    text: "Experiencias inmersivas",
    description:
      "Nada como sumergirse en la historia visitando lugares inspirados en los libros y escenarios de los protagonistas, para vivir la fantasía de la lectura.",
  },
];

export const checklistItems = [
  {
    title: "Recibe tu tesoro mensual",
    description:
      "Te enviamos tu set seleccionado de acuerdo a tu plan y perfil de lector, para que comiences a disfrutar de una edición única sin preocuparte por buscar qué leer después.",
  },
  {
    title: "Sumérgete en la historia",
    description:
      "Tómate tu tiempo para explorar las páginas, las notas de autor y los detalles exclusivos que incluimos en cada caja, diseñados para enriquecer tu experiencia de lectura.",
  },
  {
    title: "Conecta en nuestra reunión virtual",
    description:
      "Nos reunimos mensualmente en una sesión privada para comentar impresiones, debatir teorías y compartir el impacto que la historia ha tenido en cada uno de nosotros.",
  },
  {
    title: "Co-crea la próxima aventura",
    description:
      "Tu voz importa. Participa en las votaciones exclusivas de la comunidad para elegir los títulos y temáticas que darán vida a nuestras entregas de los próximos meses.",
  },
];

export const pricingOptions = [
  {
    title: "Lector Esencial",
    price: "$9",
    features: [
      "Libro físico o digital del mes",
      "Libreta de notas para ideas y reflexiones",
      "Acceso a la reunión virtual mensual",
      "Newsletter con insights clave del libro",
    ],
  },
  {
    title: "Lector Pro",
    price: "$21",
    features: [
      "Todo lo del plan Esencial",
      "Recursos exclusivos (resúmenes, análisis, guías)",
      "Contenido sobre el autor y contexto del libro",
      "Acceso a contenido extra (audio o video)",
    ],
  },
  {
    title: "Círculo Premium",
    price: "$33",
    features: [
      "Todo lo del plan Pro",
      "Sesión extra de discusión o networking",
      "Acceso a sesiones Q&A o mentoría grupal",
      "Sorpresas mensuales (regalos, contenido exclusivo, etc.)",
    ],
  },
];

export const resourcesLinks = [
  { href: "#", text: "Cómo Empezar" },
  { href: "#", text: "Guías de Lectura" },
  { href: "#", text: "Tutoriales Literarios" },
  { href: "#", text: "Bibliografía Recomendada" },
  { href: "#", text: "Foros de Lectores" },
];

export const platformLinks = [
  { href: "#", text: "Características" },
  { href: "#", text: "Libros Mensuales" },
  { href: "#", text: "Requisitos y Acceso" },
  { href: "#", text: "Descargar App" },
  { href: "#", text: "Novedades y Actualizaciones" },
];

export const communityLinks = [
  { href: "#", text: "Eventos Literarios" },
  { href: "#", text: "Encuentros del Club" },
  { href: "#", text: "Conferencias y Talleres" },
  { href: "#", text: "Concursos y Retos" },
  { href: "#", text: "Oportunidades de Voluntariado" },
];
