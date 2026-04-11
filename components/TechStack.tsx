export default function TechStack() {
  return (
    <section className="px-10 py-16 text-center">

      <h2 className="text-2xl font-bold mb-4">
        Technical Tools
      </h2>
      <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
        Tools, frameworks and platforms I use to build full-stack applications and developer workflows.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

        <div className="bg-gray-900 p-6 rounded-2xl hover:scale-105 transition">
          <h3 className="font-semibold text-blue-400 mb-2">Frontend</h3>
          <p className="text-gray-400">React, Next.js, Tailwind, HTML, CSS</p>
        </div>

        <div className="bg-gray-900 p-6 rounded-2xl hover:scale-105 transition">
          <h3 className="font-semibold text-green-400 mb-2">Backend</h3>
          <p className="text-gray-400">Node.js, Express, MongoDB, REST APIs</p>
        </div>

        <div className="bg-gray-900 p-6 rounded-2xl hover:scale-105 transition">
          <h3 className="font-semibold text-sky-400 mb-2">Cloud</h3>
          <p className="text-gray-400">AWS/Azure basics, Docker, CI/CD, deployment</p>
        </div>

        <div className="bg-gray-900 p-6 rounded-2xl hover:scale-105 transition">
          <h3 className="font-semibold text-purple-400 mb-2">Tools</h3>
          <p className="text-gray-400">Git, GitHub, VS Code, Postman</p>
        </div>

      </div>

    </section>
  );
}