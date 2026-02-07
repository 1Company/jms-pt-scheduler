'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-br from-rose-500 to-pink-600 text-white">
        <div className="max-w-6xl mx-auto px-4 py-20 text-center">
          <h1 className="text-5xl font-bold mb-6">💪 PT-Boek</h1>
          <p className="text-xl mb-8 text-rose-100">
            Online boeken voor Personal Trainers.
            <br />Klanten boeken zelf. Jij traint.
          </p>
          <div className="flex gap-4 justify-center">
            <Link 
              href="/book/demo"
              className="bg-white text-rose-600 px-8 py-3 rounded-lg font-semibold hover:bg-rose-50"
            >
              Demo Bekijken
            </Link>
            <Link 
              href="/trainer"
              className="border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10"
            >
              Trainer Login
            </Link>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Stop met WhatsApp chaos</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-4xl mb-4">📅</div>
            <h3 className="text-xl font-semibold mb-2">Online Boeken</h3>
            <p className="text-gray-600">
              Deel je link. Klanten zien beschikbaarheid en boeken zelf.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-4xl mb-4">📦</div>
            <h3 className="text-xl font-semibold mb-2">Pakketten</h3>
            <p className="text-gray-600">
              10-rittenkaarten, maandabonnementen. Automatisch bijhouden.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-4xl mb-4">⏰</div>
            <h3 className="text-xl font-semibold mb-2">Herinneringen</h3>
            <p className="text-gray-600">
              24 uur van tevoren. Minder no-shows, meer omzet.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-4xl mb-4">🚫</div>
            <h3 className="text-xl font-semibold mb-2">Annuleringsbeleid</h3>
            <p className="text-gray-600">
              24u van tevoren of betalen. Automatisch afgedwongen.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-4xl mb-4">💳</div>
            <h3 className="text-xl font-semibold mb-2">Betalingen</h3>
            <p className="text-gray-600">
              Klanten betalen vooraf of kopen pakketten. iDEAL/Stripe.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-semibold mb-2">Inzichten</h3>
            <p className="text-gray-600">
              Wie komt het vaakst? Welke tijden populair? Data = groei.
            </p>
          </div>
        </div>
      </div>

      {/* Pricing */}
      <div className="bg-gray-100 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Simpele Prijzen</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border">
              <h3 className="text-xl font-semibold mb-2">Starter</h3>
              <div className="text-4xl font-bold text-rose-600 mb-4">€19<span className="text-lg text-gray-500">/mnd</span></div>
              <ul className="space-y-2 text-gray-600">
                <li>✓ Online boeken</li>
                <li>✓ Beschikbaarheid instellen</li>
                <li>✓ Klant notificaties</li>
                <li>✓ Kalender sync</li>
              </ul>
            </div>
            <div className="bg-rose-600 text-white p-8 rounded-xl shadow-lg">
              <h3 className="text-xl font-semibold mb-2">Pro</h3>
              <div className="text-4xl font-bold mb-4">€39<span className="text-lg text-rose-200">/mnd</span></div>
              <ul className="space-y-2 text-rose-100">
                <li>✓ Alles van Starter</li>
                <li>✓ Pakketten beheer</li>
                <li>✓ Online betalingen</li>
                <li>✓ Annuleringsbeleid</li>
                <li>✓ Wachtlijst</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <footer className="bg-gray-800 text-gray-400 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p>© 2026 PT-Boek - Een JMS Product</p>
        </div>
      </footer>
    </main>
  );
}
