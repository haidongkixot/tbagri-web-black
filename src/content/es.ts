import type { Content } from "./types";

// Texts follow the design PDF. Typos in the design are fixed ("Incio", "EQUITTTPOS",
// "mecá nico", "PRODUCTORESPOR", "contecnología"). Items marked TEMP are placeholders
// until the client sends the real content (see docs/assets-todo.md).
export const es: Content = {
  meta: {
    title: "TBAgri | Del campo al mercado",
    description:
      "TBAgri es un socio estratégico en el desarrollo del sector arrocero cubano: insumos, maquinaria, técnica, tecnología y conexión comercial.",
  },
  nav: {
    home: "Inicio",
    intro: "Introducción",
    products: "Productos",
    stores: "Nuestras tiendas",
    contact: "Contacto",
    menu: "Abrir menú",
    close: "Cerrar menú",
    switchTo: "View in English",
    skip: "Saltar al contenido",
  },
  cta: {
    primary: "Solicitar consulta y presupuesto",
    secondary: "Contáctanos",
  },
  hero: {
    title: "Del campo al mercado",
    subtitle: "Junto a los productores por un desarrollo arrocero sostenible",
    imageAlt:
      "Campo de arroz al amanecer con fotos de siembra, maquinaria, cosecha y productos TBAgri",
  },
  intro: {
    lead: "TBAgri es un socio estratégico en el desarrollo del sector arrocero cubano",
    paragraphs: [
      "Participa directamente en la producción y ofrece soluciones integrales para toda la cadena de valor del arroz.",
      "Acompaña a entidades estatales, cooperativas y productores con tecnología, insumos, mecanización y servicios técnicos para aumentar la productividad, reducir costos y avanzar hacia una agricultura sostenible y una mayor soberanía alimentaria.",
    ],
    audiences: [
      { label: "Dirigido a agricultores", alt: "Productores de arroz en el campo" },
      { label: "Dirigido a autoridades", alt: "Autoridades y técnicos visitando un campo de arroz" },
      { label: "Para empresas y socios que buscan", alt: "Cosechadora y dron trabajando en un arrozal" },
    ],
    band: {
      title: "Un solo socio – soluciones completas",
      text: "Insumos, maquinaria, técnica, tecnología y conexión comercial adaptadas a las condiciones de Cuba",
    },
  },
  cycle: {
    title: "Solución integral",
    start: "Inicio de ciclo",
    centerTitle: "Recorrido del cultivo de arroz",
    centerText: "El sistema de soluciones de TBAgri cubre todo el ciclo",
    steps: [
      "Diagnóstico del suelo",
      "Selección de semilla",
      "Preparación del terreno",
      "Siembra",
      "Fertilización",
      "Manejo fitosanitario",
      "Agua",
      "Cosecha",
      "Secado",
      "Molienda",
      "Empaque",
      "Conexión al mercado",
    ],
  },
  philosophy: {
    title: "Filosofía de implementación",
    text: "Ofrece soluciones integrales que combinan productos y servicios para los campos cubanos, con capacitación, seguimiento y mejora continua tras cada campaña agrícola.",
    slides: [
      { label: "Capacitación", alt: "Capacitación técnica en aula con proyector" },
      { label: "Orientación", alt: "Técnicos orientando a productores en el campo" },
      { label: "Seguimiento", alt: "Técnico revisando plántulas de arroz en el campo" },
    ],
    prev: "Foto anterior",
    next: "Foto siguiente",
  },
  service: {
    title: "Modelo de servicio",
    items: [
      "Insumos",
      "Maquinaria",
      "Poscosecha",
      "Digitalización",
      "Asistencia técnica",
      "Paquete integral por campaña",
    ],
    imageAlt: "Sacos de arroz, semilla, fertilizante NPK y productos fitosanitarios TBAgri sobre un arrozal",
  },
  productGroup: {
    title: "Grupo de productos y servicios",
    stepLabel: "Paso",
    steps: [
      {
        title: "Semillas de arroz",
        text: "Gama de semillas de arroz: variedades de ciclo corto y medio, de alta calidad, aptas para la agricultura mecanizada y adaptadas al calendario agrícola.",
      },
      // TEMP: steps 2–6 are not in the design yet
      {
        title: "Fertilizantes",
        text: "Fertilizantes compuestos y foliares formulados para cada etapa del cultivo y las condiciones del suelo cubano.",
      },
      {
        title: "Protección de cultivos",
        text: "Productos fitosanitarios para el manejo de plagas, enfermedades y malezas, con orientación técnica en el uso.",
      },
      {
        title: "Maquinaria agrícola",
        text: "Equipos para preparación del terreno, siembra, cuidado del cultivo y cosecha, con servicio técnico.",
      },
      {
        title: "Soluciones poscosecha",
        text: "Secado, molienda, empaque y almacenamiento para obtener arroz comercial de calidad estable.",
      },
      {
        title: "Arroz comercial",
        text: "Arroz blanco empacado y listo para la distribución en el mercado nacional.",
      },
    ],
  },
  inputs: {
    title: "Semillas e insumos",
    steps: [
      {
        title: "Soluciones de manejo de insectos",
        text: "Antes y después de la siembra, bajo el principio de momento correcto, condición del campo adecuada y orientación técnica aprobada.",
      },
      // TEMP: steps 2–5 are not in the design yet
      {
        title: "Manejo de malezas",
        text: "Programas de control de malezas según la etapa del cultivo y el sistema de siembra.",
      },
      {
        title: "Control de enfermedades",
        text: "Prevención y control de enfermedades del arroz con productos registrados y monitoreo de campo.",
      },
      {
        title: "Nutrición del cultivo",
        text: "Planes de fertilización basados en el diagnóstico del suelo y la meta de rendimiento.",
      },
      {
        title: "Bioestimulantes",
        text: "Productos que mejoran el enraizamiento, la tolerancia al estrés y el llenado del grano.",
      },
    ],
  },
  machinery: {
    title: "Mecanización agrícola",
    prev: "Equipo anterior",
    next: "Equipo siguiente",
    cards: [
      {
        title: "Maquinaria para preparación del terreno",
        text: "Tractores, arados, rastras, nivelación y equipos de mejora del campo. Objetivo: superficie uniforme, siembra eficiente y mejor manejo del agua.",
      },
      {
        title: "Equipos de siembra",
        text: "Sembradoras, herramientas de distribución uniforme de semilla, apoyo para controlar densidad y ahorrar semilla según condiciones locales.",
      },
      {
        title: "Equipos de cuidado del cultivo",
        text: "Tractores pequeños, desmalezado mecánico, bombas de agua, transporte interno y herramientas para inspección de campo.",
      },
    ],
  },
  postHarvest: {
    title: "Procesamiento posterior a la cosecha para obtener productos comerciales",
    flow: [
      "Cosecha",
      "Transporte al almacén",
      "Cribado y limpieza",
      "Secado",
      "Descascarillado del arroz",
      "Pulido de los granos de arroz",
      "Envasado",
      "Distribución",
    ],
    tabs: [
      {
        title: "Soluciones de secado",
        text: "Recepción de arroz fresco, limpieza preliminar, secado controlado, reducción de deterioro poscosecha y estabilización de calidad para molienda.",
      },
      // TEMP: the design only has content for the first tab
      {
        title: "Soluciones de empaque",
        text: "Envasado de arroz blanco en sacos de distintos formatos, con trazabilidad del lote y presentación lista para el mercado.",
      },
      {
        title: "Soluciones de molienda",
        text: "Descascarillado, pulido y clasificación del grano para obtener arroz blanco con alto rendimiento de molinería.",
      },
      {
        title: "Organización de almacenes",
        text: "Almacenamiento ordenado por lotes, control de humedad y temperatura, y rotación de inventario para conservar la calidad.",
      },
    ],
  },
  digital: {
    title: "TBAgri incorpora tecnologías digitales y soluciones innovadoras",
    subtitle: "Incorporar el grupo de digitalización",
    text: "Sensores de campo, monitoreo de agua/humedad, bitácora agrícola, alertas de campaña, datos operativos y plataforma de apoyo a decisiones.",
    cards: [
      {
        title: "Aplicación de manejo inteligente",
        text: "Para gestionar el riego mediante alternancia de inundación y sequía en el cultivo del arroz, facilitando el monitoreo del campo y la toma de decisiones sobre el uso del agua según recomendaciones técnicas.",
      },
      {
        title: "Desarrollar bitácora digital de campaña",
        text: "Siembra, fertilización, manejo, riesgos, fotos de campo, rendimiento y costos por lote.",
      },
      {
        title: "Transferencia técnica mediante",
        text: "Procedimiento Operativo Estándar, capacitación en campo, guía de operación de maquinaria, talleres por campaña, evaluación poscosecha y mejora continua.",
      },
      {
        title: "Los datos digitales permiten",
        text: "Monitorear zonas productivas, gestionar insumos, coordinar maquinaria, controlar avance de campaña y reportar con transparencia a las autoridades.",
      },
    ],
    imageAlt: "Productor con sombrero TBAgri consultando su teléfono en el arrozal",
  },
  benefit: {
    title: "Beneficio y contacto",
    items: [
      {
        title: "Para los agricultores",
        text: "Acceso a insumos adecuados, maquinaria oportuna, técnicas aplicables, menor riesgo de campaña y mayor eficiencia productiva.",
      },
      // TEMP: the design repeats "Para las autoridades" three times; titles to confirm
      {
        title: "Para las autoridades",
        text: "Información confiable de cada campaña, avance medible de la producción y apoyo a los programas de soberanía alimentaria.",
      },
      {
        title: "Para las cooperativas",
        text: "Paquetes completos por campaña, asistencia técnica cercana y mejor organización de la maquinaria y los insumos.",
      },
      {
        title: "Para las empresas y socios",
        text: "Un socio con presencia en toda la cadena del arroz para desarrollar proyectos conjuntos con reglas claras.",
      },
    ],
    inviteTitle: "Invitación a colaborar",
    inviteText:
      "TBAgri está listo para colaborar con agricultores, cooperativas, empresas y entidades estatales cubanas para diseñar modelos arroceros adaptados a cada zona productiva.",
  },
  footer: {
    company: "TB Agri Agriculture Corporation",
    contactTitle: "Contáctenos",
    address: "Calle 32, #308, entre 3ra y 5ta, Miramar, municipio Playa, La Habana, Cuba",
    email: "tbagri@thaibinh.com.vn",
    phone: "+53 5050 9999",
    aboutTitle: "Sobre TBAgri",
    about: [
      "Empleo",
      "Noticias y blog",
      "Sostenibilidad y gobernanza",
      "Prensa",
      "Publicidad",
      "Afiliados y socios",
      "Proveedores",
    ],
    rights: "Todos los derechos reservados.",
  },
  productsPage: {
    title: "Productos y servicios",
    intro: "Semillas, insumos, maquinaria y soluciones poscosecha para toda la cadena del arroz.",
  },
  storesPage: {
    title: "Nuestras tiendas",
    intro: "Visítenos para recibir asesoría técnica y conocer los productos disponibles.",
    stores: [
      {
        name: "Oficina central – La Habana",
        address: "Calle 32, #308, entre 3ra y 5ta, Miramar, municipio Playa, La Habana",
        hours: "Lunes a viernes, 8:00 – 17:00",
        phone: "+53 5050 9999",
      },
    ],
    directions: "Cómo llegar",
    pending: "Pronto publicaremos la lista completa de tiendas y puntos de venta.",
  },
  contactPage: {
    title: "Contacto",
    intro: "Cuéntenos sobre su campo o su proyecto. Un especialista le responderá con una propuesta y un presupuesto.",
    fields: {
      name: "Nombre y apellidos",
      email: "Correo electrónico",
      phone: "Teléfono",
      org: "Entidad o cooperativa",
      message: "Mensaje",
    },
    placeholders: {
      name: "María Pérez",
      email: "maria@cooperativa.cu",
      phone: "+53 5 123 4567",
      org: "CCS Los Palacios",
      message: "Tengo 40 ha de arroz y necesito semilla y fertilizante para la campaña de frío.",
    },
    optional: "opcional",
    submit: "Enviar solicitud",
    sending: "Enviando…",
    errors: {
      name: "Escriba su nombre.",
      email: "Escriba un correo válido, por ejemplo nombre@dominio.cu.",
      message: "Escriba su mensaje (al menos 10 caracteres).",
    },
    notice:
      "Formulario completo. El envío se conectará en la siguiente etapa; mientras tanto, escríbanos a tbagri@thaibinh.com.vn.",
    infoTitle: "Datos de contacto",
  },
};
