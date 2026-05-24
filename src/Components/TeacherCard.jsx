export default function TeacherCard({ teacher }) {
  return (
    <div className="bg-white rounded-xl shadow-xl p-6 text-center border border-gray-100 hover:shadow-2xl transition-shadow">
      <img className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-indigo-100 mb-4" src={teacher.image} alt={teacher.name} />
      <h3 className="text-xl font-bold text-gray-800">{teacher.name}</h3>
      <p className="text-indigo-600 font-medium text-sm mt-1">{teacher.subject}</p>
      <div className="mt-4 inline-block bg-indigo-50 text-indigo-700 text-xs px-3 py-1 rounded-full font-semibold">
        {teacher.experience} Experience
      </div>
    </div>
  );
}