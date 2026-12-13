"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Maximize2, X, Terminal, Cpu, Activity, Camera } from "lucide-react";

interface CollageItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  src: string;
  badge: string;
}

const collageItems: CollageItem[] = [
  {
    id: "workbench",
    tag: "FIG_01 // SIGNAL LAB",
    title: "Tektronix DSO & ESP32 Waveform Analysis",
    description:
      "Tuning PWM signals and measuring low-jitter clock transitions on a dedicated electrical engineering workbench with soldering and probe instrumentation.",
    src: "/images/profile/workbench.jpg",
    badge: "120Hz SPI PROBE",
  },
  {
    id: "workstation",
    tag: "FIG_02 // COCKPIT",
    title: "Primary Engineering Workstation",
    description:
      "Dual-display developer environment running schematic capture side-by-side with low-latency terminal workflows and system telemetry.",
    src: "/images/profile/workstation.jpg",
    badge: "DUAL-MONITOR RIG",
  },
  {
    id: "pcb",
    tag: "FIG_03 // SILICON",
    title: "Custom ARM Cortex-M PCB Prototyping",
    description:
      "Matte black circuit board layout with decoupled power rails and active status indicators for embedded sensor aggregation.",
    src: "/images/profile/pcb.jpg",
    badge: "STM32F4 // 4-LAYER",
  },
];

export default function ProfileCollage() {
  const [selectedImage, setSelectedImage] = useState<CollageItem | null>(null);

  useEffect(() => {
    if (!selectedImage) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage]);

  return (
    <section className="mt-16 pt-12 border-t border-zinc-800">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-zinc-400 font-mono mb-2">
            <Activity className="w-3.5 h-3.5 text-white" />
            <span>OPTICAL TELEMETRY {"//"} WORKBENCH GALLERY</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white">
            Hardware Lab &amp; Workbench Collage
          </h2>
          <p className="text-xs text-zinc-400 mt-1 max-w-xl font-sans">
            Visual logs from the workbench: signal debugging, prototype fabrication, and the software cockpit.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 text-[11px] text-zinc-300 font-mono bg-black border border-zinc-800 px-3 py-1.5 self-start sm:self-auto">
          <Camera className="w-3.5 h-3.5 text-white" />
          <span>3 FRAME CAPTURES</span>
        </div>
      </div>

      {/* Collage Grid */}
      <div className="grid grid-cols-12 gap-4">
        {/* Main Bench Card (Large) */}
        <button
          type="button"
          onClick={() => setSelectedImage(collageItems[0])}
          className="col-span-12 lg:col-span-8 group relative text-left border border-zinc-800 bg-black cursor-pointer hover:border-white focus-visible:border-white focus-visible:outline-none transition-colors"
        >
          <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden">
            <Image
              src={collageItems[0].src}
              alt={collageItems[0].title}
              fill
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover"
              priority
              unoptimized
            />
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/35 transition-colors" />

            {/* Top HUD Tag */}
            <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-mono tracking-widest bg-black border border-white text-white px-2.5 py-1">
                {collageItems[0].tag}
              </span>
              <span className="text-[10px] font-mono bg-black border border-zinc-700 text-zinc-300 px-2 py-0.5 hidden sm:inline-block">
                {collageItems[0].badge}
              </span>
            </div>

            <div className="absolute top-3 right-3 p-1.5 bg-black border border-zinc-700 text-white">
              <Maximize2 className="w-3.5 h-3.5" />
            </div>

            {/* Bottom Caption */}
            <div className="absolute bottom-3 left-3 right-3 bg-black/85 border border-zinc-800 p-3">
              <h3 className="text-sm sm:text-base font-bold text-white">
                {collageItems[0].title}
              </h3>
              <p className="text-xs text-zinc-400 line-clamp-2 mt-1 font-sans">
                {collageItems[0].description}
              </p>
            </div>
          </div>
        </button>

        {/* Secondary Column: Workstation & PCB */}
        <div className="col-span-12 lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4">
          {collageItems.slice(1).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedImage(item)}
              className="flex-1 group relative text-left border border-zinc-800 bg-black cursor-pointer hover:border-white focus-visible:border-white focus-visible:outline-none transition-colors"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute inset-0 bg-black/50 group-hover:bg-black/35 transition-colors" />

                <div className="absolute top-3 left-3">
                  <span className="text-[10px] font-mono tracking-widest bg-black border border-zinc-700 text-white px-2 py-0.5">
                    {item.tag}
                  </span>
                </div>

                <div className="absolute top-3 right-3 p-1.5 bg-black border border-zinc-700 text-white">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>

                <div className="absolute bottom-3 left-3 right-3 bg-black/85 border border-zinc-800 p-2.5">
                  <h3 className="text-xs sm:text-sm font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-zinc-400 line-clamp-1 mt-0.5">
                    {item.badge}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Telemetry Summary Strip */}
        <div className="col-span-12 border border-zinc-800 bg-black p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs font-mono text-zinc-400">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-black border border-zinc-700 flex items-center justify-center text-white shrink-0">
              <Cpu className="w-4 h-4" />
            </div>
            <div>
              <p className="text-white font-semibold">
                Workbench Profile Signal Matrix
              </p>
              <p className="text-[11px] text-zinc-500">
                Tektronix DSO {"//"} STM32F4 {"//"} ESP32-WROOM-32E {"//"} 120Hz Serial Telemetry
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2 py-1 bg-black border border-zinc-800 text-[11px] text-zinc-300">
              BUS: I2C / SPI / UART
            </span>
            <span className="px-2 py-1 bg-black border border-white text-[11px] text-white">
              STATUS: NOMINAL
            </span>
          </div>
        </div>
      </div>

      {/* Monochrome Lightbox Modal */}
      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.title}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-black border border-white overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800 bg-black">
              <div className="flex items-center gap-2 font-mono text-xs text-zinc-400 min-w-0">
                <Terminal className="w-3.5 h-3.5 text-white shrink-0" />
                <span className="text-white font-medium truncate">
                  {selectedImage.tag}
                </span>
                <span className="text-zinc-600">{"//"}</span>
                <span className="text-zinc-300 truncate">{selectedImage.badge}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-white border border-zinc-800 hover:bg-white hover:text-black transition-colors shrink-0"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-black">
              <Image
                src={selectedImage.src}
                alt={selectedImage.title}
                fill
                className="object-contain"
                priority
                unoptimized
              />
            </div>

            <div className="p-4 sm:p-5 bg-black border-t border-zinc-800">
              <h3 className="text-base sm:text-lg font-bold text-white mb-1">
                {selectedImage.title}
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                {selectedImage.description}
              </p>
              <div className="mt-3 pt-3 border-t border-zinc-900 flex flex-wrap justify-between gap-2 items-center text-[10px] font-mono text-zinc-500">
                <span>FILE: {selectedImage.src}</span>
                <span>PRESS ESC OR CLICK OUTSIDE TO CLOSE</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
