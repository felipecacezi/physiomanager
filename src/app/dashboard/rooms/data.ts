
export type Room = {
  id: string;
  name: string;
  description: string;
  status: "active" | "inactive";
};

export const rooms: Room[] = [
  { id: "1", name: "Sala de Cinesioterapia", description: "Equipada com bolas, elásticos e pesos.", status: "active" },
  { id: "2", name: "Sala de Eletrotermofototerapia", description: "Aparelhos de ultrassom, laser e correntes.", status: "active" },
  { id: "3", name: "Consultório 1", description: "Maca para avaliação e terapias manuais.", status: "active" },
  { id: "4", name: "Consultório 2", description: "Maca e pequena estação de trabalho.", status: "inactive" },
  { id: "5", name: "Estúdio de Pilates", description: "Reformer, Cadillac e outros equipamentos de Pilates.", status: "active" },
];
