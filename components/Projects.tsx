import { projects } from "@/data/projects";
import { links } from "@/data/links";

export default function Projects() {
  return (
    <section id="projects" className="px-10 py-16">

      <h2 className="text-2xl font-bold text-center mb-10">
        Featured Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-8">

        {projects.map((proj, index) => (
          <div
            key={index}
            className="bg-gray-900 p-6 rounded-2xl hover:scale-105 transition"
          >
            <h3 className="text-xl font-semibold mb-2">
              {proj.title}
            </h3>

            <p className="text-gray-400 mb-4">
              {proj.description}
            </p>

            <div className="mb-4 flex flex-wrap gap-2">
              {proj.tech?.map((tech, idx) => (
                <span
                  key={idx}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <a
              href={proj.link === "#" ? links.github : proj.link}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 bg-white text-black rounded-full text-sm inline-block"
            >
              {proj.link === "#" ? "View on GitHub" : "View Project"}
            </a>
          </div>
        ))}

      </div>
    </section>
  );
}