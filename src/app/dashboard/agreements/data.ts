
export type Agreement = {
  id: string;
  name: string;
  ansRegister: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  status: "active" | "inactive";
};

export const agreements: Agreement[] = [
  { id: "1", name: "Amil", ansRegister: "32630-5", contactName: "João da Silva", contactEmail: "joao.silva@amil.com.br", contactPhone: "(11) 3004-1000", status: "active" },
  { id: "2", name: "Bradesco Saúde", ansRegister: "00571-1", contactName: "Maria Oliveira", contactEmail: "maria.oliveira@bradesco.com.br", contactPhone: "0800 701 2700", status: "active" },
  { id: "3", name: "SulAmérica", ansRegister: "00624-6", contactName: "Carlos Pereira", contactEmail: "carlos.p@sulamerica.com.br", contactPhone: "4004-5900", status: "active" },
  { id: "4", name: "Unimed", ansRegister: "34388-9", contactName: "Ana Souza", contactEmail: "ana.souza@unimed.coop.br", contactPhone: "0800 020 7855", status: "inactive" },
  { id: "5", name: "Golden Cross", ansRegister: "35901-7", contactName: "Pedro Martins", contactEmail: "pedro@goldencross.com.br", contactPhone: "4004-2001", status: "active" },
];
