'use client';

import { useState } from 'react';
import Link from 'next/link';

interface Booking {
  id: string;
  clientName: string;
  sessionType: string;
  date: string;
  time: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  fromPackage: boolean;
}

const DEMO_BOOKINGS: Booking[] = [
  { id: '1', clientName: 'Jan de Vries', sessionType: 'Personal Training', date: '2026-02-08', time: '08:00', status: 'confirmed', fromPackage: true },
  { id: '2', clientName: 'Maria Jansen', sessionType: 'Personal Training', date: '2026-02-08', time: '10:00', status: 'confirmed', fromPackage: false },
  { id: '3', clientName: 'Peter Bakker', sessionType: 'Duo Training', date: '2026-02-08', time: '18:00', status: 'pending', fromPackage: true },
  { id: '4', clientName: 'Anna Smit', sessionType: 'Kennismaking', date: '2026-02-09', time: '09:00', status: 'confirmed', fromPackage: false },
];

export default function TrainerDashboard() {
  const [selectedDate, setSelectedDate] = useState('2026-02-08');
  const [bookings] = useState<Booking[]>(DEMO_BOOKINGS);

  const todayBookings = bookings.filter(b => b.date === selectedDate);
  const weekTotal = bookings.filter(b => !b.fromPackage).length * 65;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-rose-600">💪 PT-Boek</h1>
          <Link 
            href="/book/demo"
            className="text-sm text-rose-600 hover:underline"
            target="_blank"
          >
            📱 Je boekingslink
          </Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 border">
            <div className="text-2xl font-bold text-rose-600">{todayBookings.length}</div>
            <div className="text-sm text-gray-500">Vandaag</div>
          </div>
          <div className="bg-white rounded-lg p-4 border">
            <div className="text-2xl font-bold text-green-600">€{weekTotal}</div>
            <div className="text-sm text-gray-500">Deze week</div>
          </div>
          <div className="bg-white rounded-lg p-4 border">
            <div className="text-2xl font-bold text-yellow-600">
              {bookings.filter(b => b.status === 'pending').length}
            </div>
            <div className="text-sm text-gray-500">Te bevestigen</div>
          </div>
          <div className="bg-white rounded-lg p-4 border">
            <div className="text-2xl font-bold text-blue-600">12</div>
            <div className="text-sm text-gray-500">Actieve klanten</div>
          </div>
        </div>

        {/* Week View */}
        <div className="bg-white rounded-lg border mb-6">
          <div className="p-4 border-b flex justify-between items-center">
            <h2 className="font-semibold">Weekoverzicht</h2>
            <input
              type="date"
              value={selectedDate}
              onChange={e => setSelectedDate(e.target.value)}
              className="border rounded px-2 py-1"
            />
          </div>
          
          <div className="p-4">
            {todayBookings.length === 0 ? (
              <p className="text-gray-500 text-center py-8">Geen sessies op deze dag</p>
            ) : (
              <div className="space-y-3">
                {todayBookings.map(booking => (
                  <div key={booking.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="text-2xl font-bold text-rose-600">{booking.time}</div>
                      <div>
                        <div className="font-semibold">{booking.clientName}</div>
                        <div className="text-sm text-gray-500">{booking.sessionType}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {booking.fromPackage && (
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                          Pakket
                        </span>
                      )}
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                        booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {booking.status === 'confirmed' ? 'Bevestigd' :
                         booking.status === 'pending' ? 'Wachtend' : 'Geannuleerd'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <button className="bg-white border rounded-lg p-4 text-left hover:shadow-md transition">
            <div className="text-2xl mb-2">📅</div>
            <div className="font-semibold">Beschikbaarheid</div>
            <div className="text-sm text-gray-500">Stel je werktijden in</div>
          </button>
          <button className="bg-white border rounded-lg p-4 text-left hover:shadow-md transition">
            <div className="text-2xl mb-2">📦</div>
            <div className="font-semibold">Pakketten</div>
            <div className="text-sm text-gray-500">Beheer klant pakketten</div>
          </button>
          <button className="bg-white border rounded-lg p-4 text-left hover:shadow-md transition">
            <div className="text-2xl mb-2">👥</div>
            <div className="font-semibold">Klanten</div>
            <div className="text-sm text-gray-500">Bekijk klantenoverzicht</div>
          </button>
          <button className="bg-white border rounded-lg p-4 text-left hover:shadow-md transition">
            <div className="text-2xl mb-2">⚙️</div>
            <div className="font-semibold">Instellingen</div>
            <div className="text-sm text-gray-500">Prijzen & annuleringsbeleid</div>
          </button>
        </div>
      </div>
    </div>
  );
}
