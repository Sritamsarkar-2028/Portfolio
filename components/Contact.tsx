import { links } from "@/data/links";

export default function Contact() {
  return (
    <section id="contact" className="px-10 py-16 text-center">

      <h2 className="text-2xl font-bold mb-6">
        Contact Me
      </h2>

      <div className="flex justify-center gap-4 flex-wrap">

        <a href={links.email}
          target="_blank"
          rel="noreferrer"
          className="px-6 py-2 bg-white text-black rounded-full hover:scale-105 transition">
          Email
        </a>

        <a href={links.linkedin} target="_blank" rel="noreferrer"
          className="px-6 py-2 border border-gray-600 rounded-full hover:scale-105 transition">
          LinkedIn
        </a>

        <a href={links.github} target="_blank"
          className="px-6 py-2 border border-gray-600 rounded-full">
          GitHub
        </a>

      </div>

      <p className="text-gray-500 mt-6 text-sm">
        Email address: <span className="text-white">sritamsarkar66@gmail.com</span>
      </p>
    </section>
  );
}