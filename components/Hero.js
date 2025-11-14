export default function Hero({
  title = 'Power your Business With SR Consulting Services',
  intro = `Just as we excel in app and web development, our expertise in AI technologies empowers us to create intelligent and impactful solutions that drive your business forward. We also provide training.`,
  cta = 'Contact Us',
}) {
  return (
    <section
      className="relative cbg-center min-h-[calc(100vh-5rem)]"
      style={{ backgroundImage: "url('/hero.jpg')" }} 
      aria-label="Hero"
    >
      {/* dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/85 to-slate-900/85" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-28">
        <h1 className="text-white font-semibold text-4xl md:text-6xl lg:text-7xl leading-tight mb-6">
          {title}
        </h1>

        <p className="text-slate-200 text-lg md:text-xl max-w-3xl mb-4">
          {intro}
        </p>

        <p className="text-white font-semibold mb-4">
          Empower Your Tech Career — Learn, Build, Grow
        </p>

        <p className="text-slate-200 max-w-3xl leading-relaxed mb-6">
          Students get hands-on software training and reliable development services trusted by startups,
          enterprises, and jobseekers. Also, students can progress from beginner-level courses to full-stack
          development and enterprise software solutions. We help individuals and organizations level up with
          practical, project-based learning.
        </p>

        <div>
          <a
            href="/contact"
            className="inline-block px-6 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 shadow-lg hover:scale-[1.02] transition-transform"
          >
            {cta}
          </a>
        </div>
      </div>
    </section>
  );
}