import { Waves, Shield, Battery, Bluetooth } from 'lucide-react';

const features = [
  {
    icon: Waves,
    title: 'Adaptive Audio',
    desc: 'Automatically blends Transparency and Active Noise Cancellation to tailor the sound to your environment.',
  },
  {
    icon: Shield,
    title: 'Active Noise Cancellation',
    desc: 'Block out the world with powerful ANC and focus on what matters most.',
  },
  {
    icon: Battery,
    title: 'Longer Battery Life',
    desc: 'Up to 6 hours of listening time with a single charge and 30 hours with the case.',
  },
  {
    icon: Bluetooth,
    title: 'Seamless Connectivity',
    desc: 'Effortless pairing across your Apple devices with ultra-low latency.',
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 bg-[#0b0b0b]">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-semibold text-white">A new way to hear the world</h2>
          <p className="mt-3 text-white/70">Designed to sound powerful, feel effortless, and look iconic.</p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="group rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 hover:bg-white/10 transition">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white mb-4">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-white font-medium text-lg">{title}</h3>
              <p className="text-white/70 mt-2 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
