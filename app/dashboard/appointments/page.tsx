import { redirect } from 'next/navigation';
import { getCurrentPatient } from '@/lib/auth';
import { getUpcomingAppointments, formatDateTime } from '@/lib/utils';
import Link from 'next/link';

export default async function AppointmentsPage() {
  const patient = await getCurrentPatient();

  if (!patient) {
    redirect('/');
  }

  const now = new Date();
  const threeMonthsFromNow = new Date();
  threeMonthsFromNow.setMonth(now.getMonth() + 3);

  // Get all appointments for next 3 months
  const upcomingAppointments = getUpcomingAppointments(
    patient.appointments,
    now,
    threeMonthsFromNow
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center">
            <Link
              href="/dashboard"
              className="text-blue-600 hover:text-blue-700 font-medium mr-4"
            >
              ← Back to Dashboard
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">My Appointments</h1>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              Upcoming Appointments (Next 3 Months)
            </h2>
          </div>

          <div className="p-6">
            {upcomingAppointments.length === 0 ? (
              <p className="text-gray-600">No upcoming appointments.</p>
            ) : (
              <div className="space-y-4">
                {upcomingAppointments.map((item, idx) => (
                  <div
                    key={`${item.appointment.id}-${idx}`}
                    className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 text-lg">
                          {item.appointment.provider}
                        </h3>
                        <p className="text-gray-700 mt-2">{formatDateTime(item.datetime)}</p>
                        {item.appointment.repeat && (
                          <div className="mt-2">
                            <span className="inline-block bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full">
                              Recurring: {item.appointment.repeat}
                            </span>
                            {item.appointment.endDate && (
                              <span className="inline-block ml-2 bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full">
                                Until: {new Date(item.appointment.endDate).toLocaleDateString()}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
