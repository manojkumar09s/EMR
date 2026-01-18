import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Hash password
  const hashedPassword = await bcrypt.hash('Password123!', 10);

  // Create Mark Johnson
  const mark = await prisma.patient.upsert({
    where: { email: 'mark@some-email-provider.net' },
    update: {},
    create: {
      name: 'Mark Johnson',
      email: 'mark@some-email-provider.net',
      password: hashedPassword,
      appointments: {
        create: [
          {
            provider: 'Dr Kim West',
            datetime: new Date('2025-09-16T16:30:00.000-07:00'),
            repeat: 'weekly',
          },
          {
            provider: 'Dr Lin James',
            datetime: new Date('2025-09-19T18:30:00.000-07:00'),
            repeat: 'monthly',
          },
        ],
      },
      prescriptions: {
        create: [
          {
            medication: 'Lexapro',
            dosage: '5mg',
            quantity: 2,
            refillOn: new Date('2025-10-05'),
            refillSchedule: 'monthly',
          },
          {
            medication: 'Ozempic',
            dosage: '1mg',
            quantity: 1,
            refillOn: new Date('2025-10-10'),
            refillSchedule: 'monthly',
          },
        ],
      },
    },
  });

  // Create Lisa Smith
  const lisa = await prisma.patient.upsert({
    where: { email: 'lisa@some-email-provider.net' },
    update: {},
    create: {
      name: 'Lisa Smith',
      email: 'lisa@some-email-provider.net',
      password: hashedPassword,
      appointments: {
        create: [
          {
            provider: 'Dr Sally Field',
            datetime: new Date('2025-09-22T18:15:00.000-07:00'),
            repeat: 'monthly',
          },
          {
            provider: 'Dr Lin James',
            datetime: new Date('2025-09-25T20:00:00.000-07:00'),
            repeat: 'weekly',
          },
        ],
      },
      prescriptions: {
        create: [
          {
            medication: 'Metformin',
            dosage: '500mg',
            quantity: 2,
            refillOn: new Date('2025-10-15'),
            refillSchedule: 'monthly',
          },
          {
            medication: 'Diovan',
            dosage: '100mg',
            quantity: 1,
            refillOn: new Date('2025-10-25'),
            refillSchedule: 'monthly',
          },
        ],
      },
    },
  });

  console.log('Seeding completed!');
  console.log({ mark, lisa });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
