import { MapPin, Calendar, Search } from "lucide-react";

export default function Hero() {
  const services = [
    { name: "Pet Grooming", desc: "Book In-Home Cat and Dog Grooming Service", icon: "✂️" },
    { name: "Pet Boarding", desc: "Book Cat and Dog Boarding Service", icon: "🏠" },
    { name: "Dog Walking", desc: "Book Personalised Dog Walkers Near You", icon: "🦮" },
    { name: "Dog Training", desc: "Book Dog Training Service At Home", icon: "🦴" },
    { name: "Vet on Call", desc: "Expert Veterinary Service At Your Home and Online", icon: "🩺" },
    { name: "Adopt a Pet", desc: "Adopt, Don't Shop: Save a Life Today", icon: "🐾" },
  ];

  return (
    <section className="bg-orange-50 py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Your Trusted Pet Care Partner
          </h1>
          <p className="text-xl text-gray-600">
            Book Pet Care Service At Home with ThePetNest
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-100 flex flex-col items-center text-center">
              <div className="text-3xl mb-3">{service.icon}</div>
              <h3 className="font-semibold text-sm mb-1">{service.name}</h3>
              <p className="text-xs text-gray-500 hidden md:block line-clamp-2">{service.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-white p-4 rounded-2xl shadow-lg border border-gray-100 max-w-4xl mx-auto flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MapPin className="h-5 w-5 text-gray-400" />
            </div>
            <input 
              type="text" 
              placeholder="Your City" 
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Calendar className="h-5 w-5 text-gray-400" />
            </div>
            <input 
              type="date" 
              placeholder="Service date" 
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-gray-500"
            />
          </div>
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 flex items-center justify-center gap-2">
            <Search className="h-5 w-5" /> Search
          </button>
        </div>
      </div>
    </section>
  );
}
