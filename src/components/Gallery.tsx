import { Camera } from "lucide-react";

export const Gallery = () => {
  // Placeholder data for gallery items
  const galleryItems = [
    { label: "Workshop AI @ Milano", color: "bg-purple-600" },
    { label: "React Bootcamp", color: "bg-blue-600" },
    { label: "Coding con i ragazzi", color: "bg-green-600" },
    { label: "Mobile Dev Session", color: "bg-orange-600" },
    { label: "Hackathon 2024", color: "bg-pink-600" },
    { label: "AI Ethics Talk", color: "bg-red-600" },
  ];

  return (
    <section className="relative py-24 px-4 overflow-hidden bg-gradient-to-br from-blue-900 via-purple-900 to-blue-800">
      {/* Halftone overlay */}
      <div className="absolute inset-0 opacity-20 halftone-bg pointer-events-none" />

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Starburst heading */}
        <div className="flex justify-center mb-16">
          <div className="relative">
            {/* Starburst background */}
            <div className="starburst w-80 h-80 md:w-96 md:h-96 flex items-center justify-center">
              <div className="text-center relative z-10">
                <h2 className="font-comic text-5xl md:text-7xl text-black uppercase leading-tight transform -rotate-12">
                  10 ANNI
                  <br />
                  100 RICORDI
                </h2>
              </div>
            </div>
          </div>
        </div>

        {/* Photo grid - 3x2 layout like in the reference */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className="relative group aspect-[4/3] overflow-hidden transform hover:scale-105 transition-all duration-300"
            >
              {/* Photo placeholder with color */}
              <div className={`absolute inset-0 ${item.color} flex items-center justify-center`}>
                <Camera className="w-16 h-16 text-white/50" />
              </div>

              {/* Label at bottom */}
              <div className="absolute bottom-0 left-0 right-0 bg-accent comic-border border-t-0 border-black p-3">
                <p className="font-comic text-lg md:text-xl text-black uppercase text-center">
                  {item.label}
                </p>
              </div>

              {/* Border frame */}
              <div className="absolute inset-0 comic-border border-black pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Bottom tagline */}
        <div className="mt-16 text-center">
          <p className="text-white text-2xl md:text-3xl font-bold max-w-3xl mx-auto">
            Ogni workshop è una storia.
            <span className="font-comic text-4xl md:text-5xl block mt-2 text-accent">
              OGNI STUDENTE CONTA.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};
