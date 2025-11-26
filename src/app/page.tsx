"use client";
import React, { useState, useEffect } from 'react';
import { Shield, TrendingUp, History, Percent, BarChart3, Calendar, CheckCircle2, Globe, AlertCircle, Loader2, Lock } from 'lucide-react';
import { initializeApp } from "firebase/app";
import { getAuth, signInAnonymously, onAuthStateChanged, signInWithCustomToken } from "firebase/auth";
import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";

// --- FIREBASE CONFIGURATION  ---
const firebaseConfig = {
  apiKey: "AIzaSyCMKcwlQPd2jkiwk3u603CMN6b17N5lWAA",
  authDomain: "driveo-woienf.firebaseapp.com",
  databaseURL: "https://driveo-woienf.firebaseio.com",
  projectId: "driveo-woienf",
  storageBucket: "driveo-woienf.firebasestorage.app",
  messagingSenderId: "524405265541",
  appId: "1:524405265541:web:95a983501cb4f3b9ca05ec"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';

// --- CONTENT DICTIONARY ---
const CONTENT = {
  es: {
    hero: {
      headline: "Mantén tus márgenes de venta protegidos con IA, incluso cuando tus costes cambian cada día",
      subheadline: "PriceAlert(c) analiza automáticamente los precios de tus proveedores, detecta subidas peligrosas y te avisa antes de que pierdas margen.",
      placeholder: "Introduce tu email para acceder al -50% de por vida",
      cta: "Apúntame a la lista de espera",
      microcopy: "🎁 Los inscritos en la wait list obtienen un 50% de descuento para siempre sobre el precio de lanzamiento.",
      success: "¡Estás en la lista! Te avisaremos pronto.",
    },
    video: {
      label: "Próximamente: vídeo de demostración de PriceAlert(c)"
    },
    features: [
      {
        icon: <AlertCircle className="w-6 h-6 text-orange-500" />,
        title: "Detecta productos en riesgo",
        desc: "Identifica qué productos que vendes tienen componentes con subidas rápidas de precio que reducen tu margen bruto."
      },
      {
        icon: <TrendingUp className="w-6 h-6 text-blue-500" />,
        title: "Compara precios entre proveedores",
        desc: "Conoce los precios medios que ofrecen otros proveedores del mismo producto o materia prima."
      },
      {
        icon: <History className="w-6 h-6 text-purple-500" />,
        title: "Histórico automático de precios",
        desc: "Registra y analiza precios extraídos de tus facturas en tiempo real para ver su evolución."
      },
      {
        icon: <Percent className="w-6 h-6 text-emerald-500" />,
        title: "Aprovecha las bajadas de precio",
        desc: "Detecta oportunidades para lanzar ofertas competitivas gracias a bajadas de costes."
      },
      {
        icon: <BarChart3 className="w-6 h-6 text-indigo-500" />,
        title: "Negocia mejor con datos reales",
        desc: "Utiliza información histórica para negociar precios de compra y venta."
      },
      {
        icon: <Calendar className="w-6 h-6 text-pink-500" />,
        title: "Compra en el mejor momento",
        desc: "La IA identifica patrones estacionales y recomienda cuándo comprar."
      }
    ],
    footer: {
      rights: "Todos los derechos reservados."
    }
  },
  en: {
    hero: {
      headline: "Protect your profit margins with AI, even when your costs change every day",
      subheadline: "PriceAlert(c) automatically analyzes your suppliers’ prices, detects dangerous increases and alerts you before your margin is affected.",
      placeholder: "Enter your email to get 50% lifetime discount",
      cta: "Join the Wait List",
      microcopy: "🎁 Wait list members get 50% lifetime discount on the launch price.",
      success: "You're on the list! We'll be in touch soon.",
    },
    video: {
      label: "Coming soon: PriceAlert(c) walkthrough video"
    },
    features: [
      {
        icon: <AlertCircle className="w-6 h-6 text-orange-500" />,
        title: "Identify products at risk",
        desc: "Know which products you sell include components with fast cost increases."
      },
      {
        icon: <TrendingUp className="w-6 h-6 text-blue-500" />,
        title: "Compare supplier prices",
        desc: "See average prices offered by different suppliers for the same product."
      },
      {
        icon: <History className="w-6 h-6 text-purple-500" />,
        title: "Automatic price history",
        desc: "Track real-time extracted data from invoices to analyze price evolution."
      },
      {
        icon: <Percent className="w-6 h-6 text-emerald-500" />,
        title: "Take advantage of price drops",
        desc: "Detect the perfect moment to launch competitive offers."
      },
      {
        icon: <BarChart3 className="w-6 h-6 text-indigo-500" />,
        title: "Negotiate with real data",
        desc: "Get solid data to renegotiate purchase and selling prices."
      },
      {
        icon: <Calendar className="w-6 h-6 text-pink-500" />,
        title: "Buy at the optimal time",
        desc: "AI detects seasonal patterns and suggests the best buying window."
      }
    ],
    footer: {
      rights: "All rights reserved."
    }
  }
};

// --- COMPONENTS ---

const Header = ({ lang, setLang }) => (
  <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="bg-blue-600 p-1.5 rounded-lg">
          <Shield className="w-5 h-5 text-white" />
        </div>
        <span className="font-bold text-slate-900 text-xl tracking-tight">PriceAlert(c)</span>
      </div>
      
      <div className="flex items-center bg-slate-100 rounded-full p-1 border border-slate-200">
        <button 
          onClick={() => setLang('en')}
          className={`px-3 py-1 text-sm font-medium rounded-full transition-all duration-200 ${
            lang === 'en' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          EN
        </button>
        <button 
          onClick={() => setLang('es')}
          className={`px-3 py-1 text-sm font-medium rounded-full transition-all duration-200 ${
            lang === 'es' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          ES
        </button>
      </div>
    </div>
  </header>
);

const Hero = ({ lang, content, user }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    if (!user) {
      // In a real app we might not need auth for a waitlist, 
      // but for this preview env we respect the rules.
      console.log("Initializing submission...");
    }
    
    setStatus('loading');
    
    try {
      // RULE 1: Strict Path Structure for Preview
      const collectionRef = collection(db, 'artifacts', appId, 'public', 'data', 'waitlist_emails');
      
      await addDoc(collectionRef, {
        email: email,
        lang: lang,
        createdAt: serverTimestamp(),
        source: 'landing_page_v1'
      });
      
      setStatus('success');
      setEmail('');
    } catch (error) {
      console.error("Error adding email:", error);
      setStatus('error');
    }
  };

  return (
    <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-semibold uppercase tracking-wide mb-8">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        Beta Access
      </div>

      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight mb-6 max-w-4xl mx-auto leading-[1.15]">
        {content.hero.headline}
      </h1>
      
      <p className="text-lg sm:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
        {content.hero.subheadline}
      </p>

      <div className="max-w-md mx-auto mb-6">
        {status === 'success' ? (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 flex flex-col items-center animate-in fade-in zoom-in duration-300">
            <div className="bg-emerald-100 p-2 rounded-full mb-3">
              <CheckCircle2 className="w-8 h-8 text-emerald-600" />
            </div>
            <p className="text-emerald-800 font-semibold text-lg">{content.hero.success}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={content.hero.placeholder}
                className="w-full px-5 py-4 text-base rounded-xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm transition-all"
                required
                disabled={status === 'loading'}
              />
            </div>
            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 hover:-translate-y-0.5"
            >
              {status === 'loading' && <Loader2 className="w-5 h-5 animate-spin" />}
              {content.hero.cta}
            </button>
            {status === 'error' && (
              <p className="text-red-500 text-sm mt-2">Error. Please try again.</p>
            )}
          </form>
        )}
      </div>

      <p className="text-sm text-slate-500 font-medium">
        {content.hero.microcopy}
      </p>
    </section>
  );
};

const VideoSection = ({ content }) => (
  <section className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto mb-24">
    <div className="relative aspect-video bg-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-slate-800 group cursor-pointer">
      <div className="absolute inset-0 bg-gradient-to-tr from-slate-900 via-slate-800 to-slate-900 opacity-90"></div>
      
      {/* Decorative Dashboard Elements (Abstract) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] opacity-20 pointer-events-none">
        <div className="grid grid-cols-6 grid-rows-4 gap-4 w-full h-full">
           {[...Array(24)].map((_, i) => (
             <div key={i} className="bg-white/10 rounded-lg"></div>
           ))}
        </div>
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center">
        <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center mb-4 ring-1 ring-white/20 group-hover:scale-110 transition-transform duration-300">
           <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1"></div>
        </div>
        <h3 className="text-lg md:text-xl font-medium text-slate-300">
          {content.video.label}
        </h3>
      </div>
    </div>
  </section>
);

const Benefits = ({ content }) => (
  <section className="bg-slate-50 py-24 border-t border-slate-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {content.features.map((feature, index) => (
          <div 
            key={index} 
            className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md hover:border-blue-100 transition-all duration-300 group"
          >
            <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-50 transition-colors">
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
              {feature.title}
            </h3>
            <p className="text-slate-600 leading-relaxed">
              {feature.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Footer = ({ content }) => (
  <footer className="bg-white border-t border-slate-200 py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
      <div className="flex items-center gap-2 opacity-80">
        <Shield className="w-5 h-5 text-slate-400" />
        <span className="font-semibold text-slate-700">PriceAlert(c)</span>
      </div>
      <p className="text-slate-500 text-sm">
        © {new Date().getFullYear()} PriceAlert. {content.footer.rights}
      </p>
    </div>
  </footer>
);

export default function App() {
  const [lang, setLang] = useState('en');
  const [user, setUser] = useState(null);

  // Auth Initialization
  useEffect(() => {
    const initAuth = async () => {
      if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
        try {
          await signInWithCustomToken(auth, __initial_auth_token);
        } catch (e) {
          console.error("Custom token auth failed", e);
        }
      } else {
        try {
          await signInAnonymously(auth);
        } catch (e) {
          console.error("Anonymous auth failed", e);
        }
      }
    };
    
    initAuth();
    const unsubscribe = onAuthStateChanged(auth, setUser);
    return () => unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      <Header lang={lang} setLang={setLang} />
      <main>
        <Hero lang={lang} content={CONTENT[lang]} user={user} />
        <VideoSection content={CONTENT[lang]} />
        <Benefits content={CONTENT[lang]} />
      </main>
      <Footer content={CONTENT[lang]} />
    </div>
  );
}