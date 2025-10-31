export default function CTAFooter() {
  return (
    <footer id="buy" className="relative bg-black">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="text-2xl sm:text-3xl font-semibold text-white">Take the leap into immersive sound</h3>
            <p className="mt-3 text-white/70 max-w-xl">Experience next‑level audio with powerful noise control, Adaptive Audio, and personalized Spatial Audio.</p>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-end">
            <a
              href="#"
              className="inline-flex items-center rounded-full bg-white text-black px-6 py-3 font-medium hover:bg-white/90 transition"
            >
              Buy now
            </a>
            <a
              href="#support"
              className="inline-flex items-center rounded-full border border-white/20 px-6 py-3 text-white hover:bg-white/10 transition"
            >
              Compare models
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-white/60">
          <p>© {new Date().getFullYear()} Apple Inc. All rights reserved.</p>
          <div className="flex items-center gap-4 mt-2 sm:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Use</a>
            <a href="#" className="hover:text-white">Legal</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
