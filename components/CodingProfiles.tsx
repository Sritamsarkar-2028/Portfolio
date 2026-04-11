export default function CodingProfiles() {
  return (
    <section className="px-10 py-16 text-center">

      <h2 className="text-2xl font-bold mb-6">
        Coding Profiles
      </h2>
      <p className="text-gray-400 max-w-2xl mx-auto mb-10">
        Active on competitive and collaborative platforms—sharing interview-ready problem solving and real-world code.
      </p>

      <div className="grid gap-6 md:grid-cols-3">
        <a
          href="#"
          className="group block overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-gray-950 to-black p-6 text-left shadow-xl transition hover:-translate-y-1 hover:border-blue-400"
        >
          <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500 text-white shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-6 w-6">
              <path fill="currentColor" d="M4 4h16v16H4z" opacity=".1" />
              <path fill="currentColor" d="M7 7h10v2H7zm0 4h10v2H7zm0 4h6v2H7z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">LeetCode</h3>
          <p className="text-gray-400">Challenge yourself with algorithms and data structure problems across all difficulty levels.</p>
        </a>

        <a
          href="#"
          className="group block overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-gray-950 to-black p-6 text-left shadow-xl transition hover:-translate-y-1 hover:border-green-400"
        >
          <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-green-500 text-white shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-6 w-6">
              <path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.5 15.5l-1.4 1.4L12 13.4l-2.1 5.5-1.4-1.4 2.5-6.6-2.5-2.5 1.4-1.4L12 10.6l2.1-2.1 1.4 1.4-2.5 2.5 2.5 6.6z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">GitHub</h3>
          <p className="text-gray-400">Host polished projects, collaborate on code, and showcase version-controlled work.</p>
        </a>

        <a
          href="#"
          className="group block overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-gray-950 to-black p-6 text-left shadow-xl transition hover:-translate-y-1 hover:border-purple-400"
        >
          <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-500 text-white shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-6 w-6">
              <path fill="currentColor" d="M4 4h16v16H4z" opacity=".1" />
              <path fill="currentColor" d="M7 16l5-8 5 8H7z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">Codeforces</h3>
          <p className="text-gray-400">Compete in timed contests and sharpen speed, logic, and competitive programming instincts.</p>
        </a>
      </div>

    </section>
  );
}
