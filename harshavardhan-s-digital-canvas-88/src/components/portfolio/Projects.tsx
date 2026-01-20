import { ExternalLink, Github, Users, ShoppingCart, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useInView } from "@/hooks/useInView";

const projects = [
  {
    title: "Real Time Freelancer Assignment and Monitoring System",
    description:
      "A comprehensive platform enabling students to work on company-assigned tasks and receive payment for completed work. Features include assignment tracking, progress monitoring, and secure payment integration.",
    techStack: ["HTML", "CSS", "JavaScript", "PHP"],
    icon: Users,
    gradient: "from-purple-500 to-indigo-500",
  },
  {
    title: "E-Commerce Website – Online Crackers Store",
    description:
      "An online platform developed during a 10-day IIC program, allowing customers to browse and purchase crackers easily. Includes product catalog, cart functionality, and order management.",
    techStack: ["HTML", "CSS", "JavaScript", "PHP"],
    icon: ShoppingCart,
    gradient: "from-orange-500 to-red-500",
  },
  {
    title: "E-Commerce Website – Farm2Home",
    description:
      "A direct-to-consumer marketplace connecting farms with customers. Enables farmers to list their products and consumers to purchase fresh produce directly, promoting sustainable agriculture.",
    techStack: ["HTML", "CSS", "JavaScript", "PHP"],
    icon: Leaf,
    gradient: "from-green-500 to-emerald-500",
  },
];

const Projects = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="projects" className="py-20 relative" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(260_80%_60%/0.08),transparent_60%)]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className={`text-center mb-16 ${isInView ? "animate-fade-in" : "opacity-0"}`}>
          <h2 className="section-heading">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subheading">
            Showcasing my academic and personal projects that demonstrate my skills and passion
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={project.title}
                className={`glass-card rounded-2xl overflow-hidden group hover:border-primary/50 transition-all duration-300 ${
                  isInView ? "animate-fade-in-up" : "opacity-0"
                }`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Project Header */}
                <div className={`p-6 bg-gradient-to-r ${project.gradient} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="relative z-10 flex items-center gap-3">
                    <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-medium bg-muted rounded-full text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 border-primary/30 hover:bg-primary/10"
                      disabled
                    >
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 border-primary/30 hover:bg-primary/10"
                      disabled
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Demo
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;