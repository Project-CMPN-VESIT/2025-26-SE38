import { useNavigate } from 'react-router';
import { Sprout, Users, Calendar, BookOpen } from 'lucide-react';

export function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">


      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 via-white to-green-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div>
              <h1 className="text-5xl font-bold text-gray-800 mb-6 leading-tight">
                Bridging Communities for a{' '}
                <span className="text-green-600">Cleaner Tomorrow</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Join or organize cleanliness drives in your area. Together, we can
                create a healthier and more sustainable environment.
              </p>
              <button
                onClick={() => navigate('/get-involved')}
                className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors inline-flex items-center gap-2"
              >
                Get Started
                <Sprout className="size-5" />
              </button>
            </div>

            {/* Hero Image */}
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1668458278788-276731ebac9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMGVudmlyb25tZW50JTIwbmF0dXJlJTIwZ3JlZW58ZW58MXx8fHwxNzcxNTE0NTYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Clean Environment"
                className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Users className="size-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-800">5000+</p>
                    <p className="text-sm text-gray-600">Active Volunteers</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          How You Can Contribute
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Learn Clean Practices */}
          <div
            onClick={() => navigate('/educational-content')}
            className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-green-500 hover:shadow-xl transition-all cursor-pointer group"
          >
            <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-green-500 transition-colors">
              <BookOpen className="size-7 text-green-600 group-hover:text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              Learn Clean Practices
            </h3>
            <p className="text-gray-600">
              Understand waste segregation, recycling methods, and sustainable
              practices to make a real impact.
            </p>
          </div>

          {/* Join a Drive */}
          <div
            onClick={() => navigate('/get-involved')}
            className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-green-500 hover:shadow-xl transition-all cursor-pointer group"
          >
            <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-green-500 transition-colors">
              <Users className="size-7 text-green-600 group-hover:text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              Join a Drive
            </h3>
            <p className="text-gray-600">
              Find ongoing cleanliness drives in your area and volunteer to make
              your community cleaner.
            </p>
          </div>

          {/* Start a Drive */}
          <div
            onClick={() => navigate('/start-drive-guidance')}
            className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-green-500 hover:shadow-xl transition-all cursor-pointer group"
          >
            <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-green-500 transition-colors">
              <Calendar className="size-7 text-green-600 group-hover:text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              Start a Drive
            </h3>
            <p className="text-gray-600">
              Organize a cleanliness drive in your locality and inspire others to
              join the movement.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-green-500 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Make a Difference?
          </h2>
          <p className="text-green-50 text-lg mb-8 max-w-2xl mx-auto">
            Whether you want to volunteer or organize, SwachhSetu makes it easy
            to contribute to a cleaner environment.
          </p>
          <button
            onClick={() => navigate('/get-involved')}
            className="bg-white text-green-600 hover:bg-green-50 px-8 py-4 rounded-xl font-semibold text-lg transition-colors"
          >
            Explore Opportunities
          </button>
        </div>
      </section>
    </div>
  );
}
