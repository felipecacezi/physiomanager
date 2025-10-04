
export type Procedure = {
  id: string;
  name: string;
  agreementId: string;
  agreementName: string;
  price: number;
};

export const procedures: Procedure[] = [
  { id: "1", name: "Consulta Fisioterapêutica", agreementId: "1", agreementName: "Amil", price: 150.00 },
  { id: "2", name: "Sessão de RPG", agreementId: "2", agreementName: "Bradesco Saúde", price: 120.00 },
  { id: "3", name: "Drenagem Linfática", agreementId: "3", agreementName: "SulAmérica", price: 200.00 },
  { id: "4", name: "Pilates Clínico", agreementId: "1", agreementName: "Amil", price: 90.00 },
  { id: "5", name: "Acupuntura", agreementId: "5", agreementName: "Golden Cross", price: 180.00 },
];
