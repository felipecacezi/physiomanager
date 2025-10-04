export type Agreement = {
  id: string;
  name: string;
  ansRegister: string;
  status: "active" | "inactive";
};

export const agreements: Agreement[] = [
  { id: "1", name: "Amil", ansRegister: "32630-5", status: "active" },
  { id: "2", name: "Bradesco Saúde", ansRegister: "00571-1", status: "active" },
  { id: "3", name: "SulAmérica", ansRegister: "00624-6", status: "active" },
  { id: "4", name: "Unimed", ansRegister: "34388-9", status: "inactive" },
  { id: "5", name: "Golden Cross", ansRegister: "35901-7", status: "active" },
];
