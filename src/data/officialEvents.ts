import type { CalendarEvent } from "../types/calendar";

export const initialOfficialEvents: CalendarEvent[] = [
  {
    id: "official-446-11-20-solsticio-promessas-amargas",
    ownerId: "official",
    year: 446,
    month: 11,
    day: 20,
    title: "O Solstício Das Promessas Amargas",
    rpUrl: "https://acowas.jcink.net/index.php?showtopic=58&view=findpost&p=208",
    participants: [],
    status: "completed",
    type: "official",
    notes: "Oficial. Passa-se à noite, no Palácio de Gelo, na Corte Invernal.",
  },
  {
    id: "official-447-1-15-noite-das-fogueiras",
    ownerId: "official",
    year: 447,
    month: 1,
    day: 15,
    title: "A Noite das Fogueiras",
    rpUrl: "",
    participants: [],
    status: "ongoing",
    type: "official",
    notes: "Calanmai, o rito de regeneração da Corte Primaveril, celebrado sob a Lua Cheia.",
  },
];
