import { Appointment, Prescription } from '@prisma/client';

// Calculate all occurrences of a recurring appointment up to a given end date
export function calculateRecurringAppointments(
  appointment: Appointment,
  endDate: Date
): Date[] {
  const occurrences: Date[] = [];
  const startDate = new Date(appointment.datetime);
  const maxDate = appointment.endDate 
    ? new Date(Math.min(new Date(appointment.endDate).getTime(), endDate.getTime()))
    : endDate;

  let currentDate = new Date(startDate);

  while (currentDate <= maxDate) {
    occurrences.push(new Date(currentDate));

    if (!appointment.repeat) break;

    if (appointment.repeat === 'weekly') {
      currentDate.setDate(currentDate.getDate() + 7);
    } else if (appointment.repeat === 'monthly') {
      currentDate.setMonth(currentDate.getMonth() + 1);
    } else {
      break;
    }
  }

  return occurrences;
}

// Get upcoming appointments within a date range
export function getUpcomingAppointments(
  appointments: Appointment[],
  startDate: Date,
  endDate: Date
): { appointment: Appointment; datetime: Date }[] {
  const upcoming: { appointment: Appointment; datetime: Date }[] = [];

  for (const appointment of appointments) {
    const occurrences = calculateRecurringAppointments(appointment, endDate);
    
    for (const occurrence of occurrences) {
      if (occurrence >= startDate && occurrence <= endDate) {
        upcoming.push({ appointment, datetime: occurrence });
      }
    }
  }

  return upcoming.sort((a, b) => a.datetime.getTime() - b.datetime.getTime());
}

// Calculate all refill dates for a prescription up to a given end date
export function calculateRefillDates(
  prescription: Prescription,
  endDate: Date
): Date[] {
  const refillDates: Date[] = [];
  let currentRefill = new Date(prescription.refillOn);

  while (currentRefill <= endDate) {
    refillDates.push(new Date(currentRefill));

    if (prescription.refillSchedule === 'weekly') {
      currentRefill.setDate(currentRefill.getDate() + 7);
    } else if (prescription.refillSchedule === 'monthly') {
      currentRefill.setMonth(currentRefill.getMonth() + 1);
    } else {
      break;
    }
  }

  return refillDates;
}

// Get upcoming refills within a date range
export function getUpcomingRefills(
  prescriptions: Prescription[],
  startDate: Date,
  endDate: Date
): { prescription: Prescription; refillDate: Date }[] {
  const upcoming: { prescription: Prescription; refillDate: Date }[] = [];

  for (const prescription of prescriptions) {
    const refillDates = calculateRefillDates(prescription, endDate);
    
    for (const refillDate of refillDates) {
      if (refillDate >= startDate && refillDate <= endDate) {
        upcoming.push({ prescription, refillDate });
      }
    }
  }

  return upcoming.sort((a, b) => a.refillDate.getTime() - b.refillDate.getTime());
}

// Format date for display
export function formatDate(date: Date): string {
  return new Date(date).toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

// Format datetime for display
export function formatDateTime(date: Date): string {
  return new Date(date).toLocaleString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}
