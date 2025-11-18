import { skills } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

export function AboutSection() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">About Me</h2>
            <p className="max-w-[600px] text-card-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              I am a passionate and detail-oriented web developer with a knack for building elegant and efficient solutions. With a strong foundation in modern web technologies, I specialize in creating dynamic, responsive, and user-friendly applications. My goal is to transform ideas into high-quality code and deliver exceptional digital experiences.
            </p>
            <h3 className="text-2xl font-bold tracking-tighter text-primary">Services Offered</h3>
            <ul className="list-disc list-inside space-y-2 text-card-foreground/80">
              <li>Custom Web Application Development</li>
              <li>Responsive Frontend Design & Development</li>
              <li>Scalable Backend & API Development</li>
              <li>E-commerce and CMS Solutions</li>
              <li>Performance Optimization</li>
            </ul>
          </div>
          <div className="space-y-4">
             <h3 className="text-2xl font-bold tracking-tighter text-primary">My Skillset</h3>
             <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Badge key={skill} variant="secondary" className="text-sm font-medium">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
