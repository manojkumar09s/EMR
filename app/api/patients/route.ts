import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { hashPassword } from '@/lib/auth';

// GET all patients or single patient by ID
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (id) {
      const patient = await prisma.patient.findUnique({
        where: { id: parseInt(id) },
        include: {
          appointments: {
            orderBy: { datetime: 'asc' },
          },
          prescriptions: {
            orderBy: { refillOn: 'asc' },
          },
        },
      });

      if (!patient) {
        return NextResponse.json(
          { error: 'Patient not found' },
          { status: 404 }
        );
      }

      // Don't send password to client
      const { password, ...patientWithoutPassword } = patient;
      return NextResponse.json(patientWithoutPassword);
    }

    // Get all patients
    const patients = await prisma.patient.findMany({
      orderBy: { name: 'asc' },
      include: {
        appointments: true,
        prescriptions: true,
      },
    });

    // Don't send passwords to client
    const patientsWithoutPasswords = patients.map(({ password, ...patient }) => patient);
    return NextResponse.json(patientsWithoutPasswords);
  } catch (error) {
    console.error('GET patients error:', error);
    return NextResponse.json(
      { error: 'An error occurred while fetching patients' },
      { status: 500 }
    );
  }
}

// CREATE new patient
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, password, dateOfBirth, phone } = body;

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: 'Name, email, and password are required' },
        { status: 400 }
      );
    }

    // Check if email already exists
    const existingPatient = await prisma.patient.findUnique({
      where: { email },
    });

    if (existingPatient) {
      return NextResponse.json(
        { error: 'Email already exists' },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create patient
    const patient = await prisma.patient.create({
      data: {
        name,
        email,
        password: hashedPassword,
        dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
        phone,
      },
    });

    // Don't send password to client
    const { password: _, ...patientWithoutPassword } = patient;
    return NextResponse.json(patientWithoutPassword, { status: 201 });
  } catch (error) {
    console.error('POST patient error:', error);
    return NextResponse.json(
      { error: 'An error occurred while creating patient' },
      { status: 500 }
    );
  }
}

// UPDATE patient
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, name, email, password, dateOfBirth, phone } = body;

    if (!id) {
      return NextResponse.json(
        { error: 'Patient ID is required' },
        { status: 400 }
      );
    }

    // Build update data
    const updateData: any = {};
    if (name) updateData.name = name;
    if (email) updateData.email = email;
    if (dateOfBirth) updateData.dateOfBirth = new Date(dateOfBirth);
    if (phone !== undefined) updateData.phone = phone;
    if (password) updateData.password = await hashPassword(password);

    // Update patient
    const patient = await prisma.patient.update({
      where: { id: parseInt(id) },
      data: updateData,
    });

    // Don't send password to client
    const { password: _, ...patientWithoutPassword } = patient;
    return NextResponse.json(patientWithoutPassword);
  } catch (error) {
    console.error('PUT patient error:', error);
    return NextResponse.json(
      { error: 'An error occurred while updating patient' },
      { status: 500 }
    );
  }
}
