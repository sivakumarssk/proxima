import { useEffect, useState } from "react";

const Hero = ({ images = [], heading = "THE PROXIMA", subheading = "", buttonText = "Explore Conferences" }) => {
  const safeImages = images.length ? images : [
    "https://picsum.photos/id/1015/1600/800",
    "https://picsum.photos/id/1016/1600/800",
    "https://picsum.photos/id/1018/1600/800",
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((prev) => (prev + 1) % safeImages.length);
    }, 5000);
    return () => clearInterval(id);
  }, [safeImages.length]);

  return (
    <section className="relative h-[99%] w-full overflow-hidden">
      {safeImages.map((img, index) => (
        <div
          key={index}
          className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <img src={img} alt={`Slide ${index}`} className="w-full h-full object-cover" />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent flex items-center">
        <div className="container mx-auto px-6 md:px-12 lg:px-20 text-white">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">{heading}</h1>
          <p className="text-lg md:text-xl max-w-2xl mb-6 whitespace-pre-line">{subheading}</p>
          <button className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl shadow hover:bg-blue-700 transition">
            {buttonText}
          </button>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {safeImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full ${index === current ? "bg-white" : "bg-gray-400"}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
