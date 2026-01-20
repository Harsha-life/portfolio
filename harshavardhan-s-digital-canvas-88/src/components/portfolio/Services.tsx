import { Layout, Server, GraduationCap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useInView } from "@/hooks/useInView";

const services = [
  {
    title: "Frontend Web Development",
    description:
      "Creating responsive, user-friendly websites using modern technologies. I build clean, accessible interfaces that look great on all devices.",
    features: ["Responsive Design", "Modern UI/UX", "Cross-browser Compatible", "Performance Optimized"],
    icon: Layout,
  },
  {
    title: "Basic Backend Development",
    description:
      "Building simple yet functional backend logic with PHP. I can set up database connectivity, user authentication, and CRUD operations.",
    features: ["PHP Development", "Database Integration", "Form Handling", "Basic APIs"],
    icon: Server,
  },
  {
    title: "Student Mini-Project Assistance",
    description:
      "Helping fellow students with their academic projects. From concept to completion, I provide guidance and hands-on development support.",
    features: ["Project Planning", "Code Development", "Documentation", "Mentoring"],
    icon: GraduationCap,
  },
];

const Services = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="py-20 relative" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(280_70%_55%/0.05),transparent_60%)]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className={`text-center mb-16 ${isInView ? "animate-fade-in" : "opacity-0"}`}>
          <h2 className="section-heading">
            My <span className="gradient-text">Services</span>
          </h2>
          <p className="section-subheading">
            I offer a range of services to help bring your ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className={`glass-card rounded-2xl p-8 group hover:border-primary/50 transition-all duration-300 ${
                  isInView ? "animate-fade-in-up" : "opacity-0"
                }`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Icon */}
                <div className="mb-6 inline-flex">
                  <div className="p-4 rounded-2xl gradient-bg group-hover:animate-pulse-glow transition-all">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-6">{service.description}</p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full gradient-bg" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  variant="ghost"
                  className="w-full group/btn hover:bg-primary/10"
                  onClick={scrollToContact}
                >
                  Get in Touch
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;