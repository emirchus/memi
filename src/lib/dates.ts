// Argentina: UTC-3 todo el año.
const OFFSET_MS = 3 * 3600 * 1000;

export const hoyAR = () => new Date(Date.now() - OFFSET_MS).toISOString().slice(0, 10);

const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
export { MESES };

const parse = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
};

export function fechaLarga(iso: string) {
  const d = parse(iso);
  return `${DIAS[d.getUTCDay()]} ${d.getUTCDate()} de ${MESES[d.getUTCMonth()]}`;
}

export function fechaCorta(iso: string) {
  const d = parse(iso);
  return `${DIAS[d.getUTCDay()].slice(0, 3)} ${d.getUTCDate()}/${d.getUTCMonth() + 1}`;
}

export function addDays(iso: string, n: number) {
  const d = parse(iso);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/** Inicio/fin local → "YYYYMMDDTHHMMSS" */
export function localStamp(fecha: string, hora: string, plusMin = 0) {
  const [h, m] = hora.split(":").map(Number);
  const d = parse(fecha);
  d.setUTCMinutes(h * 60 + m + plusMin);
  return d.toISOString().replace(/[-:]/g, "").slice(0, 15);
}

/** "YYYYMMDDTHHMMSSZ" en UTC a partir de hora local de Argentina */
export function utcStamp(fecha: string, hora: string, plusMin = 0) {
  const [h, m] = hora.split(":").map(Number);
  const d = parse(fecha);
  d.setUTCMinutes(h * 60 + m + plusMin + 180);
  return d.toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
}
