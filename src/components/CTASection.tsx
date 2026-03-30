import { Check, Code2, GraduationCap, Mail } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { PixelCharacter } from "./characters/PixelCharacter";
import { characters } from "./characters/spriteData";
import { Button } from "./ui/button";

const EMAIL = "informaticidiquartiere@gmail.com";

function useCopyEmail() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const copy = useCallback(async () => {
    window.location.href = `mailto:${EMAIL}`;
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard may fail, mailto still fired */
    }
  }, []);

  return { copied, copy };
}

export const CTASection = () => {
  const { copied: copiedSchools, copy: copySchools } = useCopyEmail();
  const { copied: copiedDevs, copy: copyDevs } = useCopyEmail();

  return (
    <section id="contatti" className="py-24 px-4 relative overflow-hidden ">
      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-4 mb-6">
            <div
              className="w-6 h-6 bg-blue-500 border-4 border-black"
              style={{ imageRendering: "pixelated" }}
            />
            <h2
              className="font-pixel text-2xl md:text-4xl text-foreground uppercase tracking-tight font-black"
              style={{ textShadow: "6px 6px 0px rgba(0,0,0,0.1)" }}
            >
              CONTATTACI
            </h2>
          </div>
          <div className="h-2 bg-blue-500 w-32 border-2 border-black" />
        </div>

        {/* Contact cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Schools/Teachers Card */}
          <div className="bg-white border-4 border-black p-8 md:p-10 flex flex-col gap-6">
            <div className="inline-flex items-center gap-3 text-black">
              <GraduationCap
                className="w-7 h-7 md:w-10 md:h-10"
                strokeWidth={3}
              />
              <h3 className="font-display text-2xl md:text-4xl uppercase tracking-tight font-black">
                PER SCUOLE, COMUNI E ASSOCIAZIONI
              </h3>
            </div>

            <p className="text-lg font-bold text-foreground">
              Professori, presidi, amministratori, referenti di associazioni:
              contattateci per portare i workshop nel vostro contesto.
              <br />
              <br />
              Sei uno studente? Scrivici per portarci nella tua scuola.
            </p>

            <Button variant="comicBlue" size="comic" className="mt-auto" onClick={copySchools}>
              {copiedSchools ? (
                <Check className="w-5 h-5" strokeWidth={3} />
              ) : (
                <Mail className="w-5 h-5" strokeWidth={3} />
              )}
              {copiedSchools ? "Email copiata!" : "Contattaci"}
            </Button>
          </div>

          {/* Developers Card */}
          <div className="bg-white relative border-4 border-black p-8 md:p-10 flex flex-col gap-6">
            <div className="inline-flex items-center gap-3 text-black">
              <Code2 className="w-7 h-7 md:w-10 md:h-10" strokeWidth={3} />
              <div>
                <h3 className="font-display text-2xl md:text-4xl uppercase tracking-tight font-black">
                  UNISCITI A NOI
                </h3>
                <p className="text-sm md:text-base font-semibold text-foreground/70 mt-1">
                  Developer, sistemisti e professionisti tech
                </p>
              </div>
            </div>
            <p className="text-lg font-bold text-foreground">
              Vuoi avere un impatto reale con le tue competenze? Unisciti a
              noi.
            </p>
            <Button variant="comicBlue" size="comic" className="mt-auto" onClick={copyDevs}>
              {copiedDevs ? (
                <Check className="w-5 h-5" strokeWidth={3} />
              ) : (
                <Mail className="w-5 h-5" strokeWidth={3} />
              )}
              {copiedDevs ? "Email copiata!" : "Unisciti a noi"}
            </Button>
            <div
              className="absolute z-10 hidden md:block"
              style={{
                right: `0`,
                bottom: "0",
                transform: `translate(-100%, calc(-${characters.standingA.seatLine}% + ${10}px))`,
              }}
            >
              <PixelCharacter characterId="standingA" flipped={false} />
            </div>
            <div
              className="absolute z-10 block md:hidden"
              style={{
                left: `0`,
                bottom: "0",
                transform: `translate(-50%, calc(-${characters.standingA.seatLine}% + ${10}px))`,
              }}
            >
              <PixelCharacter characterId="standingA" flipped={false} />
            </div>
            <div
              className="absolute z-10 "
              style={{
                right: `0`,
                bottom: "0",
                transform: `translate(20%, calc(-${characters.standingB.seatLine}% + ${10}px))`,
              }}
            >
              <PixelCharacter characterId="standingB" flipped={false} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
