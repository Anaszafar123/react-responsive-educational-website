import CourseCard from '../components/CourseCard';

export default function Courses() {
  const courseData = [
    { id: 1, name: "React Application Architecture", instructor: "Dr. Asim Khan", duration: "8 Weeks", price: "$99", image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&auto=format&fit=crop&q=60" },
    { id: 2, name: "Tailwind CSS Responsive Workflows", instructor: "Sarah Jenkins", duration: "4 Weeks", price: "$49", image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=500&auto=format&fit=crop&q=60" },
    { id: 3, name: "Full-Stack Node.js & Databases", instructor: "M. Ahmed", duration: "12 Weeks", price: "$149", image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&auto=format&fit=crop&q=60" },
    { id: 4, name: "UI/UX Prototyping Essentials", instructor: "Elena Rostova", duration: "6 Weeks", price: "$79", image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=500&auto=format&fit=crop&q=60" }
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800">Our Premium Catalog</h2>
          <p className="text-gray-500 mt-2">Dynamic components populated seamlessly via Props mapping.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {courseData.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </div>
  );
}