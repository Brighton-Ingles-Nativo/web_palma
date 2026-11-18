export type ProjectRegion = "Arequipa" | "Moquegua";
export type ProjectCategory = "Playa" | "Ciudad" | "Campo" | "Comercial";

export type Project = {
  slug: string;
  name: string;
  location: string;
  region: ProjectRegion;
  category?: ProjectCategory;
  summary: string;
  description: string;
  image: string;
  planImage?: string;
  imageAlt: string;
  imageCaption: string;
  imageKind: "photo" | "plan" | "render";
  state?: "delivered";
  features: string[];
  models?: string[];
};

export const projects: Project[] = [
  {
    slug: "puerto-madero",
    name: "Puerto Madero",
    location: "Punta de Bombón",
    region: "Arequipa",
    category: "Playa",
    summary: "Un proyecto de playa que reúne espacios residenciales, recreativos y de encuentro.",
    description:
      "Puerto Madero se desarrolla en tres etapas. La propuesta publicada contempla áreas verdes, espacios recreativos, una laguna, Club House y modelos de vivienda de playa.",
    image: "/images/proyectos/puerto-madero-plano.png",
    planImage: "/images/proyectos/puerto-madero-plano.png",
    imageAlt: "Plano de distribución de Puerto Madero",
    imageCaption: "Plano del proyecto",
    imageKind: "plan",
    features: [
      "Desarrollo organizado en tres etapas",
      "Central Park, áreas verdes y laguna",
      "Club House y espacios recreativos",
      "Modelos de playa: Waikiki, Tulum y Tayrona",
    ],
    models: ["Waikiki", "Tulum", "Tayrona"],
  },
  {
    slug: "puerto-palmeras",
    name: "Puerto Palmeras",
    location: "Punta de Bombón",
    region: "Arequipa",
    category: "Playa",
    summary: "Un proyecto de playa con espacios para disfrutar del entorno y compartir.",
    description:
      "La propuesta publicada incluye piscina, SUM rústico, box de playa, fogatas, parrillas, juegos infantiles, jardín xerófilo y canchas de arena.",
    image: "/images/proyectos/puerto-palmeras-avance.jpg",
    planImage: "/images/proyectos/puerto-palmeras-plano.png",
    imageAlt: "Vista del terreno y señalización de Palma del Río en la zona de playa",
    imageCaption: "Registro fotográfico del proyecto",
    imageKind: "photo",
    features: [
      "Piscina y SUM rústico",
      "Box de playa y zonas de fogatas",
      "Parrillas, juegos infantiles y jardín xerófilo",
      "Canchas de arena",
    ],
    models: ["Waikiki", "Tulum", "Tayrona"],
  },
  {
    slug: "puerto-vallarta",
    name: "Puerto Vallarta",
    location: "Punta de Bombón",
    region: "Arequipa",
    category: "Playa",
    summary: "Una propuesta residencial de playa con espacios de recreación y encuentro.",
    description:
      "La ficha publicada presenta un club, parque acuático infantil, hamacas, domo de playa, fogatas, parrillas y espacios para deporte.",
    image: "/images/proyectos/puerto-vallarta-plano.png",
    planImage: "/images/proyectos/puerto-vallarta-plano.png",
    imageAlt: "Plano de distribución de Puerto Vallarta",
    imageCaption: "Plano del proyecto",
    imageKind: "plan",
    features: [
      "Club y parque acuático infantil",
      "Hamacas y domo de playa",
      "Zonas de fogatas y parrillas",
      "Espacios para deporte",
    ],
    models: ["Waikiki", "Tulum", "Tayrona"],
  },
  {
    slug: "illary",
    name: "Illary",
    location: "San Antonio",
    region: "Moquegua",
    category: "Ciudad",
    summary: "Un proyecto residencial en Moquegua con áreas comunes y modelos de vivienda.",
    description:
      "La propuesta publicada de Illary reúne Club House Green Valley, piscina tipo playa, gimnasio, juegos, parrillas y hornos, restaurante, laguna con puente y espacios deportivos.",
    image: "/images/proyectos/illary-plano.jpg",
    planImage: "/images/proyectos/illary-plano.jpg",
    imageAlt: "Plano de distribución de Illary",
    imageCaption: "Plano del proyecto",
    imageKind: "plan",
    features: [
      "Club House Green Valley",
      "Piscina tipo playa y laguna con puente",
      "Gimnasio, juegos, parrillas y hornos",
      "Restaurante y espacios deportivos",
    ],
    models: ["Killary", "Mayu", "Suyai", "Yaku", "Takiy", "Killa", "Tusuy"],
  },
  {
    slug: "hacienda-la-ensenada",
    name: "Hacienda La Ensenada",
    location: "Mejía / Deán Valdivia",
    region: "Arequipa",
    category: "Campo",
    summary: "Lotes de campo próximos a la playa, con una propuesta de espacios comunes.",
    description:
      "La ficha publicada describe lotes de campo próximos a la playa, casas de estilo escandinavo y espacios como Club House, glamping, laguna, áreas verdes y deporte.",
    image: "/images/proyectos/hacienda-la-ensenada-plano.png",
    planImage: "/images/proyectos/hacienda-la-ensenada-plano.png",
    imageAlt: "Plano de distribución de Hacienda La Ensenada",
    imageCaption: "Plano del proyecto",
    imageKind: "plan",
    features: [
      "Lotes de campo próximos a la playa",
      "Casas de estilo escandinavo",
      "Club House y espacios de encuentro",
      "Glamping, laguna, áreas verdes y deporte",
    ],
    models: ["Hyggie", "Fika", "Lagom"],
  },
  {
    slug: "sierra-dorada",
    name: "Sierra Dorada",
    location: "Arequipa",
    region: "Arequipa",
    summary: "Proyecto entregado.",
    description:
      "El inventario de la web actual identifica Sierra Dorada como un proyecto entregado y sin stock. La ficha disponible no aporta más información verificada para esta nueva página.",
    image: "",
    imageAlt: "",
    imageCaption: "",
    imageKind: "plan",
    state: "delivered",
    features: [],
  },
];

export const activeProjects = projects.filter((project) => !project.state);
export const deliveredProjects = projects.filter((project) => project.state === "delivered");

export type Advance = {
  project: string;
  title: string;
  image: string;
  imageAlt: string;
  date: string | null;
  description: string;
};

export const advances: Advance[] = [
  {
    project: "Puerto Palmeras",
    title: "Terreno y señalización",
    image: "/images/proyectos/puerto-palmeras-avance.jpg",
    imageAlt: "Vista amplia del terreno con señalización de Palma del Río",
    date: null,
    description:
      "Registro incluido en los recursos locales del proyecto. La fecha y la etapa necesitan confirmación editorial.",
  },
];

export const contact = {
  email: "contacto@palmadelrioinmobiliaria.com",
  mainPhone: "980 918 018",
  mainPhoneLink: "+51980918018",
  customerPhone: "946 569 351",
  customerPhoneLink: "+51946569351",
  collectionsPhone: "978 532 392",
  collectionsPhoneLink: "+51978532392",
  locations: [
    {
      name: "Arequipa",
      address: "Calle Rivero 306",
      mapQuery: "Calle Rivero 306 Arequipa Peru",
    },
    {
      name: "Punta de Bombón",
      address: "Av. Olazábal Mz. C, lote 41",
      mapQuery: "Av. Olazabal Punta de Bombon Arequipa Peru",
    },
    {
      name: "Moquegua",
      address: "Calle Cusco 484",
      mapQuery: "Calle Cusco 484 Moquegua Peru",
    },
  ],
};

export const whatsAppUrl = "https://wa.me/51980918018";
