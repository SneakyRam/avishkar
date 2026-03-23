import SectionTitle from '../components/SectionTitle';
import Countdown from '../components/Countdown';
import Testimonials from '../components/Testimonials';

export default function Home() {
  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ 
            backgroundImage: 'url("https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80")',
          }}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/50 via-gray-900/70 to-gray-900/80 z-1" />
        
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <div className="mb-6 flex items-center justify-center space-x-2">
            <div className="h-1 w-12 bg-gradient-to-r from-transparent to-white/60"></div>
            <span className="text-white/80 text-sm font-semibold tracking-widest uppercase">Welcome to</span>
            <div className="h-1 w-12 bg-gradient-to-l from-transparent to-white/60"></div>
          </div>
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tight leading-tight drop-shadow-lg">
            Avishkar 2K26
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light">
            IEEE VBIT's flagship technical innovation and presentation competition
          </p>
          <button className="group relative bg-white text-primary px-10 md:px-14 py-4 rounded-full text-lg md:text-xl font-semibold hover:shadow-2xl transition-all duration-300 hover:scale-105 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <span className="relative group-hover:text-white">Register Now</span>
          </button>
        </div>
      </section>

      {/* Countdown Section */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <SectionTitle title="Event Starts In" />
        <div className="bg-gradient-to-r from-primary/5 via-transparent to-primary/5 p-12 rounded-2xl border border-primary/10 backdrop-blur-sm">
          <Countdown />
        </div>
      </section>

      {/* About Section Preview */}
      <section className="max-w-7xl mx-auto px-4 text-center py-12">
        <SectionTitle title="About Avishkar" />
        <div className="bg-white rounded-2xl p-10 md:p-14 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
          <p className="text-lg md:text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed font-light">
            Avishkar, the flagship event of IEEE - VBIT SB, is a Technical Paper Presentation competition held exclusively for the freshmen of VBIT. In the year 2011, Avishkar was awarded the esteemed <span className="font-semibold text-primary">'Darrel Chong Gold Student Activity Award'</span> in recognition of conducting Avishkar consecutively for five years. Avishkar significantly contributes to the experience of first-year VBIT students by offering a platform where they can present their innovative ideas and improve their communication abilities through technical presentations.
          </p>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <SectionTitle title="Gallery" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="group relative rounded-2xl overflow-hidden shadow-lg aspect-video border border-gray-200 hover:shadow-2xl transition-all duration-500">
              <img 
                src={`https://picsum.photos/seed/gallery${i}/800/450`} 
                alt="Gallery Preview" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gradient-to-b from-primary/5 to-primary/10 py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4">
          <SectionTitle title="Testimonials" />
          <Testimonials />
        </div>
      </section>
    </div>
  );
}
