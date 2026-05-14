import { Star } from "lucide-react";

export default function Reviews() {
  const reviews = [
    {
      name: "Mrs. Vedita",
      date: "May 10, 2023",
      text: "We had such a fantastic experience with the grooming professionals! They did an impeccable job grooming our Maltese, and their friendly demeanor made our dog incredibly calm throughout the session. The attention to detail was outstanding, and the grooming work was nearly perfect. We are truly impressed and grateful for their excellent service!",
      rating: 5,
      imageAlt: "Casper: Before and After"
    },
    {
      name: "Mr. Raj",
      date: "June 15, 2023",
      text: "Undoubtedly, Dr. Gaurav is the finest vet I've ever encountered! I've turned to Dr. Gaurav for help, advice, and diagnoses for various cases over the past decade, and he has consistently proven to be the most helpful and knowledgeable vet I know. Beyond his incredible expertise, he's a compassionate person who never misleads his patients.",
      rating: 5,
      imageAlt: "Tyson: During Treatment"
    },
    {
      name: "Ms. Nidhi",
      date: "Septmeber 01, 2023",
      text: "Absolutely thrilled with the exceptional service provided by ThePetNest! Every aspect has exceeded our expectations. Tony adores Rakesh and eagerly anticipates their walks, often waiting by the door in excitement. The walks are not just routine outings; they engage Tony both physically and socially, enriching his overall well-being.",
      rating: 5,
      imageAlt: "Tony: During Walks"
    }
  ];

  const stories = [
    {
      title: "Pet Insurance in India 2026: Is It Finally Worth the Money?",
      img: "https://d1m34p9xkycorf.cloudfront.net/Pet_Insurance_in_India_2026.jpg",
      tag: "Pet Insurance"
    },
    {
      title: "The Ultimate Guide to Managing Pet Anxiety in Indian High-Rise Apartments",
      img: "https://d1m34p9xkycorf.cloudfront.net/Managing_Pet_Anxiety_in_Indian_High-Rise_Apartments_-_2026_Guide.jpg",
      tag: "The Ultimate"
    },
    {
      title: "Complete Pet Grooming Checklist for Pune, Mumbai, Bangalore & Hyderabad",
      img: "https://d1m34p9xkycorf.cloudfront.net/Complete_Pet_Groomign_Checklist.jpg",
      tag: "Complete Pet"
    }
  ];

  return (
    <section className="py-16 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold text-center mb-12">Reviews from Our Happy Pet Parents</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold">{review.name}</h3>
                  <p className="text-xs text-gray-500">{review.date}</p>
                </div>
                <div className="flex text-yellow-400">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-gray-600 text-sm flex-1 mb-6 italic">&quot;{review.text}&quot;</p>
              
              {/* Image Placeholder */}
              <div className="h-32 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 text-sm border border-gray-200">
                [Images: {review.imageAlt}]
              </div>
            </div>
          ))}
        </div>

        <div className="bg-orange-50 rounded-2xl p-8 text-center mb-16">
          <h2 className="text-2xl font-bold mb-6">ThePetNest Explained in 30 seconds</h2>
          <div className="max-w-2xl mx-auto aspect-video bg-gray-800 rounded-xl mb-6 flex items-center justify-center text-white">
            [Video Player]
          </div>
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700">
            Book a Service
          </button>
        </div>

        <div>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold">Latest stories from ThePetNest</h2>
            <a href="#" className="text-blue-600 font-medium hover:underline hidden md:block">Read Blog &rarr;</a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stories.map((story, idx) => (
              <div key={idx} className="bg-white rounded-xl overflow-hidden border border-gray-100 hover:shadow-md transition-shadow group cursor-pointer">
                <div className="h-48 bg-gray-200 overflow-hidden">
                  <img src={story.img} alt={story.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-4">
                  <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-2 block">{story.tag}</span>
                  <h3 className="font-bold text-gray-900 line-clamp-2 hover:text-blue-600 transition-colors">{story.title}</h3>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center md:hidden">
            <a href="#" className="text-blue-600 font-medium hover:underline">Read Blog &rarr;</a>
          </div>
        </div>
      </div>
    </section>
  );
}
