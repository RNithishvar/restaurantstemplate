import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const sectionRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
    }, { threshold: 0.1 });

    if (sectionRef.current) {
      sectionRef.current.style.opacity = "0";
      sectionRef.current.style.transform = "translateY(20px)";
      sectionRef.current.style.transition = "opacity 0.8s ease-out, transform 0.8s ease-out";
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <main className="w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-[100px]">
      <section ref={sectionRef} className="flex flex-col items-center text-center py-section-gap">
        <div className="relative w-64 h-64 md:w-96 md:h-96 rounded-full overflow-hidden mb-gutter ambient-shadow">
          <img 
            className="w-full h-full object-cover scale-105 transition-transform duration-700 hover:scale-100" 
            alt="A beautifully plated fine dining dish"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHGgiByVMALJO3ikjdSyLL22ffnIfqD3qoGdLogUcm20k9DGz8vjN4iC3Fc4mXk2TQjz3jBnFB_0IuZPPEGEVci20T46eIougNkNTXXfrolJ3NUDMvNoiYyN3tFIHz9IGSpwN0rhxDLaAZHv7IQL2ykj1-jcXXeHM5EOjb1MdImcX9V5MFdF9NHfVIYjGfYwfbheYJlf4hpzLQJBmZc2NLwLjvD4ytYQ4f_LweGgX2mB4uFAZIf7w"
          />
        </div>
        <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg mb-6 max-w-3xl">Where Every Flavor Tells a Story.</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-2xl">An unforgettable dining experience crafted with passion, flavour, and the finest ingredients.</p>
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <button
            onClick={() => navigate('/menu')}
            className="bg-primary-container text-black font-label-caps text-label-caps py-4 px-8 rounded-full hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-primary-container focus:ring-offset-2 focus:ring-offset-background"
          >
            Explore Menu
          </button>
          <button
            onClick={() => navigate('/reserve')}
            className="bg-transparent border border-white/20 text-white font-label-caps text-label-caps py-4 px-8 rounded-full hover:border-white transition-colors focus:outline-none focus:ring-2 focus:ring-white/20 focus:ring-offset-2 focus:ring-offset-background"
          >
            Reserve a Table
          </button>
        </div>
      </section>
    </main>
  );
}
