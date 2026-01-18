import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET prescriptions
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const patientId = searchParams.get('patientId');

    if (id) {
      const prescription = await prisma.prescription.findUnique({
        where: { id: parseInt(id) },
        include: { patient: true },
      });

      if (!prescription) {
        return NextResponse.json(
          { error: 'Prescription not found' },
          { status: 404 }
        );
      }

      return NextResponse.json(prescription);
    }

    if (patientId) {
      const prescriptions = await prisma.prescription.findMany({
        where: { patientId: parseInt(patientId) },
        orderBy: { refillOn: 'asc' },
      });
      return NextResponse.json(prescriptions);
    }

    const prescriptions = await prisma.prescription.findMany({
      orderBy: { refillOn: 'asc' },
      include: { patient: true },
    });

    return NextResponse.json(prescriptions);
  } catch (error) {
    console.error('GET prescriptions error:', error);
    return NextResponse.json(
      { error: 'An error occurred while fetching prescriptions' },
      { status: 500 }
    );
  }
}

// CREATE prescription
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { patientId, medication, dosage, quantity, refillOn, refillSchedule } = body;

    if (!patientId || !medication || !dosage || !quantity || !refillOn || !refillSchedule) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    const prescription = await prisma.prescription.create({
      data: {
        patientId: parseInt(patientId),
        medication,
        dosage,
        quantity: parseInt(quantity),
        refillOn: new Date(refillOn),
        refillSchedule,
      },
    });

    return NextResponse.json(prescription, { status: 201 });
  } catch (error) {
    console.error('POST prescription error:', error);
    return NextResponse.json(
      { error: 'An error occurred while creating prescription' },
      { status: 500 }
    );
  }
}

// UPDATE prescription
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, medication, dosage, quantity, refillOn, refillSchedule } = body;

    if (!id) {
      return NextResponse.json(
        { error: 'Prescription ID is required' },
        { status: 400 }
      );
    }

    const updateData: any = {};
    if (medication) updateData.medication = medication;
    if (dosage) updateData.dosage = dosage;
    if (quantity) updateData.quantity = parseInt(quantity);
    if (refillOn) updateData.refillOn = new Date(refillOn);
    if (refillSchedule) updateData.refillSchedule = refillSchedule;

    const prescription = await prisma.prescription.update({
      where: { id: parseInt(id) },
      data: updateData,
    });

    return NextResponse.json(prescription);
  } catch (error) {
    console.error('PUT prescription error:', error);
    return NextResponse.json(
      { error: 'An error occurred while updating prescription' },
      { status: 500 }
    );
  }
}

// DELETE prescription
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Prescription ID is required' },
        { status: 400 }
      );
    }

    await prisma.prescription.delete({
      where: { id: parseInt(id) },
    });

    return NextResponse.json({ message: 'Prescription deleted successfully' });
  } catch (error) {
    console.error('DELETE prescription error:', error);
    return NextResponse.json(
      { error: 'An error occurred while deleting prescription' },
      { status: 500 }
    );
  }
}
