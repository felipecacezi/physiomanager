export type Patient = {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: "active" | "inactive";
  lastAppointment: string;
};

export const patients: Patient[] = [
  { id: "1", name: "Ana Silva", email: "ana.silva@example.com", phone: "(11) 98765-4321", status: "active", lastAppointment: "15/07/2024" },
  { id: "2", name: "Bruno Costa", email: "bruno.costa@example.com", phone: "(21) 91234-5678", status: "active", lastAppointment: "12/07/2024" },
  { id: "3", name: "Carla Martins", email: "carla.martins@example.com", phone: "(31) 95555-1234", status: "inactive", lastAppointment: "01/03/2024" },
  { id: "4", name: "Daniel Pereira", email: "daniel.pereira@example.com", phone: "(41) 98888-9999", status: "active", lastAppointment: "18/07/2024" },
  { id: "5", name: "Eduarda Lima", email: "eduarda.lima@example.com", phone: "(51) 97777-6666", status: "active", lastAppointment: "20/07/2024" },
  { id: "6", name: "Felipe Almeida", email: "felipe.almeida@example.com", phone: "(61) 96666-5555", status: "active", lastAppointment: "19/07/2024" },
  { id: "7", name: "Gabriela Souza", email: "gabriela.souza@example.com", phone: "(71) 95555-4444", status: "inactive", lastAppointment: "10/01/2024" },
  { id: "8", name: "Heitor Santos", email: "heitor.santos@example.com", phone: "(81) 94444-3333", status: "active", lastAppointment: "14/07/2024" },
  { id: "9", name: "Isabela Ribeiro", email: "isabela.ribeiro@example.com", phone: "(91) 93333-2222", status: "active", lastAppointment: "16/07/2024" },
  { id: "10", name: "João Oliveira", email: "joao.oliveira@example.com", phone: "(11) 92222-1111", status: "active", lastAppointment: "21/07/2024" },
  { id: "11", name: "Larissa Ferreira", email: "larissa.ferreira@example.com", phone: "(21) 91111-0000", status: "active", lastAppointment: "22/07/2024" },
  { id: "12", name: "Marcos Andrade", email: "marcos.andrade@example.com", phone: "(31) 90000-9999", status: "active", lastAppointment: "10/07/2024" },
  { id: "13", name: "Natália Barros", email: "natalia.barros@example.com", phone: "(41) 98989-8989", status: "inactive", lastAppointment: "05/02/2024" },
  { id: "14", name: "Otávio Rocha", email: "otavio.rocha@example.com", phone: "(51) 97878-7878", status: "active", lastAppointment: "11/07/2024" },
  { id: "15", name: "Patrícia Nunes", email: "patricia.nunes@example.com", phone: "(61) 96767-6767", status: "active", lastAppointment: "09/07/2024" },
  { id: "16", name: "Rafael Gomes", email: "rafael.gomes@example.com", phone: "(71) 95656-5656", status: "active", lastAppointment: "08/07/2024" },
  { id: "17", name: "Sofia Cardoso", email: "sofia.cardoso@example.com", phone: "(81) 94545-4545", status: "active", lastAppointment: "13/07/2024" },
  { id: "18", name: "Thiago Dias", email: "thiago.dias@example.com", phone: "(91) 93434-3434", status: "inactive", lastAppointment: "25/04/2024" },
  { id: "19", name: "Ursula Fernandes", email: "ursula.fernandes@example.com", phone: "(11) 92323-2323", status: "active", lastAppointment: "07/07/2024" },
  { id: "20", name: "Victor Azevedo", email: "victor.azevedo@example.com", phone: "(21) 91212-1212", status: "active", lastAppointment: "06/07/2024" },
  { id: "21", name: "Yasmin Teixeira", email: "yasmin.teixeira@example.com", phone: "(31) 90101-0101", status: "active", lastAppointment: "05/07/2024" },
  { id: "22", name: "Zoe Pinto", email: "zoe.pinto@example.com", phone: "(41) 99898-9898", status: "active", lastAppointment: "04/07/2024" }
];
