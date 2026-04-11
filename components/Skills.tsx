export default function Skills() {
  return (
    <section id="skills" className="px-10 py-16">

      <h2 className="text-3xl font-bold text-center mb-4">
        Interview-Ready Skills
      </h2>
      <p className="text-center text-gray-400 max-w-3xl mx-auto mb-12">
        Full-stack development with cloud-enabled delivery and problem solving that stands out in technical interviews.
      </p>

      <div className="grid md:grid-cols-3 gap-8">

        <div className="bg-gray-900 p-6 rounded-2xl text-center hover:scale-105 transition">
          <h3 className="text-lg font-semibold mb-2">Full-Stack Development</h3>
          <p className="text-gray-400">React, Next.js, Node.js, Express, MongoDB, REST APIs, responsive UI and backend service design.</p>
        </div>

        <div className="bg-gray-900 p-6 rounded-2xl text-center hover:scale-105 transition">
          <h3 className="text-lg font-semibold mb-2">Cloud & DevOps</h3>
          <p className="text-gray-400">AWS/Azure fundamentals, Docker, CI/CD pipelines, container deployment, scalable infrastructure.</p>
        </div>

        <div className="bg-gray-900 p-6 rounded-2xl text-center hover:scale-105 transition">
          <h3 className="text-lg font-semibold mb-2">DSA & Problem Solving</h3>
          <p className="text-gray-400">Algorithms, data structures, complexity analysis, interview patterns, optimization and system thinking.</p>
        </div>

      </div>

    </section>
  );
}
