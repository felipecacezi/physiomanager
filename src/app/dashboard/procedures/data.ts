
export type Procedure = {
  id: string;
  tussCode: string;
  name: string;
  tussGroup: string;
  agreementId: string;
  agreementName: string;
  price: number;
};

export const procedureGroups = [
    "Consultas",
    "Sessões de Fisioterapia",
    "Avaliações e Diagnósticos",
    "Terapias Manuais",
    "Procedimentos Específicos",
    "Grupos Terapêuticos",
] as const;


export const procedures: Procedure[] = [
  { id: "1", tussCode: "20104279", name: "Consulta Fisioterapêutica", tussGroup: "Consultas", agreementId: "1", agreementName: "Amil", price: 150.00 },
  { id: "2", tussCode: "50000577", name: "Sessão de RPG", tussGroup: "Sessões de Fisioterapia", agreementId: "2", agreementName: "Bradesco Saúde", price: 120.00 },
  { id: "3", tussCode: "20104104", name: "Drenagem Linfática", tussGroup: "Terapias Manuais", agreementId: "3", agreementName: "SulAmérica", price: 200.00 },
  { id: "4", tussCode: "50000488", name: "Pilates Clínico", tussGroup: "Grupos Terapêuticos", agreementId: "1", agreementName: "Amil", price: 90.00 },
  { id: "5", tussCode: "20101018", name: "Acupuntura", tussGroup: "Procedimentos Específicos", agreementId: "5", agreementName: "Golden Cross", price: 180.00 },
];
