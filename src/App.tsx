/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  Menu, 
  X, 
  Home, 
  ArrowLeft, 
  Download, 
  CheckCircle2, 
  AlertCircle, 
  Target, 
  BookOpen, 
  Users, 
  Briefcase, 
  TrendingUp, 
  Award,
  Clock,
  MapPin,
  ShieldCheck,
  FileText
} from 'lucide-react';
import { SECTIONS, SectionId } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Handle PDF export (simple print trigger)
  const handleExportPDF = () => {
    setIsMenuOpen(false);
    // Small delay to allow menu to close before print dialog
    setTimeout(() => {
      window.print();
    }, 300);
  };

  const navigateTo = (id: SectionId) => {
    setActiveSection(id);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-inst-gray">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div 
              className="flex items-center cursor-pointer" 
              onClick={() => navigateTo('home')}
            >
              <div className="bg-inst-blue p-2 rounded mr-3">
                <ShieldCheck className="text-white w-6 h-6" />
              </div>
              <div>
                <h1 className="text-inst-blue font-bold text-lg leading-tight">Estrategia Institucional</h1>
                <p className="text-xs text-gray-500 uppercase tracking-widest">IA en el Proceso Judicial</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <button 
                onClick={handleExportPDF}
                className="flex items-center text-sm font-medium text-gray-600 hover:text-inst-blue transition-colors"
              >
                <Download className="w-4 h-4 mr-2" />
                Exportar PDF
              </button>
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="flex items-center text-sm font-medium text-inst-blue bg-inst-blue/5 px-4 py-2 rounded-full hover:bg-inst-blue/10 transition-colors"
              >
                <Menu className="w-4 h-4 mr-2" />
                Menú de Secciones
              </button>
            </nav>

            {/* Mobile Menu Toggle */}
            <div className="lg:hidden flex items-center">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-md text-gray-600 hover:text-inst-blue hover:bg-gray-100"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar / Overlay Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60] no-print"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full max-w-xs bg-white shadow-2xl z-[70] no-print overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-xl font-serif font-bold text-inst-blue">Navegación</h2>
                  <button onClick={() => setIsMenuOpen(false)} className="p-2 hover:bg-gray-100 rounded-full">
                    <X className="w-6 h-6 text-gray-400" />
                  </button>
                </div>
                <div className="space-y-1">
                  <button
                    onClick={() => navigateTo('home')}
                    className={`w-full flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                      activeSection === 'home' 
                        ? 'bg-inst-blue text-white shadow-md' 
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <Home className={`w-4 h-4 mr-3 ${activeSection === 'home' ? 'text-white' : 'text-gray-400'}`} />
                    Inicio / Portada
                  </button>
                  <div className="h-px bg-gray-100 my-4" />
                  {SECTIONS.map((section) => (
                    <button
                      key={section.id}
                      onClick={() => navigateTo(section.id)}
                      className={`w-full flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                        activeSection === section.id 
                          ? 'bg-inst-blue text-white shadow-md' 
                          : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <span className={`w-2 h-2 rounded-full mr-3 ${activeSection === section.id ? 'bg-white' : 'bg-gray-300'}`} />
                      {section.label}
                    </button>
                  ))}
                </div>
                <div className="mt-8 pt-8 border-t border-gray-100">
                  <button 
                    onClick={handleExportPDF}
                    className="w-full flex items-center justify-center px-4 py-3 border border-inst-blue text-inst-blue rounded-lg text-sm font-medium hover:bg-inst-blue/5 transition-all"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Descargar Propuesta (PDF)
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="flex-grow relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8"
          >
            {activeSection === 'home' ? (
              <HomeContent onStart={() => navigateTo('justificacion')} />
            ) : (
              <SectionWrapper 
                section={SECTIONS.find(s => s.id === activeSection)!} 
                onBack={() => navigateTo('home')}
                onOpenMenu={() => setIsMenuOpen(true)}
                onNext={
                  activeSection !== SECTIONS[SECTIONS.length - 1].id 
                    ? () => navigateTo(SECTIONS[SECTIONS.indexOf(SECTIONS.find(s => s.id === activeSection)!) + 1].id)
                    : undefined
                }
              >
                {renderSectionContent(activeSection)}
              </SectionWrapper>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-8 no-print">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-gray-500">
            © 2026 Propuesta Institucional - Confidencial | Comité de Transformación Digital
          </p>
          <div className="mt-4 flex justify-center space-x-6">
            <span className="text-xs text-gray-400">Privacidad</span>
            <span className="text-xs text-gray-400">Directrices Éticas</span>
            <span className="text-xs text-gray-400">Contacto</span>
          </div>
        </div>
      </footer>

      {/* Print-only version of all sections */}
      <div className="hidden print-only max-w-4xl mx-auto">
        <div className="section-container">
          <HomeContent onStart={() => {}} />
        </div>
        {SECTIONS.map(section => (
          <div key={section.id} className="section-container">
            <h2 className="text-4xl font-serif font-bold text-inst-blue mb-10">{section.title}</h2>
            <div className="prose prose-lg max-w-none text-gray-700">
              {renderSectionContent(section.id)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function HomeContent({ onStart }: { onStart: () => void }) {
  return (
    <div className="text-center py-12">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="inline-block bg-inst-blue/5 p-4 rounded-2xl mb-8"
      >
        <ShieldCheck className="w-16 h-16 text-inst-blue" />
      </motion.div>
      <h1 className="text-5xl sm:text-6xl font-serif font-bold text-inst-blue mb-6 leading-tight">
        IA en el Proceso Judicial: <br />
        <span className="text-gray-400 italic">Formación Estratégica</span>
      </h1>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12 leading-relaxed">
        Propuesta interactiva para el fortalecimiento del criterio jurídico y el uso responsable de tecnologías emergentes en la rama judicial.
      </p>
      <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6 no-print">
        <button 
          onClick={onStart}
          className="group flex items-center px-8 py-4 bg-inst-blue text-white rounded-full font-semibold shadow-lg hover:shadow-xl hover:bg-blue-900 transition-all"
        >
          Ver Propuesta
          <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
        <div className="text-sm text-gray-400 font-medium uppercase tracking-widest">
          Franco Niebles | Mayo 27 2026
        </div>
      </div>
      
      <div className="hidden print-only text-sm text-gray-500 font-medium uppercase tracking-widest mt-8">
        Franco Niebles | Mayo 27 2026
      </div>
      
      <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
        <div className="p-6 bg-white rounded-xl border border-gray-100 shadow-sm">
          <Target className="w-8 h-8 text-inst-blue mb-4" />
          <h3 className="font-bold text-lg mb-2">Estratégico</h3>
          <p className="text-sm text-gray-500">No es una charla técnica, es formación para la toma de decisiones institucionales.</p>
        </div>
        <div className="p-6 bg-white rounded-xl border border-gray-100 shadow-sm">
          <ShieldCheck className="w-8 h-8 text-inst-blue mb-4" />
          <h3 className="font-bold text-lg mb-2">Seguro</h3>
          <p className="text-sm text-gray-500">Enfoque en la prevención de riesgos disciplinarios y protección del servidor.</p>
        </div>
        <div className="p-6 bg-white rounded-xl border border-gray-100 shadow-sm">
          <BookOpen className="w-8 h-8 text-inst-blue mb-4" />
          <h3 className="font-bold text-lg mb-2">Práctico</h3>
          <p className="text-sm text-gray-500">Metodología basada en casos reales del entorno judicial colombiano.</p>
        </div>
      </div>
    </div>
  );
}

function SectionWrapper({ 
  section, 
  children, 
  onBack, 
  onOpenMenu,
  onNext 
}: { 
  section: any, 
  children: React.ReactNode, 
  onBack: () => void,
  onOpenMenu: () => void,
  onNext?: () => void
}) {
  return (
    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
      <div className="p-8 sm:p-12">
        <div className="flex justify-between items-start mb-12 no-print">
          <button 
            onClick={onBack}
            className="flex items-center text-sm font-medium text-gray-400 hover:text-inst-blue transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al Inicio
          </button>
          <div className="px-3 py-1 bg-inst-blue/5 text-inst-blue text-[10px] font-bold uppercase tracking-widest rounded-full">
            Sección {SECTIONS.indexOf(section) + 1} de {SECTIONS.length}
          </div>
        </div>

        <h2 className="text-4xl sm:text-5xl font-serif font-bold text-inst-blue mb-10 leading-tight">
          {section.title}
        </h2>

        <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed">
          {children}
        </div>

        <div className="mt-16 pt-8 border-t border-gray-100 flex justify-between items-center no-print">
          <button 
            onClick={onOpenMenu}
            className="flex items-center text-sm font-medium text-gray-400 hover:text-inst-blue transition-colors"
          >
            <Menu className="w-4 h-4 mr-2" />
            Ver Menú
          </button>
          {onNext && (
            <button 
              onClick={onNext}
              className="flex items-center px-6 py-3 bg-inst-blue text-white rounded-full text-sm font-semibold hover:bg-blue-900 transition-all shadow-md"
            >
              Siguiente Sección
              <ChevronRight className="ml-2 w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function renderSectionContent(id: SectionId) {
  switch (id) {
    case 'justificacion':
      return (
        <div className="space-y-8">
          <p className="text-xl font-medium text-inst-blue border-l-4 border-inst-blue pl-6 italic">
            "La institución necesita criterio antes que regulación forzada."
          </p>
          <p>
            El uso de herramientas de IA ya está ocurriendo de manera informal. Sin lineamientos claros pueden generarse riesgos críticos:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { icon: <AlertCircle />, title: 'Debido Proceso', desc: 'Vulneraciones por sesgos o falta de transparencia.' },
              { icon: <ShieldCheck />, title: 'Datos Sensibles', desc: 'Uso indebido de información reservada.' },
              { icon: <FileText />, title: 'Falta de Motivación', desc: 'Riesgo de delegar el razonamiento jurídico.' },
              { icon: <AlertCircle />, title: 'Riesgos Disciplinarios', desc: 'Consecuencias por uso no autorizado.' }
            ].map((item, i) => (
              <div key={i} className="p-5 bg-inst-gray rounded-xl flex items-start space-x-4">
                <div className="text-inst-blue mt-1">{item.icon}</div>
                <div>
                  <h4 className="font-bold text-inst-blue">{item.title}</h4>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'objetivo-general':
      return (
        <div className="space-y-8">
          <p className="text-2xl font-serif text-inst-blue leading-relaxed">
            Brindar criterios jurídicamente sólidos y prácticos para el uso responsable de IA en el proceso judicial colombiano.
          </p>
          <div className="bg-inst-blue text-white p-8 rounded-2xl shadow-inner">
            <h4 className="text-sm uppercase tracking-widest font-bold mb-4 opacity-80">Frase Destacada</h4>
            <p className="text-2xl font-serif italic">
              "No es una charla tecnológica. Es formación estratégica institucional."
            </p>
          </div>
        </div>
      );

    case 'objetivos-especificos':
      return (
        <div className="space-y-6">
          <ul className="space-y-4">
            {[
              'Comprender qué es y qué no es la IA.',
              'Identificar riesgos disciplinarios.',
              'Definir límites de uso.',
              'Establecer lineamientos responsables.',
              'Proteger al servidor público.'
            ].map((text, i) => (
              <li key={i} className="flex items-center space-x-4 p-4 bg-white border border-gray-100 rounded-xl shadow-sm">
                <CheckCircle2 className="text-inst-blue w-6 h-6 flex-shrink-0" />
                <span className="text-lg font-medium">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      );

    case 'metodologia':
      return (
        <div className="space-y-8">
          <div className="flex flex-wrap gap-4 mb-8">
            <div className="flex items-center px-4 py-2 bg-inst-blue/5 text-inst-blue rounded-full text-sm font-bold">
              <Clock className="w-4 h-4 mr-2" />
              Duración: 1 día (2 jornadas de 4 hrs c/u)
            </div>
            <div className="flex items-center px-4 py-2 bg-inst-blue/5 text-inst-blue rounded-full text-sm font-bold">
              <Users className="w-4 h-4 mr-2" />
              Capacidad: 100 personas (divididas en 2 jornadas)
            </div>
            <div className="flex items-center px-4 py-2 bg-inst-blue/5 text-inst-blue rounded-full text-sm font-bold">
              <MapPin className="w-4 h-4 mr-2" />
              Modalidad: Presencial
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="font-serif text-xl font-bold text-inst-blue">Estructura del Programa:</h4>
            <div className="space-y-2">
              {[
                '1. Fundamentos claros de IA.',
                '2. Aplicaciones prácticas.',
                '3. Riesgos jurídicos.',
                '4. Taller con casos simulados.',
                '5. Lineamientos finales.'
              ].map((step, i) => (
                <div key={i} className="p-4 bg-inst-gray rounded-lg border-l-4 border-inst-blue font-medium">
                  {step}
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'descripcion':
      return (
        <div className="space-y-8">
          <p className="text-xl">Taller práctico de inmersión estratégica orientado a:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { title: 'Casos Reales', desc: 'Análisis del entorno judicial actual.' },
              { title: 'Evaluación de Riesgos', desc: 'Identificación proactiva de amenazas.' },
              { title: 'Criterios Institucionales', desc: 'Construcción de bases sólidas.' },
              { title: 'Cultura Organizacional', desc: 'Adaptación frente a la tecnología.' }
            ].map((item, i) => (
              <div key={i} className="p-6 border border-gray-100 rounded-2xl hover:shadow-md transition-shadow">
                <h4 className="font-bold text-inst-blue text-lg mb-2">{item.title}</h4>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case 'contenido':
      return (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="font-bold text-inst-blue uppercase tracking-widest text-xs">Módulos Temáticos</h4>
              <ul className="space-y-3">
                {[
                  'Fundamentos sin mitos.',
                  'IA generativa y análisis documental.',
                  'Automatización responsable.',
                  'Riesgos constitucionales.',
                  'Simulación de casos reales.'
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-gray-600">
                    <ChevronRight className="w-4 h-4 text-inst-blue mr-2" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-inst-gray p-8 rounded-2xl flex flex-col justify-center">
              <p className="text-2xl font-serif italic text-inst-blue text-center">
                "La IA no reemplaza el criterio jurídico."
              </p>
            </div>
          </div>
        </div>
      );

    case 'beneficios':
      return (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              'Prevención de riesgos disciplinarios.',
              'Optimización responsable de tiempos.',
              'Reducción de nulidades.',
              'Cultura tecnológica institucional.',
              'Fortalecimiento de confianza pública.'
            ].map((text, i) => (
              <div key={i} className="p-4 bg-white border border-gray-100 rounded-xl shadow-sm flex items-center">
                <TrendingUp className="text-inst-blue w-5 h-5 mr-3" />
                <span className="font-medium">{text}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 p-6 bg-inst-blue text-white rounded-2xl text-center">
            <p className="text-xl font-serif italic">
              "Una sola nulidad puede superar esta inversión."
            </p>
          </div>
        </div>
      );

    case 'propuesta-economica':
      return (
        <div className="space-y-8">
          <div className="bg-inst-blue text-white p-10 rounded-3xl shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <TrendingUp className="w-32 h-32" />
            </div>
            <h4 className="text-sm uppercase tracking-widest font-bold mb-2 opacity-80">Inversión Total</h4>
            <div className="text-5xl font-serif font-bold mb-4">$35.000.000 COP <span className="text-xl font-sans font-normal text-blue-200 block sm:inline sm:ml-2">+ impuestos</span></div>
            <p className="text-blue-100 text-sm">
              Workshop presencial en 1 día — 2 jornadas (cada una de 4 horas)
              <br />
              <span className="font-semibold text-white">Capacidad total:</span> 100 personas (divididas en las dos jornadas)
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-bold text-inst-blue mb-4">La propuesta incluye:</h4>
              <ul className="space-y-2">
                {[
                  'Diseño personalizado',
                  'Sesión con casos simulados.',
                  'Certificación'
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-sm">
                    <CheckCircle2 className="w-4 h-4 text-inst-blue mr-2" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-6 bg-inst-gray rounded-2xl flex items-center justify-center text-center">
              <p className="text-xs text-gray-400">
                * Valores sujetos a términos y condiciones institucionales vigentes. <br />
                Validez de la propuesta: 30 días.
              </p>
            </div>
          </div>
        </div>
      );

    case 'justificacion-inversion':
      return (
        <div className="space-y-8">
          <p className="text-xl">La inversión estratégica permite:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { title: 'Reducir Riesgos', desc: 'Mitigación de faltas disciplinarias.' },
              { title: 'Disminuir Nulidades', desc: 'Aseguramiento de la validez procesal.' },
              { title: 'Prevenir Uso Informal', desc: 'Control sobre la sombra tecnológica.' },
              { title: 'Modernizar con Seguridad', desc: 'Evolución bajo amparo jurídico.' }
            ].map((item, i) => (
              <div key={i} className="p-5 bg-white border border-gray-100 rounded-xl shadow-sm">
                <h4 className="font-bold text-inst-blue mb-1">{item.title}</h4>
                <p className="text-xs text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="p-8 bg-inst-gray rounded-3xl border-2 border-dashed border-gray-200 text-center">
            <p className="text-2xl font-serif text-inst-blue italic">
              "Comprender estratégicamente la IA es proteger la institución."
            </p>
          </div>
        </div>
      );

    case 'biografia':
      return (
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
            <div className="w-48 h-48 bg-inst-blue/10 rounded-3xl flex-shrink-0 flex items-center justify-center overflow-hidden border-4 border-white shadow-lg">
              <img 
                src="https://i.ibb.co/SD31YfQm/image.png" 
                alt="Franco Niebles" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-4">
              <h3 className="text-3xl font-serif font-bold text-inst-blue">Franco Niebles</h3>
              <p className="text-lg font-medium text-gray-500">CEO y Fundador de Colurs</p>
              <div className="space-y-4 text-sm leading-relaxed text-gray-600">
                <p>
                  Líder en integración tecnológica en entornos regulados. Participó en la implementación de Bitcoin como moneda de curso legal en El Salvador y en el desarrollo de Chivo Wallet, uno de los procesos de inclusión financiera digital más rápidos de la región.
                </p>
                <p>
                  Cofundador de Cobru y Bitcoin Gold. Su experiencia combina tecnología, regulación e impacto institucional con ejecución real en escenarios de alta responsabilidad pública.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {['Tecnología', 'Regulación', 'Impacto Institucional', 'Ejecución Real'].map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-inst-gray text-inst-blue text-[10px] font-bold uppercase tracking-widest rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="bg-inst-blue text-white p-8 rounded-3xl text-center">
            <p className="text-xl font-serif italic mb-2">
              "No habla desde la teoría, sino desde ejecución real."
            </p>
          </div>
        </div>
      );

    default:
      return null;
  }
}
