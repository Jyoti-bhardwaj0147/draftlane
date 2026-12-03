"use client";

import Image from 'next/image';
import { useEffect, useState } from 'react';

  const testimonials = [
    {
      id: 1,
      name: 'Ralph Edwards',
      company: 'Copper Finch Press',
      image: '/images/users/user-1.png',
      testimonial:
        'I keep two openings for each book announcement in Library. Reading them again the next morning usually tells me which one sounds like our editor.',
    },
    {
      id: 2,
      name: 'Albert Flores',
      company: 'Mile Marker Cycles',
      image: '/images/users/user-2.png',
      testimonial:
        'Our repair tips come straight from the workbench. I saved a note about a squeaky brake between customers and turned it into a caption after closing.',
    },
    {
      id: 3,
      name: 'Jenny Wilson',
      company: 'Juniper Table',
      image: '/images/users/user-3.png',
      testimonial:
        'The Instagram preview made me move the dish name to the first line. Now people see what we’re serving before they get to the story behind it.',
    },
    {
      id: 4,
      name: 'Esther Howard',
      company: 'Foldline Studio',
      image: '/images/users/user-4.png',
      testimonial:
        'For a recent identity project, I drafted one LinkedIn post about the rejected sketches. It felt more honest than another gallery of finished logos.',
    },
    {
      id: 5,
      name: 'Darlene Robertson',
      company: 'Hem & Shuttle',
      image: '/images/users/user-5.jpg',
      testimonial:
        'I plan the dye-bath photos and the finished scarf for different days in Calendar. That gives each part of the process room to breathe.',
    },
    {
      id: 6,
      name: 'Devon Lane',
      company: 'Fieldnote Audio',
      image: '/images/users/user-6.jpg',
      testimonial:
        'I used to paste an entire interview summary into a social post. Seeing the draft in the X preview helped me pick the one quote worth sharing.',
    },
    {
      id: 7,
      name: 'Mira Chen',
      company: 'Lantern House Cinema',
      image: '/images/users/user-7.jpg',
      testimonial:
        'Our Sunday screenings need a reminder as well as an announcement. I use Overview to spot the weeks where I’ve only planned one of the two.',
    },
    {
      id: 8,
      name: 'Eli Brooks',
      company: 'Alder Trail Guides',
      image: '/images/users/user-8.jpg',
      testimonial:
        'After a walk I jot down the question everyone asked. My saved draft about reading trail blazes became the start of our next field note.',
    },
    {
      id: 9,
      name: 'Nina Patel',
      company: 'Kiln Street Pottery',
      image: '/images/users/user-9.jpg',
      testimonial:
        'I wrote three captions for the same blue bowl. The one about the glaze dripping onto the kiln shelf sounded most like me, so that’s the one I copied.',
    },
  ];

  export default function TestimonialsSection() {
    const [columnCount, setColumnCount] = useState(3);

    useEffect(() => {
      const mobile = window.matchMedia('(max-width: 639px)');
      const tablet = window.matchMedia('(max-width: 1023px)');
      const updateColumns = () => setColumnCount(mobile.matches ? 1 : tablet.matches ? 2 : 3);
      updateColumns();
      mobile.addEventListener('change', updateColumns);
      tablet.addEventListener('change', updateColumns);
      return () => {
        mobile.removeEventListener('change', updateColumns);
        tablet.removeEventListener('change', updateColumns);
      };
    }, []);

    const columns = Array.from({ length: columnCount }, (_, column) =>
      testimonials.filter((_, index) => index % columnCount === column)
    );

    return (
      <section className="md:py-28 py-14 relative">
        <div className="wrapper">
          <div>
            <div className="max-w-2xl mx-auto mb-12 text-center">
              <h2 className="mb-3 font-bold text-center text-gray-800 text-3xl dark:text-white/90 md:text-title-lg">
                A little inspiration for your next draft
              </h2>
              <p className="max-w-xl mx-auto leading-6 text-gray-500 dark:text-gray-400">
                Fictional creators and companies share how they might use Draftlane.

              </p>
            </div>

            <div className="draftlane-testimonials grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-[72rem] mx-auto motion-safe:mask-y-from-90% sm:motion-safe:mask-y-from-85% lg:motion-safe:mask-y-from-80%">
              {columns.map((column, index) => (
                <div
                  key={`${columnCount}-${index}`}
                  className="draftlane-testimonials__column"
                  tabIndex={0}
                  role="region"
                  aria-label={`Demo testimonials column ${index + 1}. Focus to pause scrolling.`}

>
                  <div className={`draftlane-testimonials__track${index === 1 ? ' draftlane-testimonials__track--down' : ''}`}>
                    {[false, true].map((duplicate) => (
                      <div key={String(duplicate)} className="draftlane-testimonials__group" aria-hidden={duplicate || undefined}>
                        {column.map((testimonial) => (
                          <TestimonialCard key={testimonial.id} testimonial={testimonial} />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </section>
    );
  }

  // Testimonial Card Component
  function TestimonialCard({
    testimonial,
  }: {
    testimonial: (typeof testimonials)[number];
  }) {
    return (
      <div className="draftlane-testimonials__card">
        <div className="flex items-center p-3 mb-3 bg-white/90 dark:bg-white/[0.03] rounded-2xl">
          <div className="shrink-0">
            <Image
              src={testimonial.image || '/placeholder.svg'}
              alt={testimonial.name}
              width={52}
              height={52}
              className="size-13 object-cover ring-2 ring-white dark:ring-gray-700 mr-4 rounded-full drop-shadow-[0_8px_20px_rgba(0,0,0,0.08)]"
            />
          </div>
          <div>
            <h3 className="text-gray-800 font-base dark:text-white/90">
              {testimonial.name}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {testimonial.company}
            </p>
          </div>
        </div>
        <div className="p-5 rounded-2xl bg-white/90 dark:bg-white/[0.03]">
          <p className="text-base leading-6 text-gray-700 dark:text-gray-400">
            {testimonial.testimonial}
          </p>
        </div>
      </div>
    );
  }
