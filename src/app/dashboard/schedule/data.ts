
import { addHours, startOfMonth, endOfMonth, set, setHours } from 'date-fns';
import { patients } from '../patients/data';
import { physiotherapists } from '../physiotherapists/data';
import { procedures } from '../procedures/data';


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

const appointments: Appointment[] = [];
const now = new Date();
const startOfCurrentMonth = startOfMonth(now);
const endOfCurrentMonth = endOfMonth(now);
const daysInMonth = endOfCurrentMonth.getDate();

const getRandomItem = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

const usedSlots: { [key: string]: boolean } = {};

for (let i = 1; i <= 100; i++) {
  const patient = getRandomItem(patients);
  const physiotherapist = getRandomItem(physiotherapists);
  const procedure = getRandomItem(procedures);
  
  let randomDay, randomHour, randomMinute, startDateTime, slotKey;

  // Avoid infinite loop by limiting retries
  let retries = 50; 
  do {
    randomDay = Math.floor(Math.random() * daysInMonth) + 1;
    randomHour = Math.floor(Math.random() * 10) + 8; // 8 AM to 5 PM
    randomMinute = Math.random() > 0.5 ? 30 : 0;
    
    const baseDate = set(startOfCurrentMonth, { date: randomDay });
    startDateTime = setHours(baseDate, randomHour);
    startDateTime.setMinutes(randomMinute, 0, 0);

    slotKey = `${startDateTime.toISOString()}-${physiotherapist.id}`;
    retries--;
  } while (usedSlots[slotKey] && retries > 0);

  if (retries <= 0) continue; // Skip if we can't find a free slot

  usedSlots[slotKey] = true;

  const endDateTime = addHours(startDateTime, 1);
  const statusOptions: Array<'scheduled' | 'completed' | 'canceled'> = ['scheduled', 'completed', 'canceled'];
  const status = getRandomItem(statusOptions);

  appointments.push({
    id: i.toString(),
    patientId: patient.id,
    patientName: patient.name,
    physiotherapistId: physiotherapist.id,
    physiotherapistName: physiotherapist.name,
    procedureId: procedure.id,
    procedureName: procedure.name,
    start: startDateTime.toISOString(),
    end: endDateTime.toISOString(),
    status: status,
    notes: status === 'canceled' ? 'Paciente cancelou.' : '',
  });
}


export { appointments };
