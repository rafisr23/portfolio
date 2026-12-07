import React from 'react';

// Soft color shapes and a faint grid fixed behind the page.
// They give the glass surfaces (header, cards, buttons) something to blur.
export default function BackgroundOrnaments() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-grid absolute inset-0" />
      <div className="absolute -top-40 -left-32 h-[480px] w-[480px] rounded-full bg-brand-sage/[0.22] dark:bg-brand-sage/[0.13] blur-[120px]" />
      <div className="absolute top-[35%] -right-40 h-[420px] w-[420px] rounded-full bg-brand-teal/[0.16] dark:bg-brand-teal/[0.18] blur-[120px]" />
      <div className="absolute -bottom-48 left-[20%] h-[420px] w-[420px] rounded-full bg-brand-navy/[0.10] dark:bg-brand-navy/[0.6] blur-[120px]" />
      <div className="absolute top-[8%] right-[12%] h-[280px] w-[280px] rounded-full bg-brand-cream/[0.9] dark:bg-brand-cream/[0.05] blur-[110px]" />
    </div>
  );
}
