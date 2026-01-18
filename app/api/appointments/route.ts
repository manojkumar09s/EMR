import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET appointments
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const patientId = searchParams.get('patientId');

    if (id) {
      const appointment = await prisma.appointment.findUnique({
        where: { id: parseInt(id) },
        include: { patient: true },
      });

      if (!appointment) {
        return NextResponse.json(
          { error: 'Appointment not found' },
          { status: 404 }
        );
      }

      return NextResponse.json(appointment);
    }

    if (patientId) {
      const appointments = await prisma.appointment.findMany({
        where: { patientId: parseInt(patientId) },
        orderBy: { datetime: 'asc' },
      });
      return NextResponse.json(appointments);
    }

    const appointments = await prisma.appointment.findMany({
      orderBy: { datetime: 'asc' },
      include: { patient: true },
    });

    return NextResponse.json(appointments);
  } catch (error) {
    console.error('GET appointments error:', error);
    return NextResponse.json(
      { error: 'An error occurred while fetching appointments' },
      { status: 500 }
    );
  }
}

// CREATE appointment
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { patientId, provider, datetime, repeat, endDate } = body;

    if (!patientId || !provider || !datetime) {
      return NextResponse.json(
        { error: 'Patient ID, provider, and datetime are required' },
        { status: 400 }
      );
    }

    const appointment = await prisma.appointment.create({
      data: {
        patientId: parseInt(patientId),
        provider,
        datetime: new Date(datetime),
        repeat: repeat || null,
        endDate: endDate ? new Date(endDate) : null,
      },
    });

    return NextResponse.json(appointment, { status: 201 });
  } catch (error) {
    console.error('POST appointment error:', error);
    return NextResponse.json(
      { error: 'An error occurred while creating appointment' },
      { status: 500 }
    );
  }
}

// UPDATE appointment
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, provider, datetime, repeat, endDate } = body;

    if (!id) {
      return NextResponse.json(
        { error: 'Appointment ID is required' },
        { status: 400 }
      );
    }

    const updateData: any = {};
    if (provider) updateData.provider = provider;
    if (datetime) updateData.datetime = new Date(datetime);
    if (repeat !== undefined) updateData.repeat = repeat || null;
    if (endDate !== undefined) updateData.endDate = endDate ? new Date(endDate) : null;

    const appointment = await prisma.appointment.update({
      where: { id: parseInt(id) },
      data: updateData,
    });

    return NextResponse.json(appointment);
  } catch (error) {
    console.error('PUT appointment error:', error);
    return NextResponse.json(
      { error: 'An error occurred while updating appointment' },
      { status: 500 }
    );
  }
}

// DELETE appointment
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Appointment ID is required' },
        { status: 400 }
      );
    }

    await prisma.appointment.delete({
      where: { id: parseInt(id) },
    });

    return NextResponse.json({ message: 'Appointment deleted successfully' });
  } catch (error) {
    console.error('DELETE appointment error:', error);
    return NextResponse.json(
      { error: 'An error occurred while deleting appointment' },
      { status: 500 }
    );
  }
}
