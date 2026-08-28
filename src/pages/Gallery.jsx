import React, { useState } from 'react';
import Footer from '../components/Footer';

export default function Gallery() {
  const [lightboxSrc, setLightboxSrc] = useState(null);

  const galleryItems = [
    {
      title: 'Seared Sea Scallops',
      category: 'Culinary Artistry',
      src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6IW4YrB6hWRC_7KN9FV_AUF4q6wbV_AccXgrlWf4ln55EL3AyYF_2x51pYu2Z5nI2aIXSdhU5SlMeiCIpG2sosHwi6hXi-Kd7Dix0Zu4u6M1ksEqKY818eh0tbx5-XQJ5etAMMIV9GxY_ZDUN9hBWDViNjPHIF-hUQI65mIk5xaXhVB4jDtF_6Rw_ardxrRklB4-NEQ8vC8USvhOhXSd6ye-WVlc4XOcpaT0caBAlwdw0DIw6xmE',
      heightClass: 'h-auto',
    },
    {
      title: 'The Dining Room',
      category: 'Atmosphere',
      src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC_HG63-aLqpsoAF4gyZmRCaVz3Hq8pvuy2nwFLtMw0N-MwducJUHGre9oo3ZDF42vc4ymgXXTflD56VVt1tutCFuwbvM7rU6xR_kna4iEW5wiSJcxEHEtKRYIKj6b9WYNnwUW7SGL6SX934a8ulwk5P-6Rymvc7bHmOKkx-PwHqKb8e7jniMcyfA2IuS-3uruPC-v5tQpnoz_zlJKaNHhZ9zFzSBb2rZNCIbf1inUORDmZPdnDdkU',
      heightClass: 'h-[600px]',
    },
    {
      title: 'Precision Plating',
      category: 'Behind the Scenes',
      src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQM6EMrTbpK4m-cwm5_j4b80TNroZFhbq_ciYoDig9cI9RHEoE_kh2xJSXYmpwbcdxNfVKKziCR6ya03HiDbKOqW1R87hbL1kPcgDPpnDAJAYGRthDQZtBkZ_sFlNErgfGPPFXQPPwZfvWbNb-OASfVk7PTHHl9EXGNGIZ17rLfmNIytiHXwaOvKOmlKmE8HafiqVdEMOlqEnLBbRzPfVPAfQNDa0PKjTYtiWL8kCWLJoro0e7QV8',
      heightClass: 'h-auto',
    },
    {
      title: 'Midnight Truffle',
      category: 'Desserts',
      src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBCYMJww_Kc6WhlnWv3s5VrlgUVsA2NmB_pw2QkyOntY58S1W_YXx8iDMchlc7zzPWuZdFPKOb37A02FNOJ94R6RkflRNjJ_IwKS7DeZ24oZWfWD54czlnZdSFUpa_k4hjDg5mZ2zecWz8hYhd2lEW9bsADNMAky1RLpd55afN9BPoOmmABMIZRhOvR1spZ3BrLtvL1n4oppc4JrFxIAFWjm2QTcprKSwjpYnvcmH5_fC_zq2HtCtY',
      heightClass: 'aspect-square',
    },
    {
      title: 'The Gold Standard',
      category: 'Bar & Lounge',
      src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHGgiByVMALJO3ikjdSyLL22ffnIfqD3qoGdLogUcm20k9DGz8vjN4iC3Fc4mXk2TQjz3jBnFB_0IuZPPEGEVci20T46eIougNkNTXXfrolJ3NUDMvNoiYyN3tFIHz9IGSpwN0rhxDLaAZHv7IQL2ykj1-jcXXeHM5EOjb1MdImcX9V5MFdF9NHfVIYjGfYwfbheYJlf4hpzLQJBmZc2NLwLjvD4ytYQ4f_LweGgX2mB4uFAZIf7w',
      heightClass: 'h-auto',
    },
    {
      title: 'Smoked Crimson',
      category: 'Signature Drinks',
      src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAaTm6yeJx1JHF4lVc5p6Sv2QkShRyE3FeVZStIGfwrHr8damAtATb9J1xI2BvWc2li6O1hjQZRrvOJAJ8W8_Qd8kaXzkCn0H8rk8o4d6vdgtlG4sU0IGeENy8MLjDjZxATOZLDdbc3YDemNyCSvljQjuWuZHXG1o_PT9nkEJoKAnIBmFlRt-IqSW52Kj7E6RXlrAk3MfQPCvAev6xhGaxDk95pfRuDCc0PpHjzARynoHySMZ7sE9Y',
      heightClass: 'h-[500px]',
    },
  ];

  const filters = ['All', 'Food', 'Ambience', 'Our Kitchen'];
  const [activeFilter, setActiveFilter] = useState('All');

  return (
    <>
      <main className="flex-grow pt-[120px] pb-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
        {/* Page Header */}
        <div className="mb-16 text-center relative">
          <h2 className="font-headline-md text-headline-md text-on-surface mb-4">The Gallery</h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto">A visual journey through our culinary artistry, the atmospheric dining experience, and the passion that drives our kitchen.</p>
          {/* Filter Chips */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={
                  activeFilter === f
                    ? 'px-6 py-2 rounded-full bg-primary-container text-on-primary-container font-label-caps text-label-caps transition-all'
                    : 'px-6 py-2 rounded-full bg-[#1A1A1A] border border-white/10 text-on-surface hover:bg-surface-container-highest transition-all font-label-caps text-label-caps'
                }
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Grid */}
        <div className="masonry-grid">
          {galleryItems.map((item, idx) => (
            <div
              key={idx}
              className="masonry-item relative group rounded-2xl overflow-hidden hover-zoom cursor-pointer bg-[#1A1A1A] border border-white/10"
              onClick={() => setLightboxSrc(item.src)}
            >
              <img className={`w-full ${item.heightClass} object-cover rounded-2xl`} alt={item.title} src={item.src} />
              <div className="absolute inset-0 image-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="material-symbols-outlined absolute top-6 right-6 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0" style={{ fontVariationSettings: "'FILL' 0" }}>fullscreen</span>
                <h3 className="font-headline-sm text-headline-sm text-white mb-1">{item.title}</h3>
                <p className="font-label-caps text-label-caps text-primary">{item.category}</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />

      {/* Lightbox Modal */}
      {lightboxSrc && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-xl"
          onClick={() => setLightboxSrc(null)}
        >
          <button
            className="absolute top-6 right-6 text-white hover:text-primary transition-colors focus:outline-none z-10 bg-black/50 p-2 rounded-full backdrop-blur-md"
            onClick={() => setLightboxSrc(null)}
          >
            <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 0" }}>close</span>
          </button>
          <img alt="Full screen image" className="max-w-[90vw] max-h-[90vh] object-contain rounded-lg shadow-2xl" src={lightboxSrc} />
        </div>
      )}
    </>
  );
}
