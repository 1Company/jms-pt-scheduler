'use client';

import { useState } from 'react';

interface TimeSlot {
  time: string;
  available: boolean;
}

const SESSION_TYPES = [
  { id: 'pt', name: 'Personal Training', duration: 60, price: 65 },
  { id: 'duo', name: 'Duo Training', duration: 60, price: 45 },
  { id: 'intro', name: 'Kennismaking', duration: 30, price: 0 },
];

export default function BookingPage({ params }: { params: { slug: string } }) {
  const [step, setStep] = useState(1);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [usePackage, setUsePackage] = useState(false);
  const [clientInfo, setClientInfo] = useState({ name: '', email: '', phone: '' });
  const [isComplete, setIsComplete] = useState(false);

  // Demo: user has 7 sessions left
  const packageRemaining = 7;

  const availableDates = Array.from({ length: 14 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i + 1);
    return date;
  }).filter(d => d.getDay() !== 0);

  const timeSlots: TimeSlot[] = [
    { time: '07:00', available: true },
    { time: '08:00', available: true },
    { time: '09:00', available: false },
    { time: '10:00', available: true },
    { time: '17:00', available: true },
    { time: '18:00', available: true },
    { time: '19:00', available: false },
    { time: '20:00', available: true },
  ];

  const selectedSession = SESSION_TYPES.find(t => t.id === selectedType);

  if (isComplete) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="text-2xl font-bold mb-2">Geboekt!</h1>
          <p className="text-gray-600 mb-4">Je ontvangt een bevestiging per email.</p>
          <div className="bg-rose-50 rounded-lg p-4 text-left">
            <p className="font-semibold">{selectedSession?.name}</p>
            <p className="text-gray-600">
              {new Date(selectedDate).toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' })}
            </p>
            <p className="text-gray-600">om {selectedTime}</p>
            {usePackage ? (
              <p className="text-rose-600 font-medium mt-2">Van je pakket ({packageRemaining - 1} over)</p>
            ) : selectedSession?.price ? (
              <p className="text-rose-600 font-bold mt-2">€{selectedSession.price}</p>
            ) : (
              <p className="text-green-600 font-medium mt-2">Gratis kennismaking</p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-rose-600 text-white py-6">
        <div className="max-w-lg mx-auto px-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-3xl">
              💪
            </div>
            <div>
              <h1 className="text-2xl font-bold">
                {params.slug === 'demo' ? 'Lisa Fitness' : params.slug}
              </h1>
              <p className="text-rose-200">Personal Trainer</p>
            </div>
          </div>
        </div>
      </div>

      {/* Package Banner */}
      {packageRemaining > 0 && (
        <div className="bg-green-50 border-b border-green-200">
          <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
            <div>
              <span className="font-medium text-green-800">Je hebt nog {packageRemaining} sessies</span>
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={usePackage}
                onChange={e => setUsePackage(e.target.checked)}
                className="w-5 h-5 text-green-600 rounded"
              />
              <span className="text-sm text-green-700">Gebruik pakket</span>
            </label>
          </div>
        </div>
      )}

      <div className="max-w-lg mx-auto px-4 py-6">
        {/* Step 1: Session Type */}
        {step === 1 && (
          <div className="bg-white rounded-xl shadow-sm p-6 space-y-4">
            <h2 className="text-lg font-semibold">Wat wil je boeken?</h2>
            
            <div className="space-y-3">
              {SESSION_TYPES.map(type => (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  className={`w-full p-4 rounded-lg border-2 text-left transition ${
                    selectedType === type.id 
                      ? 'border-rose-500 bg-rose-50' 
                      : 'border-gray-200 hover:border-rose-200'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-semibold">{type.name}</div>
                      <div className="text-sm text-gray-500">{type.duration} minuten</div>
                    </div>
                    <div className="text-right">
                      {usePackage && type.id !== 'intro' ? (
                        <span className="text-green-600 font-medium">Van pakket</span>
                      ) : type.price === 0 ? (
                        <span className="text-green-600 font-medium">Gratis</span>
                      ) : (
                        <span className="text-rose-600 font-bold">€{type.price}</span>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <button
              onClick={() => setStep(2)}
              disabled={!selectedType}
              className="w-full py-3 bg-rose-600 text-white rounded-lg font-semibold disabled:opacity-50"
            >
              Kies datum & tijd
            </button>
          </div>
        )}

        {/* Step 2: Date & Time */}
        {step === 2 && (
          <div className="bg-white rounded-xl shadow-sm p-6 space-y-4">
            <h2 className="text-lg font-semibold">Wanneer?</h2>
            
            <div className="grid grid-cols-4 gap-2">
              {availableDates.slice(0, 8).map(date => {
                const dateStr = date.toISOString().split('T')[0];
                return (
                  <button
                    key={dateStr}
                    onClick={() => setSelectedDate(dateStr)}
                    className={`p-3 rounded-lg border-2 text-center transition ${
                      selectedDate === dateStr 
                        ? 'border-rose-500 bg-rose-50' 
                        : 'border-gray-200 hover:border-rose-200'
                    }`}
                  >
                    <div className="text-xs text-gray-500">
                      {date.toLocaleDateString('nl-NL', { weekday: 'short' })}
                    </div>
                    <div className="font-bold">{date.getDate()}</div>
                  </button>
                );
              })}
            </div>

            {selectedDate && (
              <>
                <h3 className="font-medium pt-2">Beschikbare tijden</h3>
                <div className="grid grid-cols-4 gap-2">
                  {timeSlots.map(slot => (
                    <button
                      key={slot.time}
                      onClick={() => slot.available && setSelectedTime(slot.time)}
                      disabled={!slot.available}
                      className={`p-2 rounded-lg border-2 transition ${
                        selectedTime === slot.time 
                          ? 'border-rose-500 bg-rose-50' 
                          : slot.available 
                            ? 'border-gray-200 hover:border-rose-200'
                            : 'border-gray-100 bg-gray-50 text-gray-300'
                      }`}
                    >
                      {slot.time}
                    </button>
                  ))}
                </div>
              </>
            )}

            <div className="flex gap-2 pt-4">
              <button onClick={() => setStep(1)} className="flex-1 py-3 border rounded-lg">
                Terug
              </button>
              <button
                onClick={() => setStep(3)}
                disabled={!selectedDate || !selectedTime}
                className="flex-1 py-3 bg-rose-600 text-white rounded-lg font-semibold disabled:opacity-50"
              >
                Verder
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Info & Confirm */}
        {step === 3 && (
          <div className="bg-white rounded-xl shadow-sm p-6 space-y-4">
            <h2 className="text-lg font-semibold">Jouw gegevens</h2>
            
            <div className="space-y-3">
              <input
                type="text"
                value={clientInfo.name}
                onChange={e => setClientInfo({...clientInfo, name: e.target.value})}
                placeholder="Naam"
                className="w-full px-4 py-2 border rounded-lg"
              />
              <input
                type="email"
                value={clientInfo.email}
                onChange={e => setClientInfo({...clientInfo, email: e.target.value})}
                placeholder="Email"
                className="w-full px-4 py-2 border rounded-lg"
              />
              <input
                type="tel"
                value={clientInfo.phone}
                onChange={e => setClientInfo({...clientInfo, phone: e.target.value})}
                placeholder="Telefoon"
                className="w-full px-4 py-2 border rounded-lg"
              />
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <p className="font-semibold">{selectedSession?.name}</p>
              <p className="text-gray-600">
                {new Date(selectedDate).toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' })} om {selectedTime}
              </p>
              {usePackage ? (
                <p className="text-green-600 font-medium mt-2">Wordt van je pakket afgetrokken</p>
              ) : (
                <p className="text-rose-600 font-bold mt-2">
                  {selectedSession?.price ? `€${selectedSession.price}` : 'Gratis'}
                </p>
              )}
            </div>

            <div className="flex gap-2">
              <button onClick={() => setStep(2)} className="flex-1 py-3 border rounded-lg">
                Terug
              </button>
              <button
                onClick={() => setIsComplete(true)}
                disabled={!clientInfo.name || !clientInfo.email}
                className="flex-1 py-3 bg-rose-600 text-white rounded-lg font-semibold disabled:opacity-50"
              >
                Bevestig Boeking
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
