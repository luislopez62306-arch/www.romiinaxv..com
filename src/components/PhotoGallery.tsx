import React, { useState } from "react";
import { getCleanUrl } from "../types";
import { ZoomIn, X, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface PhotoGalleryProps {
  images?: string[];
}

const FALLBACK_IMAGES = [
  "https://i.ibb.co/ksYhJ0vf/IMG-4049.jpg",
  "https://i.ibb.co/fdwFSF2f/IMG-4051.jpg",
  "https://i.ibb.co/5fpRb1q/IMG-4050.jpg",
  "https://i.ibb.co/MxvFRXNt/IMG-4048.jpg",
  "https://i.ibb.co/zTq4LxFW/IMG-4046.jpg"
];

export default function PhotoGallery({ images }: PhotoGalleryProps) {
  const imagesList = images && images.length > 0 ? images : FALLBACK_IMAGES;
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setSelectedIdx((prev) => (prev === null ? null : (prev - 1 + imagesList.length) % imagesList.length));
  };

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setSelectedIdx((prev) => (prev === null ? null : (prev + 1) % imagesList.length));
  };

  return (
    <section id="galeria-fotos" className="w-full py-16 px-4 bg-[#FAF5F5]">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-center font-montserrat text-xs md:text-sm text-gray-400 uppercase tracking-widest mb-8 font-bold">
          Nuestros Momentos
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {imagesList.map((img, index) => (
            <div 
              key={index} 
              onClick={() => setSelectedIdx(index)}
              className="overflow-hidden rounded-sm shadow-sm aspect-[3/4] relative group cursor-pointer"
            >
              <img 
                src={getCleanUrl(img, img)} 
                alt={`Romina XV ${index + 1}`} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <ZoomIn className="w-6 h-6 text-white" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* LIGHTBOX CON NAVEGACIÓN */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIdx(null)}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4 backdrop-blur-md select-none"
          >
            {/* Botón cerrar */}
            <button
              onClick={() => setSelectedIdx(null)}
              className="absolute top-6 right-6 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-3 transition cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Flecha Izquierda */}
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-3 transition cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Flecha Derecha */}
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-3 transition cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Imagen principal */}
            <div className="relative max-w-4xl max-h-[80vh] flex items-center justify-center px-4">
              <img
                src={getCleanUrl(imagesList[selectedIdx], imagesList[selectedIdx])}
                alt={`Romina XV Grande ${selectedIdx + 1}`}
                className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl"
                onClick={(e) => e.stopPropagation()}
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Indicador de número */}
            <div className="text-white font-montserrat text-xs uppercase tracking-widest font-semibold mt-4">
              Foto {selectedIdx + 1} de {imagesList.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
