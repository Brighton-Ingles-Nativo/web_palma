export type ProjectRegion = "Arequipa" | "Moquegua";
export type ProjectCategory = "Playa" | "Ciudad" | "Campo" | "Comercial";

export type ProjectResource = {
  title: string;
  description: string;
  href: string;
  kind: "plan" | "tour" | "document";
};

export type ProjectModel = {
  name: string;
  image: string;
  description: string;
};

export type Project = {
  slug: string;
  name: string;
  location: string;
  region: ProjectRegion;
  category?: ProjectCategory;
  summary: string;
  description: string;
  image: string;
  detailImage?: string;
  detailImageAlt?: string;
  detailImageCaption?: string;
  detailImageKind?: "photo" | "plan" | "render";
  planImage?: string;
  imageAlt: string;
  imageCaption: string;
  imageKind: "photo" | "plan" | "render";
  state?: "delivered";
  features: string[];
  models?: string[];
  storyTitle?: string;
  lifestyle?: string;
  resources?: ProjectResource[];
  modelGallery?: ProjectModel[];
};

const beachModels: ProjectModel[] = [
  { name: "Waikiki", image: "/images/proyectos/playa-waikiki.webp", description: "Una propuesta de casa de playa para compartir los días de verano." },
  { name: "Tulum", image: "/images/proyectos/playa-tulum.webp", description: "Arquitectura que invita a disfrutar del descanso y la vida al aire libre." },
  { name: "Tayrona", image: "/images/proyectos/playa-tayrona.webp", description: "Un espacio para reunir a los tuyos y hacer del mar parte de tu vida." },
];

export const projects: Project[] = [
  {
    slug: "puerto-madero",
    name: "Puerto Madero",
    location: "Punta de Bombón",
    region: "Arequipa",
    category: "Playa",
    summary: "Tu vida de playa, con la comodidad de una ciudad balneario.",
    description:
      "En Punta de Bombón, Puerto Madero reúne descanso, recreación y servicios en un proyecto organizado en tres etapas. Su Central Park con circuito de agua, la alameda comercial y los espacios de encuentro te invitan a imaginar una vida de playa que puedes compartir durante todo el año.",
    storyTitle: "Más que una casa de playa, un lugar para encontrarte.",
    lifestyle: "Un fin de semana junto al mar puede empezar con una caminata entre áreas verdes y terminar con una parrilla en familia. El Club House, las zonas deportivas y los espacios recreativos amplían las posibilidades de disfrutar cada visita.",
    image: "/images/proyectos/puerto-madero-cover.webp",
    detailImage: "/images/proyectos/puerto-madero-hero.webp",
    detailImageAlt: "Render de los espacios de piscina y descanso de Puerto Madero",
    detailImageCaption: "Imagen referencial",
    detailImageKind: "render",
    planImage: "/images/proyectos/puerto-madero-plano.png",
    imageAlt: "Fotografía del acceso a Puerto Madero con su nombre en el pórtico",
    imageCaption: "Acceso al proyecto",
    imageKind: "photo",
    features: [
      "Desarrollo organizado en tres etapas",
      "Central Park, áreas verdes y laguna",
      "Club House y zona de parrillas",
      "Alameda comercial y espacios de servicios",
      "Glamping, juegos de agua y deporte",
      "Conexiones domiciliarias de luz y saneamiento",
    ],
    models: ["Waikiki", "Tulum", "Tayrona"],
    modelGallery: beachModels,
    resources: [
      {title: "Recorrido 360°", description: "Explora los espacios de Puerto Madero.", href: "https://palmadelrioinmobiliaria.com/tourpuertomadero/index.html", kind: "tour"},
      ...[1, 2, 3].map((stage) => ({title: "Plano de la etapa " + stage, description: "Consulta la distribución de lotes y espacios comunes.", href: "https://palmadelrioinmobiliaria.com/pr_comercial/index/etapa/" + stage, kind: "plan" as const})),
      {title: "Aprobación PBU", description: "Documento de planificación del proyecto.", href: "https://palmadelrioinmobiliaria.com/wp-content/uploads/2025/10/Aprobacion-PBU.png", kind: "document"},
      {title: "Partida registral", description: "Consulta el documento registral.", href: "https://palmadelrioinmobiliaria.com/wp-content/uploads/2025/10/Partida-Registral.png", kind: "document"},
      {title: "Habilitación urbana", description: "Resolución de habilitación urbana.", href: "https://palmadelrioinmobiliaria.com/wp-content/uploads/2025/10/Resolucion-habilitacion-Urbana.png", kind: "document"},
    ],
  },
  {
    slug: "puerto-palmeras",
    name: "Puerto Palmeras",
    location: "Punta de Bombón",
    region: "Arequipa",
    category: "Playa",
    summary: "El mar más cerca. Más momentos para compartir en familia.",
    description:
      "Puerto Palmeras te acerca a la costa de Punta de Bombón con una propuesta residencial de salida directa al mar. Piscina, box de playa y espacios de reunión se combinan para que el descanso tenga lugar propio y cada escapada se disfrute en familia.",
    storyTitle: "Haz espacio para los días que quieres repetir.",
    lifestyle: "Comparte una tarde en la piscina, reúne a tus amigos alrededor de una parrilla o disfruta una fogata al terminar el día. Los juegos infantiles, el jardín xerófilo y las canchas de arena completan una propuesta pensada para distintas edades.",
    image: "/images/proyectos/puerto-palmeras-cover.webp",
    detailImage: "/images/proyectos/puerto-palmeras-hero.webp",
    planImage: "/images/proyectos/puerto-palmeras-plano.png",
    imageAlt: "Vista referencial de los espacios de Puerto Palmeras",
    imageCaption: "Imagen referencial",
    imageKind: "render",
    features: [
      "Salida directa al mar",
      "Piscina y salón de usos múltiples rústico",
      "Box de playa y zonas de fogatas",
      "Parrillas, juegos infantiles y jardín xerófilo",
      "Canchas de arena",
      "Conexiones domiciliarias de luz y saneamiento",
    ],
    models: ["Waikiki", "Tulum", "Tayrona"],
    modelGallery: beachModels,
  },
  {
    slug: "puerto-vallarta",
    name: "Puerto Vallarta",
    location: "Punta de Bombón",
    region: "Arequipa",
    category: "Playa",
    summary: "Una nueva historia junto al mar, con diversión para toda la familia.",
    description:
      "Puerto Vallarta propone una forma de disfrutar Punta de Bombón donde el descanso y la recreación comparten el mismo lugar. Su club, el parque acuático infantil y el castillo temático dan protagonismo a los momentos en familia, mientras las hamacas y el domo de playa invitan a bajar el ritmo.",
    storyTitle: "Días de playa que se convierten en recuerdos.",
    lifestyle: "Encuentra tu momento entre juegos, deporte, parrillas y fogatas. Una propuesta para quienes quieren un lugar propio cerca del mar y nuevas razones para volver con las personas que más quieren.",
    image: "/images/proyectos/puerto-vallarta-cover.webp",
    detailImage: "/images/proyectos/puerto-vallarta-hero.webp",
    planImage: "/images/proyectos/puerto-vallarta-plano.png",
    imageAlt: "Vista referencial de Puerto Vallarta en Punta de Bombón",
    imageCaption: "Imagen referencial",
    imageKind: "render",
    features: [
      "Club y castillo temático",
      "Parque acuático infantil",
      "Hamacas y domo de playa",
      "Zonas de fogatas y parrillas",
      "Espacios para deporte",
      "Conexiones domiciliarias de luz y saneamiento",
    ],
    models: ["Waikiki", "Tulum", "Tayrona"],
    modelGallery: beachModels,
  },
  {
    slug: "illary",
    name: "Illary",
    location: "San Antonio",
    region: "Moquegua",
    category: "Ciudad",
    summary: "Tu hogar en Moquegua, con un club para disfrutar cada día.",
    description:
      "En San Antonio, Illary une la vida residencial con los espacios del Club House Green Valley. Una propuesta para construir tu hogar en Moquegua y encontrar, cerca de casa, lugares para entrenar, descansar, jugar y compartir con quienes forman parte de tu vida.",
    storyTitle: "Vivir bien también es disfrutar lo que tienes cerca.",
    lifestyle: "Una piscina tipo playa, una laguna con puente japonés y espacios deportivos se suman al gimnasio, las parrillas y los hornos artesanales. Green Valley forma parte de la propuesta de Illary y acompaña una vida cotidiana con más posibilidades.",
    image: "/images/proyectos/illary-cover.webp",
    detailImage: "/images/proyectos/illary-hero.webp",
    detailImageAlt: "Render del acceso a Residencial Illary y Club Green Valley",
    planImage: "/images/proyectos/illary-plano.jpg",
    imageAlt: "Imagen referencial de vivienda en Illary con una familia en el exterior",
    imageCaption: "Imagen referencial",
    imageKind: "render",
    features: [
      "Club House Green Valley",
      "Piscina tipo playa y laguna con puente",
      "Gimnasio, juegos, parrillas y hornos",
      "Restaurante y espacios deportivos",
      "Conexiones domiciliarias de luz y saneamiento",
    ],
    models: ["Killary", "Mayu", "Suyai", "Yaku", "Takiy", "Killa", "Tusuy"],
    modelGallery: [
      {name: "Killary", image: "/images/proyectos/illary-killary.webp", description: "Líneas limpias y una fachada de carácter contemporáneo."},
      {name: "Mayu", image: "/images/proyectos/illary-mayu.webp", description: "Una propuesta familiar para crear tu propio espacio en Moquegua."},
      {name: "Suyai", image: "/images/proyectos/illary-suyai.webp", description: "Piedra y vegetación en una fachada de expresión cálida."},
      {name: "Yaku", image: "/images/proyectos/illary-yaku.webp", description: "Una fachada acogedora que da la bienvenida a casa."},
      {name: "Takiy", image: "/images/proyectos/illary-takiy.webp", description: "Un diseño de trazos modernos y presencia sobria."},
      {name: "Killa", image: "/images/proyectos/illary-killa.webp", description: "Contrastes de materiales que aportan personalidad al hogar."},
      {name: "Tusuy", image: "/images/proyectos/illary-tusuy.webp", description: "Piedra y madera en una propuesta conectada con el exterior."},
    ],
    resources: [
      {title: "Recorrido 360°", description: "Descubre Illary desde una nueva perspectiva.", href: "https://palmadelrioinmobiliaria.com/tourillary/index.htm", kind: "tour"},
      {title: "Plano interactivo", description: "Explora la distribución del residencial.", href: "https://palmadelrioinmobiliaria.com/app_illary/", kind: "plan"},
      {title: "Zonificación urbana", description: "Resolución de zonificación del proyecto.", href: "https://palmadelrioinmobiliaria.com/wp-content/uploads/2025/10/Resolucion-zonificacion-urbana.png", kind: "document"},
      {title: "Partida registral", description: "Documento registral del proyecto en Moquegua.", href: "https://palmadelrioinmobiliaria.com/wp-content/uploads/2025/10/Partida-Registral-Moq.png", kind: "document"},
      {title: "Habilitación urbana", description: "Licencia de habilitación urbana del proyecto.", href: "https://palmadelrioinmobiliaria.com/wp-content/uploads/2025/10/Licencia-Habilitacion-Urbana.png", kind: "document"},
    ],
  },
  {
    slug: "la-quinta-avenida",
    name: "La Quinta Avenida",
    location: "Punta de Bombón",
    region: "Arequipa",
    category: "Comercial",
    summary: "Un lugar para tu próximo negocio, cerca de la playa.",
    description: "La Quinta Avenida es la propuesta de lotes comerciales de Palma del Río en Punta de Bombón. Un punto de partida para quienes quieren desarrollar un negocio en un entorno de playa y explorar una alternativa de inversión comercial en el sur.",
    storyTitle: "Dale un lugar a esa idea que quieres hacer crecer.",
    lifestyle: "Imagina el espacio de tu próximo proyecto comercial. Nuestro equipo te acompaña a conocer la ubicación, revisar las alternativas de lotes y conversar sobre las condiciones para dar el siguiente paso.",
    image: "/images/proyectos/la-quinta-avenida.webp",
    imageAlt: "Render de una avenida comercial con locales y paseo peatonal",
    imageCaption: "Imagen referencial",
    imageKind: "render",
    features: ["Lotes de uso comercial", "Ubicación en Punta de Bombón, Arequipa", "Entorno de playa", "Asesoría para conocer lotes y opciones de compra"],
  },
  {
    slug: "hacienda-la-ensenada",
    name: "Hacienda La Ensenada",
    location: "Mejía / Deán Valdivia",
    region: "Arequipa",
    category: "Campo",
    summary: "La calma del campo, cerca de la playa.",
    description:
      "Hacienda La Ensenada reúne lotes de campo y modelos de casa de inspiración escandinava en el entorno de Mejía y Deán Valdivia. Una propuesta para disfrutar la naturaleza, compartir sin prisa y mantener cerca las playas del litoral arequipeño.",
    storyTitle: "Un refugio para cambiar de ritmo.",
    lifestyle: "Espacios verdes, laguna, glamping y Club House acompañan una vida al aire libre. Los modelos Hyggie, Fika y Lagom exploran distintas formas de hacer del campo un lugar para descansar y encontrarte con los tuyos.",
    image: "/images/proyectos/hacienda-la-ensenada-cover.webp",
    detailImage: "/images/proyectos/hacienda-la-ensenada-hero.webp",
    planImage: "/images/proyectos/hacienda-la-ensenada-plano.png",
    imageAlt: "Vista referencial de Hacienda La Ensenada y sus espacios de campo",
    imageCaption: "Imagen referencial",
    imageKind: "render",
    features: [
      "Lotes de campo próximos a la playa",
      "Casas de estilo escandinavo",
      "Club House y espacios de encuentro",
      "Glamping, laguna, áreas verdes y deporte",
      "Zona comercial y parrillas",
      "Conexiones domiciliarias de luz y saneamiento",
    ],
    models: ["Hyggie", "Fika", "Lagom"],
    modelGallery: [
      {name: "Hyggie", image: "/images/proyectos/campo-hyggie.webp", description: "Una propuesta cálida para compartir la vida de campo."},
      {name: "Fika", image: "/images/proyectos/campo-fika.webp", description: "Diseño escandinavo de líneas sencillas para disfrutar el descanso."},
      {name: "Lagom", image: "/images/proyectos/campo-lagom.webp", description: "Un refugio para desconectar y abrirle espacio a la naturaleza."},
    ],
    resources: [
      {title: "Plano interactivo", description: "Conoce la distribución de Hacienda La Ensenada.", href: "https://palmadelrioinmobiliaria.com/pr_laensenadaa/", kind: "plan"},
      {title: "Recorrido 360°", description: "Explora el entorno y los espacios del proyecto.", href: "https://palmadelrioinmobiliaria.com/tourlaensenada/", kind: "tour"},
      {title: "Partida registral", description: "Consulta el documento registral del proyecto.", href: "https://palmadelrioinmobiliaria.com/wp-content/uploads/2025/10/Partida-Registral-La-EN.png", kind: "document"},
    ],
  },
  {
    slug: "sierra-dorada",
    name: "Sierra Dorada",
    location: "Arequipa",
    region: "Arequipa",
    category: "Ciudad",
    summary: "Un proyecto entregado que forma parte de nuestra historia en Arequipa.",
    description:
      "Sierra Dorada forma parte de los proyectos entregados de Palma del Río en Arequipa. Su desarrollo residencial es parte del camino que seguimos construyendo junto a las familias que confían en nosotros.",
    storyTitle: "Una etapa cumplida. Nuevos caminos por construir.",
    lifestyle: "Hoy Sierra Dorada se presenta como un proyecto entregado y sin lotes disponibles. Conoce nuestras alternativas en playa, ciudad, campo y comercio para encontrar el lugar de tu próximo proyecto.",
    image: "/images/proyectos/sierra-dorada.webp",
    detailImage: "/images/avances/sierra-dorada-entrega.webp",
    imageAlt: "Vista de Sierra Dorada, proyecto residencial entregado en Arequipa",
    imageCaption: "Proyecto entregado",
    imageKind: "photo",
    state: "delivered",
    features: ["Proyecto residencial en Arequipa", "Entrega realizada", "Sin lotes disponibles"],
  },
];

export const activeProjects = projects.filter((project) => !project.state);
export const deliveredProjects = projects.filter((project) => project.state === "delivered");

export type Advance = {
  project: string;
  projectSlug: string;
  title: string;
  image: string;
  imageAlt: string;
  activity: string;
  description: string;
};

export const advances: Advance[] = [
  {
    project: "Illary",
    projectSlug: "illary",
    title: "Preparación del terreno",
    image: "/images/avances/illary-limpieza.webp",
    imageAlt: "Maquinaria realizando limpieza y acopio de material en Illary",
    activity: "Movimiento de tierras",
    description:
      "Limpieza y acopio de material para preparar las áreas de trabajo del residencial en San Antonio, Moquegua.",
  },
  {
    project: "Illary",
    projectSlug: "illary",
    title: "Excavaciones para agua y alcantarillado",
    image: "/images/avances/illary-excavaciones.webp",
    imageAlt: "Retroexcavadora abriendo una zanja para las redes de saneamiento de Illary",
    activity: "Redes de saneamiento",
    description:
      "Apertura de zanjas para las redes de agua potable y alcantarillado que forman parte de la infraestructura del proyecto.",
  },
  {
    project: "Illary",
    projectSlug: "illary",
    title: "Trazado de las redes de servicios",
    image: "/images/avances/illary-redes.webp",
    imageAlt: "Vista de los trabajos de excavación para agua potable y alcantarillado en Illary",
    activity: "Redes de saneamiento",
    description:
      "Los trabajos de excavación recorren el terreno siguiendo la distribución de las futuras conexiones de agua y alcantarillado.",
  },
  {
    project: "Illary",
    projectSlug: "illary",
    title: "Instalación de tuberías",
    image: "/images/avances/illary-tuberias.webp",
    imageAlt: "Personal de obra instalando tuberías en una zanja de Illary",
    activity: "Redes de saneamiento",
    description:
      "Colocación de tuberías en las zanjas del proyecto, como parte de los trabajos de sus redes de saneamiento.",
  },
  {
    project: "Illary",
    projectSlug: "illary",
    title: "Fabricación de buzones",
    image: "/images/avances/illary-buzones.webp",
    imageAlt: "Fabricación de elementos de concreto para los buzones de alcantarillado de Illary",
    activity: "Infraestructura sanitaria",
    description:
      "Preparación de los elementos de concreto para los buzones de inspección de la red de alcantarillado.",
  },
  {
    project: "Puerto Madero",
    projectSlug: "puerto-madero",
    title: "Pórtico de ingreso",
    image: "/images/avances/madero-portico.webp",
    imageAlt: "Vista aérea del pórtico de acceso de Puerto Madero frente al litoral",
    activity: "Acceso al proyecto",
    description:
      "El acceso de Puerto Madero toma forma junto al litoral de Punta de Bombón. Una primera mirada al ingreso de esta ciudad balneario.",
  },
  {
    project: "Puerto Madero",
    projectSlug: "puerto-madero",
    title: "Nivelación y replanteo de obra",
    image: "/images/avances/madero-replanteo.webp",
    imageAlt: "Maquinaria trabajando en la nivelación del terreno de Puerto Madero",
    activity: "Movimiento de tierras",
    description:
      "Trabajos de nivelación y replanteo para organizar las áreas donde se desarrolla la infraestructura del proyecto.",
  },
  {
    project: "Puerto Madero",
    projectSlug: "puerto-madero",
    title: "Cimientos del Club House",
    image: "/images/avances/madero-cimientos.webp",
    imageAlt: "Vista aérea de los cimientos en construcción del Club House de Puerto Madero",
    activity: "Espacios de encuentro",
    description:
      "Construcción de las bases del Club House, uno de los espacios de encuentro previstos para disfrutar en comunidad.",
  },
  {
    project: "Puerto Madero",
    projectSlug: "puerto-madero",
    title: "El Club House toma forma",
    image: "/images/avances/madero-club-house.webp",
    imageAlt: "Estructura del Club House de Puerto Madero durante su construcción",
    activity: "Espacios de encuentro",
    description:
      "La estructura del Club House permite apreciar la distribución del espacio y su relación con el entorno del proyecto.",
  },
  {
    project: "Puerto Madero",
    projectSlug: "puerto-madero",
    title: "Preparación de las vías",
    image: "/images/avances/madero-vias.webp",
    imageAlt: "Personal de topografía realizando trabajos para las vías de Puerto Madero",
    activity: "Vías interiores",
    description:
      "Nivelación para las vías afirmadas que conectan las distintas áreas de Puerto Madero.",
  },
  {
    project: "Puerto Madero",
    projectSlug: "puerto-madero",
    title: "Construcción del cerco perimétrico",
    image: "/images/avances/madero-cerco.webp",
    imageAlt: "Personal de obra construyendo el cerco perimétrico de Puerto Madero",
    activity: "Delimitación del proyecto",
    description:
      "Trabajos en el cerco que delimita el perímetro del proyecto y acompaña el desarrollo de sus espacios.",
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
      address: "Calle Rivero 306, Cercado",
      mapQuery: "Calle Rivero 306 Cercado Arequipa Peru",
      image: "/images/sedes/arequipa.webp",
      imageAlt: "Fachada de la sede de Palma del Río en Calle Rivero, Arequipa",
      description: "Visítanos en el centro de Arequipa y conversemos sobre tu próximo proyecto.",
    },
    {
      name: "Punta de Bombón",
      address: "Av. Olazábal Mz. C, lote 41",
      mapQuery: "Avenida Olazabal Manzana C Lote 41 Punta de Bombon Arequipa Peru",
      image: "/images/sedes/punta-de-bombon.webp",
      imageAlt: "Exterior de la oficina de Palma del Río en Punta de Bombón",
      description: "Coordina una visita y conoce nuestras alternativas en la costa de Arequipa.",
    },
    {
      name: "Moquegua",
      address: "Calle Cusco 484",
      mapQuery: "Calle Cusco 484 Moquegua Peru",
      image: "/images/sedes/moquegua.webp",
      imageAlt: "Exterior de la oficina de Palma del Río en Moquegua",
      description: "Encuentra asesoría sobre Illary y nuestros proyectos en el sur.",
    },
  ],
};

export const whatsAppUrl = "https://wa.me/51980918018";
