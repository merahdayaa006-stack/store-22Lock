@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800&family=Tajawal:wght@300;400;500;700;900&display=swap');
@import "tailwindcss";

@theme {
  --color-brand-black: #0d0d0d;
  --color-brand-gold: #c5a880;
  --color-brand-gold-dark: #aa8655;
  --color-brand-pink: #fbf2f4;
  --color-brand-pink-dark: #cca4ab;
  --color-brand-dark-text: #1d1b1c;
  
  --font-cairo: "Cairo", sans-serif;
  --font-tajawal: "Tajawal", sans-serif;
}

@layer base {
  body {
    background-color: #fcfbfb;
    color: #1d1b1c;
    font-family: "Tajawal", "Cairo", system-ui, sans-serif;
    overflow-x: hidden;
    scroll-behavior: smooth;
  }
}

/* Custom scrollbar for an upscale experience */
::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: #fbf2f4;
}
::-webkit-scrollbar-thumb {
  background: #c5a880;
  border-radius: 3px;
}
::-webkit-scrollbar-thumb:hover {
  background: #aa8655;
}

