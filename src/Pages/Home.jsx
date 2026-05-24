import { Link } from 'react-router-dom';
import { ArrowRight, Award, BookOpen, Users } from 'lucide-react';

export default function Home() {
  const features = [
    { icon: <BookOpen className="w-6 h-6 text-indigo-600" />, title: "50+ Online Courses", desc: "Explore technical and business curricula designed by industry experts." },
    { icon: <Users className="w-6 h-6 text-indigo-600" />, title: "Expert Mentors", desc: "Learn directly from full-stack developers and industry leaders." },
    { icon: <Award className="w-6 h-6 text-indigo-600" />, title: "Verified Badges", desc: "Earn certificates accepted worldwide upon course completion." }
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-800 text-white py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            Advance Your Skills, <br/>Shape Your Future
          </h1>
          <p className="text-lg md:text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            Access world-class education from anywhere. Master concepts using React, Tailwind CSS, and advanced application workflows.
          </p>
          <Link to="/courses" className="inline-flex items-center bg-white text-indigo-700 px-6 py-3 rounded-full font-bold shadow-lg hover:bg-indigo-50 transition-colors gap-2">
            Explore Courses <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Featured Welcome Section */}
      <section className="max-w-7xl mx-auto py-16 px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800">Welcome to EduScholar</h2>
          <p className="text-gray-500 mt-2">Where education meets next-generation interface design.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((f, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex flex-col items-center text-center">
              <div className="bg-indigo-50 p-3 rounded-full mb-4">{f.icon}</div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">{f.title}</h3>
              <p className="text-sm text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick CTA */}
      <section className="bg-indigo-50 py-12 px-4 text-center">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">Ready to kickstart your technical transition?</h3>
        <Link to="/contact" className="inline-block bg-indigo-600 text-white font-medium px-6 py-2.js rounded-lg hover:bg-indigo-700 transition-colors shadow-md">
          Get in Touch
        </Link>
      </section>
    </div>
  );
}