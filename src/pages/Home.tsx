import SectionTitle from '../components/SectionTitle';
import Countdown from '../components/Countdown';
import Testimonials from '../components/Testimonials';

export default function Home() {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ 
            backgroundImage: 'url("https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80")',
            filter: 'brightness(0.3)'
          }}
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-8 tracking-tight">
            Avishkar 2K26
          </h1>
          <button className="bg-white text-gray-900 px-12 py-4 rounded-full text-2xl font-bold hover:bg-primary hover:text-white transition-all shadow-2xl">
            Register
          </button>
        </div>
      </section>

      {/* Countdown Section */}
      <section className="max-w-7xl mx-auto px-4">
        <SectionTitle title="Event Starts In" />
        <Countdown />
      </section>

      {/* About Section Preview */}
      <section className="max-w-7xl mx-auto px-4 text-center">
        <SectionTitle title="About Avishkar" />
        <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
          Avishkar, the flagship event of IEEE - VBIT SB, is a Technical Paper Presentation competition held exclusively for the freshmen of VBIT. In the year 2011, Avishkar was awarded the esteemed 'Darrel Chong Gold Student Activity Award' in recognition of conducting Avishkar consecutively for five years. Avishkar significantly contributes to the experience of first-year VBIT students by offering a platform where they can present their innovative ideas and improve their communication abilities through technical presentations.
        </p>
      </section>

      {/* Gallery Preview */}
      <section className="max-w-7xl mx-auto px-4">
        <SectionTitle title="Gallery" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="rounded-2xl overflow-hidden shadow-lg aspect-video">
              <img 
                src={`https://picsum.photos/seed/gallery${i}/800/450`} 
                alt="Gallery Preview" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-primary/5 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <SectionTitle title="Testimonials" />
          <Testimonials />
        </div>
      </section>
    </div>
  );
}
