
const services = [
  {
    number: "01",
    title: "Ansiedad y estrés",
    description:
      "Un espacio para comprender lo que sientes y desarrollar herramientas para afrontar las dificultades.",
  },
  {
    number: "02",
    title: "Autoestima",
    description:
      "Trabajar en la relación contigo misma, fortalecer la confianza y aprender a valorarte.",
  },
  {
    number: "03",
    title: "Gestión emocional",
    description:
      "Aprender a reconocer, comprender y gestionar tus emociones desde el autocuidado.",
  },
  {
    number: "04",
    title: "Crecimiento personal",
    description:
      "Un acompañamiento para conocerte mejor y avanzar hacia una vida más consciente.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAF6F0] text-[#51443D]">
      {/* NAVEGACIÓN */}
      <header className="sticky top-0 z-50 border-b border-[#E9DED4] bg-[#FAF6F0]/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#" className="text-xl font-semibold tracking-wide">
            Patricia<span className="text-[#C77D67]">.</span>
            <span className="ml-2 text-xs font-normal tracking-widest">
              PSICOLOGÍA
            </span>
          </a>

          <div className="hidden items-center gap-8 text-sm md:flex">
            <a href="#inicio" className="hover:text-[#C77D67]">Inicio</a>
            <a href="#sobre-mi" className="hover:text-[#C77D67]">Sobre mí</a>
            <a href="#servicios" className="hover:text-[#C77D67]">Servicios</a>
            <a href="#contacto" className="rounded-full bg-[#B96F5C] px-6 py-3 text-white transition hover:bg-[#985847]">
              Contactar
            </a>
          </div>

          <a href="#contacto" className="text-sm font-medium md:hidden">
            Contactar ↗
          </a>
        </nav>
      </header>

      {/* PORTADA */}
      <section id="inicio" className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
        <div className="order-2 space-y-7 md:order-1">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#B96F5C]">
            Un espacio para ti
          </p>

          <h1 className="font-serif text-5xl leading-[1.15] md:text-7xl">
            A veces, el primer paso es{" "}
            <span className="italic text-[#B96F5C]">escucharte.</span>
          </h1>

          <p className="max-w-lg text-lg leading-8 text-[#81736A]">
            Soy Patricia y quiero ofrecerte un espacio seguro donde puedas
            conocerte, comprender lo que sientes y cuidar de tu bienestar
            emocional.
          </p>

          <div className="flex flex-wrap gap-4 pt-3">
            <a href="#contacto" className="rounded-full bg-[#B96F5C] px-8 py-4 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-[#985847]">
              Contactar conmigo ↗
            </a>
            <a href="#sobre-mi" className="rounded-full border border-[#CDBBB0] px-8 py-4 text-sm transition hover:bg-[#F0E7DE]">
              Conóceme
            </a>
          </div>

          <p className="pt-4 text-xs tracking-wide text-[#A39489]">
            TERAPIA PRESENCIAL · TERAPIA ONLINE
          </p>
        </div>

        <div className="order-1 md:order-2">
          <div className="relative mx-auto max-w-md">
            <div className="absolute -bottom-5 -left-5 h-full w-full rounded-t-[48%] rounded-b-[10rem] bg-[#E8D3C8]" />
            <img
              src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900&q=85"
              alt="Naturaleza y luz cálida que transmiten tranquilidad"
              className="relative h-[440px] w-full rounded-t-[48%] rounded-b-[10rem] object-cover md:h-[570px]"
            />
            <div className="absolute -bottom-8 right-0 rounded-2xl bg-white/95 p-5 shadow-lg md:-right-8">
              <p className="font-serif text-xl italic text-[#B96F5C]">
                Tu bienestar importa.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FRASE */}
      <section className="bg-[#EEDFD5] px-6 py-20 text-center">
        <p className="mx-auto max-w-3xl font-serif text-3xl leading-relaxed md:text-4xl">
          "No tienes que tenerlo todo claro para empezar a cuidarte."
        </p>
        <p className="mt-6 text-xs uppercase tracking-[0.25em] text-[#98796B]">
          Un camino que comienza contigo
        </p>
      </section>

      {/* SOBRE MÍ */}
      <section id="sobre-mi" className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 md:grid-cols-2">
        <div>
          <img
            src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=900&q=85"
            alt="Espacio cálido y natural"
            className="h-[430px] w-full rounded-[48%_48%_12px_12px] object-cover"
          />
        </div>

        <div className="space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#B96F5C]">
            Un poquito sobre mí
          </p>
          <h2 className="font-serif text-4xl leading-tight md:text-5xl">
            Hola, soy Patricia.
          </h2>
          <p className="leading-8 text-[#81736A]">
            Creo en la importancia de tener un espacio en el que poder
            expresarte sin miedo a ser juzgada, donde tus emociones tengan
            cabida y puedas avanzar a tu propio ritmo.
          </p>
          <p className="leading-8 text-[#81736A]">
            Mi objetivo es acompañarte desde la escucha, el respeto y la
            cercanía, teniendo en cuenta tu historia y tus necesidades.
          </p>
          <a href="#contacto" className="inline-block border-b border-[#B96F5C] pb-2 text-sm font-medium text-[#B96F5C]">
            Me gustaría conocerte ↗
          </a>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="bg-[#F0E7DE] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#B96F5C]">
              Cómo puedo acompañarte
            </p>
            <h2 className="font-serif text-4xl md:text-5xl">
              Un espacio para trabajar en ti.
            </h2>
            <p className="mt-5 leading-7 text-[#81736A]">
              Cada persona y cada proceso son diferentes. Estos son algunos
              de los ámbitos en los que podemos trabajar.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <article key={service.number} className="rounded-2xl bg-[#FAF6F0] p-8 transition hover:-translate-y-2 hover:shadow-lg">
                <span className="text-sm text-[#C77D67]">{service.number}</span>
                <h3 className="mt-8 font-serif text-2xl">
                  {service.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[#81736A]">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MODALIDADES */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-14 text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#B96F5C]">
            Encuentra tu espacio
          </p>
          <h2 className="font-serif text-4xl md:text-5xl">
            La terapia, a tu manera.
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <article className="overflow-hidden rounded-3xl bg-white">
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&q=85"
              alt="Interior acogedor para una consulta"
              className="h-64 w-full object-cover"
            />
            <div className="p-8">
              <h3 className="font-serif text-3xl">Presencial</h3>
              <p className="mt-4 leading-7 text-[#81736A]">
                Un espacio tranquilo y acogedor donde poder conversar y
                trabajar en tu bienestar.
              </p>
            </div>
          </article>

          <article className="overflow-hidden rounded-3xl bg-white">
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&q=85"
              alt="Espacio de trabajo para sesiones online"
              className="h-64 w-full object-cover"
            />
            <div className="p-8">
              <h3 className="font-serif text-3xl">Online</h3>
              <p className="mt-4 leading-7 text-[#81736A]">
                Un acompañamiento desde donde estés, con comodidad,
                flexibilidad y cercanía.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="bg-[#E8D3C8] px-6 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#985847]">
            Estoy aquí para escucharte
          </p>
          <h2 className="font-serif text-4xl leading-tight md:text-6xl">
            ¿Empezamos este camino?
          </h2>
          <p className="mx-auto mt-7 max-w-xl leading-8 text-[#766056]">
            Si sientes que ha llegado el momento de dedicarte un espacio,
            estaré encantada de que podamos hablar.
          </p>
          <a href="mailto:" className="mt-9 inline-block rounded-full bg-[#B96F5C] px-10 py-4 text-sm font-medium text-white transition hover:bg-[#985847]">
            Solicitar información ↗
          </a>
        </div>
      </section>

      {/* PIE */}
      <footer className="bg-[#51443D] px-6 py-10 text-center text-[#F8F2EA]">
        <p className="font-serif text-2xl">Patricia.</p>
        <p className="mt-2 text-xs tracking-[0.2em]">
          PSICOLOGÍA · BIENESTAR EMOCIONAL
        </p>
        <p className="mt-6 text-xs text-[#D4C5BB]">
          ©  Patricia. Todos los derechos reservados.
        </p>
      </footer>
    </main>
  );
}
