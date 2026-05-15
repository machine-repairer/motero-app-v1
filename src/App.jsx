import React, { useState, useEffect, useRef } from 'react';
import { 
  Map, Compass, BookOpen, PlusCircle, Star, AlertTriangle, 
  Bike, MapPin, Camera, MessageSquare, Wrench, ChevronLeft, 
  Navigation, Calendar, AlertOctagon, Siren, X, PhoneCall,
  Droplet, Send, UserCheck, UserX, Inbox,
  Sun, CloudRain, Cloud, Wind, ThermometerSun, CloudSun,
  User, Award, Activity, ThumbsUp, Medal, Image as ImageIcon, Flag,
  Settings, PenTool, Cpu, Battery, Disc, Coffee, Home
} from 'lucide-react';

// --- CONFIGURACIÓN DE APARIENCIA ---
const colorThemes = [
  { id: 'orange', name: 'Naranja Dakar', main: '#ea580c', light: '#f97316', rgb: '234, 88, 12' },
  { id: 'blue', name: 'Azul Yamaha', main: '#0284c7', light: '#0ea5e9', rgb: '14, 165, 233' },
  { id: 'green', name: 'Verde Kawa', main: '#059669', light: '#10b981', rgb: '16, 185, 129' },
  { id: 'red', name: 'Rojo Honda', main: '#dc2626', light: '#ef4444', rgb: '239, 68, 68' },
  { id: 'purple', name: 'Morado Night', main: '#9333ea', light: '#a855f7', rgb: '168, 85, 247' },
];

// --- DATOS DE PRUEBA ---
const initialRoutes = [
  {
    id: 1,
    title: "Ruta 40: Tramo de los 7 Lagos",
    location: "Neuquén, Argentina",
    difficulty: "Fácil",
    recommendedMoto: "Touring / Adventure",
    distance: "108 km",
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1609630875171-b1321377ee65?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    ],
    description: "Un recorrido clásico y asfaltado que serpentea a través de los paisajes más impresionantes de la Patagonia.",
    services: [
      { type: 'fuel', name: "Estación YPF", desc: "Combustible y tienda.", mapQuery: "YPF San Martin de los Andes" },
      { type: 'mechanic', name: "Taller 'El Vasco'", desc: "Auxilio mecánico.", mapQuery: "Taller Villa La Angostura" },
      { type: 'food', name: "Parador del Lago", desc: "Comidas caseras con vista al lago.", mapQuery: "Restaurante 7 Lagos" }
    ],
    recommendations: "Llevar abrigo. Cuidado con el hielo en invierno.",
    mapQuery: "Ruta de los Siete Lagos, Neuquén",
    weatherForecast: { condition: 'Lluvioso', temp: '8°C', type: 'rain', recommendation: 'Pronóstico de lluvia. Lleva traje de agua.' },
    anecdotes: [{ user: "RiderPatagonico", text: "Me detuve en el Lago Falkner, la vista es impagable." }]
  },
  {
    id: 2,
    title: "Cuesta de Lipán y Salinas Grandes",
    location: "Jujuy, Argentina",
    difficulty: "Media",
    recommendedMoto: "Adventure / Dual Sport",
    distance: "135 km",
    rating: 4.6,
    images: [
      "https://images.unsplash.com/photo-1596788068874-55c8b7468132?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    ],
    description: "Ascenso por un camino sinuoso y asfaltado hasta los 4170 msnm.",
    services: [
      { type: 'fuel', name: "Combustible Purmamarca", desc: "Último surtidor seguro antes de subir.", mapQuery: "Gasolinera Purmamarca Jujuy" },
      { type: 'mechanic', name: "Gomería El Cruce", desc: "Reparación rápida de llantas.", mapQuery: "Gomeria Ruta 52 Jujuy" }
    ],
    recommendations: "Revisar la carburación/inyección antes de subir por la altura.",
    mapQuery: "Salinas Grandes, Jujuy",
    weatherForecast: { condition: 'Soleado', temp: '25°C', type: 'sun', recommendation: 'Sol implacable y altísima radiación UV.' },
    anecdotes: [{ user: "EnduroNorte", text: "La puna me jugó una mala pasada arriba." }]
  }
];

const initialMotos = [
  {
    id: 1,
    nickname: "La Bestia Negra",
    brand: "BMW",
    model: "R 1250 GS Adventure",
    year: 2021,
    images: [
      "https://images.unsplash.com/photo-1621008620573-0498eb7127aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558981359-219d6364c9c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    ],
    specs: { engine: "1254cc Boxer", power: "136 CV", weight: "268 kg", tires: "50/50 Dual Sport", tank: "30L" },
    history: [
      { id: 101, date: "10/05/2026", type: "Mantenimiento", km: "15,000", cost: "$120", desc: "Cambio de aceite y filtro original." },
      { id: 102, date: "15/03/2026", type: "Modificación", km: "12,500", cost: "$250", desc: "Defensas altas y faros auxiliares LED." }
    ]
  }
];

// --- COMPONENTE DE CARRUSEL DE IMÁGENES ---
const ImageCarousel = ({ images, autoPlay, className, imgClassName = "" }) => {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (!autoPlay || images.length <= 1) return;
    const timer = setInterval(() => setIdx(prev => (prev + 1) % images.length), 5000);
    return () => clearInterval(timer);
  }, [autoPlay, images.length]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {images.map((img, i) => (
        <img key={i} src={img} alt="Moto" className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${i === idx ? 'opacity-100' : 'opacity-0'} ${imgClassName}`} />
      ))}
      {!autoPlay && images.length > 1 && (
        <div className="absolute inset-0 flex justify-between items-center px-2 z-20">
          <button onClick={(e) => { e.stopPropagation(); setIdx(prev => (prev - 1 + images.length) % images.length); }} className="bg-black/40 hover:bg-orange-600 p-1.5 rounded-full text-white backdrop-blur-sm transition-colors border border-white/20">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); setIdx(prev => (prev + 1) % images.length); }} className="bg-black/40 hover:bg-orange-600 p-1.5 rounded-full text-white backdrop-blur-sm transition-colors transform rotate-180 border border-white/20">
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>
      )}
      {images.length > 1 && (
        <div className="absolute bottom-3 left-0 right-0 flex justify-center space-x-1.5 z-20">
          {images.map((_, i) => <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === idx ? 'bg-orange-500 w-4' : 'bg-white/50 w-1.5'}`} />)}
        </div>
      )}
    </div>
  );
};

export default function App() {
  const [currentView, setCurrentView] = useState('explore'); 
  const [routes] = useState(initialRoutes);
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [themeConfig, setThemeConfig] = useState({ mode: 'dark', color: colorThemes[0], carousel: 'auto' });
  const [showSettings, setShowSettings] = useState(false);
  const [motos] = useState(initialMotos);
  const [activeMotoId] = useState(1);
  const [myLogbook, setMyLogbook] = useState({ traveled: [1], planned: [2] });
  const [mechQuery, setMechQuery] = useState('');
  const [mechChat, setMechChat] = useState([{ sender: 'mech', text: 'Sistema de diagnóstico activado. ¿Qué falla notas?' }]);
  const [showSOSModal, setShowSOSModal] = useState(false);
  const [mySOSActive, setMySOSActive] = useState(false);
  const [incomingAlerts, setIncomingAlerts] = useState([]);
  const [showAlertsList, setShowAlertsList] = useState(false);
  
  const [userProfile] = useState({
    username: "RiderExperto99", realName: "Carlos Motero", level: "Maestro de la Ruta", avatar: "C", joined: "Marzo 2023",
    stats: { routesTraveled: 15, totalKm: 4500, assistsProvided: 3, contributions: 42, rating: 4.9 },
    badges: [{ id: 1, name: "Héroe del Camino", icon: 'siren', color: "border-red-600 bg-red-600/10" }]
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setIncomingAlerts([{ id: Date.now(), user: "Gus_Rider99", distance: "12 km", type: "Pinchadura", location: "RP 14, puente", time: "Hace 2 min", isHidden: false }]);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const navigateTo = (view, route = null) => {
    setSelectedRoute(route);
    setCurrentView(view);
    window.scrollTo(0, 0);
  };

  const handleMechSubmit = (e) => {
    e.preventDefault();
    if (!mechQuery.trim()) return;
    setMechChat(prev => [...prev, { sender: 'user', text: mechQuery }]);
    setMechQuery('');
    setTimeout(() => {
      setMechChat(prev => [...prev, { sender: 'mech', text: "Revisión profunda recomendada. De forma provisoria: revisa niveles de líquidos (aceite, refrigerante) y fusibles principales." }]);
    }, 800);
  };

  const renderDifficultyBadge = (difficulty) => {
    const colors = {
      "Fácil": "bg-stone-800 text-stone-300 border-stone-600",
      "Media": "bg-amber-900/80 text-amber-400 border-amber-500",
      "Difícil": "bg-orange-900/80 text-orange-400 border-orange-500",
      "Experto": "bg-red-900/80 text-red-400 border-red-600"
    };
    return <span className={`px-2.5 py-1 rounded-sm text-xs font-black uppercase border-l-4 shadow-lg ${colors[difficulty] || colors["Media"]}`}>{difficulty}</span>;
  };

  const ExploreView = () => (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-black italic text-white mb-1 uppercase tracking-tight">Radares y <span className="text-orange-500">Rutas</span></h2>
          <p className="text-stone-400 font-mono text-sm">Escanea el terreno para tu próxima expedición.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {routes.map(route => (
          <div key={route.id} className="bg-[#181411] rounded-2xl overflow-hidden cursor-pointer border border-stone-800 hover:border-orange-500/60 transition-all duration-300 group" onClick={() => navigateTo('detail', route)}>
            <div className="h-48 relative overflow-hidden">
              <ImageCarousel images={route.images} autoPlay={themeConfig.carousel === 'auto'} className="w-full h-full" imgClassName="group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#181411] to-transparent opacity-90 pointer-events-none"></div>
              <div className="absolute top-3 left-3 flex pointer-events-none">
                {renderDifficultyBadge(route.difficulty)}
              </div>
              <div className="absolute top-3 right-3 bg-[#0b0908]/80 backdrop-blur-md px-2.5 py-1 rounded-sm text-sm text-amber-500 flex items-center font-black border border-amber-500/30">
                <Star className="w-4 h-4 mr-1 fill-current" /> {route.rating}
              </div>
            </div>
            <div className="p-5 relative">
              <h3 className="text-xl font-black italic text-white mb-2 uppercase tracking-wide line-clamp-1">{route.title}</h3>
              <div className="flex items-center text-stone-400 text-xs font-mono mb-5"><MapPin className="w-4 h-4 mr-1.5 text-stone-500" /> {route.location}</div>
              <div className="flex items-center justify-between text-sm border-t border-stone-800 pt-4">
                <div className="flex items-center text-stone-300 bg-[#0b0908] px-3 py-1.5 rounded-lg border border-stone-800">
                  <Bike className="w-4 h-4 mr-2 text-orange-500" /><span className="font-bold text-xs uppercase">{route.recommendedMoto}</span>
                </div>
                <div className="text-orange-500 font-black italic text-sm bg-orange-500/10 px-3 py-1.5 rounded-lg border border-orange-500/20">{route.distance}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const RouteDetailView = () => {
    if (!selectedRoute) return null;
    const mapRef = useRef(null);
    const [activeTarget, setActiveTarget] = useState({ name: selectedRoute.title, query: selectedRoute.mapQuery || selectedRoute.location });

    useEffect(() => setActiveTarget({ name: selectedRoute.title, query: selectedRoute.mapQuery || selectedRoute.location }), [selectedRoute]);

    const handleSetDestination = (service) => {
      setActiveTarget({ name: service.name, query: service.mapQuery });
      mapRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
      <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
        <button onClick={() => navigateTo('explore')} className="flex items-center text-stone-500 hover:text-orange-500 transition font-bold uppercase tracking-wider text-xs">
          <ChevronLeft className="w-5 h-5 mr-1" /> Volver al Radar
        </button>

        <div className="rounded-3xl overflow-hidden bg-[#181411] shadow-2xl border border-stone-800">
          <div className="h-64 md:h-96 relative">
            <ImageCarousel images={selectedRoute.images} autoPlay={themeConfig.carousel === 'auto'} className="w-full h-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#181411] via-[#181411]/60 to-transparent pointer-events-none"></div>
            <div className="absolute bottom-6 left-6 right-6 pointer-events-none">
              <h1 className="text-3xl md:text-5xl font-black italic text-white mb-3 uppercase tracking-tight">{selectedRoute.title}</h1>
              <div className="flex flex-wrap items-center text-stone-400 gap-4 font-mono text-xs">
                <span className="flex items-center"><MapPin className="w-4 h-4 mr-1 text-stone-500" /> {selectedRoute.location}</span>
                <span className="flex items-center text-amber-500 font-bold"><Star className="w-4 h-4 mr-1 fill-current" /> {selectedRoute.rating}</span>
                <span className="flex items-center text-orange-500 font-bold"><Navigation className="w-4 h-4 mr-1" /> {selectedRoute.distance}</span>
              </div>
            </div>
          </div>

          <div className="p-6 md:p-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-8">
                <section>
                  <h3 className="text-xl font-black italic uppercase tracking-wider text-white mb-4 flex items-center">
                    <BookOpen className="w-5 h-5 mr-3 text-orange-500" /> Detalles del Terreno
                  </h3>
                  <p className="text-stone-300 leading-relaxed text-lg">{selectedRoute.description}</p>
                </section>

                <section ref={mapRef} className="scroll-mt-24">
                  <h3 className="text-xl font-black italic uppercase tracking-wider text-white mb-4 flex items-center">
                    <Map className="w-5 h-5 mr-3 text-orange-500" /> Navegación
                  </h3>
                  <div className="bg-[#110e0c] border border-stone-800 p-2 rounded-2xl overflow-hidden mb-4 shadow-lg transition-all">
                    <div className="bg-orange-500/10 text-orange-500 text-xs font-bold uppercase tracking-wider p-3 flex items-center justify-center border-b border-orange-500/20 mb-2">
                      <MapPin className="w-4 h-4 mr-2" /> Destino: {activeTarget.name}
                    </div>
                    <iframe title="Mapa" width="100%" height="300" className="rounded-xl opacity-70 hover:opacity-100 transition-opacity grayscale hover:grayscale-0" style={{ border: 0 }} loading="lazy" src={`https://maps.google.com/maps?q=${encodeURIComponent(activeTarget.query)}&t=&z=10&ie=UTF8&iwloc=&output=embed`}></iframe>
                  </div>
                </section>
              </div>

              <div className="space-y-6">
                <div className="bg-[#110e0c] p-6 rounded-3xl border border-stone-800">
                  <h3 className="font-black italic uppercase tracking-wider text-white mb-5 flex items-center border-b border-stone-800 pb-3">
                    <Coffee className="w-5 h-5 mr-3 text-stone-500" /> Puntos de Interés
                  </h3>
                  <div className="space-y-4">
                    {selectedRoute.services.map((service, i) => (
                      <div key={i} className="flex flex-col bg-[#181411] p-4 rounded-xl border border-stone-800 transition hover:border-orange-500/50 group">
                        <div className="flex items-start mb-3">
                          <div className="bg-stone-800 p-2.5 rounded-lg text-stone-400 mr-3">
                            {service.type === 'fuel' && <Droplet className="w-5 h-5 text-amber-500" />}
                            {service.type === 'food' && <Coffee className="w-5 h-5 text-orange-500" />}
                            {service.type === 'mechanic' && <Wrench className="w-5 h-5 text-stone-300" />}
                          </div>
                          <div className="flex-1">
                            <h4 className="text-white font-bold text-sm uppercase tracking-wide">{service.name}</h4>
                            <p className="text-stone-400 text-xs mt-1">{service.desc}</p>
                          </div>
                        </div>
                        <button onClick={() => handleSetDestination(service)} className="w-full bg-stone-900 group-hover:bg-orange-600 border border-stone-700 text-stone-300 group-hover:text-white text-xs font-bold uppercase py-2.5 rounded-lg transition-all flex items-center justify-center">
                          <Navigation className="w-4 h-4 mr-2" /> Fijar Destino
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const GarageView = () => {
    const activeMoto = motos.find(m => m.id === activeMotoId) || motos[0];
    const [garageTab, setGarageTab] = useState('specs');

    return (
      <div className="max-w-5xl mx-auto space-y-6 animate-fadeIn">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-stone-800 bg-[#181411]">
          <div className="absolute inset-0 z-0 opacity-40">
            <ImageCarousel images={activeMoto.images} autoPlay={themeConfig.carousel === 'auto'} className="w-full h-full" imgClassName="grayscale opacity-60 mix-blend-luminosity"/>
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b0908] via-[#0b0908]/90 to-transparent pointer-events-none"></div>
          </div>
          <div className="relative z-10 p-6 md:p-10 flex flex-col md:flex-row items-center md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <span className="bg-orange-600 text-white text-[10px] font-black px-2.5 py-1 rounded uppercase tracking-widest">Máquina Principal</span>
                <span className="text-stone-400 font-mono text-sm">{activeMoto.brand} {activeMoto.model} ({activeMoto.year})</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-black italic text-white uppercase tracking-tighter drop-shadow-lg">{activeMoto.nickname}</h1>
            </div>
          </div>
        </div>

        <div className="flex gap-2 bg-[#110e0c] p-1.5 rounded-2xl border border-stone-800 overflow-x-auto">
          <button onClick={() => setGarageTab('specs')} className={`flex-1 py-3.5 rounded-xl font-bold text-xs uppercase flex items-center justify-center ${garageTab === 'specs' ? 'bg-[#181411] text-orange-500 border border-stone-700' : 'text-stone-500'}`}><Cpu className="w-4 h-4 mr-2" /> Ficha</button>
          <button onClick={() => setGarageTab('history')} className={`flex-1 py-3.5 rounded-xl font-bold text-xs uppercase flex items-center justify-center ${garageTab === 'history' ? 'bg-[#181411] text-orange-500 border border-stone-700' : 'text-stone-500'}`}><BookOpen className="w-4 h-4 mr-2" /> Historial</button>
          <button onClick={() => setGarageTab('mechanic')} className={`flex-1 py-3.5 rounded-xl font-bold text-xs uppercase flex items-center justify-center ${garageTab === 'mechanic' ? 'bg-orange-900/20 text-orange-500 border border-orange-500/30' : 'text-stone-500'}`}><Wrench className="w-4 h-4 mr-2" /> Asistente</button>
        </div>

        <div className="bg-[#181411] rounded-3xl p-6 md:p-8 border border-stone-800 shadow-xl min-h-[50vh]">
          {garageTab === 'specs' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="bg-[#110e0c] border border-stone-800 p-5 rounded-2xl flex items-center"><Activity className="w-6 h-6 text-stone-500 mr-4" /><div><div className="text-[10px] font-black text-stone-500 uppercase">Motor</div><div className="text-stone-200 font-mono text-sm mt-1">{activeMoto.specs.engine}</div></div></div>
               <div className="bg-[#110e0c] border border-stone-800 p-5 rounded-2xl flex items-center"><Battery className="w-6 h-6 text-stone-500 mr-4" /><div><div className="text-[10px] font-black text-stone-500 uppercase">Potencia</div><div className="text-stone-200 font-mono text-sm mt-1">{activeMoto.specs.power}</div></div></div>
            </div>
          )}
          {garageTab === 'mechanic' && (
            <div className="flex flex-col h-[50vh]">
              <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                {mechChat.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${msg.sender === 'user' ? 'bg-stone-800 text-stone-200 rounded-tr-none' : 'bg-orange-900/20 border border-orange-500/30 text-orange-100 rounded-tl-none font-mono'}`}>{msg.text}</div>
                  </div>
                ))}
              </div>
              <form onSubmit={handleMechSubmit} className="relative mt-auto">
                <input type="text" value={mechQuery} onChange={(e) => setMechQuery(e.target.value)} placeholder="Ej: La moto no arranca..." className="w-full bg-[#110e0c] border border-stone-700 rounded-xl pl-4 pr-14 py-4 text-white focus:outline-none focus:border-orange-500 transition font-mono text-sm" />
                <button type="submit" className="absolute right-2 top-2 bottom-2 w-10 bg-orange-600 hover:bg-orange-500 rounded-lg flex items-center justify-center text-white"><Send className="w-4 h-4" /></button>
              </form>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className={`min-h-screen font-sans selection:bg-orange-500/30 transition-colors duration-300 ${themeConfig.mode === 'light' ? 'bg-stone-100 text-stone-900' : 'bg-[#0b0908] text-stone-200'}`}>
      <style>{`
        :root { --ac-main: ${themeConfig.color.main}; --ac-light: ${themeConfig.color.light}; --ac-rgb: ${themeConfig.color.rgb}; }
        .text-orange-500 { color: var(--ac-main) !important; }
        .bg-orange-600 { background-color: var(--ac-main) !important; }
        .border-orange-500 { border-color: var(--ac-main) !important; }
        .bg-orange-500\\/10 { background-color: rgba(var(--ac-rgb), 0.15) !important; }
        ${themeConfig.mode === 'light' ? `
          .bg-\\[\\#0b0908\\] { background-color: #f5f5f4 !important; }
          .bg-\\[\\#181411\\] { background-color: #ffffff !important; }
          .bg-\\[\\#110e0c\\] { background-color: #fafaf9 !important; }
          .text-white { color: #1c1917 !important; }
          .border-stone-800 { border-color: #e7e5e4 !important; }
          .text-stone-400 { color: #78716c !important; }
        ` : ''}
      `}</style>
      
      <nav className="bg-[#0b0908]/90 backdrop-blur-xl border-b border-stone-800/80 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between h-16">
            <div className="flex items-center cursor-pointer" onClick={() => navigateTo('explore')}>
              <div className="w-10 h-10 bg-orange-600 rounded-xl flex items-center justify-center mr-3"><Compass className="w-6 h-6 text-white" /></div>
              <span className="text-2xl font-black italic text-white tracking-tighter uppercase">Mo<span className="text-orange-500">tero</span></span>
            </div>
            <div className="flex items-center space-x-2">
               <button onClick={() => setShowSettings(true)} className="p-2.5 rounded-xl text-stone-500 hover:text-white hover:bg-[#181411]"><Settings className="w-5 h-5" /></button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-8 pb-32">
        {currentView === 'explore' && <ExploreView />}
        {currentView === 'detail' && <RouteDetailView />}
        {currentView === 'garage' && <GarageView />}
      </main>

      <nav className="fixed bottom-0 w-full bg-[#0b0908]/95 backdrop-blur-xl border-t border-stone-800 z-50 pb-safe">
        <div className="flex justify-around items-center px-2 py-3">
          <button onClick={() => navigateTo('explore')} className={`flex flex-col items-center p-2 ${currentView === 'explore' || currentView === 'detail' ? 'text-orange-500' : 'text-stone-500'}`}>
            <Map className="w-6 h-6 mb-1" /><span className="text-[9px] font-black uppercase">Radar</span>
          </button>
          <div className="relative -top-6">
            <button onClick={() => navigateTo('garage')} className={`p-4 rounded-2xl shadow-lg border-4 border-[#0b0908] ${currentView === 'garage' ? 'bg-orange-600 text-white' : 'bg-stone-800 text-stone-400'}`}>
              <Wrench className="w-7 h-7" />
            </button>
          </div>
          <button onClick={() => setShowSettings(true)} className="flex flex-col items-center p-2 text-stone-500">
            <Settings className="w-6 h-6 mb-1" /><span className="text-[9px] font-black uppercase">Ajustes</span>
          </button>
        </div>
      </nav>

      {showSettings && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#181411] border border-stone-800 rounded-2xl w-full max-w-sm overflow-hidden">
            <div className="p-4 border-b border-stone-800 flex justify-between"><h3 className="font-black text-white">APARIENCIA</h3><X onClick={() => setShowSettings(false)} className="text-stone-400 cursor-pointer"/></div>
            <div className="p-6 space-y-6">
              <div className="flex bg-[#110e0c] p-1 rounded-xl">
                <button onClick={() => setThemeConfig({...themeConfig, mode: 'dark'})} className={`flex-1 py-2 font-bold text-sm ${themeConfig.mode === 'dark' ? 'bg-stone-800 text-white' : 'text-stone-500'}`}>Nocturno</button>
                <button onClick={() => setThemeConfig({...themeConfig, mode: 'light'})} className={`flex-1 py-2 font-bold text-sm ${themeConfig.mode === 'light' ? 'bg-stone-800 text-white' : 'text-stone-500'}`}>Diurno</button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {colorThemes.map(color => (
                  <button key={color.id} onClick={() => setThemeConfig({...themeConfig, color})} className={`p-3 rounded-xl border flex items-center ${themeConfig.color.id === color.id ? 'border-orange-500 bg-orange-500/10' : 'border-stone-800 bg-[#110e0c]'}`}>
                    <div className="w-4 h-4 rounded-full mr-2" style={{ backgroundColor: color.main }}></div><span className="text-xs font-bold text-stone-400">{color.name}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="p-4 bg-[#110e0c] border-t border-stone-800">
              <button onClick={() => setShowSettings(false)} className="w-full bg-orange-600 text-white font-black py-3 rounded-xl">Aplicar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}