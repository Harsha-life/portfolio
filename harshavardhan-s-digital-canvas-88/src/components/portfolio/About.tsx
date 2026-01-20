import { GraduationCap, Calendar, MapPin } from "lucide-react";
import { useInView } from "@/hooks/useInView";

const education = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Nallamuthu Gounder Mahalingam College of Arts and Science",
    university: "Affiliated to Bharathiyar University",
    year: "2023 - 2026 (Expected)",
    location: "Pollachi",
    current: true,
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Akchaya Academy Matric Higher Secondary School",
    year: "2023",
    location: "Pollachi",
    current: false,
  },
  {
    degree: "Secondary School Leaving Certificate (SSLC)",
    institution: "Akchaya Academy Matric Higher Secondary School",
    year: "2021",
    location: "Pollachi",
    current: false,
  },
];

const About = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="about" className="py-20 relative" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(260_80%_60%/0.05),transparent_70%)]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className={`text-center mb-16 ${isInView ? "animate-fade-in" : "opacity-0"}`}>
          <h2 className="section-heading">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="section-subheading">
            Get to know more about my background, education, and passion for technology
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <div className={`space-y-6 ${isInView ? "animate-slide-in-left" : "opacity-0"}`}>
            <div className="glass-card rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-4 gradient-text">Who I Am</h3>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  I'm a <strong className="text-foreground">BCA student</strong> at Nallamuthu Gounder Mahalingam 
                  College of Arts and Science, affiliated with Bharathiyar University. My journey in 
                  technology is driven by an unwavering passion for learning and growth.
                </p>
                <p>
                  Every day, I challenge myself to learn something new - whether it's exploring a 
                  new programming concept, understanding design principles, or staying updated with 
                  the latest tech trends. This commitment to <strong className="text-foreground">continuous learning</strong> is 
                  what defines my approach to both academics and personal development.
                </p>
                <p>
                  I'm particularly interested in <strong className="text-foreground">web development</strong>, 
                  where I can combine creativity with technical skills to build meaningful digital 
                  experiences. My goal is to secure a position in the IT industry where I can 
                  contribute, grow, and make an impact.
                </p>
              </div>
            </div>
          </div>

          {/* Education Timeline */}
          <div className={`${isInView ? "animate-slide-in-right" : "opacity-0"}`}>
            <h3 className="text-2xl font-bold mb-6 gradient-text">Education</h3>
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent" />

              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div
                    key={index}
                    className="relative pl-16 group"
                    style={{ animationDelay: `${index * 0.2}s` }}
                  >
                    {/* Timeline Dot */}
                    <div className={`absolute left-4 top-2 w-4 h-4 rounded-full ${
                      edu.current ? "gradient-bg animate-pulse-glow" : "bg-muted"
                    } border-2 border-background`} />

                    {/* Card */}
                    <div className="glass-card rounded-xl p-6 group-hover:border-primary/50 transition-colors">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <GraduationCap className="w-5 h-5 text-primary" />
                          <h4 className="font-semibold text-lg">{edu.degree}</h4>
                        </div>
                        {edu.current && (
                          <span className="px-2 py-1 text-xs gradient-bg text-white rounded-full">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-foreground mb-2">{edu.institution}</p>
                      {edu.university && (
                        <p className="text-muted-foreground text-sm mb-2">{edu.university}</p>
                      )}
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {edu.year}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {edu.location}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;