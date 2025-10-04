
export type Supplier = {
  id: string;
  name: string;
  cnpj: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  status: "active" | "inactive";
};

export const suppliers: Supplier[] = [
  { id: "1", name: "FisioEquipamentos Ltda.", cnpj: "12.345.678/0001-99", contactName: "Roberto Andrade", contactEmail: "roberto@fisioequip.com", contactPhone: "(11) 2345-6789", status: "active" },
  { id: "2", name: "Saúde & Bem-Estar Suprimentos", cnpj: "98.765.432/0001-11", contactName: "Mariana Costa", contactEmail: "mariana.costa@saudesupri.com.br", contactPhone: "(21) 9876-5432", status: "active" },
  { id: "3", name: "OrtoProdutos Comércio", cnpj: "45.123.789/0001-33", contactName: "Lucas Ferreira", contactEmail: "lucas@ortoprodutos.com", contactPhone: "(31) 3333-4444", status: "inactive" },
  { id: "4", name: "Reabilita Material Hospitalar", cnpj: "33.444.555/0001-77", contactName: "Juliana Alves", contactEmail: "juliana.a@reabilita.com", contactPhone: "(41) 98877-6655", status: "active" },
  { id: "5", name: "Clinic Store", cnpj: "22.555.888/0001-44", contactName: "Fernando Martins", contactEmail: "fernando.m@clinicstore.com.br", contactPhone: "(51) 3210-9876", status: "active" },
];
