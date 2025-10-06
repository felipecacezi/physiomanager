
import { addHours, set, addDays, subDays } from 'date-fns';
import { patients } from '../patients/data';
import { physiotherapists } from '../physiotherapists/data';
import { procedures } from '../procedures/data';
import { rooms } from '../rooms/data';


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
  roomId: string;
  roomName: string;
  start: string;
  end: string;
  status: AppointmentStatus;
  notes?: string;
};

const appointments: Appointment[] = [];
const getItem = <T>(arr: T[], index: number): T => arr[index % arr.length];

const today = new Date();
let appointmentId = 1;

// Generate appointments from 15 days ago to 15 days ahead
for (let dayOffset = -15; dayOffset <= 15; dayOffset++) {
    const date = addDays(today, dayOffset);
    const dailySlots: { [key: string]: boolean } = {}; // Tracks room and time slots

    // Generate up to 20 appointments per day
    for (let i = 0; i < 20; i++) {
        const physiotherapist = getItem(physiotherapists, i);
        // Distribute appointments between 8 AM and 5 PM
        const hour = 8 + Math.floor(i / 2); 
        const minute = (i % 2) * 30; // Appointments on the hour and half-hour

        const startDateTime = set(date, { hours: hour, minutes: minute, seconds: 0, milliseconds: 0 });
        
        const physioSlotKey = `${startDateTime.toISOString()}-${physiotherapist.id}`;
        if (dailySlots[physioSlotKey]) continue; // Skip if physio is already booked

        const room = getItem(rooms, i);
        const roomSlotKey = `${startDateTime.toISOString()}-${room.id}`;
        if (dailySlots[roomSlotKey]) continue; // Skip if room is already booked

        dailySlots[physioSlotKey] = true;
        dailySlots[roomSlotKey] = true;

        const patient = getItem(patients, appointmentId);
        const procedure = getItem(procedures, appointmentId);
        
        const endDateTime = addHours(startDateTime, 1);
        
        let status: AppointmentStatus;
        if (dayOffset < 0) {
             // Past days
            const pastStatusCycle: AppointmentStatus[] = ['completed', 'missed', 'completed', 'canceled'];
            status = pastStatusCycle[i % pastStatusCycle.length];
        } else if (dayOffset === 0) {
            // Today
             const todayStatusCycle: AppointmentStatus[] = ['waiting', 'scheduled', 'unconfirmed', 'scheduled', 'waiting', 'completed', 'missed', 'scheduled', 'unconfirmed', 'scheduled'];
             status = todayStatusCycle[i % todayStatusCycle.length];
        } else {
            // Future days
            const futureStatusCycle: AppointmentStatus[] = ['scheduled', 'unconfirmed', 'scheduled', 'scheduled'];
            status = futureStatusCycle[i % futureStatusCycle.length];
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
            roomId: room.id,
            roomName: room.name,
            start: startDateTime.toISOString(),
            end: endDateTime.toISOString(),
            status: status,
            notes: status === 'canceled' ? 'Paciente cancelou.' : '',
        });
    }
}


export { appointments };
