import Spline from '@splinetool/react-spline';

export default function Hero3D() {
  return (
    <section className="relative pt-20 bg-gradient-to-b from-black to-[#0b0b0b]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 items-center min-h-[80vh]">
          <div className="relative z-10">
            <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-white">
              AirPods Pro
            </h1>
            <p className="mt-4 text-lg sm:text-xl text-white/70 max-w-xl">
              Immersive sound. Adaptive audio. A leap in active noise cancellation, transparency, and spatial audio. All in a sleek, iconic design.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#buy"
                className="inline-flex items-center rounded-full bg-white text-black px-6 py-3 font-medium hover:bg-white/90 transition"
              >
                Buy
              </a>
              <a
                href="#features"
                className="inline-flex items-center rounded-full border border-white/20 px-6 py-3 text-white hover:bg-white/10 transition"
              >
                Learn more
              </a>
            </div>
          </div>

          <div className="relative h-[60vh] sm:h-[70vh] lg:h-[80vh]">
            <div className="absolute inset-0 rounded-3xl overflow-hidden">
              <Spline scene="https://prod.spline.design/4JFCLsE5jz72cZzw/scene.splinecode" style={{ width: '100%', height: '100%' }} />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
