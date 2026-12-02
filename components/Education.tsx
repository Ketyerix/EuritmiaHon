import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import { TEACHERS } from '../constants';

const Education: React.FC = () => {
  const [lightboxPoster, setLightboxPoster] = useState<{ src: string; alt: string } | null>(null);

  const openLightbox = (src: string, alt: string) => {
    setLightboxPoster({ src, alt });
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxPoster(null);
    document.body.style.overflow = 'unset';
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lightboxPoster) {
        closeLightbox();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxPoster]);

  useEffect(() => {
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <>
      <section id="kepzesek" className="min-h-screen pt-24 pb-16 px-4 md:px-12 bg-transparent relative z-10">
        <div className="max-w-7xl mx-auto">

          {/* Page Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="font-serif text-3xl md:text-5xl text-charcoal mb-4 tracking-wide uppercase font-bold">
              Képzések és Csoportok
            </h2>
            <div className="w-24 h-1 bg-earth mx-auto rounded-full" />
          </div>

          {/* Section 1: Introductory Eurythmy Courses — two-column layout (poster left, info right) */}
          <div className="mb-16 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>

            {/* Badge */}
            <div className="flex justify-center mb-8">
              <div className="inline-block px-4 py-1 rounded-full border border-earth/40 text-xs font-sans tracking-widest uppercase text-earth bg-earth/5">
                Bevezető Kurzus
              </div>
            </div>

            <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">

              {/* LEFT: Poster (clickable to enlarge) */}
              <div className="flex justify-center lg:justify-end items-start">
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() =>
                    openLightbox(
                      '/programs/bevezeto_euritmiakurzus_2027.jpg',
                      'Bevezető Euritmiakurzusok 2027 plakát'
                    )
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openLightbox(
                        '/programs/bevezeto_euritmiakurzus_2027.jpg',
                        'Bevezető Euritmiakurzusok 2027 plakát'
                      );
                    }
                  }}
                  aria-label="Bevezető Euritmiakurzusok 2027 plakát megtekintése nagyban"
                  className="relative group rounded-2xl overflow-hidden max-w-sm w-full shadow-xl cursor-zoom-in"
                >
                  <img
                    src="/programs/bevezeto_euritmiakurzus_2027.jpg"
                    alt="Bevezető Euritmiakurzusok 2027 plakát"
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <div className="absolute bottom-3 right-3 bg-charcoal/75 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs font-sans flex items-center gap-1.5 shadow-md opacity-90 group-hover:opacity-100 group-hover:bg-earthDark transition-all">
                    <ZoomIn className="w-3.5 h-3.5" />
                    Nagyítás
                  </div>
                </div>
              </div>

              {/* RIGHT: Info */}
              <div className="flex flex-col justify-between gap-5 h-full">

                {/* Title */}
                <div>
                  <h3 className="font-serif text-3xl md:text-4xl font-bold text-charcoal leading-tight tracking-wide uppercase">
                    BEVEZETŐ
                  </h3>
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-earth leading-tight tracking-wide uppercase">
                    EURITMIAKURZUSOK
                  </h3>
                  <p className="font-serif text-lg font-semibold text-earth/70 mt-1 mb-1">2027-től</p>
                  <p className="font-sans text-charcoal/60 text-sm uppercase tracking-widest">
                    A Magyar Euritmia-Mozgásművészeti Társaság
                  </p>
                </div>

                <p className="text-sm text-charcoal/75 leading-relaxed">
                  A foglalkozások a felépítő, harmonizáló gyakorlatok mellett az egyes blokkokban más és más témát járnak körül.
                </p>

                {/* Előzetes jelentkezés */}
                <div className="bg-white/60 backdrop-blur-sm border border-stone-200 rounded-2xl p-4">
                  <p className="text-xs font-bold uppercase tracking-widest text-earth mb-1.5">Előzetes jelentkezés</p>
                  <p className="text-sm text-charcoal/70 mb-1.5 leading-relaxed">
                    A bevezető foglalkozásokon való részvétel előzetes jelentkezéshez kötött:
                  </p>
                  <a href="mailto:huneuritmia@gmail.com" className="font-bold text-earth text-base hover:text-earthDark transition-colors">
                    huneuritmia@gmail.com
                  </a>
                </div>

                {/* További információ */}
                <div className="bg-white/60 backdrop-blur-sm border border-stone-200 rounded-2xl p-4">
                  <p className="text-xs font-bold uppercase tracking-widest text-earth mb-1.5">További információ</p>
                  <p className="text-sm font-semibold text-charcoal">Gyuricza Áron</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm mt-1">
                    <a href="tel:+36501115914" className="text-charcoal/75 hover:text-earth transition-colors font-medium">
                      +36 50 111 5914
                    </a>
                    <a href="mailto:gyuriczaron@gmail.com" className="text-earth hover:text-earthDark transition-colors font-medium">
                      gyuriczaron@gmail.com
                    </a>
                  </div>
                </div>

              </div>
            </div>

            {/* Időpont, helyszín és díj — centered below the two columns, keeping earth/brown style */}
            <div className="max-w-4xl mx-auto mt-8">
              <div className="bg-earth/10 border border-earth/30 rounded-2xl p-6 text-center space-y-2">
                <p className="text-xs font-bold uppercase tracking-widest text-earth mb-3">Időpont, helyszín és díj</p>
                <p className="text-sm text-charcoal/80 leading-relaxed">
                  <span className="font-semibold text-charcoal">Időpont:</span> keddi napokon, 18.00–19.30
                </p>
                <p className="text-sm text-charcoal/80 leading-relaxed">
                  <span className="font-semibold text-charcoal">Helyszín:</span> 1065 Budapest, Nagymező u. 30. I/1.
                </p>
                <p className="text-sm text-charcoal/80 leading-relaxed">
                  <span className="font-semibold text-charcoal">Bérletek ára:</span> 24.000 Ft / blokk (4 alkalom), mely az első foglalkozáskor fizetendő.
                </p>
              </div>
            </div>

            {/* Footer text — centered below */}
            <div className="max-w-4xl mx-auto mt-6 text-center">
              <p className="italic text-charcoal/50 text-sm">Előzetes tudás nem feltétele a részvételnek.</p>
            </div>

          </div>

          {/* Divider */}
          <div className="max-w-4xl mx-auto h-px bg-charcoal/10 mb-16" />

          {/* Section 2: Teacher Training — two-column layout (poster left, info right) */}
          <div className="mb-16 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>

            {/* Badge */}
            <div className="flex justify-center mb-8">
              <div className="inline-block px-4 py-1 rounded-full border border-earth/40 text-xs font-sans tracking-widest uppercase text-earth bg-earth/5">
                Induló Képzés
              </div>
            </div>

            <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">

              {/* LEFT: Poster */}
              <div className="flex justify-center lg:justify-end items-start">
                <div className="rounded-2xl overflow-hidden max-w-sm w-full shadow-xl">
                  <img
                    src="/programs/1000006386.jpg"
                    alt="Euritmia Művésztanári Képzés 2026 plakát"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>

              {/* RIGHT: Info */}
              <div className="flex flex-col justify-between gap-5 h-full">

                {/* Title */}
                <div>
                  <h3 className="font-serif text-3xl md:text-4xl font-bold text-charcoal leading-tight tracking-wide uppercase">
                    EURITMIA
                  </h3>
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-earth leading-tight tracking-wide uppercase">
                    MŰVÉSZTANÁRI KÉPZÉS
                  </h3>
                  <p className="font-serif text-lg font-semibold text-earth/70 mt-1 mb-1">2026. ősz</p>
                  <p className="font-sans text-charcoal/60 text-sm uppercase tracking-widest">
                    A Magyar Euritmia-Mozgásművészeti Társaság
                  </p>
                </div>

                {/* Felvételi — upper box, earth/brown style */}
                <div className="bg-earth/10 border border-earth/30 rounded-2xl p-4">
                  <p className="text-xs font-bold uppercase tracking-widest text-earth mb-2">Felvételi</p>
                  <p className="text-sm text-charcoal/70 leading-relaxed">
                    A felvételi beszélgetésre és gyakorlati napra előre egyeztetett időpontban kerül majd sor.
                  </p>
                </div>

                {/* Jelentkezés — lower box */}
                <div className="bg-white/60 backdrop-blur-sm border border-stone-200 rounded-2xl p-4">
                  <p className="text-xs font-bold uppercase tracking-widest text-earth mb-2">Jelentkezés</p>
                  <p className="text-sm text-charcoal/70 mb-2 leading-relaxed">fényképes önéletrajzzal és motivációs levéllel</p>
                  <a href="mailto:huneuritmia@gmail.com" className="font-bold text-earth text-base hover:text-earthDark transition-colors">
                    huneuritmia@gmail.com
                  </a>
                </div>

              </div>
            </div>

            {/* Footer text — centered below the two columns */}
            <div className="max-w-4xl mx-auto mt-6 text-center">
              <p className="italic text-charcoal/50 text-sm">Minden érdeklődő jelentkezését várjuk!</p>
            </div>

          </div>

          {/* Section 3: Teachers (Grid) */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center justify-center gap-4 mb-12">
              <div className="h-[1px] bg-charcoal/10 w-12 md:w-24" />
              <h3 className="text-center font-serif text-2xl text-charcoal uppercase tracking-widest font-bold">
                Tanáraink
              </h3>
              <div className="h-[1px] bg-charcoal/10 w-12 md:w-24" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {TEACHERS.map((teacher, idx) => (
                <div
                  key={idx}
                  className="bg-white/40 backdrop-blur-sm border border-stone-100 rounded-xl p-6 text-center transition-all duration-300 hover:shadow-soft hover:-translate-y-1 group"
                >
                  <div className="w-16 h-16 bg-earth/10 rounded-full mx-auto mb-4 flex items-center justify-center text-earth group-hover:bg-earth group-hover:text-white transition-colors duration-300">
                    <span className="font-serif text-2xl font-bold">{teacher.name.charAt(0)}</span>
                  </div>
                  <h4 className="font-serif text-lg font-bold text-charcoal mb-1 group-hover:text-earthDark transition-colors">
                    {teacher.name}
                  </h4>
                  <p className="font-sans text-charcoal/60 text-xs uppercase tracking-wide">
                    {teacher.degree}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Poster Lightbox Overlay */}
      {createPortal(
        <AnimatePresence>
          {lightboxPoster && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
              onClick={closeLightbox}
            >
              <button
                className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors p-2 z-[10000]"
                onClick={closeLightbox}
                aria-label="Bezárás"
              >
                <X size={36} />
              </button>

              <motion.img
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                src={lightboxPoster.src}
                alt={lightboxPoster.alt}
                className="max-h-[90vh] max-w-[92vw] object-contain rounded-xl shadow-2xl relative z-[9999]"
                onClick={(e) => e.stopPropagation()}
              />
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
};

export default Education;
