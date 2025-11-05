import { Button } from "./ui/button";
import { GraduationCap, Code2, Mail } from "lucide-react";

export const CTASection = () => {
  return (
    <section id="contatti" className="py-20 px-4 relative overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-8">
          {/* CTA for Schools/Teachers/Students */}
          <div className="comic-panel bg-gradient-to-br from-primary/10 to-secondary/10 transform -rotate-1 hover:rotate-0 transition-all">
            <div className="bg-primary comic-shadow w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-6">
              <GraduationCap className="w-8 h-8 text-primary-foreground" />
            </div>
            <h3 className="font-comic text-3xl text-center mb-4 uppercase">
              Sei un Professore
              <br />o uno Studente?
            </h3>
            <p className="text-center mb-6 text-muted-foreground">
              Vuoi portare i nostri workshop nella tua scuola? Contattaci per organizzare un incontro gratuito!
            </p>
            <div className="flex flex-col gap-3">
              <Button
                className="comic-shadow bg-primary hover:bg-primary/90 text-primary-foreground font-bold uppercase w-full"
                size="lg"
                asChild
              >
                <a href="mailto:scuole@amichevolideveloper.it" className="flex items-center justify-center gap-2">
                  <Mail className="w-5 h-5" />
                  Contattaci
                </a>
              </Button>
            </div>
          </div>

          {/* CTA for Developers */}
          <div className="comic-panel bg-gradient-to-br from-secondary/10 to-accent/10 transform rotate-1 hover:rotate-0 transition-all">
            <div className="bg-secondary comic-shadow w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-6">
              <Code2 className="w-8 h-8 text-secondary-foreground" />
            </div>
            <h3 className="font-comic text-3xl text-center mb-4 uppercase">
              Sei un Developer?
            </h3>
            <p className="text-center mb-6 text-muted-foreground">
              Vuoi entrare nella crew e fare la differenza? Unisciti a noi e porta la tua esperienza nelle scuole!
            </p>
            <div className="flex flex-col gap-3">
              <Button
                className="comic-shadow bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold uppercase w-full"
                size="lg"
                asChild
              >
                <a href="mailto:crew@amichevolideveloper.it" className="flex items-center justify-center gap-2">
                  <Mail className="w-5 h-5" />
                  Unisciti a Noi
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/2 left-0 w-32 h-32 bg-accent/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
    </section>
  );
};
