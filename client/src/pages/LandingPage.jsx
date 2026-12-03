
import React from 'react';

const destinations = [
  {
    name: 'New York',
    country: 'USA',
    label: 'Popular this week',
    image:
      'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=700',
  },
  {
    name: 'Kyiv',
    country: 'Ukraine',
    label: 'Top pick',
    image:
      'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=700',
  },
  {
    name: 'Santorini',
    country: 'Greece',
    label: 'Top pick',
    image:
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=700',
  },
];

const Landing = () => {
  return (
   <main className="min-h-screen w-full bg-white text-[#252525]">

      <div
        className="relative min-h-screen w-full overflow-hidden bg-cover bg-center"
        style={{
      backgroundImage: `
  linear-gradient(
    rgba(255, 255, 255, 0.88),
    rgba(255, 255, 255, 0.30)
  ),
  url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=2000')
`,
        }}
      >
        {/* Background overlay */}
       <div className="absolute inset-0 backdrop-blur-[1px]" />
        <div className="relative z-10">

          {/* Navbar */}
          <nav className="mx-auto flex max-w-[1300px] items-center justify-between px-5 py-7 sm:px-10 lg:px-14">

            <a href="#" className="text-2xl font-black italic tracking-tight text-[#172936]">
              TripWise
            </a>

            <div className="hidden items-center gap-10 text-sm font-medium text-[#172936] md:flex">
              <a href="#" className="transition hover:opacity-60">Home</a>
              <a href="#features" className="transition hover:opacity-60">Tools</a>
              <a href="#about" className="transition hover:opacity-60">About Us</a>
              <a href="#pricing" className="transition hover:opacity-60">Pricing</a>
            </div>

            <div className="flex items-center gap-3">
              <button className="hidden px-3 py-2 text-sm font-semibold text-[#172936] sm:block">
                Sign In
              </button>

              <button className="rounded-2xl bg-[#263d4e] px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#172936]">
                Sign Up
              </button>
            </div>
          </nav>

          {/* Hero */}
          <section className="mx-auto flex max-w-[1050px] flex-col items-center px-5 pb-16 pt-12 text-center sm:pt-16">

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[#101c25] sm:text-5xl md:text-6xl lg:text-[66px]">
              Plan your Travel with AI
              <span className="ml-2 inline-block text-[#263d4e]">✦</span>
            </h1>

            <p className="mt-5 max-w-[650px] text-base font-medium leading-relaxed text-[#142936] sm:text-xl">
              Experience a smarter way to explore the world with AI-powered
              planning built around your interests.
            </p>

            {/* Search bar */}
            <form
              className="mt-20 flex w-full max-w-[800px] items-center gap-3 rounded-[24px] border border-white/70 bg-white/95 p-2 shadow-[0_15px_45px_rgba(15,35,50,0.20)] backdrop-blur-xl sm:mt-24"
              onSubmit={(e) => {
                e.preventDefault();
                document.getElementById('discover')?.scrollIntoView({
                  behavior: 'smooth',
                });
              }}
            >
              <span className="pl-3 text-3xl font-light text-gray-700">+</span>

              <input
                type="text"
                placeholder="Where do you want to go?"
                className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm text-gray-800 outline-none placeholder:text-gray-500 sm:text-base"
              />

              <button
                type="button"
                aria-label="Voice search"
                className="hidden px-2 text-xl text-gray-700 sm:block"
              >
                ♩
              </button>

              <button
                type="submit"
                aria-label="Search destinations"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#263d4e] text-2xl text-white shadow-md transition hover:bg-[#142936]"
              >
                ↑
              </button>
            </form>

            {/* Popular destinations */}
            <div id="discover" className="mt-7 w-full max-w-[800px] text-left">

              <h2 className="mb-6 text-xl font-bold text-white drop-shadow-md">
                Popular Destinations
              </h2>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                {destinations.map((place) => (
                  <article
                    key={place.name}
                    className="group rounded-[23px] border border-white/70 bg-white p-3 shadow-[0_12px_35px_rgba(15,35,50,0.20)] transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
                  >

                    <div className="relative overflow-hidden rounded-[17px]">
                      <img
                        src={place.image}
                        alt={place.name}
                        className="h-[175px] w-full object-cover transition duration-500 group-hover:scale-105"
                      />

                      <button
                        aria-label={`Save ${place.name}`}
                        className="absolute right-3 top-3 rounded-full bg-black/10 p-2 text-xl text-white backdrop-blur-sm"
                      >
                        ♧
                      </button>
                    </div>

                    <h3 className="mt-3 text-xl font-bold tracking-tight text-[#111827]">
                      {place.name}
                      <span className="ml-1 font-medium">
                        , {place.country}
                      </span>
                    </h3>

                    <p className="mt-2 text-xs text-gray-500">
                      {place.label} ✧
                    </p>

                    <button className="mt-3 w-full rounded-xl border border-[#172d3d] bg-[#30475a] py-2 text-sm font-medium text-white transition hover:bg-[#172d3d]">
                      Plan a trip
                    </button>

                  </article>
                ))}

              </div>
            </div>


            
          </section>
        </div>
      </div>
    </main>
  );
};

export default Landing;
