'use client';

import React from 'react';
import ServicesCatalogue from '@/components/sections/ServicesCatalogue';

export default function WhatIDo() {
  return (
    <section id="services" className="bg-[#ecebe7] text-[#242426] border-y border-[#DCDAD4]">
      <ServicesCatalogue isStandalone={true} />
    </section>
  );
}
