import SectionTitle from '../components/SectionTitle';

export default function Gallery() {
  const images = Array.from({ length: 9 }, (_, i) => ({
    url: `https://picsum.photos/seed/avishkar_gallery_${i}/800/600`,
    alt: `Avishkar Event Image ${i + 1}`
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <SectionTitle title="Gallery" />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
        {images.map((img, index) => (
          <div 
            key={index} 
            className="group relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] bg-gray-200"
          >
            <img 
              src={img.url} 
              alt={img.alt} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <p className="text-white font-medium">AVISHKAR 2K24</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
