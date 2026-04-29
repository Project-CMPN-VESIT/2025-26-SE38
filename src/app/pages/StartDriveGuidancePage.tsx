import { useNavigate } from 'react-router';
import {
  MapPin,
  FileCheck,
  Calendar,
  Package,
  Share2,
  Users,
  Sparkles,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function StartDriveGuidancePage() {
  const navigate = useNavigate();
  const { user, setShowAuthModal } = useAuth();

  const steps = [
    {
      number: 1,
      icon: MapPin,
      title: 'Identify the Location',
      description:
        'Select an area that needs cleaning (park, beach, street, lake area, etc.)',
      details: [
        'Visit the location to assess type and amount of waste',
        'Take photos to document current condition',
        'Note accessibility for volunteers',
      ],
    },
    {
      number: 2,
      icon: FileCheck,
      title: 'Get Required Permissions',
      description: 'Contact local authorities and get necessary approvals',
      details: [
        'Contact local municipal authorities',
        'Inform resident associations (if applicable)',
        'Obtain written approval if required',
      ],
    },
    {
      number: 3,
      icon: Calendar,
      title: 'Plan the Drive',
      description: 'Set the date, time, and logistics for your drive',
      details: [
        'Fix date and time convenient for volunteers',
        'Estimate number of volunteers required',
        'Arrange waste collection support with local authorities',
      ],
    },
    {
      number: 4,
      icon: Package,
      title: 'Gather Materials',
      description: 'Prepare all necessary equipment and supplies',
      details: [
        'Gloves, garbage bags, and masks',
        'Brooms, rakes, and other cleaning tools',
        'Drinking water and refreshments',
        'First-aid kit for emergencies',
      ],
    },
    {
      number: 5,
      icon: Share2,
      title: 'Promote the Drive',
      description: 'Spread the word and encourage participation',
      details: [
        'Share on social media platforms',
        'Inform local communities and schools',
        'Create posters and flyers',
        'Reach out to local NGOs and organizations',
      ],
    },
    {
      number: 6,
      icon: Users,
      title: 'Conduct the Drive',
      description: 'Execute the cleanliness drive safely and efficiently',
      details: [
        'Brief volunteers about safety measures',
        'Segregate waste into dry and wet categories',
        'Ensure proper use of protective equipment',
        'Take before and after photos',
      ],
    },
    {
      number: 7,
      icon: Sparkles,
      title: 'Post-Drive Follow-Up',
      description: 'Complete the drive with proper waste disposal and acknowledgment',
      details: [
        'Coordinate waste pickup with municipal services',
        'Thank volunteers and share impact statistics',
        'Share photos and results on social media',
        'Plan for future drives if needed',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white py-12">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            How to Organize a Cleanliness Drive
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Follow these steps to successfully organize and execute a cleanliness
            drive in your community
          </p>
        </div>

        {/* Detailed Steps */}
        <div className="space-y-6 mb-12">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start gap-6 p-6">
                  {/* Step Number & Icon */}
                  <div className="flex-shrink-0">
                    <div className="bg-green-500 text-white w-16 h-16 rounded-xl flex items-center justify-center font-bold text-2xl mb-3">
                      {step.number}
                    </div>
                    <div className="bg-green-100 w-16 h-16 rounded-xl flex items-center justify-center">
                      <Icon className="size-8 text-green-600" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold text-gray-800 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{step.description}</p>
                    <ul className="space-y-2">
                      {step.details.map((detail, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-2 text-gray-700"
                        >
                          <CheckCircle className="size-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Checklist */}
        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl shadow-xl p-8 mb-8 text-white">
          <h2 className="text-2xl font-bold mb-4">📋 Quick Checklist</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-green-50">
            <div className="flex items-center gap-2">
              <ArrowRight className="size-4 flex-shrink-0" />
              <span>Choose Location</span>
            </div>
            <div className="flex items-center gap-2">
              <ArrowRight className="size-4 flex-shrink-0" />
              <span>Get Permissions</span>
            </div>
            <div className="flex items-center gap-2">
              <ArrowRight className="size-4 flex-shrink-0" />
              <span>Plan & Arrange Materials</span>
            </div>
            <div className="flex items-center gap-2">
              <ArrowRight className="size-4 flex-shrink-0" />
              <span>Promote Event</span>
            </div>
            <div className="flex items-center gap-2">
              <ArrowRight className="size-4 flex-shrink-0" />
              <span>Conduct Drive</span>
            </div>
            <div className="flex items-center gap-2">
              <ArrowRight className="size-4 flex-shrink-0" />
              <span>Dispose Waste Properly</span>
            </div>
            <div className="flex items-center gap-2">
              <ArrowRight className="size-4 flex-shrink-0" />
              <span>Appreciate Volunteers</span>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-gray-600 mb-6 text-lg">
            Ready to make a difference in your community?
          </p>
          <button
            onClick={() => {
              if (!user) {
                setShowAuthModal(true);
              } else if (user.role !== 'ngo' && user.role !== 'organization') {
                alert('Only verified NGOs and Organizations can register a drive. Please contact support.');
              } else {
                navigate('/register-drive');
              }
            }}
            className="bg-green-500 hover:bg-green-600 text-white px-10 py-4 rounded-xl font-semibold text-lg transition-colors inline-flex items-center gap-3"
          >
            Proceed to Register This Drive
            <ArrowRight className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
