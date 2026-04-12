import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Medications from './pages/Medications';
import Logs from './pages/Logs';
import Chat from './pages/Chat';
import { Pill, Activity, MessageSquare } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <header className="bg-black text-white p-4 shadow-md">
        <div className="max-w-md mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Pill className="w-8 h-8" />
            Pill Pal
          </h1>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow p-4 max-w-md mx-auto w-full pb-24">
        <div className="bg-white contrast-border rounded-lg p-4 min-h-[70vh] shadow-sm">
          <Routes>
            <Route path="/" element={<Medications />} />
            <Route path="/logs" element={<Logs />} />
            <Route path="/chat" element={<Chat />} />
          </Routes>
        </div>

        <p className="text-center text-xs text-gray-500 mt-4 italic">
          Friskrivning: Pill Pal är ett stödverktyg och ersätter inte professionell medicinsk rådgivning.
        </p>
      </main>

      {/* Bottom Navigation - High Contrast & Large Touch Targets */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t-4 border-black p-2">
        <div className="max-w-md mx-auto flex justify-around items-center">
          <Link
            to="/"
            className="flex flex-col items-center p-3 text-black hover:bg-gray-200 rounded-xl transition-colors"
          >
            <Pill className="w-8 h-8" />
            <span className="text-sm font-bold">Mediciner</span>
          </Link>

          <Link
            to="/logs"
            className="flex flex-col items-center p-3 text-black hover:bg-gray-200 rounded-xl transition-colors"
          >
            <Activity className="w-8 h-8" />
            <span className="text-sm font-bold">Loggar</span>
          </Link>

          <Link
            to="/chat"
            className="flex flex-col items-center p-3 text-black hover:bg-gray-200 rounded-xl transition-colors"
          >
            <MessageSquare className="w-8 h-8" />
            <span className="text-sm font-bold">AI Chat</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}

export default App;
