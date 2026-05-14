import { Search, MessageSquare, Coffee } from "lucide-react";

export default function HowToBook() {
  const steps = [
    {
      title: "Select a Service",
      desc: "Visit ThePetNest's website or app and browse through the various services offered such as cat and dog grooming, cat and dog boarding, dog walking, veterinary care, dog training, dog insurance, pet re-home or adoption. Choose the service that best fits the needs of your pet.",
      icon: <Search className="h-8 w-8 text-blue-600" />
    },
    {
      title: "Book an appointment",
      desc: "Once you've selected a service, choose a convenient date and time for the appointment. Fill in any required information about your pet that can help in providing the best care possible. Confirm the booking by making an online payment or selecting to pay in person if available.",
      icon: <MessageSquare className="h-8 w-8 text-blue-600" />
    },
    {
      title: "Enjoy & Relax",
      desc: "After booking the appointment, you just need to prepare your pet for the service. On the appointed day, wait for the mobile service to arrive at your home. Then, simply relax knowing your pet is in good hands and enjoy the peace of mind that comes with professional care.",
      icon: <Coffee className="h-8 w-8 text-blue-600" />
    }
  ];

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">How to book a service with ThePetNest?</h2>
          <p className="text-gray-500">Charges may vary based on Pet and City.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector Line (visible only on md and up) */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gray-200 -z-10"></div>

          {steps.map((step, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <div className="bg-white w-24 h-24 rounded-full shadow-md flex items-center justify-center mb-6 border-4 border-blue-50 relative z-10">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{step.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between shadow-lg">
          <div className="flex items-center gap-6 mb-6 md:mb-0">
            <div className="bg-white rounded-xl p-3 shadow-md">
              <img src="https://dm6g3jbka53hp.cloudfront.net/static-images/header__app-upadate-banner__app-logo-v1.png" alt="Logo" className="w-12 h-12" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-1">Introducing ThePetNest Premium</h3>
              <p className="text-blue-100">Get ThePetNest Premium Membership to get an additional up to 10% Discount.</p>
            </div>
          </div>
          <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-bold hover:bg-gray-50 transition-colors shadow-sm whitespace-nowrap">
            Buy Membership
          </button>
        </div>
      </div>
    </section>
  );
}
