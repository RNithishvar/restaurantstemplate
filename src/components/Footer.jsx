import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full py-section-gap px-margin-mobile md:px-margin-desktop flex flex-col md:flex-row justify-between items-start gap-gutter bg-surface-container-lowest dark:bg-surface-container-lowest border-t border-white/5">
      <div className="flex flex-col gap-4">
        <span className="font-display-lg text-headline-md text-primary">Cuisine Wave</span>
        <span className="font-body-md text-body-md text-on-surface-variant opacity-80">© 2024 Cuisine Wave. All Rights Reserved.</span>
      </div>
      <div className="flex flex-wrap gap-6 mt-6 md:mt-0">
        <a className="font-body-md text-body-md text-on-surface-variant hover:text-primary hover:underline transition-all opacity-80 hover:opacity-100" href="#">Privacy Policy</a>
        <a className="font-body-md text-body-md text-on-surface-variant hover:text-primary hover:underline transition-all opacity-80 hover:opacity-100" href="#">Terms of Service</a>
        <a className="font-body-md text-body-md text-on-surface-variant hover:text-primary hover:underline transition-all opacity-80 hover:opacity-100" href="#">Sustainability</a>
        <a className="font-body-md text-body-md text-on-surface-variant hover:text-primary hover:underline transition-all opacity-80 hover:opacity-100" href="#">Careers</a>
      </div>
    </footer>
  );
}
