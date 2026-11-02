'use client';

import React from 'react';
import ServicesCatalogue from '@/components/sections/ServicesCatalogue';

export default function WhatIDo() {
  return (
    <section id="services" className="bg-[#FAF8F5] text-[#242426] border-y border-[#242426]/10">
      <ServicesCatalogue isStandalone={true} />
    </section>
  );
}
