
export type Physiotherapist = {
  id: string;
  name: string;
  email: string;
  crefito: string;
  status: "active" | "inactive";
};

export const physiotherapists: Physiotherapist[] = [
  { id: "1", name: "Dr. Ricardo Alves", email: "ricardo.alves@example.com", crefito: "12345-F", status: "active" },
  { id: "2", name: "Dra. Beatriz Santos", email: "beatriz.santos@example.com", crefito: "54321-F", status: "active" },
  { id: "3", name: "Dr. Lucas Mendes", email: "lucas.mendes@example.com", crefito: "67890-F", status: "inactive" },
  { id: "4", name: "Dra. Fernanda Lima", email: "fernanda.lima@example.com", crefito: "09876-F", status: "active" },
  { id: "5", name: "Dr. André Pereira", email: "andre.pereira@example.com", crefito: "11223-F", status: "active" },
];
