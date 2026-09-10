"use client";

import { X } from "lucide-react";

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoSrc: string;
  title: string;
}

export default function VideoModal({ isOpen, onClose, videoSrc, title }: VideoModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-[#1C1917] text-white w-full max-w-3xl rounded-[24px] overflow-hidden shadow-2xl relative border border-white/10">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#161412]">
          <h3 className="font-heading font-bold text-lg text-white">{title}</h3>
          <button
            onClick={onClose}
            className="text-white/60 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="relative aspect-video bg-black flex items-center justify-center">
          <video
            src={videoSrc}
            controls
            autoPlay
            className="w-full h-full object-contain"
          />
        </div>
        <div className="p-4 text-center bg-[#161412] text-xs text-white/60">
          Cuplikan interaktif sesi bimbingan belajar Lernz Academy bersama tutor mahasiswa berprestasi.
        </div>
      </div>
    </div>
  );
}
