
import { addHours, set, addYears } from 'date-fns';
import { patients } from '../patients/data';
import { physiotherapists } from '../physiotherapists/data';
import { procedures } from '../procedures/data';


export type AppointmentStatus = 'scheduled' | 'completed' | 'canceled' | 'waiting' | 'missed' | 'unconfirmed';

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
  status: AppointmentStatus;
  notes?: string;
};

const appointments: Appointment[] = [];
const getItem = <T>(arr: T[], index: number): T => arr[index % arr.length];

const today = new Date();
const nextYearDate = addYears(today, 1); // Generate data for next year
const year = nextYearDate.getFullYear();
const month = nextYearDate.getMonth();
const daysInMonth = new Date(year, month + 1, 0).getDate();
let appointmentId = 1;

for (let day = 1; day <= daysInMonth; day++) {
    const dailySlots: { [key: string]: boolean } = {};
    for (let i = 0; i < 10; i++) { // Generate 10 appointments per day
        let startDateTime: Date;
        let slotKey: string;
        let physiotherapist;
        let retries = 50; 

        let physioIndex = (day + i) % physiotherapists.length;

        do {
            physiotherapist = getItem(physiotherapists, physioIndex);
            const hour = 8 + (i % 10); 
            const minute = (i % 2) * 30;

            const baseDate = new Date(year, month, day);
            startDateTime = set(baseDate, { hours: hour, minutes: minute, seconds: 0, milliseconds: 0});
            
            slotKey = `${startDateTime.toISOString()}-${physiotherapist.id}`;
            physioIndex = (physioIndex + 1) % physiotherapists.length;
            retries--;
        } while (dailySlots[slotKey] && retries > 0);

        if (retries <=0) continue; 

        dailySlots[slotKey] = true;

        const patientIndex = (day * 10 + i) % patients.length;
        const patient = getItem(patients, patientIndex);
        
        const procedureIndex = (day * 10 + i) % procedures.length;
        const procedure = getItem(procedures, procedureIndex);
        
        const endDateTime = addHours(startDateTime, 1);
        const statusOptions: AppointmentStatus[] = ['scheduled', 'completed', 'canceled', 'waiting', 'missed', 'unconfirmed'];
        const status = getItem(statusOptions, i);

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
