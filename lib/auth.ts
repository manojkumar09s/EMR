import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { prisma } from './prisma';

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(
  password: string,
  hashedPassword: string
): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

export async function createSession(patientId: number): Promise<void> {
  const cookieStore = cookies();
  cookieStore.set('patient_id', patientId.toString(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 1 week
  });
}

export async function getSession(): Promise<number | null> {
  const cookieStore = cookies();
  const patientId = cookieStore.get('patient_id')?.value;
  return patientId ? parseInt(patientId) : null;
}

export async function destroySession(): Promise<void> {
  const cookieStore = cookies();
  cookieStore.delete('patient_id');
}

export async function getCurrentPatient() {
  const patientId = await getSession();
  if (!patientId) return null;

  return prisma.patient.findUnique({
    where: { id: patientId },
    include: {
      appointments: true,
      prescriptions: true,
    },
  });
}
