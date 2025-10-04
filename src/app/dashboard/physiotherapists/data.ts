

export type Physiotherapist = {
  id: string;
  name: string;
  email: string;
  crefito: string;
  status: "active" | "inactive";
  commission: number;
  color: string;
};

export const physiotherapists: Physiotherapist[] = [
  { id: "1", name: "Dr. Ricardo Alves", email: "ricardo.alves@example.com", crefito: "12345-F", status: "active", commission: 50, color: "hsl(12, 76%, 61%)" },
  { id: "2", name: "Dra. Beatriz Santos", email: "beatriz.santos@example.com", crefito: "54321-F", status: "active", commission: 55, color: "hsl(173, 58%, 39%)" },
  { id: "3", name: "Dr. Lucas Mendes", email: "lucas.mendes@example.com", crefito: "67890-F", status: "inactive", commission: 50, color: "hsl(197, 37%, 24%)" },
  { id: "4", name: "Dra. Fernanda Lima", email: "fernanda.lima@example.com", crefito: "09876-F", status: "active", commission: 60, color: "hsl(43, 74%, 66%)" },
  { id: "5", name: "Dr. André Pereira", email: "andre.pereira@example.com", crefito: "11223-F", status: "active", commission: 45, color: "hsl(27, 87%, 67%)" },
];
