import { localStamp, utcStamp } from "@/lib/dates";

type EventInput = {
  id: string;
  titulo: string;
  fecha: string; // YYYY-MM-DD (hora local AR)
  hora: string; // HH:MM
  duracionMin: number;
  descripcion: string;
  ubicacion?: string;
};

const esc = (s: string) =>
  s.replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

// Líneas de máx. 75 octetos (RFC 5545)
function fold(line: string) {
  const out: string[] = [];
  let cur = "";
  for (const ch of line) {
    if (Buffer.byteLength(cur + ch) > 73) {
      out.push(cur);
      cur = " " + ch;
    } else cur += ch;
  }
  out.push(cur);
  return out.join("\r\n");
}

export function buildIcs(events: EventInput[], name = "Turnos Memi") {
  const stamp = utcStamp(new Date(Date.now() - 3 * 3600 * 1000).toISOString().slice(0, 10), "00:00");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Memi//Turnos//ES",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${esc(name)}`,
    "X-WR-TIMEZONE:America/Argentina/Buenos_Aires",
  ];
  for (const e of events) {
    lines.push(
      "BEGIN:VEVENT",
      `UID:${e.id}@memi`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${utcStamp(e.fecha, e.hora)}`,
      `DTEND:${utcStamp(e.fecha, e.hora, e.duracionMin)}`,
      `SUMMARY:${esc(e.titulo)}`,
      ...(e.ubicacion ? [`LOCATION:${esc(e.ubicacion)}`] : []),
      `DESCRIPTION:${esc(e.descripcion)}`,
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      "DESCRIPTION:Turno en 1 hora",
      "TRIGGER:-PT1H",
      "END:VALARM",
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}

export function googleCalendarUrl(e: EventInput) {
  const p = new URLSearchParams({
    action: "TEMPLATE",
    text: e.titulo,
    dates: `${localStamp(e.fecha, e.hora)}/${localStamp(e.fecha, e.hora, e.duracionMin)}`,
    ctz: "America/Argentina/Buenos_Aires",
    details: e.descripcion,
    ...(e.ubicacion ? { location: e.ubicacion } : {}),
  });
  return `https://calendar.google.com/calendar/render?${p}`;
}
