"use client";

import { useState } from "react";
import { Star, ExternalLink, ChevronLeft, ChevronRight, Quote } from "lucide-react";

interface GoogleReview {
  author: string;
  profileUrl: string;
  badge?: string;
  rating: number;
  date: string;
  text: string;
}

const GOOGLE_PROFILE_URL = "https://share.google/1zBmeyz02qUAwNFgp";

const REVIEWS: GoogleReview[] = [
  {
    author: "Uday Raj Kafle",
    profileUrl: "https://www.google.com/maps/contrib/116192555992397130677/reviews?hl=en-GB",
    rating: 5,
    date: "49 weeks ago",
    text: "Our factory fire hydrant system was installed on time. The team clearly explained the fire hydrant meaning in Nepali to our staff during training.",
  },
  {
    author: "Suman Dhakal",
    profileUrl: "https://www.google.com/maps/contrib/115359916256643874615/reviews?hl=en-GB",
    rating: 5,
    date: "49 weeks ago",
    text: "Excellent fire fighting solution and very professional team. They provided proper guidance, quality equipment, and timely installation. Highly recommended for safety solutions.",
  },
  {
    author: "Bipin thapa kaazi",
    profileUrl: "https://www.google.com/maps/contrib/102940484857972751520/reviews?hl=en-GB",
    rating: 5,
    date: "49 weeks ago",
    text: "BolteK Enterprise is a reliable choice for critical fire safety projects in Nepal, meeting or exceeding expectations for quality, testing, and paperwork requirements.",
  },
  {
    author: "Prajjwal Uprety",
    profileUrl: "https://www.google.com/maps/contrib/114256031194287586602/reviews?hl=en-GB",
    badge: "Local Guide",
    rating: 5,
    date: "49 weeks ago",
    text: "Installation was done on time. Proper guidance and documentation provided. Recommended for fire extinguisher Nepal needs.",
  },
  {
    author: "Mahesh Thapa",
    profileUrl: "https://www.google.com/maps/contrib/112756035278052399610/reviews?hl=en-GB",
    rating: 5,
    date: "49 weeks ago",
    text: "Reliable fire hydrant supplier in Nepal. They inspected our site properly and suggested the right fire hydrant system as per safety standards.",
  },
  {
    author: "Canto Work",
    profileUrl: "https://www.google.com/maps/contrib/112979640754870257165/reviews?hl=en-GB",
    rating: 5,
    date: "49 weeks ago",
    text: "I got my best service from boltek. Super helpful and reliable company in Nepal. I recommend to work with them.",
  },
  {
    author: "Uttam Bohara",
    profileUrl: "https://www.google.com/maps/contrib/111447515860273466419/reviews?hl=en-GB",
    badge: "Local Guide",
    rating: 5,
    date: "49 weeks ago",
    text: "Good experience purchasing fire extinguisher Nepal. The team helped us choose the right extinguisher and explained maintenance properly.",
  },
  {
    author: "Abinash Acharya",
    profileUrl: "https://www.google.com/maps/contrib/108112207369940414067/reviews?hl=en-GB",
    badge: "Local Guide",
    rating: 5,
    date: "49 weeks ago",
    text: "Maile ghar ko lagi fire extinguisher in Nepal purchase gare. Staff le proper maintenance ra refill process explain gare.",
  },
  {
    author: "Sanjeev Lamichhane",
    profileUrl: "https://www.google.com/maps/contrib/108717174790690492396/reviews?hl=en-GB",
    rating: 5,
    date: "49 weeks ago",
    text: "Affordable fire extinguisher Nepal price ma service provide gare. Home ra office ko lagi best option.",
  },
  {
    author: "Rahul Jha",
    profileUrl: "https://www.google.com/maps/contrib/104684624457734098811/reviews?hl=en-GB",
    rating: 5,
    date: "49 weeks ago",
    text: "Really impressive service with good technically competent staffs.",
  },
  {
    author: "Subarna Subedi",
    profileUrl: "https://www.google.com/maps/contrib/102887475924188791817/reviews?hl=en-GB",
    rating: 5,
    date: "13 Jun 2025",
    text: "Good service and friendly staffs. Best one for fire fighting solutions in Nepal",
  },
];

function GoogleLogo({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

function StarRow({ count = 5 }: { count?: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < count ? "fill-amber-400 text-amber-400" : "text-gray-300"
          }`}
        />
      ))}
    </div>
  );
}

export default function GoogleReviews() {
  const [page, setPage] = useState(0);
  const pageSize = 3;
  const totalPages = Math.ceil(REVIEWS.length / pageSize);

  const visibleReviews = REVIEWS.slice(page * pageSize, page * pageSize + pageSize);

  const handlePrev = () => setPage((p) => (p === 0 ? totalPages - 1 : p - 1));
  const handleNext = () => setPage((p) => (p === totalPages - 1 ? 0 : p + 1));

  return (
    <section id="reviews" className="py-20 bg-ivory-100 border-t border-ivory-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Google Business Profile Summary */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-ivory-300 shadow-xs mb-4">
              <GoogleLogo className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase tracking-wider text-burgundy-700">
                Google Business Profile
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-burgundy-900 tracking-tight">
              Trusted Across Nepal
            </h2>
            <p className="mt-2 text-base text-gray-600 max-w-2xl">
              Verified feedback from factories, offices, and homeowners we&apos;ve protected with
              fire safety systems and training.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 bg-white px-5 py-3.5 rounded-2xl border border-ivory-300 shadow-xs">
            <div className="flex items-center gap-3">
              <span className="text-3xl font-extrabold text-burgundy-900">5.0</span>
              <div>
                <StarRow count={5} />
                <p className="text-xs text-gray-500 mt-0.5">Based on Google Reviews</p>
              </div>
            </div>
            <div className="h-8 w-px bg-ivory-300 hidden sm:block" />
            <a
              href={GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-burgundy-600 hover:bg-burgundy-700 text-white text-sm font-semibold transition-colors"
            >
              <span>View Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleReviews.map((review) => (
            <article
              key={review.author}
              className="bg-white rounded-2xl p-6 border border-ivory-300 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-burgundy-100 text-burgundy-700 font-bold flex items-center justify-center shrink-0">
                      {review.author.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <a
                        href={review.profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-burgundy-900 hover:text-scarlet-600 transition-colors inline-flex items-center gap-1"
                      >
                        {review.author}
                      </a>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        {review.badge && (
                          <span className="px-1.5 py-0.5 rounded bg-ivory-200 text-burgundy-700 font-medium">
                            {review.badge}
                          </span>
                        )}
                        <span>{review.date}</span>
                      </div>
                    </div>
                  </div>
                  <GoogleLogo className="w-4 h-4 shrink-0 mt-1" />
                </div>

                <div className="mb-3">
                  <StarRow count={review.rating} />
                </div>

                <p className="text-gray-700 text-sm leading-relaxed relative">
                  <Quote className="w-4 h-4 text-burgundy-200 inline-block mr-1 -mt-1" />
                  {review.text}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination Controls */}
        <div className="mt-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setPage(idx)}
                aria-label={`Go to review page ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  idx === page ? "w-8 bg-burgundy-600" : "w-2.5 bg-ivory-400 hover:bg-burgundy-300"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous reviews"
              className="p-2.5 rounded-xl bg-white border border-ivory-300 text-burgundy-800 hover:bg-ivory-200 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next reviews"
              className="p-2.5 rounded-xl bg-white border border-ivory-300 text-burgundy-800 hover:bg-ivory-200 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
