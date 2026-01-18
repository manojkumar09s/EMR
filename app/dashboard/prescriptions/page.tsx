import { redirect } from 'next/navigation';
import { getCurrentPatient } from '@/lib/auth';
import { getUpcomingRefills, formatDate } from '@/lib/utils';
import Link from 'next/link';

export default async function PrescriptionsPage() {
  const patient = await getCurrentPatient();

  if (!patient) {
    redirect('/');
  }

  const now = new Date();
  const threeMonthsFromNow = new Date();
  threeMonthsFromNow.setMonth(now.getMonth() + 3);

  // Get all refills for next 3 months
  const upcomingRefills = getUpcomingRefills(
    patient.prescriptions,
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
            <h1 className="text-2xl font-bold text-gray-900">My Prescriptions</h1>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              Current Prescriptions & Upcoming Refills (Next 3 Months)
            </h2>
          </div>

          <div className="p-6">
            {patient.prescriptions.length === 0 ? (
              <p className="text-gray-600">No active prescriptions.</p>
            ) : (
              <div className="space-y-6">
                {patient.prescriptions.map((prescription) => {
                  const refills = upcomingRefills.filter(
                    (r) => r.prescription.id === prescription.id
                  );

                  return (
                    <div
                      key={prescription.id}
                      className="border border-gray-200 rounded-lg p-6 hover:border-blue-300 transition-colors"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-semibold text-gray-900 text-xl">
                            {prescription.medication}
                          </h3>
                          <div className="mt-2 space-y-1">
                            <p className="text-gray-700">
                              <span className="font-medium">Dosage:</span> {prescription.dosage}
                            </p>
                            <p className="text-gray-700">
                              <span className="font-medium">Quantity:</span> {prescription.quantity}
                            </p>
                            <p className="text-gray-700">
                              <span className="font-medium">Refill Schedule:</span>{' '}
                              {prescription.refillSchedule}
                            </p>
                          </div>
                        </div>
                      </div>

                      {refills.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <h4 className="text-sm font-semibold text-gray-700 mb-2">
                            Upcoming Refills:
                          </h4>
                          <div className="space-y-1">
                            {refills.map((refill, idx) => (
                              <p key={idx} className="text-sm text-gray-600">
                                • {formatDate(refill.refillDate)}
                              </p>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
