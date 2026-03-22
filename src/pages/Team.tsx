import SectionTitle from '../components/SectionTitle';

const team = [
  { name: "Venkat Ajay", role: "Event Coordinator", image: "https://picsum.photos/seed/team1/300/300" },
  { name: "Lohitaksh", role: "Technical Lead", image: "https://picsum.photos/seed/team2/300/300" },
  { name: "Sai Kiran", role: "Documentation Head", image: "https://picsum.photos/seed/team3/300/300" },
  { name: "Deepa", role: "Design Head", image: "https://picsum.photos/seed/team4/300/300" },
  { name: "Ruth G", role: "Public Relations", image: "https://picsum.photos/seed/team5/300/300" },
  { name: "Aneesh", role: "Logistics", image: "https://picsum.photos/seed/team6/300/300" },
];

export default function Team() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <SectionTitle title="Our Team" />
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 mt-12">
        {team.map((member, index) => (
          <div key={index} className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100 text-center group">
            <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden border-4 border-primary/20 group-hover:border-primary transition-colors">
              <img 
                src={member.image} 
                alt={member.name} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <h4 className="text-2xl font-bold text-gray-800">{member.name}</h4>
            <p className="text-primary font-medium">{member.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
