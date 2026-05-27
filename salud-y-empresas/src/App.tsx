/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ChevronRight,
  Clock,
  Shield,
  Wifi,
  MapPin,
  Phone,
  Mail,
  CheckCircle2,
  MessageCircle,
  Globe,
  Building2,
  Stethoscope,
  Users,
  ChevronLeft,
} from 'lucide-react';
import { cn } from './lib/utils';
import { IMAGES, COMMUNITY, PRICING, OFFICE, ESTANCIA, CONSULTORIO } from './constants';

const NavItem = ({ href, children, onClick }: { href: string; children: React.ReactNode; onClick?: () => void }) => (
  <a
    href={href}
    onClick={onClick}
    className="text-navy/80 hover:text-clinical font-medium transition-colors duration-200"
  >
    {children}
  </a>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen bg-white selection:bg-clinical/30">
      {/* Header */}
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
          scrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-white flex items-center justify-center rounded-lg">
              <img src={IMAGES.logo} alt="Office" className="logo" referrerPolicy="no-referrer" />

            </div>
            <span className="text-xl font-bold text-navy tracking-tight">Salud y Empresas</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <NavItem href="#inicio">Inicio</NavItem>
            <NavItem href="#salas">Salas de Juntas</NavItem>
            <NavItem href="#oficinas">Oficinas</NavItem>
            <NavItem href="#servicios">Servicios</NavItem>
            <NavItem href="#ubicacion">Ubicación</NavItem>
            <NavItem href="#contacto">Contáctanos</NavItem>
          </nav>

          <button
            className="md:hidden text-navy"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-40 bg-white flex flex-col items-center justify-center gap-8 text-2xl"
          >
            <NavItem href="#inicio" onClick={() => setIsMenuOpen(false)}>Inicio</NavItem>
            <NavItem href="#salas" onClick={() => setIsMenuOpen(false)}>Salas de Juntas</NavItem>
            <NavItem href="#oficinas" onClick={() => setIsMenuOpen(false)}>Oficinas</NavItem>
            <NavItem href="#servicios" onClick={() => setIsMenuOpen(false)}>Servicios</NavItem>
            <NavItem href="#ubicacion" onClick={() => setIsMenuOpen(false)}>Ubicación</NavItem>
            <NavItem href="#contacto" onClick={() => setIsMenuOpen(false)}>Contáctanos</NavItem>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGES.hallway}
            alt="Salud y Empresas Offices"
            className="w-full h-full object-cover scale-105 animate-slow-zoom"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-navy/40 backdrop-blur-[2px]" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight"
          >
            Salud y Empresas: <br />
            <span className="text-clinical/90">Todo en un mismo lugar</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-white/90 mb-10 font-light"
          >
            Encuentra a tu dentista, psicólogo, contador y más. <br className="hidden md:block" />
            Todo lo que necesitas, en un mismo espacio profesional en Azcapotzalco.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <a
              href="#oficinas"
              className="inline-flex items-center gap-2 bg-clinical hover:bg-clinical/90 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all hover:scale-105 shadow-lg shadow-clinical/20"
            >
              Ver Disponibilidad
              <ChevronRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>
      {/* Photo Carousel Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-12">
          <motion.div {...fadeIn} className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Nuestras Instalaciones</h2>
          </motion.div>
        </div>

        <div className="relative">
          <div className="flex gap-6 animate-scroll hover:pause-scroll px-6">
            {[...Object.values(ESTANCIA), ...Object.values(ESTANCIA)].map((img, i) => (
              <div key={i} className="min-w-[300px] md:min-w-[450px] h-[300px] rounded-3xl overflow-hidden shadow-lg border border-slate-100">
                <img
                  src={img}
                  alt={`Gallery ${i}`}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dental Office Carousel Section */}
      <section className="py-24 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-12">
          <motion.div {...fadeIn} className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Nuestro Consultorio Dental</h2>
            <p className="text-slate-600">Equipamiento moderno y ambiente profesional para tu salud bucal.</p>
          </motion.div>
        </div>

        <div className="relative">
          <div className="flex gap-6 animate-scroll hover:pause-scroll px-6">
            {[...Object.values(CONSULTORIO), ...Object.values(CONSULTORIO)].map((img, i) => (
              <div key={i} className="min-w-[300px] md:min-w-[450px] h-[300px] rounded-3xl overflow-hidden shadow-lg border border-slate-100">
                <img
                  src={img}
                  alt={`Consultorio ${i}`}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeIn} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Profesionalismo, Conectividad y Confianza</h2>
            <div className="w-20 h-1.5 bg-clinical mx-auto rounded-full" />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: Shield, title: "Confianza", text: "Espacios seguros y profesionales con el respaldo de años de experiencia." },
              { icon: Wifi, title: "Conectividad", text: "Internet de alta velocidad y servicios digitales para tu productividad." },
              { icon: Users, title: "Comunidad", text: "Forma parte de una red integral de profesionales de la salud y negocios." }
            ].map((item, i) => (
              <motion.div
                key={i}
                {...fadeIn}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 bg-clinical/10 rounded-xl flex items-center justify-center mb-6">
                  <item.icon className="text-clinical w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-navy mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Multidisciplinary Specialties Grid */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeIn} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-navy mb-6">Un Espacio, Infinitas Soluciones</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Diseñamos un ecosistema donde profesionales de distintas áreas colaboran para ofrecerte una experiencia integral.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Stethoscope, label: "Salud Dental", desc: "Cirugía y estética" },
              { icon: Users, label: "Psicología", desc: "Terapia y apoyo" },
              { icon: Building2, label: "Negocios", desc: "Asesoría contable" },
              { icon: Shield, label: "Bienestar", desc: "Masajes y relax" }
            ].map((spec, i) => (
              <motion.div
                key={i}
                {...fadeIn}
                transition={{ delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-clinical group-hover:scale-110 transition-all duration-300">
                  <spec.icon className="w-10 h-10 text-clinical group-hover:text-white transition-colors" />
                </div>
                <h4 className="text-xl font-bold text-navy mb-2">{spec.label}</h4>
                <p className="text-slate-500">{spec.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Experience / Synergy */}
      <section className="py-24 px-6 bg-clinical text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-navy/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeIn}>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                Optimiza tu tiempo, <br />
                cuida tu bienestar.
              </h2>
              <p className="text-xl text-white/80 mb-10 leading-relaxed">
                Imagina poder asistir a tu consulta dental, tener una asesoría con tu contador y terminar el día con un masaje relajante, todo sin salir de nuestro edificio.
              </p>
              <div className="space-y-6">
                {[
                  "Ahorro de traslados en la ciudad",
                  "Atención multidisciplinaria coordinada",
                  "Ambiente profesional y seguro",
                  "Comunidad de expertos a tu alcance"
                ].map((text, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-lg font-medium">{text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              {...fadeIn}
              className="relative"
            >
              <div className="aspect-square rounded-full border-2 border-white/20 p-8 animate-spin-slow">
                <div className="w-full h-full rounded-full border-2 border-white/40 border-dashed" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl font-bold mb-2">100%</div>
                  <div className="text-xl text-white/70 uppercase tracking-widest">Integral</div>
                </div>
              </div>
              {/* Floating Icons */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 bg-white p-4 rounded-2xl shadow-xl text-clinical">
                <Stethoscope className="w-8 h-8" />
              </div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-4 bg-white p-4 rounded-2xl shadow-xl text-navy">
                <Building2 className="w-8 h-8" />
              </div>
              <div className="absolute left-0 top-1/2 -translate-x-4 -translate-y-1/2 bg-white p-4 rounded-2xl shadow-xl text-clinical">
                <Users className="w-8 h-8" />
              </div>
              <div className="absolute right-0 top-1/2 translate-x-4 -translate-y-1/2 bg-white p-4 rounded-2xl shadow-xl text-navy">
                <Shield className="w-8 h-8" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services / Rentals */}
      <section id="servicios" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeIn}>
              <h2 className="text-4xl font-bold text-navy mb-6">Espacios Diseñados para tu Éxito</h2>
              <p className="text-lg text-slate-600 mb-8">
                Ofrecemos soluciones flexibles que se adaptan a tus necesidades, ya sea una consulta médica rápida o una reunión corporativa importante.
              </p>

              <div className="space-y-6">
                <div id="salas" className="flex gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="shrink-0 w-12 h-12 bg-navy rounded-lg flex items-center justify-center">
                    <Building2 className="text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-navy mb-1">Salas de Juntas</h4>
                    <p className="text-slate-600">Renta por hora. Ideal para reuniones, presentaciones y capacitaciones con todo el equipo necesario.</p>
                  </div>
                </div>

                <div id="oficinas" className="flex gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="shrink-0 w-12 h-12 bg-clinical rounded-lg flex items-center justify-center">
                    <Stethoscope className="text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-navy mb-1">Oficinas por Hora</h4>
                    <p className="text-slate-600">Dos oficinas disponibles. Perfectas para consultas rápidas, teletrabajo o atención personalizada.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              {...fadeIn}
              className="grid grid-cols-2 gap-4"
            >
              <img src={OFFICE.ofice1} alt="Office" className="rounded-2xl shadow-lg h-64 w-full object-cover" referrerPolicy="no-referrer" />
              <img src={OFFICE.ofice2} alt="Waiting Area" className="rounded-2xl shadow-lg h-64 w-full object-cover mt-8" referrerPolicy="no-referrer" />
              <img src={OFFICE.ofice3} alt="Dental Office" className="rounded-2xl shadow-lg h-64 w-full object-cover -mt-8" referrerPolicy="no-referrer" />
              <img src={OFFICE.ofice4} alt="Reception" className="rounded-2xl shadow-lg h-64 w-full object-cover" referrerPolicy="no-referrer" />
            </motion.div>
          </div>
        </div>
      </section>


      {/* Pricing */}
      <section className="py-24 px-6 bg-navy text-white">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeIn} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Planes y Precios Transparentes</h2>
            <p className="text-white/70">Todo lo que necesitas para operar hoy mismo, sin complicaciones.</p>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            {PRICING.map((plan, i) => (
              <motion.div
                key={i}
                {...fadeIn}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden hover:bg-white/10 transition-all group grid md:grid-cols-2"
              >
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <h3 className="text-3xl font-bold mb-4">{plan.name}</h3>
                  <p className="text-white/70 mb-6 text-lg">{plan.description}</p>
                  <div className="flex items-baseline gap-2 mb-8">
                    <span className="text-5xl font-bold text-clinical">{plan.price}</span>
                    <span className="text-white/60 text-xl">{plan.period}</span>
                  </div>
                  <ul className="space-y-4 mb-10">
                    {plan.features.map((feature, j) => (
                      <li key={j} className="flex items-center gap-3 text-white/90 text-lg">
                        <CheckCircle2 className="w-6 h-6 text-clinical shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="https://wa.me/525647850325"
                    className="inline-flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-clinical text-white font-bold hover:bg-clinical/90 transition-all text-lg shadow-lg shadow-clinical/20"
                  >
                    <MessageCircle className="w-6 h-6" />
                    Reservar por WhatsApp
                  </a>
                </div>
                <div className="grid grid-cols-2 gap-2 p-4 bg-white/5">
                  {plan.images?.map((img, idx) => (
                    <div key={idx} className={cn("rounded-2xl overflow-hidden h-48", idx === 0 && "col-span-2 h-64")}>
                      <img src={img} alt={`${plan.name} ${idx}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Community */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeIn} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Sinergia Profesional</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Conoce a los expertos que dan vida a nuestro ecosistema. Una red de profesionales comprometidos con tu salud, bienestar y éxito empresarial.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {COMMUNITY.map((biz, i) => (
              <motion.div
                key={i}
                {...fadeIn}
                transition={{ delay: i * 0.1 }}
                className="group bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center"
              >
                <div className="w-40 h-40 mb-10 relative shrink-0">
                  {/* Subtle pulsing glow */}
                  <div className="absolute inset-0 rounded-full bg-clinical/20 animate-pulse blur-md"></div>
                  
                  {/* Rotating dashed ring */}
                  <div className="absolute -inset-3 rounded-full border-2 border-dashed border-clinical/50 animate-[spin_8s_linear_infinite] group-hover:border-clinical transition-colors duration-300"></div>
                  
                  {/* Expanding ring on hover */}
                  <div className="absolute -inset-1 rounded-full border-2 border-clinical/30 scale-100 group-hover:scale-110 group-hover:opacity-0 transition-all duration-700"></div>
                  
                  <img
                    src={biz.image}
                    alt={biz.name}
                    className="w-full h-full object-cover rounded-full border-[6px] border-white shadow-xl relative z-10 transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <h4 className="text-2xl font-bold text-navy mb-1 group-hover:text-clinical transition-colors">{biz.name}</h4>
                <p className="text-clinical/80 text-sm font-semibold mb-4 italic">{(biz as any).nameEn}</p>
                <p className="text-slate-600 mb-8 line-clamp-3 leading-relaxed flex-grow">{biz.description}</p>
                
                <div className="flex flex-col gap-3 w-full mt-auto">
                  <a
                    href={biz.link}
                    className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-navy text-white font-bold hover:bg-navy/90 transition-all shadow-lg shadow-navy/10"
                  >
                    <Globe className="w-5 h-5" />
                    Visitar sitio web
                  </a>
                  <a
                    href={`https://wa.me/52${biz.whatsapp?.replace(/\s/g, '')}`}
                    className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-clinical/10 text-clinical font-bold hover:bg-clinical hover:text-white transition-all"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Contactar WhatsApp
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section id="ubicacion" className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeIn}>
              <h2 className="text-4xl font-bold text-navy mb-6">Visítanos</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <MapPin className="text-clinical shrink-0" />
                  <div>
                    <p className="font-bold text-navy">Dirección</p>
                    <p className="text-slate-600">Av. 22 de Febrero #345-C, Col. Los Reyes, Alcaldía Azcapotzalco, C.P. 02010, CDMX.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Phone className="text-clinical shrink-0" />
                  <div>
                    <p className="font-bold text-navy">Teléfono</p>
                    <p className="text-slate-600">56 4785 0325</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Clock className="text-clinical shrink-0" />
                  <div>
                    <p className="font-bold text-navy">Horario</p>
                    <p className="text-slate-600">Lunes a Viernes: 9:00 AM - 8:00 PM<br />Sábados: 9:00 AM - 2:00 PM</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div {...fadeIn} className="h-[400px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3761.644781442144!2d-99.1868!3d19.4835!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1f8f7f2f2f2f3%3A0x2f2f2f2f2f2f2f2f!2sAv.%2022%20de%20Febrero%20345%2C%20Azcapotzalco%2C%2002010%20Ciudad%20de%20M%C3%A9xico%2C%20CDMX!5e0!3m2!1sen!2smx!4v1620000000000!5m2!1sen!2smx"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Google Maps Location"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contacto" className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div {...fadeIn} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">¿Tienes dudas?</h2>
            <p className="text-slate-600">Déjanos tus datos y nos pondremos en contacto contigo a la brevedad.</p>
          </motion.div>

          <motion.form
            {...fadeIn}
            className="space-y-6 bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-100"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-navy ml-1">Nombre Completo</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-clinical focus:ring-2 focus:ring-clinical/20 outline-none transition-all" placeholder="Juan Pérez" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-navy ml-1">Correo Electrónico</label>
                <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-clinical focus:ring-2 focus:ring-clinical/20 outline-none transition-all" placeholder="juan@ejemplo.com" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-navy ml-1">Asunto</label>
              <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-clinical focus:ring-2 focus:ring-clinical/20 outline-none transition-all bg-white">
                <option>Renta de Sala de Juntas</option>
                <option>Renta de Oficina</option>
                <option>Informes Generales</option>
                <option>Otro</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-navy ml-1">Mensaje</label>
              <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-clinical focus:ring-2 focus:ring-clinical/20 outline-none transition-all" placeholder="Cuéntanos cómo podemos ayudarte..." />
            </div>
            <button className="w-full py-4 bg-navy text-white font-bold rounded-xl hover:bg-clinical transition-all shadow-lg shadow-navy/10">
              Enviar Mensaje
            </button>
          </motion.form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 py-16 px-6 border-t border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <Building2 className="text-navy w-8 h-8" />
                <span className="text-2xl font-bold text-navy tracking-tight">Salud y Empresas</span>
              </div>
              <p className="text-slate-600 max-w-sm mb-6">
                Todo en un mismo lugar. Espacios profesionales diseñados para elevar tu práctica médica o empresarial.
              </p>
              <div className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-slate-200 w-fit">
                <img src={IMAGES.unamLogo} alt="UNAM Logo" className="h-12 w-auto" referrerPolicy="no-referrer" />
                <div>
                  <p className="text-xs font-bold text-navy uppercase tracking-wider">Confianza UNAM</p>
                  <p className="text-[10px] text-slate-500">Con el respaldo y confianza de un egresado UNAM</p>
                </div>
              </div>
            </div>

            <div>
              <h5 className="font-bold text-navy mb-6">Navegación</h5>
              <ul className="space-y-4 text-slate-600">
                <li><a href="#inicio" className="hover:text-clinical">Inicio</a></li>
                <li><a href="#salas" className="hover:text-clinical">Salas de Juntas</a></li>
                <li><a href="#oficinas" className="hover:text-clinical">Oficinas</a></li>
                <li><a href="#servicios" className="hover:text-clinical">Servicios</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold text-navy mb-6">Contacto</h5>
              <ul className="space-y-4 text-slate-600">
                <li className="flex items-center gap-2"><Phone className="w-4 h-4" /> 56 4785 0325</li>
                <li className="flex items-center gap-2"><Mail className="w-4 h-4" /> contacto@saludyempresas.mx</li>
                <li className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-1" /> Av. 22 de Febrero #345-C, CDMX</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
            <p>© {new Date().getFullYear()} Salud y Empresas. Todos los derechos reservados.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-navy">Aviso de Privacidad</a>
              <a href="#" className="hover:text-navy">Términos y Condiciones</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
