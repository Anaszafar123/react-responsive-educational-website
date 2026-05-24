export default function CourseCard({ course }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 flex flex-col justify-between">
      <div>
        <img className="h-48 w-full object-cover" src={course.image} alt={course.name} />
        <div className="p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">{course.name}</h3>
          <p className="text-sm text-gray-500 mb-4">Instructor: <span className="font-medium text-gray-700">{course.instructor}</span></p>
          <div className="flex justify-between text-sm text-indigo-600 font-medium">
            <span>Duration: {course.duration}</span>
          </div>
        </div>
      </div>
      <div className="px-6 pb-6 pt-2 border-t border-gray-100 flex items-center justify-between bg-gray-50">
        <span className="text-2xl font-bold text-gray-900">{course.price}</span>
        <button className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 shadow-md transition-colors">Enroll Now</button>
      </div>
    </div>
  );
}