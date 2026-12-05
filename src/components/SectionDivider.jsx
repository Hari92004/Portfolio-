import React from 'react';

export default function SectionDivider() {
  return (
    <div className="w-full flex flex-col gap-1 py-1 bg-[#EAEAEA] select-none pointer-events-none" aria-hidden="true">
      <div className="w-full h-[2px] bg-[#14171A]" />
      <div className="w-full h-[1.5px] bg-[#14171A]/75" />
    </div>
  );
}
