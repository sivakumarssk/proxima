import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function TestimonialsCarousel({ items = [] }) {
  const testimonials = items.length
    ? items
    : [
        {
          name: "Dr. Emily Carter",
          affiliation: "Harvard University",
          comment: "Proxima’s conference was a turning point...",
          photo: "https://randomuser.me/api/portraits/women/44.jpg",
        },
      ];

  return (
    <section className="py-20 bg-gradient-to-r from-blue-50 to-purple-50">
      <div className="container mx-auto px-6 lg:px-16 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">What People Say About Us</h2>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000 }}
          loop={true}
          className="max-w-4xl mx-auto"
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={i}>
              <div className="bg-white rounded-2xl shadow-xl p-10 flex flex-col items-center text-center relative">
                <img
                  src={t.photo}
                  alt={t.name}
                  className="w-20 h-20 rounded-full object-cover border-4 border-blue-600 shadow-md mb-6"
                />
                <p className="text-lg text-gray-700 italic mb-6">“{t.comment}”</p>
                <h4 className="text-xl font-semibold text-gray-900">{t.name}</h4>
                <p className="text-sm text-gray-500">{t.affiliation}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
