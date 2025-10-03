'use server';
/**
 * @fileOverview An AI agent that resolves room reservation conflicts.
 *
 * - resolveRoomReservationConflicts - A function that resolves conflicts.
 * - ResolveRoomReservationConflictsInput - The input type for the resolveRoomReservationConflicts function.
 * - ResolveRoomReservationConflictsOutput - The return type for the resolveRoomReservationConflicts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ResolveRoomReservationConflictsInputSchema = z.object({
  reservations: z
    .array(
      z.object({
        room: z.string().describe('The name of the room.'),
        therapist: z.string().describe('The name of the therapist.'),
        patient: z.string().describe('The name of the patient.'),
        startTime: z.string().describe('The start time of the reservation.'),
        endTime: z.string().describe('The end time of the reservation.'),
        notes: z.string().optional().describe('Any notes about the reservation.'),
      })
    )
    .describe('A list of room reservations, some of which may conflict.'),
  roomAvailability: z
    .array(
      z.object({
        room: z.string().describe('The name of the room.'),
        availableTimes: z.array(
          z.object({
            startTime: z.string().describe('The start time of availability.'),
            endTime: z.string().describe('The end time of availability.'),
          })
        ),
      })
    )
    .describe('The availability of each room.'),
  therapistSchedules: z
    .array(
      z.object({
        therapist: z.string().describe('The name of the therapist.'),
        availableTimes: z.array(
          z.object({
            startTime: z.string().describe('The start time of availability.'),
            endTime: z.string().describe('The end time of availability.'),
          })
        ),
      })
    )
    .describe('The schedules of each therapist.'),
  patientNeeds: z
    .array(
      z.object({
        patient: z.string().describe('The name of the patient.'),
        needs: z.string().describe('The specific needs of the patient.'),
      })
    )
    .describe('The needs of each patient.'),
});
export type ResolveRoomReservationConflictsInput = z.infer<typeof ResolveRoomReservationConflictsInputSchema>;

const ResolveRoomReservationConflictsOutputSchema = z.object({
  resolvedReservations: z
    .array(
      z.object({
        room: z.string().describe('The name of the room.'),
        therapist: z.string().describe('The name of the therapist.'),
        patient: z.string().describe('The name of the patient.'),
        startTime: z.string().describe('The start time of the reservation.'),
        endTime: z.string().describe('The end time of the reservation.'),
        notes: z.string().optional().describe('Any notes about the reservation.'),
      })
    )
    .describe('A list of room reservations with conflicts resolved.'),
  conflicts: z
    .array(
      z.object({
        room: z.string().describe('The name of the room.'),
        therapist: z.string().describe('The name of the therapist.'),
        patient: z.string().describe('The name of the patient.'),
        startTime: z.string().describe('The start time of the reservation.'),
        endTime: z.string().describe('The end time of the reservation.'),
        reason: z.string().describe('The reason for the conflict.'),
      })
    )
    .describe('A list of conflicts that could not be resolved.'),
});
export type ResolveRoomReservationConflictsOutput = z.infer<typeof ResolveRoomReservationConflictsOutputSchema>;

export async function resolveRoomReservationConflicts(
  input: ResolveRoomReservationConflictsInput
): Promise<ResolveRoomReservationConflictsOutput> {
  return resolveRoomReservationConflictsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'resolveRoomReservationConflictsPrompt',
  input: {schema: ResolveRoomReservationConflictsInputSchema},
  output: {schema: ResolveRoomReservationConflictsOutputSchema},
  prompt: `You are a scheduling assistant for a physiotherapy clinic.

You are given a list of room reservations, room availabilities, therapist schedules, and patient needs.  Your goal is to resolve any scheduling conflicts so that all patients can receive the care they need, and all therapists can work efficiently.

Consider the following information to resolve conflicts:

Room Availabilities: {{JSON.stringify roomAvailability}}
Therapist Schedules: {{JSON.stringify therapistSchedules}}
Patient Needs: {{JSON.stringify patientNeeds}}

Here are the reservations:
{{#each reservations}}
- Room: {{room}}, Therapist: {{therapist}}, Patient: {{patient}}, Start Time: {{startTime}}, End Time: {{endTime}}, Notes: {{notes}}
{{/each}}

Produce a JSON object with two fields: resolvedReservations and conflicts.  The resolvedReservations field should contain a list of reservations that have been successfully scheduled without conflicts.  The conflicts field should contain a list of reservations that could not be resolved, along with a reason for the conflict.

Each entry in the conflicts list should have the same fields as the reservations list, plus a \