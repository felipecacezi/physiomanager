
import { addHours, set } from 'date-fns';
import { patients } from '../patients/data';
import { physiotherapists } from '../physiotherapists/data';
import { procedures } from '../procedures/data';


export type Appointment = {
  id: string;
  patientId: string;
  patientName: string;
  physiotherapistId: string;
  physiotherapistName: string;
  physiotherapistColor: string;
  procedureId: string;
  procedureName: string;
  start: string;
  end: string;
  status: 'scheduled' | 'completed' | 'canceled';
  notes?: string;
};

const appointments: Appointment[] = [];
const getRandomItem = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

const year = 2025;
const month = 9; // October is 0-indexed in JavaScript Dates
const daysInMonth = new Date(year, month + 1, 0).getDate();
let appointmentId = 1;

for (let day = 1; day <= daysInMonth; day++) {
    const dailySlots: { [key: string]: boolean } = {};
    for (let i = 0; i < 10; i++) {
        let startDateTime: Date;
        let slotKey: string;
        let physiotherapist;
        let retries = 50; // Avoid infinite loops

        do {
            physiotherapist = getRandomItem(physiotherapists);
            const randomHour = Math.floor(Math.random() * 10) + 8; // 8 AM to 5 PM
            const randomMinute = Math.random() > 0.5 ? 30 : 0;

            const baseDate = new Date(year, month, day);
            startDateTime = set(baseDate, { hours: randomHour, minutes: randomMinute, seconds: 0, milliseconds: 0});
            
            slotKey = `${startDateTime.toISOString()}-${physiotherapist.id}`;
            retries--;
        } while (dailySlots[slotKey] && retries > 0);

        if (retries <=0) continue; // Could not find a free slot for this physio on this day.

        dailySlots[slotKey] = true;

        const patient = getRandomItem(patients);
        const procedure = getRandomItem(procedures);
        const endDateTime = addHours(startDateTime, 1);
        const statusOptions: Array<'scheduled' | 'completed' | 'canceled'> = ['scheduled', 'completed', 'canceled'];
        const status = getRandomItem(statusOptions);

        appointments.push({
            id: (appointmentId++).toString(),
            patientId: patient.id,
            patientName: patient.name,
            physiotherapistId: physiotherapist.id,
            physiotherapistName: physiotherapist.name,
            physiotherapistColor: physiotherapist.color,
            procedureId: procedure.id,
            procedureName: procedure.name,
            start: startDateTime.toISOString(),
            end: endDateTime.toISOString(),
            status: status,
            notes: status === 'canceled' ? 'Paciente cancelou.' : '',
        });
    }
}


export { appointments };
