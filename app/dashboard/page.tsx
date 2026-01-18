import { redirect } from 'next/navigation';
import { getCurrentPatient, destroySession } from '@/lib/auth';
import { getUpcomingAppointments, getUpcomingRefills, formatDateTime, formatDate } from '@/lib/utils';
import Link from 'next/link';

async function handleLogout() {
  'use server';
  await destroySession();
  redirect('/');
}

export default async function DashboardPage() {
  const patient = await getCurrentPatient();

  if (!patient) {
    redirect('/');
  }

  const now = new Date();
  const sevenDaysFromNow = new Date();
  sevenDaysFromNow.setDate(now.getDate() + 7);

  // Get appointments and refills in next 7 days
  const upcomingAppointments = getUpcomingAppointments(
    patient.appointments,
    now,
    sevenDaysFromNow
  );

  const upcomingRefills = getUpcomingRefills(
    patient.prescriptions,
    now,
    sevenDaysFromNow
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Patient Portal</h1>
            <form action={handleLogout}>
              <button
                type="submit"
                className="px-4 py-2 text-sm text-red-600 hover:text-red-700 font-medium"
              >
                Logout
              </button>
            </form>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Patient Info */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Welcome, {patient.name}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="text-gray-600">Email:</span>
              <p className="font-medium text-gray-900">{patient.email}</p>
            </div>
            {patient.phone && (
              <div>
                <span className="text-gray-600">Phone:</span>
                <p className="font-medium text-gray-900">{patient.phone}</p>
              </div>
            )}
            {patient.dateOfBirth && (
              <div>
                <span className="text-gray-600">Date of Birth:</span>
                <p className="font-medium text-gray-900">{formatDate(patient.dateOfBirth)}</p>
              </div>
            )}
          </div>
        </div>

        {/* Upcoming Appointments */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900">
              Upcoming Appointments (Next 7 Days)
            </h2>
            <Link
              href="/dashboard/appointments"
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              View All →
            </Link>
          </div>

          {upcomingAppointments.length === 0 ? (
            <p className="text-gray-600">No appointments in the next 7 days.</p>
          ) : (
            <div className="space-y-3">
              {upcomingAppointments.map((item, idx) => (
                <div
                  key={`${item.appointment.id}-${idx}`}
                  className="border border-gray-200 rounded-lg p-4"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-gray-900">{item.appointment.provider}</p>
                      <p className="text-sm text-gray-600 mt-1">{formatDateTime(item.datetime)}</p>
                      {item.appointment.repeat && (
                        <p className="text-xs text-blue-600 mt-1">
                          Recurring: {item.appointment.repeat}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Upcoming Refills */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900">
              Medication Refills (Next 7 Days)
            </h2>
            <Link
              href="/dashboard/prescriptions"
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              View All →
            </Link>
          </div>

          {upcomingRefills.length === 0 ? (
            <p className="text-gray-600">No refills due in the next 7 days.</p>
          ) : (
            <div className="space-y-3">
              {upcomingRefills.map((item, idx) => (
                <div
                  key={`${item.prescription.id}-${idx}`}
                  className="border border-gray-200 rounded-lg p-4"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-gray-900">{item.prescription.medication}</p>
                      <p className="text-sm text-gray-600">
                        {item.prescription.dosage} • Quantity: {item.prescription.quantity}
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        Refill: {formatDate(item.refillDate)}
                      </p>
                      <p className="text-xs text-blue-600 mt-1">
                        Schedule: {item.prescription.refillSchedule}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
