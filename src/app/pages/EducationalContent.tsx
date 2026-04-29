import { Recycle, Trash2, Leaf, Sprout, X, CheckCircle, AlertTriangle, Droplets, Wind } from 'lucide-react';
import { useNavigate } from 'react-router';

export function EducationalContent() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white py-12">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Knowledge Hub
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about cleanliness, waste management, and sustainable practices
          </p>
        </div>

        {/* Waste Segregation Section */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
          <div className="bg-gradient-to-r from-green-500 to-green-600 p-8 text-white">
            <h2 className="text-3xl font-bold mb-3">
              Waste Segregation Basics
            </h2>
            <p className="text-green-50 text-lg">
              Proper waste segregation makes recycling easier and reduces
              environmental impact
            </p>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              {/* Wet Waste */}
              <div className="text-center">
                <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Leaf className="size-12 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  Wet Waste
                </h3>
                <div className="bg-green-50 rounded-lg p-4 text-left">
                  <p className="text-gray-700 mb-2">
                    <strong>Examples:</strong>
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Food scraps & leftovers</li>
                    <li>• Vegetable & fruit peels</li>
                    <li>• Tea bags & coffee grounds</li>
                    <li>• Garden waste & leaves</li>
                  </ul>
                  <div className="mt-3 pt-3 border-t border-green-200">
                    <p className="text-sm text-gray-700">
                      <strong>Disposal:</strong> Compost or green bins
                    </p>
                  </div>
                </div>
              </div>

              {/* Dry Waste */}
              <div className="text-center">
                <div className="bg-blue-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Trash2 className="size-12 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  Dry Waste
                </h3>
                <div className="bg-blue-50 rounded-lg p-4 text-left">
                  <p className="text-gray-700 mb-2">
                    <strong>Examples:</strong>
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Paper & cardboard</li>
                    <li>• Plastic bottles & containers</li>
                    <li>• Metal cans & foils</li>
                    <li>• Glass bottles & jars</li>
                  </ul>
                  <div className="mt-3 pt-3 border-t border-blue-200">
                    <p className="text-sm text-gray-700">
                      <strong>Disposal:</strong> Recycling bins
                    </p>
                  </div>
                </div>
              </div>

              {/* Recyclable */}
              <div className="text-center">
                <div className="bg-yellow-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Recycle className="size-12 text-yellow-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  Recyclable Items
                </h3>
                <div className="bg-yellow-50 rounded-lg p-4 text-left">
                  <p className="text-gray-700 mb-2">
                    <strong>Examples:</strong>
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Clean plastic containers</li>
                    <li>• Newspapers & magazines</li>
                    <li>• Aluminum cans</li>
                    <li>• Glass bottles (clean)</li>
                  </ul>
                  <div className="mt-3 pt-3 border-t border-yellow-200">
                    <p className="text-sm text-gray-700">
                      <strong>Disposal:</strong> Recycling centers
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recycling Methods Section */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-8 text-white">
            <h2 className="text-3xl font-bold mb-3">
              Recycling Methods
            </h2>
            <p className="text-blue-50 text-lg">
              Transform waste into valuable resources through effective recycling
            </p>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-blue-50 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Recycle className="size-8 text-blue-600" />
                  <h3 className="text-lg font-semibold text-gray-800">Paper Recycling</h3>
                </div>
                <p className="text-gray-600 mb-3">
                  Collect newspapers, cardboard, and office paper separately. Remove any plastic coating or staples before recycling.
                </p>
                <p className="text-sm text-gray-700">
                  <strong>Impact:</strong> Saves trees and reduces landfill waste by up to 40%
                </p>
              </div>

              <div className="bg-blue-50 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Recycle className="size-8 text-blue-600" />
                  <h3 className="text-lg font-semibold text-gray-800">Plastic Recycling</h3>
                </div>
                <p className="text-gray-600 mb-3">
                  Clean and sort plastics by type. Look for recycling symbols (1-7) to identify recyclable plastics.
                </p>
                <p className="text-sm text-gray-700">
                  <strong>Impact:</strong> Reduces ocean pollution and conserves petroleum resources
                </p>
              </div>

              <div className="bg-blue-50 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Recycle className="size-8 text-blue-600" />
                  <h3 className="text-lg font-semibold text-gray-800">Glass Recycling</h3>
                </div>
                <p className="text-gray-600 mb-3">
                  Rinse glass bottles and jars. Separate by color if required. Remove caps and lids.
                </p>
                <p className="text-sm text-gray-700">
                  <strong>Impact:</strong> Glass can be recycled infinitely without quality loss
                </p>
              </div>

              <div className="bg-blue-50 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Recycle className="size-8 text-blue-600" />
                  <h3 className="text-lg font-semibold text-gray-800">Metal Recycling</h3>
                </div>
                <p className="text-gray-600 mb-3">
                  Collect aluminum cans, steel containers, and other metals. Clean and flatten to save space.
                </p>
                <p className="text-sm text-gray-700">
                  <strong>Impact:</strong> Saves 95% of energy compared to producing new metal
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Composting Basics Section */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
          <div className="bg-gradient-to-r from-green-600 to-green-700 p-8 text-white">
            <h2 className="text-3xl font-bold mb-3">
              Composting Basics
            </h2>
            <p className="text-green-50 text-lg">
              Turn organic waste into nutrient-rich soil naturally
            </p>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <CheckCircle className="size-6 text-green-600" />
                  What to Compost
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Fruit and vegetable scraps</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Coffee grounds and tea bags</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Eggshells and nutshells</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Garden waste and leaves</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Shredded paper and cardboard</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <X className="size-6 text-red-600" />
                  What NOT to Compost
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">✗</span>
                    <span>Meat, fish, and dairy products</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">✗</span>
                    <span>Oils, fats, and grease</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">✗</span>
                    <span>Pet waste</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">✗</span>
                    <span>Diseased plants</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">✗</span>
                    <span>Glossy or colored paper</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-6 bg-green-50 rounded-lg p-6">
              <h4 className="font-semibold text-gray-800 mb-3">Steps to Compost:</h4>
              <ol className="space-y-2 text-gray-700">
                <li><strong>1.</strong> Choose a dry, shaded spot for your compost bin</li>
                <li><strong>2.</strong> Mix green (nitrogen-rich) and brown (carbon-rich) materials</li>
                <li><strong>3.</strong> Add water to keep the pile moist but not soggy</li>
                <li><strong>4.</strong> Turn the pile every few weeks for aeration</li>
                <li><strong>5.</strong> Ready compost is dark, crumbly, and earthy-smelling (2-6 months)</li>
              </ol>
            </div>
          </div>
        </div>

        {/* Do's and Don'ts Section */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
          <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 p-8 text-white">
            <h2 className="text-3xl font-bold mb-3">
              Do's and Don'ts for Cleanliness Drives
            </h2>
            <p className="text-yellow-50 text-lg">
              Essential guidelines for safe and effective cleanliness campaigns
            </p>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-green-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-green-800 mb-4 flex items-center gap-2">
                  <CheckCircle className="size-6" />
                  Do's
                </h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="size-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Always wear gloves and masks during cleanup</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="size-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Segregate waste at the source (wet, dry, hazardous)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="size-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Coordinate with local authorities for waste disposal</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="size-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Carry a first-aid kit for emergencies</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="size-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Document before and after photos for impact tracking</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="size-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Stay hydrated and take regular breaks</span>
                  </li>
                </ul>
              </div>

              <div className="bg-red-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-red-800 mb-4 flex items-center gap-2">
                  <AlertTriangle className="size-6" />
                  Don'ts
                </h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <X className="size-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <span>Don't touch hazardous waste with bare hands</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <X className="size-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <span>Don't mix different types of waste together</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <X className="size-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <span>Don't burn waste in open areas</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <X className="size-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <span>Don't leave collected waste unattended</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <X className="size-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <span>Don't conduct drives without proper permissions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <X className="size-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <span>Don't work in extreme weather conditions</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Environmental Impact Section */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
          <div className="bg-gradient-to-r from-teal-500 to-teal-600 p-8 text-white">
            <h2 className="text-3xl font-bold mb-3">
              Environmental Impact Awareness
            </h2>
            <p className="text-teal-50 text-lg">
              Understanding how our actions affect the planet
            </p>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="text-center bg-teal-50 rounded-lg p-6">
                <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Droplets className="size-8 text-teal-600" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Water Pollution</h3>
                <p className="text-sm text-gray-600">
                  Improper waste disposal contaminates water sources, affecting aquatic life and human health
                </p>
              </div>

              <div className="text-center bg-teal-50 rounded-lg p-6">
                <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Wind className="size-8 text-teal-600" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Air Quality</h3>
                <p className="text-sm text-gray-600">
                  Burning waste releases toxic gases, contributing to air pollution and respiratory diseases
                </p>
              </div>

              <div className="text-center bg-teal-50 rounded-lg p-6">
                <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sprout className="size-8 text-teal-600" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Soil Health</h3>
                <p className="text-sm text-gray-600">
                  Waste leachate degrades soil quality, affecting agriculture and natural ecosystems
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-teal-50 to-green-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                💡 Your Impact Matters
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
                <div>
                  <p className="mb-2"><strong>By recycling 1 ton of paper:</strong></p>
                  <ul className="text-sm space-y-1 ml-4">
                    <li>• Save 17 trees</li>
                    <li>• Save 7,000 gallons of water</li>
                    <li>• Reduce greenhouse gases</li>
                  </ul>
                </div>
                <div>
                  <p className="mb-2"><strong>By composting organic waste:</strong></p>
                  <ul className="text-sm space-y-1 ml-4">
                    <li>• Reduce landfill waste by 30%</li>
                    <li>• Create natural fertilizer</li>
                    <li>• Lower methane emissions</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <button
            onClick={() => navigate('/get-involved')}
            className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl font-semibold transition-colors inline-flex items-center gap-2"
          >
            Start Making a Difference
            <Leaf className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}