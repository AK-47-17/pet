export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">ThePetNest</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
              <li><a href="#" className="hover:text-white transition-colors">About us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pet Stores</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Online Pet Shop</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Buy Membership</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Customer reviews</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Report Animal Abuse</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Home Services</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Pet Grooming</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Dog Training</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Dog Walking</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pet Relocation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pet Insurance</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pet Boarding & Sitting</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Online Vet Consultation</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Partner</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Become a Groomer</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Become a Vet Partner</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Become a Dog Trainer</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Become a Dog Walker</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Become a Pet Boarder</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pet Store Franchise</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Policy</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Refund Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cancellation Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms & Conditions</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>© New Delhi, India</p>
          <p>Petdos Online Private Limited © 2019-2026, All Rights Reserved</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white">Facebook</a>
            <a href="#" className="hover:text-white">Instagram</a>
            <a href="#" className="hover:text-white">WhatsApp</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
