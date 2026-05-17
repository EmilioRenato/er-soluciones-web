import {
  CalendarCheck,
  Dumbbell,
  Globe2,
  Hammer,
  HeartPulse,
  Hotel,
  Landmark,
  LayoutDashboard,
  ReceiptText,
  Rocket,
  Scissors,
  Store,
  Truck,
  Utensils,
  Warehouse,
  Workflow,
} from "lucide-react";

export const mainSolutionLines = [
  {
    title: "Comercios y tiendas",
    description:
      "Sistemas para ventas, caja, inventario, compras, clientes, proveedores, reportes y facturación electrónica.",
    icon: Store,
    tag: "POS / Inventario",
    href: "/sistema-pos-erp",
    featured: true,
  },
  {
    title: "Restaurantes y cafeterías",
    description:
      "Soluciones para mesas, pedidos, comandas, cocina, caja, menú digital, delivery, reservas e inventario de insumos.",
    icon: Utensils,
    tag: "Pedidos / Mesas",
    href: "/sistema-restaurantes",
    featured: true,
  },
  {
    title: "Gimnasios y membresías",
    description:
      "Control de socios, planes, pagos mensuales, vencimientos, asistencia, entrenadores, rutinas y reportes.",
    icon: Dumbbell,
    tag: "Membresías",
    href: "/sistema-gimnasios",
    featured: true,
  },
  {
    title: "Servicios, citas y agenda",
    description:
      "Sistemas para barberías, centros estéticos, consultorios, academias y negocios que trabajan con citas o clientes recurrentes.",
    icon: CalendarCheck,
    tag: "Agenda / Clientes",
    href: "/sistema-citas-servicios",
    featured: false,
  },
  {
    title: "Inventario y bodegas",
    description:
      "Control de stock, entradas, salidas, kardex, conteos físicos, alertas, ubicaciones y reportes de productos.",
    icon: Warehouse,
    tag: "Stock",
    href: "/sistema-inventario",
    featured: false,
  },
  {
    title: "Páginas web y catálogos digitales",
    description:
      "Sitios web profesionales, landing pages, catálogos digitales, menús digitales y presencia online orientada a conversión.",
    icon: Globe2,
    tag: "Web",
    href: "/paginas-web-catalogos",
    featured: false,
  },
  {
    title: "Sistemas a medida",
    description:
      "Desarrollo de software personalizado para procesos específicos, reglas internas, reportes y flujos propios del negocio.",
    icon: LayoutDashboard,
    tag: "Personalizado",
    href: "/sistemas-a-medida",
    featured: false,
  },
  {
    title: "Automatización empresarial",
    description:
      "Automatización de tareas repetitivas, generación de reportes, alertas, documentos, integraciones y paneles de control.",
    icon: Workflow,
    tag: "Automatización",
    href: "/automatizacion",
    featured: false,
  },
];

export const solutionCategories = [
  {
    id: "comercios",
    title: "Comercios, tiendas e inventario",
    description:
      "Para negocios que venden productos, manejan caja, necesitan controlar stock y requieren reportes claros.",
    icon: Store,
    items: [
      "Sistema POS/ERP para tiendas",
      "Control de inventario y stock",
      "Caja y cierre diario",
      "Compras y proveedores",
      "Clientes y reportes",
      "Facturación electrónica Ecuador",
    ],
  },
  {
    id: "restaurantes",
    title: "Restaurantes, cafeterías y bares",
    description:
      "Para negocios que necesitan ordenar pedidos, mesas, cocina, caja, delivery, reservas e insumos.",
    icon: Utensils,
    items: [
      "Gestión de mesas",
      "Pedidos y comandas",
      "Pantalla para cocina",
      "Menú digital",
      "Delivery y reservas",
      "Inventario de ingredientes",
    ],
  },
  {
    id: "gimnasios",
    title: "Gimnasios, academias y membresías",
    description:
      "Para negocios que trabajan con socios, mensualidades, asistencia, entrenadores y planes recurrentes.",
    icon: Dumbbell,
    items: [
      "Registro de socios",
      "Planes y membresías",
      "Pagos mensuales",
      "Control de asistencia",
      "Vencimientos y alertas",
      "Reportes de ingresos",
    ],
  },
  {
    id: "servicios",
    title: "Servicios, citas y clientes",
    description:
      "Para barberías, centros estéticos, consultorios, talleres, academias y negocios con agenda o atención personalizada.",
    icon: CalendarCheck,
    items: [
      "Agenda de citas",
      "Clientes e historial",
      "Servicios y profesionales",
      "Pagos y comisiones",
      "Recordatorios",
      "Reportes por servicio",
    ],
  },
  {
    id: "web",
    title: "Presencia digital y ventas online",
    description:
      "Para negocios que necesitan verse profesionales, mostrar servicios, publicar productos y captar clientes por internet.",
    icon: Globe2,
    items: [
      "Página web empresarial",
      "Landing page comercial",
      "Catálogo digital",
      "Menú digital",
      "Portafolio profesional",
      "Integración con WhatsApp",
    ],
  },
  {
    id: "amedida",
    title: "Sistemas a medida",
    description:
      "Para empresas que tienen procesos propios y necesitan una herramienta creada según su operación real.",
    icon: Rocket,
    items: [
      "Análisis de procesos",
      "Módulos personalizados",
      "Reportes específicos",
      "Flujos internos",
      "Permisos por usuario",
      "Escalabilidad futura",
    ],
  },
  {
    id: "automatizacion",
    title: "Automatización y reportes",
    description:
      "Para negocios que quieren reducir tareas manuales, ahorrar tiempo y tomar decisiones con información más clara.",
    icon: Workflow,
    items: [
      "Reportes automáticos",
      "Dashboards gerenciales",
      "Alertas por correo o WhatsApp",
      "Generación de documentos",
      "Integraciones entre sistemas",
      "Flujos de aprobación",
    ],
  },
  {
    id: "otros",
    title: "Otras soluciones especializadas",
    description:
      "También se pueden crear sistemas para sectores específicos según el modelo de negocio y sus procesos.",
    icon: Landmark,
    items: [
      "Hoteles y reservas",
      "Talleres y órdenes de trabajo",
      "Clínicas y consultorios",
      "Inmobiliarias y arriendos",
      "Transporte y logística",
      "Producción, agro e insumos",
    ],
  },
];

export const extraBusinessIdeas = [
  {
    title: "Clínicas y consultorios",
    icon: HeartPulse,
  },
  {
    title: "Hoteles y alojamientos",
    icon: Hotel,
  },
  {
    title: "Talleres y servicios técnicos",
    icon: Hammer,
  },
  {
    title: "Barberías y estética",
    icon: Scissors,
  },
  {
    title: "Transporte y logística",
    icon: Truck,
  },
  {
    title: "Facturación y documentos",
    icon: ReceiptText,
  },
];
