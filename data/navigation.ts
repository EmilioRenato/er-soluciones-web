import {
  CalendarCheck,
  Dumbbell,
  Globe2,
  Home,
  LayoutDashboard,
  MessageCircle,
  PackageCheck,
  Store,
  Utensils,
  Workflow,
  Wrench,
} from "lucide-react";

export const mainNavItems = [
  {
    label: "Inicio",
    href: "/",
    icon: Home,
  },
  {
    label: "POS/ERP",
    href: "/sistema-pos-erp",
    icon: Store,
  },
  {
    label: "Restaurantes",
    href: "/sistema-restaurantes",
    icon: Utensils,
  },
  {
    label: "Web/Catálogos",
    href: "/paginas-web-catalogos",
    icon: Globe2,
  },
  {
    label: "Contacto",
    href: "/contacto",
    icon: MessageCircle,
  },
];

export const solutionNavItems = [
  {
    label: "POS/ERP para comercios",
    href: "/sistema-pos-erp",
    description: "Ventas, caja, inventario, reportes y facturación.",
    icon: Store,
  },
  {
    label: "Restaurantes y cafeterías",
    href: "/sistema-restaurantes",
    description: "Mesas, pedidos, comandas, cocina y caja.",
    icon: Utensils,
  },
  {
    label: "Gimnasios y membresías",
    href: "/sistema-gimnasios",
    description: "Socios, planes, pagos, vencimientos y asistencia.",
    icon: Dumbbell,
  },
  {
    label: "Citas y servicios",
    href: "/sistema-citas-servicios",
    description: "Agenda, clientes, servicios, pagos y profesionales.",
    icon: CalendarCheck,
  },
  {
    label: "Inventario y bodegas",
    href: "/sistema-inventario",
    description: "Stock, kardex, movimientos, bodegas y conteos.",
    icon: PackageCheck,
  },
  {
    label: "Web y catálogos digitales",
    href: "/paginas-web-catalogos",
    description: "Webs, landing pages, catálogos y menús digitales.",
    icon: Globe2,
  },
  {
    label: "Sistemas a medida",
    href: "/sistemas-a-medida",
    description: "Software personalizado según procesos reales.",
    icon: LayoutDashboard,
  },
  {
    label: "Automatización empresarial",
    href: "/automatizacion",
    description: "Reportes, alertas, flujos e integraciones.",
    icon: Workflow,
  },
];

export const secondaryMobileItems = [
  {
    label: "Sistemas a medida",
    href: "/sistemas-a-medida",
    icon: Wrench,
  },
];
