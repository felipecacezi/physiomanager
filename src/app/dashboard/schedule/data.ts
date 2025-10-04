
import { addHours, addDays, startOfHour } from 'date-fns';

export type Appointment = {
  id: string;
  patientId: string;
  patientName: string;
  physiotherapistId: string;
  physiotherapistName: string;
  procedureId: string;
  procedureName: string;
  start: string;
  end: string;
  status: 'scheduled' | 'completed' | 'canceled';
  notes?: string;
};

const now = new Date();

export const appointments: Appointment[] = [
  {
    id: "1",
    patientId: "1",
    patientName: "Ana Silva",
    physiotherapistId: "1",
    physiotherapistName: "Dr. Ricardo Alves",
    procedureId: "1",
    procedureName: "Consulta Fisioterapêutica",
    start: startOfHour(addDays(now, 1)).toISOString(),
    end: addHours(startOfHour(addDays(now, 1)), 1).toISOString(),
    status: 'scheduled',
  },
  {
    id: "2",
    patientId: "2",
    patientName: "Bruno Costa",
    physiotherapistId: "2",
    physiotherapistName: "Dra. Beatriz Santos",
    procedureId: "2",
    procedureName: "Sessão de RPG",
    start: startOfHour(addHours(addDays(now, 2), 2)).toISOString(),
    end: addHours(startOfHour(addHours(addDays(now, 2), 2)), 1).toISOString(),
    status: 'scheduled',
  },
    {
    id: "3",
    patientId: "4",
    patientName: "Daniel Pereira",
    physiotherapistId: "1",
    physiotherapistName: "Dr. Ricardo Alves",
    procedureId: "4",
    procedureName: "Pilates Clínico",
    start: startOfHour(addHours(addDays(now, -1), 3)).toISOString(),
    end: addHours(startOfHour(addHours(addDays(now, -1), 3)), 1).toISOString(),
    status: 'completed',
  },
];
