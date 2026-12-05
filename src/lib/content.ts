export const SERVICIOS = [
  { id: "decoloracion", nombre: "Decoloraciones", desc: "Aclarado cuidando la fibra, desde cero o sobre color." },
  { id: "rubios", nombre: "Rubios y blancos", desc: "Del rubio miel al blanco platino." },
  { id: "cobrizos", nombre: "Cobrizos", desc: "Cobres, naranjas y rojizos con mucho brillo." },
  { id: "color", nombre: "Color natural o fantasía", desc: "Castaños, negros o verdes, rosas, lilas: el que quieras." },
  { id: "mechas", nombre: "Mechas", desc: "Mechitas, luces y contrastes a tu gusto." },
  { id: "raices", nombre: "Raíces", desc: "Retoque de raíces para mantener el color." },
  { id: "corte", nombre: "Corte", desc: "Corte a tu medida, con asesoramiento." },
  { id: "otro", nombre: "Otro", desc: "Contame qué tenés en mente." },
] as const;

export const HORARIOS = [
  "09:00", "10:00", "11:00", "12:00", "13:00",
  "14:00", "15:00", "16:00", "17:00", "18:00", "19:00",
];

// Fotos en /public/trabajos. `tono` es el color de fondo mientras carga.
export const TRABAJOS: { titulo: string; src?: string; tono: string }[] = [
  { titulo: "cobre con verde", src: "/trabajos/01.jpg", tono: "from-emerald-200 to-orange-200" },
  { titulo: "azul y verde", src: "/trabajos/02.jpg", tono: "from-teal-200 to-blue-300" },
  { titulo: "rosa y negro", src: "/trabajos/03.jpg", tono: "from-pink-200 to-stone-300" },
  { titulo: "violeta y fucsia", src: "/trabajos/04.jpg", tono: "from-violet-200 to-fuchsia-300" },
  { titulo: "rubio con violeta", src: "/trabajos/05.jpg", tono: "from-stone-100 to-violet-200" },
  { titulo: "blanco perla", src: "/trabajos/06.jpg", tono: "from-stone-100 to-emerald-100" },
  { titulo: "rojo intenso", src: "/trabajos/07.jpg", tono: "from-rose-200 to-red-300" },
  { titulo: "cobrizo", src: "/trabajos/08.jpg", tono: "from-orange-200 to-amber-300" },
  { titulo: "verde y turquesa", src: "/trabajos/09.jpg", tono: "from-teal-200 to-emerald-300" },
  { titulo: "verde esmeralda", src: "/trabajos/10.jpg", tono: "from-emerald-200 to-green-300" },
  { titulo: "cobre claro", src: "/trabajos/11.jpg", tono: "from-orange-100 to-amber-200" },
  { titulo: "azul eléctrico", src: "/trabajos/12.jpg", tono: "from-sky-200 to-blue-300" },
  { titulo: "rubio con puntas", src: "/trabajos/13.jpg", tono: "from-amber-100 to-orange-200" },
  { titulo: "cobrizo corto", src: "/trabajos/14.jpg", tono: "from-orange-200 to-red-300" },
  { titulo: "fucsia", src: "/trabajos/15.jpg", tono: "from-pink-200 to-fuchsia-300" },
];

export const INSTAGRAM = "https://www.instagram.com/ectomemphis/";
export const WHATSAPP = ""; // ej: 5491112345678
