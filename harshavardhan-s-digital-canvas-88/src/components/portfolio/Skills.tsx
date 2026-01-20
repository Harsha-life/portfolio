import { Code, Wrench, Heart, Palette, Brain, Lightbulb, Users, Leaf } from "lucide-react";
import { useInView } from "@/hooks/useInView";

const technicalSkills = [
  { name: "HTML", level: 85 },
  { name: "CSS", level: 80 },
  { name: "JavaScript", level: 70 },
  { name: "PHP", level: 60 },
  { name: "Python", level: 50 },
  { name: "C", level: 55 },
  { name: "UI/UX Design", level: 65 },
];

const tools = [
  { name: "MS Office", icon: "📊" },
  { name: "AI Tools & Prompt Engineering", icon: "🤖" },
  { name: "Photoshop", icon: "🎨" },
  { name: "Canva", icon: "✨" },
  { name: "Figma", icon: "🎯" },
];

const softSkills = [
  { name: "Leadership", icon: Users, description: "Leading teams effectively" },
  { name: "Creative Problem Solving", icon: Brain, description: "Finding innovative solutions" },
  { name: "Positive Attitude", icon: Heart, description: "Maintaining optimism" },
  { name: "Team Motivation", icon: Lightbulb, description: "Inspiring others" },
  { name: "Sustainable Innovation", icon: Leaf, description: "Eco-conscious thinking" },
];

const Skills = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="skills" className="py-20 relative" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,hsl(220_80%_55%/0.08),transparent_60%)]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className={`text-center mb-16 ${isInView ? "animate-fade-in" : "opacity-0"}`}>
          <h2 className="section-heading">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="section-subheading">
            A blend of technical expertise, creative tools, and interpersonal abilities
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Technical Skills */}
          <div className={`glass-card rounded-2xl p-6 ${isInView ? "animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: "0.1s" }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl gradient-bg">
                <Code className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold">Technical Skills</h3>
            </div>

            <div className="space-y-4">
              {technicalSkills.map((skill, index) => (
                <div key={skill.name} style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">{skill.name}</span>
                    <span className="text-sm text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full gradient-bg rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: isInView ? `${skill.level}%` : "0%",
                        transitionDelay: `${index * 0.1}s`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tools & Technologies */}
          <div className={`glass-card rounded-2xl p-6 ${isInView ? "animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: "0.2s" }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl gradient-bg">
                <Wrench className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold">Tools & Technologies</h3>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {tools.map((tool, index) => (
                <div
                  key={tool.name}
                  className="p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-2xl mb-2">{tool.icon}</div>
                  <p className="text-sm font-medium group-hover:text-primary transition-colors">
                    {tool.name}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div className={`glass-card rounded-2xl p-6 ${isInView ? "animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: "0.3s" }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl gradient-bg">
                <Palette className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold">Soft Skills</h3>
            </div>

            <div className="space-y-3">
              {softSkills.map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <div
                    key={skill.name}
                    className="flex items-center gap-3 p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors group"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <Icon className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                    <div>
                      <p className="font-medium text-sm">{skill.name}</p>
                      <p className="text-xs text-muted-foreground">{skill.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;