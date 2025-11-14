export default function Servicesandtech({
  title = 'SR IT Services & Technologies',
  subtitle = `Your Trusted IT Partner, Delivering Comprehensive Services and Customized Solutions to
Accelerate Business Growth and Achieve Excellence for organizations also On-Project
training and placements for the Students.`,
  kicker = 'Students to get hands-on software training and reliable development services trusted by startups, enterprises, and jobseekers.',
}) {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="flex justify-center">
        <div className="w-full max-w-4xl text-center">
          {/* Big title */}
          <h1 className="text-[#2b235b] font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight tracking-tight mb-8">
            {title}
          </h1>

          {/* Multi-line subtitle styled to look like the screenshot */}
          <p className="text-slate-500 text-lg sm:text-xl md:text-2xl lg:text-2xl leading-relaxed md:leading-relaxed font-semibold mb-8 whitespace-pre-line">
            {subtitle}
          </p>

          {/* Small kicker paragraph */}
          <p className="text-slate-400 text-sm sm:text-base md:text-base max-w-3xl mx-auto">
            {kicker}
          </p>
        </div>
      </div>
    </section>
  );
}