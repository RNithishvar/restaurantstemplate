import React from 'react';
import Footer from '../components/Footer';

export default function Contact() {
  return (
    <>
      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop space-y-gutter md:space-y-section-gap pt-24 md:pt-32">
        <section className="text-center md:text-left mb-12">
          <h2 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-background mb-4">Contact Us</h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">We look forward to welcoming you. Reach out to us for reservations, private events, or general inquiries.</p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          {/* Visit Us */}
          <div className="bento-card rounded-lg p-8 flex flex-col items-start gap-4">
            <div className="p-3 bg-surface-container rounded-full text-primary">
              <span className="material-symbols-outlined">location_on</span>
            </div>
            <div>
              <h3 className="font-headline-sm text-headline-sm text-on-background mb-2">Visit Us</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">123 Culinary Boulevard<br />Gastronomy District<br />New York, NY 10001</p>
            </div>
            <button className="mt-4 w-full bg-transparent border border-on-surface text-on-background font-body-md text-body-md rounded-full py-3 px-6 hover:bg-surface-container-highest transition-colors">
              Get Directions
            </button>
          </div>

          {/* Call Us */}
          <div className="bento-card rounded-lg p-8 flex flex-col items-start gap-4">
            <div className="p-3 bg-surface-container rounded-full text-primary">
              <span className="material-symbols-outlined">call</span>
            </div>
            <div>
              <h3 className="font-headline-sm text-headline-sm text-on-background mb-2">Call Us</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">For reservations and general inquiries, please call us.</p>
              <p className="font-body-lg text-body-lg text-primary-container mt-2">+1 (212) 555-0199</p>
            </div>
            <div className="mt-4 w-full flex flex-col gap-3">
              <button className="w-full bg-primary-container text-[#0A0A0A] font-body-md text-body-md font-semibold rounded-full py-3 px-6 hover:bg-surface-tint transition-colors">
                Call Restaurant
              </button>
              <button className="w-full bg-transparent border border-on-surface text-on-background font-body-md text-body-md rounded-full py-3 px-6 hover:bg-surface-container-highest transition-colors flex justify-center items-center gap-2">
                WhatsApp Us
              </button>
            </div>
          </div>

          {/* Hours */}
          <div className="bento-card rounded-lg p-8 flex flex-col items-start gap-4 md:col-span-2">
            <div className="p-3 bg-surface-container rounded-full text-primary">
              <span className="material-symbols-outlined">schedule</span>
            </div>
            <div className="w-full">
              <h3 className="font-headline-sm text-headline-sm text-on-background mb-4">Opening Hours</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="font-body-md text-body-md text-on-surface-variant">Monday - Thursday</span>
                  <span className="font-body-md text-body-md text-on-background">5:00 PM - 10:30 PM</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="font-body-md text-body-md text-on-surface-variant">Friday - Saturday</span>
                  <span className="font-body-md text-body-md text-on-background">5:00 PM - 11:30 PM</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="font-body-md text-body-md text-on-surface-variant">Sunday</span>
                  <span className="font-body-md text-body-md text-on-background">4:00 PM - 9:30 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <section className="mt-12 rounded-xl overflow-hidden bento-card relative h-[400px]">
          <img className="w-full h-full object-cover absolute inset-0 opacity-80 mix-blend-luminosity" alt="Map of New York City" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1InJdmVlVARj0ueNfSLjM9KjK9RPl163UHzrphJQ33e9_vvkblA1QTzVw6r4WkIBRchbhmENzvkU4_5JxZGVaG8ZMIPhron4UhLx9G4vBklPh4yrX7sMQ1UD2uGiirXR6aoNWTrjtYRGAUsgUHDRlInLabUzxtXjA1n_cwL5CTh09KHoXo9THXoOSx_el3pSQWFUgQCDK-ujmrz8mtQglXK8YTMXwxvt_v8EFbnc81qHKBM4vLOg" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
          <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
            <div>
              <h3 className="font-headline-md text-headline-md text-on-background">Find Us</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">Gastronomy District, NYC</p>
            </div>
            <div className="bg-primary-container p-4 rounded-full text-[#0A0A0A]">
              <span className="material-symbols-outlined">directions</span>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
