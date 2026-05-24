import TeacherCard from '../components/TeacherCard';

export default function Teachers() {
  const teachersData = [
    { id: 1, name: "Dr. Asim Khan", subject: "Advanced Web Ecosystems", experience: "10 Years", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=60" },
    { id: 2, name: "Sarah Jenkins", subject: "CSS Frameworks & UI Architecture", experience: "6 Years", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&auto=format&fit=crop&q=60" },
    { id: 3, name: "M. Ahmed", subject: "Backend Architectures & Cloud", experience: "8 Years", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&auto=format&fit=crop&q=60" },
    { id: 4, name: "Elena Rostova", subject: "Interaction Design", experience: "5 Years", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=60" }
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800">Meet Our Faculty</h2>
          <p className="text-gray-500 mt-2">Dedicated domain experts pushing technical excellence.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teachersData.map(teacher => (
            <TeacherCard key={teacher.id} teacher={teacher} />
          ))}
        </div>
      </div>
    </div>
  );
}