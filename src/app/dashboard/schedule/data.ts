
import { addHours, set, subDays, addDays } from 'date-fns';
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
let appointmentId = 1;

// Generate appointments for the current month, from 15 days ago to 15 days ahead
for (let dayOffset = -15; dayOffset <= 15; dayOffset++) {
    const date = addDays(today, dayOffset);
    const dailySlots: { [key: string]: boolean } = {};

    // Generate up to 10 appointments per day
    for (let i = 0; i < 10; i++) {
        let startDateTime: Date;
        let slotKey: string;
        let physiotherapist;
        let retries = 50; 

        let physioIndex = (Math.abs(dayOffset) + i) % physiotherapists.length;

        do {
            physiotherapist = getItem(physiotherapists, physioIndex);
            const hour = 8 + (i % 10); 
            const minute = (i % 2) * 30;

            startDateTime = set(date, { hours: hour, minutes: minute, seconds: 0, milliseconds: 0});
            
            slotKey = `${startDateTime.toISOString()}-${physiotherapist.id}`;
            physioIndex = (physioIndex + 1) % physiotherapists.length;
            retries--;
        } while (dailySlots[slotKey] && retries > 0);

        if (retries <= 0) continue;

        dailySlots[slotKey] = true;

        const patientIndex = (Math.abs(dayOffset) * 10 + i) % patients.length;
        const patient = getItem(patients, patientIndex);
        
        const procedureIndex = (Math.abs(dayOffset) * 10 + i) % procedures.length;
        const procedure = getItem(procedures, procedureIndex);
        
        const endDateTime = addHours(startDateTime, 1);
        const statusOptions: AppointmentStatus[] = ['scheduled', 'completed', 'canceled', 'waiting', 'missed', 'unconfirmed'];
        let status = getItem(statusOptions, i);

        // Make today's appointments more realistic
        if (dayOffset === 0) {
            const currentHour = today.getHours();
            if (startDateTime.getHours() < currentHour) {
                status = i % 3 === 0 ? 'completed' : 'missed';
            } else if (startDateTime.getHours() === currentHour) {
                status = 'waiting';
            }
            else {
                status = 'scheduled';
            }
        } else if (dayOffset < 0) {
             status = i % 2 === 0 ? 'completed' : 'missed';
        } else {
             status = i % 2 === 0 ? 'scheduled' : 'unconfirmed';
        }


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
