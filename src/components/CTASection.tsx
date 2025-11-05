import { Button } from "./ui/button";
import { GraduationCap, Code2, Mail, MessageSquare } from "lucide-react";

export const CTASection = () => {
  return (
    <section
      id="contatti"
      className="py-24 px-4 relative overflow-hidden raw-section-blue"
    >
      {/* Halftone overlay */}
      <div className="absolute inset-0 opacity-10 halftone-bg pointer-events-none" />

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-comic text-6xl md:text-8xl text-white uppercase mb-6 transform skew-x-3">
            CONTATTACI
          </h2>
        </div>

        {/* Contact form section */}
        <div className="max-w-7xl mx-auto mb-16">
          <div className="bg-white comic-border comic-shadow-lg p-8 md:p-12 transform -rotate-1 border-black">
            <div className="grid md:grid-cols-2 gap-16">
              {/* Schools/Teachers column */}
              <div className="space-y-4">
                <div className="bg-[#E91E63] p-4 comic-border border-black inline-block">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="w-8 h-8 text-white" />
                    <h3 className="font-comic text-2xl text-white uppercase">
                      PER SCUOLE
                    </h3>
                  </div>
                </div>
                <p className="text-lg font-semibold">
                  Professori, studenti, presidi: portate i workshop nella vostra
                  scuola.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-[#E91E63] font-bold">✓</span>
                    <span>Workshop personalizzati</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#E91E63] font-bold">✓</span>
                    <span>Completamente gratuito</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#E91E63] font-bold">✓</span>
                    <span>Developer esperti dal campo</span>
                  </li>
                </ul>
                <Button
                  className="comic-border bg-[#E91E63] hover:bg-[#C2185B] text-white font-comic text-xl px-8 py-6 uppercase w-full border-black"
                  size="lg"
                  asChild
                >
                  <a
                    href="mailto:scuole@amichevolideveloper.it"
                    className="flex items-center justify-center gap-2"
                  >
                    <Mail className="w-6 h-6" />
                    Contatta la Crew
                  </a>
                </Button>
              </div>

              {/* Developers column */}
              <div className="space-y-4">
                <div className="bg-[#1E3A8A] p-4 comic-border border-black inline-block">
                  <div className="flex items-center gap-3">
                    <Code2 className="w-8 h-8 text-white" />
                    <h3 className="font-comic text-2xl text-white uppercase">
                      PER DEVS
                    </h3>
                  </div>
                </div>
                <p className="text-lg font-semibold">
                  Developer? Unisciti alla crew e porta il tuo know-how nelle
                  scuole.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-[#1E3A8A] font-bold">✓</span>
                    <span>Impatto reale sulla next gen</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#1E3A8A] font-bold">✓</span>
                    <span>Community di developer appassionati</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#1E3A8A] font-bold">✓</span>
                    <span>Share knowledge, build future</span>
                  </li>
                </ul>
                <Button
                  className="comic-border bg-[#1E3A8A] hover:bg-[#1E40AF] text-white font-comic text-xl px-8 py-6 uppercase w-full border-black"
                  size="lg"
                  asChild
                >
                  <a
                    href="mailto:crew@amichevolideveloper.it"
                    className="flex items-center justify-center gap-2"
                  >
                    <Mail className="w-6 h-6" />
                    Join the Crew
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom quote */}
        <div className="text-center">
          <div className="bg-accent comic-border comic-shadow-lg max-w-2xl mx-auto p-8 transform rotate-1 border-black">
            <MessageSquare className="w-12 h-12 mx-auto mb-4" />
            <p className="font-comic text-3xl md:text-4xl text-black uppercase">
              "Non aspettare.
              <br />
              Il futuro si costruisce oggi."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
