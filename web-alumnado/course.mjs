export const modules = [
  {
    id: 'MF0490_3',
    title: 'Gestión de servicios en el sistema informático',
    summary: 'Recursos, inventario y gestión de los servicios del sistema.',
    practice: 'Aula Norte necesita reiniciar su servidor. Identifica usuarios afectados, dependencias, autorización, ventana de mantenimiento, comprobaciones y plan de vuelta atrás.',
    hours: 90,
    style: 'services',
    icon: 'server',
    units: [],
  },
  {
    id: 'MF0964_3',
    title: 'Desarrollo de elementos software para gestión de sistemas',
    summary: 'Programación para la administración de sistemas, los dispositivos y las comunicaciones.',
    practice: 'Diseña una herramienta de inventario de una carpeta. Define entradas, salidas, tratamiento de errores y pruebas antes de programar.',
    hours: 210,
    style: 'systems',
    icon: 'terminal',
    units: [
      { id: 'UF1286', hours: 90, short: 'Tareas administrativas', title: 'Desarrollo y optimización de componentes software para tareas administrativas de sistemas' },
      { id: 'UF1287', hours: 60, short: 'Controladores de dispositivo', title: 'Desarrollo de componentes software para el manejo de dispositivos (drivers)' },
      { id: 'UF1288', hours: 60, short: 'Servicios de comunicaciones', title: 'Desarrollo de componentes software para servicios de comunicaciones' },
    ],
  },
  {
    id: 'MF0965_3',
    title: 'Desarrollo de software basado en tecnologías orientadas a componentes',
    summary: 'Diseño, integración y despliegue de componentes software.',
    practice: 'Divide el inventario en tres componentes: lectura, cálculo e informe. Especifica qué recibe y devuelve cada uno y cómo comprobarás su integración.',
    hours: 210,
    style: 'components',
    icon: 'layers',
    units: [
      { id: 'UF1289', hours: 90, short: 'Diseño de componentes', title: 'Diseño de elementos software con tecnologías basadas en componentes' },
      { id: 'UF1290', hours: 90, short: 'Implementación e integración', title: 'Implementación e integración de elementos software con tecnologías basadas en componentes' },
      { id: 'UF1291', hours: 30, short: 'Despliegue de componentes', title: 'Despliegue y puesta en funcionamiento de componentes software' },
    ],
  },
];

export const organization = { id: 'inicio-curso', title: 'Inicio del curso', units: [] };
export const scopes = [organization, ...modules];

export const types = {
  manuales: { plural: 'Manuales y guías', label: 'Manual o guía', icon: 'book' },
  infografias: { plural: 'Infografías', label: 'Infografía', icon: 'image' },
  videos: { plural: 'Vídeos', label: 'Vídeo', icon: 'play' },
  ejercicios: { plural: 'Ejercicios y prácticas', label: 'Ejercicio o práctica', icon: 'code' },
  evaluaciones: { plural: 'Evaluaciones', label: 'Evaluación', icon: 'clipboard' },
  organizacion: { plural: 'Organización', label: 'Organización', icon: 'list' },
};
