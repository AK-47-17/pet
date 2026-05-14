import { ChevronRight, CheckCircle2 } from "lucide-react";

export default function Services() {
  const highlightServices = [
    {
      title: "Pet Grooming Service",
      desc: "Book In-Home Grooming Session",
      link: "Find out more about Pet Grooming",
      icon: "✂️"
    },
    {
      title: "Cat Boarding & Dog Boarding Service",
      desc: "Book Pet Boarding & Pet Sitting Service",
      link: "Find out more about Pet Boarding",
      icon: "🏠"
    },
    {
      title: "Dog Walking Service",
      desc: "Book Personalised Dog Walkers Near You",
      link: "Find out more about Dog Walking",
      icon: "🦮"
    },
    {
      title: "Vet on call & at-home",
      desc: "Book Expert Veterinary Care Service",
      link: "Find out more about Vet on call",
      icon: "🩺"
    }
  ];

  return (
    <section className="py-16 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold text-center mb-12">Services for Every Pet at ThePetNest</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {highlightServices.map((service, idx) => (
            <div key={idx} className="bg-gray-50 rounded-xl p-6 border border-gray-100 hover:shadow-md transition-shadow">
              <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center text-2xl mb-4 shadow-sm">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{service.title}</h3>
              <p className="text-gray-600 mb-6 h-12">{service.desc}</p>
              <a href="#" className="text-blue-600 font-medium flex items-center gap-1 hover:underline">
                {service.link} <ChevronRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>

        <div className="bg-blue-50 rounded-2xl p-8 flex flex-col lg:flex-row items-center gap-8 border border-blue-100">
          <div className="flex-1">
            <div className="flex items-center gap-2 text-blue-700 font-semibold mb-4 bg-blue-100 w-max px-3 py-1 rounded-full text-sm">
              <span className="text-yellow-500">🛡️</span> 98.7% of reviews are 5 star
            </div>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-500 shrink-0" />
                <span className="text-gray-700">All service providers at ThePetNest undergo a basic background check.</span>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-500 shrink-0" />
                <span className="text-gray-700">All service providers offer a comprehensive profile including personal details.</span>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-500 shrink-0" />
                <span className="text-gray-700">All service providers are vetted and approved by our team of pet care specialists.</span>
              </li>
            </ul>
            <button className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 shadow-md">
              Book a Pet Care Service
            </button>
            <p className="mt-4 text-sm text-gray-500">
              All services booked on ThePetNest are backed by the ThePetNest guarantee, 24/7 support, and our reservation protection.
            </p>
          </div>
          <div className="w-full lg:w-1/3 flex justify-center">
            {/* Placeholder for an image */}
            <div className="w-64 h-64 bg-gray-200 rounded-full flex items-center justify-center text-gray-400 border-4 border-white shadow-xl">
              [Trust Badge Image]
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
