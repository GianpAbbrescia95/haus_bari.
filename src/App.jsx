import { useState, useEffect } from 'react';
import { Trash2, LogOut, X, ChevronDown } from 'lucide-react';

export default function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    message: ''
  });

  const [submitStatus, setSubmitStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [reservations, setReservations] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [showLoginModal, setShowLoginModal] = useState(false);

  // STATE PER LA STANZA
  const [showStanzaForm, setShowStanzaForm] = useState(false);
  const [stanzaFormData, setStanzaFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    message: ''
  });
  const [stanzaReservations, setStanzaReservations] = useState([]);
  const [stanzaSubmitStatus, setStanzaSubmitStatus] = useState('');

  const slides = ['🍺', '🍻', '🥃', '🎉', '🍾'];

  // Carica da localStorage
  useEffect(() => {
    const saved = localStorage.getItem('reservations');
    if (saved) setReservations(JSON.parse(saved));
    const savedStanza = localStorage.getItem('stanzaReservations');
    if (savedStanza) setStanzaReservations(JSON.parse(savedStanza));
    setAdminPassword('admin123');
  }, []);

  // Slider automatico
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitReservation = (e) => {
    e.preventDefault();
    setLoading(true);

    const newReservation = {
      id: Date.now(),
      ...formData,
      createdAt: new Date().toLocaleString('it-IT')
    };

    const updated = [...reservations, newReservation];
    setReservations(updated);
    localStorage.setItem('reservations', JSON.stringify(updated));

    setSubmitStatus('✅ Prenotazione confermata!');
    setFormData({ name: '', email: '', phone: '', date: '', time: '', guests: '2', message: '' });
    setLoading(false);
    setTimeout(() => setSubmitStatus(''), 5000);
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (passwordInput === adminPassword) {
      setIsAdmin(true);
      setPasswordInput('');
      setShowLoginModal(false);
    } else {
      alert('Password errata!');
    }
  };

  const handleStanzaFormChange = (e) => {
    const { name, value } = e.target;
    setStanzaFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleStanzaSubmit = (e) => {
    e.preventDefault();

    const newStanzaReservation = {
      id: Date.now(),
      ...stanzaFormData,
      createdAt: new Date().toLocaleString('it-IT')
    };

    const updated = [...stanzaReservations, newStanzaReservation];
    setStanzaReservations(updated);
    localStorage.setItem('stanzaReservations', JSON.stringify(updated));

    setStanzaSubmitStatus('✅ Prenotazione di La Stanza confermata!');
    setStanzaFormData({ name: '', email: '', phone: '', date: '', time: '', guests: '2', message: '' });
    setTimeout(() => setStanzaSubmitStatus(''), 5000);
  };

  const deleteReservation = (id) => {
    const updated = reservations.filter(r => r.id !== id);
    setReservations(updated);
    localStorage.setItem('reservations', JSON.stringify(updated));
  };

  // ===== SEZIONE ADMIN =====
  if (isAdmin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        {/* HEADER ADMIN */}
        <nav className="backdrop-blur-xl bg-slate-900/80 border-b border-slate-700/50 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              📋 Area Revisore
            </h1>
            <button
              onClick={() => setIsAdmin(false)}
              className="flex items-center gap-2 bg-red-600/20 hover:bg-red-600/30 text-red-300 px-4 py-2 rounded-lg transition border border-red-500/30"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </nav>

        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* PRENOTAZIONI STANDARD */}
          <div className="backdrop-blur-xl bg-slate-800/50 rounded-2xl border border-slate-700/50 p-8 shadow-2xl mb-8">
            <h2 className="text-3xl font-bold text-white mb-6">
              📅 Prenotazioni Bar ({reservations.length})
            </h2>

            {reservations.length === 0 ? (
              <p className="text-slate-400 text-lg text-center py-12">Nessuna prenotazione ancora</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-700">
                      <th className="p-3 text-left text-slate-300 font-semibold">Nome</th>
                      <th className="p-3 text-left text-slate-300 font-semibold">Email</th>
                      <th className="p-3 text-left text-slate-300 font-semibold">Telefono</th>
                      <th className="p-3 text-left text-slate-300 font-semibold">Data</th>
                      <th className="p-3 text-left text-slate-300 font-semibold">Ora</th>
                      <th className="p-3 text-left text-slate-300 font-semibold">Ospiti</th>
                      <th className="p-3 text-left text-slate-300 font-semibold">Note</th>
                      <th className="p-3 text-center text-slate-300 font-semibold">Azioni</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reservations.map(reservation => (
                      <tr key={reservation.id} className="border-b border-slate-700/50 hover:bg-slate-700/20 transition">
                        <td className="p-3 text-white font-semibold">{reservation.name}</td>
                        <td className="p-3 text-slate-300">{reservation.email}</td>
                        <td className="p-3 text-slate-300">{reservation.phone || '-'}</td>
                        <td className="p-3 text-slate-300">{reservation.date}</td>
                        <td className="p-3 text-slate-300">{reservation.time}</td>
                        <td className="p-3 text-slate-300 text-center">{reservation.guests}</td>
                        <td className="p-3 text-slate-400 text-sm">{reservation.message || '-'}</td>
                        <td className="p-3 text-center">
                          <button
                            onClick={() => deleteReservation(reservation.id)}
                            className="bg-red-600/20 hover:bg-red-600/40 text-red-400 p-2 rounded-lg transition border border-red-500/30"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* PRENOTAZIONI LA STANZA */}
          <div className="backdrop-blur-xl bg-slate-800/50 rounded-2xl border border-slate-700/50 p-8 shadow-2xl">
            <h2 className="text-3xl font-bold text-white mb-6">
              🎭 Prenotazioni La Stanza ({stanzaReservations.length})
            </h2>

            {stanzaReservations.length === 0 ? (
              <p className="text-slate-400 text-lg text-center py-12">Nessuna prenotazione per La Stanza</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-700">
                      <th className="p-3 text-left text-slate-300 font-semibold">Nome</th>
                      <th className="p-3 text-left text-slate-300 font-semibold">Email</th>
                      <th className="p-3 text-left text-slate-300 font-semibold">Telefono</th>
                      <th className="p-3 text-left text-slate-300 font-semibold">Data</th>
                      <th className="p-3 text-left text-slate-300 font-semibold">Ora</th>
                      <th className="p-3 text-left text-slate-300 font-semibold">Ospiti</th>
                      <th className="p-3 text-left text-slate-300 font-semibold">Note</th>
                      <th className="p-3 text-center text-slate-300 font-semibold">Azioni</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stanzaReservations.map(reservation => (
                      <tr key={reservation.id} className="border-b border-slate-700/50 hover:bg-slate-700/20 transition">
                        <td className="p-3 text-white font-semibold">{reservation.name}</td>
                        <td className="p-3 text-slate-300">{reservation.email}</td>
                        <td className="p-3 text-slate-300">{reservation.phone || '-'}</td>
                        <td className="p-3 text-slate-300">{reservation.date}</td>
                        <td className="p-3 text-slate-300">{reservation.time}</td>
                        <td className="p-3 text-slate-300 text-center">{reservation.guests}</td>
                        <td className="p-3 text-slate-400 text-sm">{reservation.message || '-'}</td>
                        <td className="p-3 text-center">
                          <button
                            onClick={() => {
                              const updated = stanzaReservations.filter(r => r.id !== reservation.id);
                              setStanzaReservations(updated);
                              localStorage.setItem('stanzaReservations', JSON.stringify(updated));
                            }}
                            className="bg-red-600/20 hover:bg-red-600/40 text-red-400 p-2 rounded-lg transition border border-red-500/30"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ===== SEZIONE CLIENTE =====
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950" style={{ scrollBehavior: 'smooth' }}>
      
      {/* HEADER */}
      <nav className="backdrop-blur-xl bg-slate-900/80 border-b border-slate-700/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-black bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
            🍺 PRIMUS PUB
          </h1>
          <div className="flex items-center gap-6">
            <a href="#prenotazione" className="text-slate-300 hover:text-white transition font-semibold">
              Prenota un tavolo
            </a>
            <button
              onClick={() => setShowStanzaForm(true)}
              className="text-slate-300 hover:text-white transition font-semibold"
            >
              La Stanza
            </button>
          </div>
        </div>
      </nav>

      {/* HERO SECTION CON SLIDER */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* TESTO */}
            <div className="animate-fade-in space-y-8">
              <div>
                <h2 className="text-6xl lg:text-7xl font-black mb-6 leading-tight">
                  <span className="bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
                    L'esperienza
                  </span>
                  <br />
                  <span className="text-white">che stavi cercando</span>
                </h2>
                <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                  Birre artigianali selezionate, cocktail esclusivi e un'atmosfera che non dimenticherai mai.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#prenotazione"
                  className="group inline-flex items-center justify-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-500 hover:to-orange-500 text-slate-900 font-bold py-4 px-8 rounded-xl transition transform hover:scale-105 shadow-lg shadow-orange-500/30"
                >
                  Prenota il Tavolo
                  <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition" />
                </a>
                <button
                  onClick={() => setShowStanzaForm(true)}
                  className="group inline-flex items-center justify-center gap-2 bg-slate-800/50 hover:bg-slate-700/50 text-white font-bold py-4 px-8 rounded-xl transition border border-slate-700/50 hover:border-slate-600"
                >
                  Prenota La Stanza
                  <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition" />
                </button>
              </div>

              <div className="space-y-3 pt-4">
                <p className="text-slate-400">📍 Via Roma 42, Taranto (TA)</p>
                <p className="text-slate-400">📞 +39 099 123 4567</p>
                <p className="text-slate-400">🕐 Lun-Gio 18:00-02:00 | Ven-Sab 18:00-04:00</p>
              </div>
            </div>

            {/* SLIDER */}
            <div className="relative">
              <div className="relative h-96 rounded-3xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 via-orange-400/20 to-red-400/20 rounded-3xl"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-3xl flex items-center justify-center">
                  <div className="text-9xl animate-bounce">{slides[currentSlide]}</div>
                </div>
              </div>

              {/* Dots */}
              <div className="flex justify-center gap-3 mt-8">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition ${
                      index === currentSlide 
                        ? 'bg-gradient-to-r from-yellow-400 to-orange-400 w-8' 
                        : 'bg-slate-700 hover:bg-slate-600'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEZIONE PRENOTAZIONE */}
      <section id="prenotazione" className="py-24 px-6 bg-gradient-to-b from-slate-900/50 to-slate-950">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-black text-white mb-4">Prenota il Tuo Tavolo</h2>
            <p className="text-slate-400 text-lg">Assicurati il tuo posto nelle nostre comode zone</p>
          </div>

          <form onSubmit={handleSubmitReservation} className="backdrop-blur-xl bg-slate-800/50 rounded-3xl p-8 border border-slate-700/50 shadow-2xl space-y-6">
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Nome</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleFormChange}
                  required
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-orange-400 transition"
                  placeholder="Il tuo nome"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleFormChange}
                  required
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-orange-400 transition"
                  placeholder="tua@email.com"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Telefono</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-orange-400 transition"
                  placeholder="+39 099 123 4567"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Numero Ospiti</label>
                <select
                  name="guests"
                  value={formData.guests}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-orange-400 transition"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'ospite' : 'ospiti'}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Data</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleFormChange}
                  required
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-orange-400 transition"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Orario</label>
                <select
                  name="time"
                  value={formData.time}
                  onChange={handleFormChange}
                  required
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-orange-400 transition"
                >
                  <option value="">Seleziona orario</option>
                  <option value="20:30">20:30 - 22:30</option>
                  <option value="22:30">22:30 - 00:30</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">Note Speciali (Opzionale)</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleFormChange}
                className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-orange-400 transition"
                placeholder="Allergie, celebrazioni..."
                rows="3"
              ></textarea>
            </div>

            {submitStatus && (
              <div className="p-4 rounded-lg bg-green-500/20 border border-green-500/50 text-green-300 text-center font-semibold">
                {submitStatus}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-500 hover:to-orange-500 text-slate-900 font-bold py-4 rounded-xl transition transform hover:scale-105 disabled:opacity-50 shadow-lg shadow-orange-500/30"
            >
              {loading ? 'Invio in corso...' : 'Prenota Ora'}
            </button>
          </form>
        </div>
      </section>

      {/* MODAL LA STANZA */}
      {showStanzaForm && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-8 shadow-2xl border border-slate-700 max-w-2xl w-full my-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-black text-white">Prenota La Stanza</h2>
              <button
                onClick={() => setShowStanzaForm(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleStanzaSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">Nome</label>
                  <input
                    type="text"
                    name="name"
                    value={stanzaFormData.name}
                    onChange={handleStanzaFormChange}
                    required
                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-400 transition"
                    placeholder="Il tuo nome"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={stanzaFormData.email}
                    onChange={handleStanzaFormChange}
                    required
                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-400 transition"
                    placeholder="tua@email.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">Telefono</label>
                  <input
                    type="tel"
                    name="phone"
                    value={stanzaFormData.phone}
                    onChange={handleStanzaFormChange}
                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-400 transition"
                    placeholder="+39 099 123 4567"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">Numero Ospiti</label>
                  <select
                    name="guests"
                    value={stanzaFormData.guests}
                    onChange={handleStanzaFormChange}
                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-400 transition"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(num => (
                      <option key={num} value={num}>{num}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">Data</label>
                  <input
                    type="date"
                    name="date"
                    value={stanzaFormData.date}
                    onChange={handleStanzaFormChange}
                    required
                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-400 transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">Orario</label>
                  <select
                    name="time"
                    value={stanzaFormData.time}
                    onChange={handleStanzaFormChange}
                    required
                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-400 transition"
                  >
                    <option value="">Seleziona orario</option>
                    <option value="20:00">20:00 - 21:30</option>
                    <option value="21:30">21:30 - 23:00</option>
                    <option value="23:00">23:00 - 00:30</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Note Speciali</label>
                <textarea
                  name="message"
                  value={stanzaFormData.message}
                  onChange={handleStanzaFormChange}
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-400 transition"
                  placeholder="Note..."
                  rows="3"
                ></textarea>
              </div>

              {stanzaSubmitStatus && (
                <div className="p-4 rounded-lg bg-green-500/20 border border-green-500/50 text-green-300 text-center font-semibold">
                  {stanzaSubmitStatus}
                </div>
              )}

              <div className="flex gap-4">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-3 rounded-xl transition"
                >
                  Prenota La Stanza
                </button>
                <button
                  type="button"
                  onClick={() => setShowStanzaForm(false)}
                  className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 rounded-xl transition"
                >
                  Annulla
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL LOGIN */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-8 shadow-2xl border border-slate-700 max-w-sm w-full mx-4">
            <h2 className="text-2xl font-bold text-white mb-6">Area Revisore</h2>
            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Password</label>
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-400 transition"
                  placeholder="Inserisci password"
                  autoFocus
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold py-3 rounded-xl transition"
              >
                Accedi
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowLoginModal(false);
                  setPasswordInput('');
                }}
                className="w-full bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 rounded-xl transition"
              >
                Annulla
              </button>
            </form>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="border-t border-slate-700/50 bg-slate-950 py-12 px-6 mt-24">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-slate-400 mb-2">📍 Via Roma 42, Taranto (TA)</p>
          <p className="text-slate-400 mb-2">📞 +39 099 123 4567</p>
          <p className="text-slate-400">📧 info@miopub.com</p>
          <button
            onClick={() => setShowLoginModal(true)}
            className="text-sm text-slate-500 hover:text-slate-300 mt-6 underline transition"
          >
            Area Gestione
          </button>
          <p className="border-t border-slate-700/50 mt-8 pt-8 text-slate-500">&copy; 2026 Primus Pub - All rights reserved</p>
        </div>
      </footer>

      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
      `}</style>
    </div>
  );
}