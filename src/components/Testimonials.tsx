import { useState } from 'react';
import { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    name: "K. Sai Kiran",
    role: "Documentation",
    content: "Participating in Avishkar 2K24 Technical Paper Presentation competition was an enriching experience that allowed me to showcase my research and technical knowledge. The event provided a platform to present innovative ideas, connect with individuals and receive valuable feedback. The event's well-structured format and engaging sessions made the experience both insightful and fulfilling. I am thankful for the opportunity to be part of this academic environment and am grateful for the experience of participating in Avishkar.",
    image: "https://picsum.photos/seed/user1/100/100"
  },
  {
    name: "Ruth G",
    role: "Documentation",
    content: "Participating in the Technical Paper Presentation at Avishkar 2K24 was an intellectually enriching experience. It provided an excellent platform to present my research, receive insightful feedback and enhance both my technical knowledge and presentation skills. Interacting with distinguished judges and like-minded innovators offered valuable perspectives, enhancing my understanding of real-world applications. The event encouraged critical thinking, innovation and academic excellence, making it a truly enriching experience. I am grateful for the opportunity and the experience.",
    image: "https://picsum.photos/seed/user2/100/100"
  },
  {
    name: "Chiluka Deepa",
    role: "Poster Designing",
    content: "I am delighted to share my experience with Avishkar 2K24 a technical paper presentation event that has significantly contributed to my academic and professional growth. Avishkar provides a unique platform for students to showcase their research, innovations and ideas, promoting critical thinking and problem-solving. Participating in Avishkar has been an enriching experience. The event focus on research and innovation motivated me to further explore my domain and share my findings with a knowledgeable audience. The feedback and insights from the judges and peers have been valuable in refining my research and presentation skills.",
    image: "https://picsum.photos/seed/user3/100/100"
  }
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 flex flex-col h-full"
          >
            <div className="flex items-center space-x-4 mb-6">
              <img 
                src={testimonial.image} 
                alt={testimonial.name} 
                className="w-16 h-16 rounded-full object-cover border-2 border-primary"
                referrerPolicy="no-referrer"
              />
              <div>
                <h4 className="font-bold text-xl text-gray-800">{testimonial.name}</h4>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </div>
            </div>
            <p className="text-gray-600 italic leading-relaxed flex-grow">
              "{testimonial.content}"
            </p>
          </div>
        ))}
      </div>
      
      <div className="flex justify-center space-x-2 mt-8">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`w-3 h-3 rounded-full transition-all ${activeIndex === index ? 'bg-primary w-8' : 'bg-gray-300'}`}
          />
        ))}
      </div>
    </div>
  );
}
