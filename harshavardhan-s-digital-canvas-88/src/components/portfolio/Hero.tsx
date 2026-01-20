import { ArrowDown, Code2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(260_80%_60%/0.15),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,hsl(220_80%_55%/0.1),transparent_50%)]" />
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">Welcome to my portfolio</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Hi, I'm{" "}
              <span className="gradient-text">Harshavardhan L J</span>
            </h1>

            <div className="flex items-center justify-center lg:justify-start gap-2 mb-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <Code2 className="w-5 h-5 text-primary" />
              <p className="text-xl md:text-2xl text-muted-foreground">
                BCA Student | Aspiring Web Developer
              </p>
            </div>

            <p className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 animate-fade-in" style={{ animationDelay: "0.3s" }}>
              Passionate about continuous learning and building impactful web solutions. 
              I specialize in frontend development with a growing expertise in backend technologies. 
              Ready to bring creativity and dedication to the IT industry.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in" style={{ animationDelay: "0.4s" }}>
              <Button
                size="lg"
                className="gradient-bg text-white hover:opacity-90 transition-opacity animate-pulse-glow"
                onClick={() => scrollToSection("#projects")}
              >
                View Projects
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary/50 hover:bg-primary/10"
                onClick={() => scrollToSection("#contact")}
              >
                Contact Me
              </Button>
            </div>
          </div>

          {/* Right Content - Profile Image */}
          <div className="flex-1 flex justify-center lg:justify-end animate-scale-in" style={{ animationDelay: "0.3s" }}>
            <div className="relative">
              {/* Gradient Ring */}
              <div className="absolute inset-0 gradient-bg rounded-full blur-md opacity-50 animate-pulse-glow" />
              
              {/* Image Container */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full p-1 gradient-bg">
                <div className="w-full h-full rounded-full bg-card overflow-hidden flex items-center justify-center">
                  {/* Placeholder - User will upload their photo */}
                  <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground">
                    <span className="text-6xl font-bold gradient-text">H</span>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 p-3 glass-card rounded-xl animate-float">
                <Code2 className="w-6 h-6 text-primary" />
              </div>
              <div className="absolute -bottom-4 -left-4 p-3 glass-card rounded-xl animate-float" style={{ animationDelay: "1s" }}>
                <Sparkles className="w-6 h-6 text-secondary" />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-6 h-6 text-muted-foreground" />
        </div>
      </div>
    </section>
  );
};

export default Hero;