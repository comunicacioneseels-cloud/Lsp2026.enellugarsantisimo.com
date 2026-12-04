import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  ArrowRight,
  ArrowUpRight,
  Heart,
  X,
  Images,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ImageLightbox } from '../components/ImageLightbox';
import { setGoogleLanguage } from '../utils/translate';
import regeneratedBoyPrayerImg from '../assets/images/regenerated_image_1794116230391.jpg';
import regeneratedBiblicalTeachingImg from '../assets/images/regenerated_image_1794601753122.jpg';

type PillarType = 'educacion' | 'familia' | 'bienestar' | 'fe';

interface SlideImage {
  src: string;
  alt: string;
  title: string;
  caption: string;
}

export const IniciativaSocialPage: React.FC = () => {
  const { navigateToPage, language } = useApp();

  // Active pillar selection for the 4 button bars
  const [activePillar, setActivePillar] = useState<PillarType>('educacion');

  // Pop-up modal state for pillar photo gallery
  const [isPillarModalOpen, setIsPillarModalOpen] = useState(false);

  // Slider state
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  // Lightbox modal state (supports either single static photo or navigating active pillar slides)
  const [lightboxData, setLightboxData] = useState<{
    isOpen: boolean;
    src: string;
    alt: string;
    caption: string;
    slideIndex: number | null;
  }>({
    isOpen: false,
    src: '',
    alt: '',
    caption: '',
    slideIndex: null,
  });

  const openLightbox = (src: string, alt: string, caption: string) => {
    setLightboxData({
      isOpen: true,
      src,
      alt,
      caption,
      slideIndex: null,
    });
  };

  const closeLightbox = () => {
    setLightboxData((prev) => ({ ...prev, isOpen: false, slideIndex: null }));
  };

  // 1. EJE EDUCACIÓN (4 IMÁGENES EXACTAS DE LA MAQUETA Y REGISTRO)
  const educacionSlides: SlideImage[] = [
    {
      src: '/assets/aistudio/IMG_6076.JPG',
      alt: 'Estudiantes de Bocachica felices en su jornada de estudio con señal de paz (IMG_6076)',
      title: 'Motivación y Alegría Escolar',
      caption: 'Estudiantes sonrientes compartiendo una jornada alegre de aprendizaje y superación escolar en Bocachica.',
    },
    {
      src: '/assets/aistudio/20210223_144925.jpg',
      alt: 'Grupo de niños en mesa de estudio con tutores y pizarra de nivelación escolar (20210223_144925)',
      title: 'Acompañamiento Pedagógico en Grupo',
      caption: 'Clase grupal de refuerzo académico guiada por tutores con guías pedagógicas y pizarra de nivelación al aire libre.',
    },
    {
      src: '/assets/aistudio/WhatsApp_Image_2026-01-14_at_10.25.30_AM_3.jpeg',
      alt: 'Niños sentados en círculo sobre el piso realizando planas y dibujos con lápices de colores',
      title: 'Círculo de Tareas y Cuadernos',
      caption: 'Niños y niñas de Bocachica realizando planas, caligrafía y dibujos en sus cuadernos durante la jornada de refuerzo escolar.',
    },
    {
      src: '/assets/aistudio/20210223_145004.jpg',
      alt: 'Estudiantes en pupitres de estudio recibiendo asesoría académica personalizada con vista a la bahía (20210223_145004)',
      title: 'Jornada de Aprendizaje y Estudio',
      caption: 'Tutorías y asesoría académica en pupitres escolares para cerrar brechas de aprendizaje y fortalecer hábitos de estudio.',
    },
  ];

  // 2. EJE FAMILIA (4 IMÁGENES REALES VERIFICADAS EN DISCO: IMG_0111, IMG_0121, IMG_1303, familia1_96cb63c3)
  const familiaSlides: SlideImage[] = [
    {
      src: '/assets/aistudio/padrino_children_hope.jpg',
      alt: 'Hermanos en el umbral de su hogar sobre piso de cerámica en Bocachica (IMG_0111)',
      title: 'Hermanos y Hogar Seguro',
      caption: 'Espacios afectivos y seguros donde los niños y niñas de Bocachica crecen protegidos en el seno y calor de su familia.',
    },
    {
      src: '/assets/aistudio/regenerated_image_1794131952643.jpg',
      alt: 'Madre comunitaria con sus hijos en el hogar recibiendo bolsa de mercado y apoyo alimentario (IMG_0121)',
      title: 'Madre con Hijos y Seguridad Alimentaria',
      caption: 'Acompañamiento a madres cabeza de hogar con paquetes de nutrición, provisión básica y fortalecimiento de los lazos familiares en Bocachica.',
    },
    {
      src: '/assets/aistudio/regenerated_image_1794131942857.jpg',
      alt: 'Madres y jóvenes de Bocachica en taller comunitario de repostería con bandejas de galletas horneadas (IMG_1303)',
      title: 'Taller Comunitario de Repostería y Emprendimiento',
      caption: 'Capacitación productiva y gastronómica para mujeres y familias, impulsando el sustento digno y el desarrollo económico local.',
    },
    {
      src: '/assets/aistudio/familia1_96cb63c3.jpg',
      alt: 'Familia de Bocachica reunida frente a su vivienda de madera blanca (familia1)',
      title: 'Familia Unida en Bocachica',
      caption: 'Restauración de vínculos familiares, apoyo psicosocial y acompañamiento integral para que cada hogar prospere con dignidad y amor.',
    },
  ];

  // 3. EJE BIENESTAR (4 IMÁGENES DE LOS NIÑOS EN ACTIVIDADES RECREATIVAS Y DEPORTIVAS: IMG_0193, IMG_0194, IMG_0192, IMG_0197)
  const bienestarSlides: SlideImage[] = [
    {
      src: '/assets/aistudio/IMG_0193_8a3f56aa.JPG',
      alt: 'Niños de Bocachica saltando con los brazos en alto en la terraza al aire libre frente al mar (IMG_0193)',
      title: 'Saltos de Alegría y Recreación al Aire Libre',
      caption: 'Jornadas recreativas donde los niños saltan, bailan y expresan plenamente su alegría y energía en un espacio seguro con vista a la bahía.',
    },
    {
      src: '/assets/aistudio/IMG_0194_99e4e3a7.JPG',
      alt: 'Niños participando en taller de danza y expresión rítmica guiado en la terraza comunitaria (IMG_0194)',
      title: 'Danza, Ritmo y Expresión Corporal',
      caption: 'Actividades de danza, coordinación motriz y dinámicas musicales que fomentan la disciplina, la autoestima y la diversión saludable.',
    },
    {
      src: '/assets/aistudio/IMG_0192_-_copia_289a356b.JPG',
      alt: 'Grupo de niños de Bocachica cantando y bailando juntos con gran entusiasmo y sonrisas (IMG_0192)',
      title: 'Canto, Risa y Compañerismo',
      caption: 'Encuentros grupales que fortalecen la amistad, el canto, la expresión de emociones positivas y la integración comunitaria.',
    },
    {
      src: '/assets/aistudio/IMG_0197_b78360da.JPG',
      alt: 'Niños y monitores levantando las manos hacia el cielo en celebración y ejercicio activo (IMG_0197)',
      title: 'Celebración, Vida Activa y Salud Física',
      caption: 'Ejercicios de estiramiento, movimiento y celebración colectiva que promueven hábitos saludables y el bienestar integral de la niñez.',
    },
  ];

  // 4. EJE FE (4 IMÁGENES REALES VERIFICADAS)
  const feSlides: SlideImage[] = [
    {
      src: regeneratedBoyPrayerImg,
      alt: 'Niño con los ojos cerrados en profunda devoción, reverencia y oración sincera a Dios (IMG_0220 (1))',
      title: 'Fe Sincera y Oración Personal',
      caption: 'Inculcando principios y valores cristianos donde cada niño aprende a orar con intimidad, fe sincera y devoción a Dios.',
    },
    {
      src: '/assets/aistudio/IMG_0211_383c754b.JPG',
      alt: 'Niña con las manos sobre su corazón y ojos cerrados en reverente oración a Dios junto a otros niños (IMG_0211)',
      title: 'Manos al Corazón y Devoción Infantil',
      caption: 'Corazones infantiles rindiendo gratitud y plegarias a Dios, aprendiendo a orar con amor, reverencia y confianza.',
    },
    {
      src: regeneratedBiblicalTeachingImg,
      alt: 'Pastor y congregación reunidos frente a la Palabra de Dios y el púlpito con velas en Bocachica',
      title: 'Enseñanza de la Palabra y Comunidad de Fe',
      caption: 'Familias, jóvenes y niños congregados para escuchar la Palabra de Dios, fortaleciendo la esperanza y los valores espirituales.',
    },
    {
      src: '/assets/aistudio/IMG_0209__1__-_copia_9212ff54.JPG',
      alt: 'Grupo de niños sentados en el piso en círculo de oración y reflexión espiritual (IMG_0209)',
      title: 'Círculo de Oración y Comunión Infantil',
      caption: 'Encuentros de reflexión y comunión donde los niños se reúnen en el suelo a orar juntos, cultivando la fraternidad y la paz.',
    },
  ];

  // Selector de diapositivas según el pilar activo
  const getActiveSlides = (): SlideImage[] => {
    switch (activePillar) {
      case 'educacion':
        return educacionSlides;
      case 'familia':
        return familiaSlides;
      case 'bienestar':
        return bienestarSlides;
      case 'fe':
        return feSlides;
    }
  };

  const slides = getActiveSlides();
  const currentSlide = slides[currentSlideIndex] || slides[0];

  const pillarMeta: Record<
    PillarType,
    {
      number: number;
      label: string;
      focusTitle: string;
      color: string;
      headerBg: string;
      icon: string;
      summary: string;
      badge: string;
    }
  > = {
    educacion: {
      number: 1,
      label: 'EDUCACIÓN',
      focusTitle: 'Enfoque Educativo y Refuerzo Escolar',
      color: '#00D014',
      headerBg: 'linear-gradient(135deg, #009B10 0%, #00C414 100%)',
      icon: '/assets/icons/icono_barra_educacion.svg',
      summary:
        'Refuerzo escolar semanal, tutorías de lectura, matemáticas y materiales pedagógicos continuos en Bocachica.',
      badge: `${educacionSlides.length} Fotos de Educación`,
    },
    familia: {
      number: 2,
      label: 'FAMILIA',
      focusTitle: 'Enfoque Familiar y Protección del Hogar',
      color: '#7000FF',
      headerBg: 'linear-gradient(135deg, #5600C7 0%, #7000FF 100%)',
      icon: '/assets/icons/icono_barra_familia.svg',
      summary:
        'Hermanos protegidos en el hogar, madres recibiendo mercado familiar, padres presentes a la mesa y talleres comunitarios.',
      badge: `${familiaSlides.length} Fotos de Familias`,
    },
    bienestar: {
      number: 3,
      label: 'BIENESTAR',
      focusTitle: 'Enfoque de Bienestar y Recreación',
      color: '#FF5A00',
      headerBg: 'linear-gradient(135deg, #D94B00 0%, #FF5A00 100%)',
      icon: '/assets/icons/icono_barra_bienestar.svg',
      summary:
        'Niños saltando y bailando con brazos en alto, dinámicas recreativas y espacios seguros de alegría y salud física.',
      badge: `${bienestarSlides.length} Fotos de Niños Saltando`,
    },
    fe: {
      number: 4,
      label: 'FE',
      focusTitle: 'Enfoque Espiritual y Valores de Fe',
      color: '#241F3C',
      headerBg: 'linear-gradient(135deg, #1B1730 0%, #2B244A 100%)',
      icon: '/assets/icons/icono_barra_fe.svg',
      summary:
        'Niños en oración comunitaria, devoción sincera con manitas juntas, alabanza con música e instrucción en la Palabra.',
      badge: `${feSlides.length} Fotos de Niños Orando`,
    },
  };

  const activeMeta = pillarMeta[activePillar];

  const handlePillarChange = (pillar: PillarType, openPopup = true) => {
    setActivePillar(pillar);
    setCurrentSlideIndex(0);
    if (openPopup) {
      setIsPillarModalOpen(true);
    }
  };

  const openGalleryLightbox = (index: number) => {
    const slide = slides[index] || slides[0];
    setCurrentSlideIndex(index);
    setLightboxData({
      isOpen: true,
      src: slide.src,
      alt: slide.alt,
      caption: `${slide.title} — ${slide.caption}`,
      slideIndex: index,
    });
  };

  const handleLightboxPrev = () => {
    if (lightboxData.slideIndex === null) return;
    const prevIdx = (lightboxData.slideIndex - 1 + slides.length) % slides.length;
    openGalleryLightbox(prevIdx);
  };

  const handleLightboxNext = () => {
    if (lightboxData.slideIndex === null) return;
    const nextIdx = (lightboxData.slideIndex + 1) % slides.length;
    openGalleryLightbox(nextIdx);
  };

  const nextSlide = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    if (!isPillarModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !lightboxData.isOpen) {
        setIsPillarModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPillarModalOpen, lightboxData.isOpen]);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setGoogleLanguage(language);
    });
    return () => cancelAnimationFrame(id);
  }, [isPillarModalOpen, activePillar, currentSlideIndex, lightboxData.isOpen, language]);

  return (
    <div className="bg-[#181528] text-white min-h-screen">
      
      {/* Lightbox para ampliar cualquier foto a pantalla completa */}
      <ImageLightbox
        isOpen={lightboxData.isOpen}
        onClose={closeLightbox}
        imageSrc={lightboxData.src}
        imageAlt={lightboxData.alt}
        caption={lightboxData.caption}
        onPrev={lightboxData.slideIndex !== null ? handleLightboxPrev : undefined}
        onNext={lightboxData.slideIndex !== null ? handleLightboxNext : undefined}
        counterText={
          lightboxData.slideIndex !== null
            ? `${lightboxData.slideIndex + 1} / ${slides.length}`
            : undefined
        }
      />

      {/* Pop-up modal interactivo para los 4 ejes (Educación, Familia, Bienestar, Fe) */}
      {isPillarModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setIsPillarModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="pillar-modal-title"
        >
          <div
            className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-stone-200 text-[#1E1B2E] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header con el color del eje y máxima visibilidad del enfoque */}
            <div
              className="p-6 sm:p-8 text-white relative rounded-t-3xl transition-colors"
              style={{ background: activeMeta.headerBg }}
            >
              <button
                type="button"
                onClick={() => setIsPillarModalOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full bg-black/30 hover:bg-black/50 text-white transition-colors cursor-pointer focus:outline-none"
                aria-label="Cerrar ventana"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-wrap items-center gap-2.5 mb-2.5 pr-10">
                <img
                  src={activeMeta.icon}
                  alt={activeMeta.label}
                  className="w-9 h-9 shrink-0 drop-shadow-md"
                />
                <span className="px-3 py-1 rounded-full bg-black/25 border border-white/25 text-[11px] uppercase tracking-widest font-extrabold text-white">
                  ENFOQUE {activeMeta.number} DE 4 · EJE DE ACCIÓN
                </span>
              </div>

              <h3
                id="pillar-modal-title"
                className="font-sans text-3xl sm:text-5xl font-black mt-1 text-white tracking-tight drop-shadow-sm"
              >
                {activeMeta.label}
              </h3>

              <p className="mt-1 text-sm sm:text-base font-bold text-white/95">
                {activeMeta.focusTitle}
              </p>

              <p className="mt-1.5 text-xs sm:text-sm text-white/90 leading-relaxed max-w-xl font-medium">
                {activeMeta.summary}
              </p>

              {/* Pestañas rápidas para visibilizar y cambiar entre los 4 enfoques */}
              <div className="mt-4 pt-3.5 border-t border-white/20 flex flex-wrap gap-2">
                {(['educacion', 'familia', 'bienestar', 'fe'] as PillarType[]).map((key) => {
                  const meta = pillarMeta[key];
                  const isCurrent = activePillar === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setActivePillar(key);
                        setCurrentSlideIndex(0);
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-white text-[#181528] shadow-md scale-[1.03]'
                          : 'bg-black/25 text-white/90 hover:bg-black/40 border border-white/20'
                      }`}
                    >
                      {meta.number}. {meta.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Cuerpo del Pop-up con las 4 fotografías */}
            <div className="p-6 sm:p-8 space-y-5 flex-1">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Images className="w-4 h-4" style={{ color: activeMeta.color }} />
                  <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-stone-800">
                    Galería de Evidencias ({slides.length} Fotografías)
                  </h4>
                </div>
                <span className="text-xs font-mono font-semibold text-stone-500">
                  {currentSlideIndex + 1} de {slides.length}
                </span>
              </div>

              {/* Fotografía Principal (clic para ver foto ampliada) */}
              <div
                onClick={() => openGalleryLightbox(currentSlideIndex)}
                className="relative rounded-2xl overflow-hidden bg-stone-900 border border-stone-200 shadow-md aspect-16/10 group cursor-pointer"
                title="Haz clic para ver la foto en tamaño completo"
              >
                <img
                  src={currentSlide.src}
                  alt={currentSlide.alt}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none"
                  aria-hidden="true"
                />

                <div className="absolute bottom-3.5 left-4 right-14 text-white z-10">
                  <span
                    className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm inline-block mb-1 text-white"
                    style={{ backgroundColor: activeMeta.color }}
                  >
                    Foto {currentSlideIndex + 1} de {slides.length}
                  </span>
                  <h5 className="font-bold text-sm sm:text-base text-white drop-shadow-sm">
                    {currentSlide.title}
                  </h5>
                  <p className="text-xs text-white/90 line-clamp-2 mt-0.5">
                    {currentSlide.caption}
                  </p>
                </div>

                {/* Botón de ampliar foto */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openGalleryLightbox(currentSlideIndex);
                  }}
                  className="absolute bottom-3.5 right-3.5 p-2 bg-black/75 hover:bg-black text-white rounded-lg border border-white/25 transition-transform active:scale-90 cursor-pointer shadow-md z-20"
                  aria-label="Ampliar foto a pantalla completa"
                >
                  <Maximize2 className="w-4 h-4 text-white" />
                </button>

                {/* Flechas de navegación */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    prevSlide();
                  }}
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-black/80 text-white transition-all cursor-pointer z-20"
                  aria-label="Foto anterior"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    nextSlide();
                  }}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-black/80 text-white transition-all cursor-pointer z-20"
                  aria-label="Siguiente foto"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* 4 Miniaturas: al darle clic muestra esa foto y al volver a dar clic o tocar ampliar abre pantalla completa */}
              <div className="space-y-1.5">
                <p className="text-[11px] text-stone-500 font-medium">
                  Haz clic en cualquier miniatura para verla, o toca la foto grande para ampliarla:
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {slides.map((slide, idx) => {
                    const isSelected = currentSlideIndex === idx;
                    return (
                      <button
                        key={slide.src + idx}
                        type="button"
                        onClick={() => {
                          if (isSelected) {
                            openGalleryLightbox(idx);
                          } else {
                            setCurrentSlideIndex(idx);
                          }
                        }}
                        className={`relative aspect-4/3 rounded-xl overflow-hidden border-2 transition-all cursor-pointer group ${
                          isSelected
                            ? 'ring-2 scale-[1.03] shadow-md'
                            : 'border-stone-200 opacity-80 hover:opacity-100 hover:border-stone-400'
                        }`}
                        style={{
                          borderColor: isSelected ? activeMeta.color : undefined,
                        }}
                        aria-label={`Ver foto ${idx + 1}: ${slide.title}`}
                      >
                        <img
                          src={slide.src}
                          alt={slide.alt}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-black/75 text-white">
                          {idx + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Acciones del Pop-up */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3.5 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setIsPillarModalOpen(false)}
                  className="w-full sm:w-auto px-5 py-2.5 text-xs sm:text-sm font-semibold text-stone-600 hover:text-stone-900 border border-stone-300 rounded-xl hover:bg-stone-50 transition-colors cursor-pointer"
                >
                  Cerrar
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsPillarModalOpen(false);
                    navigateToPage('apoyanos');
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 text-xs sm:text-sm font-bold text-white rounded-xl shadow-lg transition-transform active:scale-[0.98] cursor-pointer"
                  style={{ backgroundColor: activeMeta.color }}
                >
                  <Heart className="w-4 h-4 fill-white" />
                  <span>Apoyar este eje de acción</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Navegación tipo Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
        <div className="flex items-center gap-2 text-xs text-white/60">
          <button
            onClick={() => navigateToPage('inicio')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            INICIO
          </button>
          <span>/</span>
          <span className="text-[#00D014] font-semibold">INICIATIVA SOCIAL</span>
        </div>
      </div>

      {/* Contenedor Principal */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 space-y-12 sm:space-y-16">
        
        {/* ========================================================================= */}
        {/* SECCIÓN 1: LIVES SAVED PROJECT + 4 BARRAS + FOTO FRENTE A LAS BARRAS      */}
        {/* ========================================================================= */}
        <section 
          className="bg-[#241F3C] rounded-3xl border border-white/10 p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden"
          aria-label="Presentación de Lives Saved Project"
        >
          {/* Resplandor ambiental de fondo */}
          <div 
            className="absolute top-0 right-1/4 w-96 h-96 bg-[#00D014]/10 rounded-full blur-[140px] pointer-events-none" 
            aria-hidden="true" 
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Columna Izquierda: Texto tipográfico independiente y 4 Barras de Colores (6 cols) */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              
              {/* Título en verde brillante */}
              <h1 className="font-sans font-black text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-[#00D014] leading-[1.05]">
                LIVES SAVED<br />
                PROJECT
              </h1>

              {/* Párrafo explicativo con palabras clave independientes */}
              <p className="text-white text-sm sm:text-base leading-relaxed max-w-xl font-normal">
                Es una <strong className="font-bold text-white">iniciativa social</strong> de la Iglesia En El Lugar Santísimo. Desde hace más de 10 años trabaja en Bocachica <strong className="font-bold text-white">brindando programas semanales para decenas de familias</strong>. Su misión es <strong className="font-bold text-white">romper ciclos de pobreza</strong> mediante:
              </p>

              {/* Las 4 Barras de Colores con Iconos Independientes como Botones de Pop-up */}
              <div className="space-y-3 pt-2 max-w-md">
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#35D5C5]">
                    Nuestros 4 Enfoques (haz clic para ver fotos):
                  </span>
                </div>

                <div className="flex flex-col gap-3.5">
                  
                  {/* 1. EDUCACIÓN - Barra verde */}
                  <button
                    type="button"
                    onClick={() => handlePillarChange('educacion')}
                    className={`group w-full flex items-center justify-between px-6 py-3.5 rounded-full text-white font-black tracking-wider uppercase transition-all duration-200 cursor-pointer shadow-md ${
                      isPillarModalOpen && activePillar === 'educacion'
                        ? 'ring-4 ring-white/50 scale-[1.02] shadow-lg shadow-[#00D014]/40'
                        : 'hover:brightness-110 active:scale-[0.99]'
                    }`}
                    style={{ background: 'linear-gradient(135deg, #00A511 0%, #00D014 100%)' }}
                    aria-haspopup="dialog"
                  >
                    <div className="text-left">
                      <span className="block text-[10px] font-bold tracking-widest text-white/90">
                        ENFOQUE 1 · REFUERZO ESCOLAR
                      </span>
                      <span className="block text-lg sm:text-xl drop-shadow-xs leading-tight">
                        EDUCACIÓN
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2.5">
                      <span className="text-[11px] font-bold tracking-wider bg-black/20 px-2.5 py-1 rounded-full hidden sm:inline">
                        Ver fotos
                      </span>
                      <img
                        src="/assets/icons/icono_barra_educacion.svg"
                        alt="Icono Educación"
                        className="w-10 h-10 shrink-0 drop-shadow-sm transition-transform duration-300 ease-out group-hover:scale-110 group-hover:rotate-3"
                      />
                    </div>
                  </button>

                  {/* 2. FAMILIA - Barra morada */}
                  <button
                    type="button"
                    onClick={() => handlePillarChange('familia')}
                    className={`group w-full flex items-center justify-between px-6 py-3.5 rounded-full text-white font-black tracking-wider uppercase transition-all duration-200 cursor-pointer shadow-md ${
                      isPillarModalOpen && activePillar === 'familia'
                        ? 'ring-4 ring-white/50 scale-[1.02] shadow-lg shadow-[#7000FF]/40'
                        : 'hover:brightness-110 active:scale-[0.99]'
                    }`}
                    style={{ backgroundColor: '#7000FF' }}
                    aria-haspopup="dialog"
                  >
                    <div className="text-left">
                      <span className="block text-[10px] font-bold tracking-widest text-white/85">
                        ENFOQUE 2 · HOGARES Y MADRES
                      </span>
                      <span className="block text-lg sm:text-xl drop-shadow-xs leading-tight">
                        FAMILIA
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2.5">
                      <span className="text-[11px] font-bold tracking-wider bg-black/20 px-2.5 py-1 rounded-full hidden sm:inline">
                        Ver fotos
                      </span>
                      <img
                        src="/assets/icons/icono_barra_familia.svg"
                        alt="Icono Familia"
                        className="w-10 h-10 shrink-0 drop-shadow-sm transition-transform duration-300 ease-out group-hover:scale-110 group-hover:rotate-3"
                      />
                    </div>
                  </button>

                  {/* 3. BIENESTAR - Barra naranja */}
                  <button
                    type="button"
                    onClick={() => handlePillarChange('bienestar')}
                    className={`group w-full flex items-center justify-between px-6 py-3.5 rounded-full text-white font-black tracking-wider uppercase transition-all duration-200 cursor-pointer shadow-md ${
                      isPillarModalOpen && activePillar === 'bienestar'
                        ? 'ring-4 ring-white/50 scale-[1.02] shadow-lg shadow-[#FF5A00]/40'
                        : 'hover:brightness-110 active:scale-[0.99]'
                    }`}
                    style={{ backgroundColor: '#FF5A00' }}
                    aria-haspopup="dialog"
                  >
                    <div className="text-left">
                      <span className="block text-[10px] font-bold tracking-widest text-white/90">
                        ENFOQUE 3 · RECREACIÓN Y SALUD
                      </span>
                      <span className="block text-lg sm:text-xl drop-shadow-xs leading-tight">
                        BIENESTAR
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2.5">
                      <span className="text-[11px] font-bold tracking-wider bg-black/20 px-2.5 py-1 rounded-full hidden sm:inline">
                        Ver fotos
                      </span>
                      <img
                        src="/assets/icons/icono_barra_bienestar.svg"
                        alt="Icono Bienestar"
                        className="w-10 h-10 shrink-0 drop-shadow-sm transition-transform duration-300 ease-out group-hover:scale-110 group-hover:rotate-3"
                      />
                    </div>
                  </button>

                  {/* 4. FE - Barra blanca */}
                  <button
                    type="button"
                    onClick={() => handlePillarChange('fe')}
                    className={`group w-full flex items-center justify-between px-6 py-3.5 rounded-full text-[#241F3C] font-black tracking-wider uppercase transition-all duration-200 cursor-pointer shadow-md ${
                      isPillarModalOpen && activePillar === 'fe'
                        ? 'ring-4 ring-[#00D014] scale-[1.02] shadow-lg shadow-white/30'
                        : 'hover:bg-stone-100 active:scale-[0.99]'
                    }`}
                    style={{ backgroundColor: '#FFFFFF' }}
                    aria-haspopup="dialog"
                  >
                    <div className="text-left">
                      <span className="block text-[10px] font-bold tracking-widest text-[#241F3C]/70">
                        ENFOQUE 4 · VALORES Y ORACIÓN
                      </span>
                      <span className="block text-lg sm:text-xl leading-tight">
                        FE
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2.5">
                      <span className="text-[11px] font-bold tracking-wider bg-[#241F3C]/10 px-2.5 py-1 rounded-full hidden sm:inline">
                        Ver fotos
                      </span>
                      <img
                        src="/assets/icons/icono_barra_fe.svg"
                        alt="Icono Fe"
                        className="w-10 h-10 shrink-0 drop-shadow-sm transition-transform duration-300 ease-out group-hover:scale-110 group-hover:rotate-3"
                      />
                    </div>
                  </button>

                </div>
              </div>

            </div>

            {/* Columna Derecha: Imagen Maqueta 20 ubicada al frente de las barras (6 cols) */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 group aspect-4/5 max-h-[580px] w-full bg-stone-900">
                <img
                  src="/assets/aistudio/mujeres_cocina_bocachica.png"
                  alt="Madres comunitarias de Bocachica sonrientes preparando alimentos en la cocina comunitaria (Maqueta 20)"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Degradado para dar profundidad visual */}
                <div 
                  className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" 
                  aria-hidden="true"
                />

                {/* Botón de ampliar foto */}
                <button
                  type="button"
                  onClick={() =>
                    openLightbox(
                      '/assets/aistudio/mujeres_cocina_bocachica.png',
                      'Madres comunitarias de Bocachica (Maqueta 20)',
                      'Madres y líderes comunitarias de Bocachica preparando alimentos con alegría y vocación de servicio para los niños en el programa de nutrición y bienestar.'
                    )
                  }
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-black/80 hover:bg-black text-white text-xs font-semibold rounded-md backdrop-blur-md border border-white/20 transition-all cursor-pointer shadow-lg active:scale-95"
                  aria-label="Ampliar fotografía de las madres comunitarias"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-[#00D014]" />
                  <span>Ampliar foto</span>
                </button>
              </div>
            </div>

          </div>

        </section>


        {/* ========================================================================= */}
        {/* SECCIÓN 2: BOCACHICA: UN PUEBLO EN BUSCA DE OPORTUNIDADES                 */}
        {/* CON ICONOS BLANCOS COMO IMÁGENES INDEPENDIENTES Y FOTO DEBAJO O AL FRENTE */}
        {/* ========================================================================= */}
        <section 
          className="bg-[#241F3C] rounded-3xl border border-white/10 p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden"
          aria-label="Contexto de Bocachica: Un pueblo en busca de oportunidades"
        >
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Columna Izquierda: Encabezado contextual y cuadrícula 2x2 (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              
              {/* Título en verde + blanco y resumen poblacional */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                
                <div className="md:col-span-7">
                  <h2 className="font-sans font-black text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight leading-[1.1]">
                    <span className="text-[#00D014] block">BOCACHICA:</span>
                    <span className="text-white block">UN PUEBLO EN BUSCA DE OPORTUNIDADES</span>
                  </h2>
                </div>

                <div className="md:col-span-5 md:pl-2">
                  <p className="text-white/80 text-xs sm:text-sm leading-relaxed">
                    Con aproximadamente <strong className="text-white font-bold">8.000 habitantes</strong>, Bocachica enfrenta desafíos estructurales que limitan el desarrollo integral de sus niños y jóvenes.
                  </p>
                </div>

              </div>

              {/* Línea divisoria */}
              <div className="w-full h-px bg-white/15 my-2" aria-hidden="true" />

              {/* Cuadrícula 2x2 con los 4 iconos blancos independientes como imágenes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 pt-2">
                
                {/* 1. Economía */}
                <div className="group flex items-start gap-4 p-2.5 -m-2.5 rounded-2xl transition-colors duration-300 hover:bg-white/[0.04]">
                  {/* Icono blanco como imagen independiente */}
                  <img
                    src="/assets/icons/icono_economia.svg"
                    alt="Icono Economía"
                    className="w-12 h-12 shrink-0 drop-shadow-md transition-transform duration-500 ease-out group-hover:scale-115 group-hover:-translate-y-1 group-hover:rotate-3"
                  />
                  <div className="space-y-1">
                    <h3 className="font-bold text-white text-base">Economía</h3>
                    <p className="text-white/85 text-xs sm:text-[13px] leading-relaxed">
                      En esta comunidad, más del <strong className="text-white font-bold">85% de las familias</strong> viven en <strong className="text-white font-bold">condiciones de pobreza</strong>, y más de la mitad de los adultos no tiene empleo. Cerca del <strong className="text-white font-bold">75% trabaja en la informalidad</strong>, con ingresos inestables que dependen del <strong className="text-white font-bold">turismo y de actividades</strong> básicas, lo que limita las oportunidades de desarrollo.
                    </p>
                  </div>
                </div>

                {/* 2. Educación */}
                <div className="group flex items-start gap-4 p-2.5 -m-2.5 rounded-2xl transition-colors duration-300 hover:bg-white/[0.04]">
                  {/* Icono blanco como imagen independiente */}
                  <img
                    src="/assets/icons/icono_educacion.svg"
                    alt="Icono Educación"
                    className="w-12 h-12 shrink-0 drop-shadow-md transition-transform duration-500 ease-out group-hover:scale-115 group-hover:-translate-y-1 group-hover:rotate-3"
                  />
                  <div className="space-y-1">
                    <h3 className="font-bold text-white text-base">Educación</h3>
                    <p className="text-white/85 text-xs sm:text-[13px] leading-relaxed">
                      En la isla hay <strong className="text-white font-bold">altos niveles de rezago escolar</strong> en lectura, matemáticas y habilidades básicas, agravados por la <strong className="text-white font-bold">falta de acompañamiento en casa</strong>. Muchos hogares no cuentan con computador ni buena conectividad, lo que dificulta el aprendizaje. Las brechas dejadas por la pandemia aún siguen presentes y requieren apoyo constante para superarse.
                    </p>
                  </div>
                </div>

                {/* 3. Nutrición y Salud */}
                <div className="group flex items-start gap-4 p-2.5 -m-2.5 rounded-2xl transition-colors duration-300 hover:bg-white/[0.04]">
                  {/* Icono blanco como imagen independiente */}
                  <img
                    src="/assets/icons/icono_salud.svg"
                    alt="Icono Nutrición y Salud"
                    className="w-12 h-12 shrink-0 drop-shadow-md transition-transform duration-500 ease-out group-hover:scale-115 group-hover:-translate-y-1 group-hover:rotate-3"
                  />
                  <div className="space-y-1">
                    <h3 className="font-bold text-white text-base">Nutrición y Salud</h3>
                    <p className="text-white/85 text-xs sm:text-[13px] leading-relaxed">
                      Se presentan casos de desnutrición moderada y severa que <strong className="text-white font-bold">afectan</strong> tanto el crecimiento como las <strong className="text-white font-bold">capacidades cognitivas</strong> de niñas y niños. La escasez de agua potable aumenta los malestares gastrointestinales y profundiza el deterioro general de la salud. A esto se suman los <strong className="text-white font-bold">bajos ingresos</strong> familiares, que <strong className="text-white font-bold">limitan la posibilidad</strong> de ofrecer alimentos suficientes y nutritivos.
                    </p>
                  </div>
                </div>

                {/* 4. Dinámica Familiar */}
                <div className="group flex items-start gap-4 p-2.5 -m-2.5 rounded-2xl transition-colors duration-300 hover:bg-white/[0.04]">
                  {/* Icono blanco como imagen independiente */}
                  <img
                    src="/assets/icons/icono_familia.svg"
                    alt="Icono Dinámica Familiar"
                    className="w-12 h-12 shrink-0 drop-shadow-md transition-transform duration-500 ease-out group-hover:scale-115 group-hover:-translate-y-1 group-hover:rotate-3"
                  />
                  <div className="space-y-1">
                    <h3 className="font-bold text-white text-base">Dinámica Familiar</h3>
                    <p className="text-white/85 text-xs sm:text-[13px] leading-relaxed">
                      Bocachica enfrenta retos profundos que afectan la vida diaria de muchas familias. El <strong className="text-white font-bold">alto índice de conflictos</strong> en el hogar, la falta de figuras de apoyo y las presiones económicas crean entornos <strong className="text-white font-bold">frágiles</strong> para niños y jóvenes. Muchos <strong className="text-white font-bold">crecen sin un espacio</strong> seguro ni una guía estable que les permita desarrollarse con tranquilidad.
                    </p>
                  </div>
                </div>

              </div>

            </div>

            {/* Columna Derecha: Imagen al frente o debajo de Bocachica (5 cols) */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 group aspect-4/5 max-h-[580px] w-full bg-stone-900">
                <img
                  src="/assets/aistudio/image_5938a5fc.png"
                  alt="Niños de Bocachica con los brazos en alto bailando y participando en dinámicas de recreación comunitaria"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Degradado para dar profundidad visual */}
                <div 
                  className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" 
                  aria-hidden="true" 
                />

                {/* Botón de ampliar foto */}
                <button
                  type="button"
                  onClick={() =>
                    openLightbox(
                      '/assets/aistudio/image_5938a5fc.png',
                      'Niños de Bocachica en danza y recreación',
                      'Niños y niñas de Bocachica participando con energía y entusiasmo en las jornadas de expresión corporal y recreación comunitaria.'
                    )
                  }
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-black/80 hover:bg-black text-white text-xs font-semibold rounded-md backdrop-blur-md border border-white/20 transition-all cursor-pointer shadow-lg active:scale-95"
                  aria-label="Ampliar fotografía de los niños en actividades recreativas"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-[#00D014]" />
                  <span>Ampliar foto</span>
                </button>
              </div>
            </div>

          </div>

        </section>


        {/* ========================================================================= */}
        {/* BOTÓN Y REDIRECCIÓN DIRECTA A LA PLATAFORMA DE DONACIÓN OFICIAL           */}
        {/* ========================================================================= */}
        <section className="bg-gradient-to-br from-[#241F3C] via-[#2A2347] to-[#1E1B2E] rounded-3xl p-8 sm:p-12 border border-white/15 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl space-y-2 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-[#FF6B5E] block">
              Tu aporte transforma vidas
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Sé parte activa de la transformación en Bocachica
            </h3>
            <p className="text-sm text-white/80 leading-relaxed">
              Cada programa se sostiene gracias al amor y compromiso de donantes y padrinos que creen en el futuro de los niños.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full sm:w-auto">
            {/* Redirección directa a la sección Apóyanos */}
            <button
              type="button"
              onClick={() => navigateToPage('apoyanos')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 text-sm sm:text-base font-bold uppercase tracking-wider text-white bg-[#FF6B5E] hover:bg-[#ff5747] active:scale-[0.98] rounded-xl shadow-lg shadow-[#FF6B5E]/30 transition-all cursor-pointer"
            >
              <Heart className="w-5 h-5 fill-white" />
              <span>DONA AHORA</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => navigateToPage('programas-actuales')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 text-xs sm:text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl transition-all cursor-pointer"
            >
              <span>Ver Programas (1 al 7)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>

      </main>

    </div>
  );
};
