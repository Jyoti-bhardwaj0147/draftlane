import { Input } from '@/components/ui/inputs';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/inputs/textarea';
import type { Metadata } from 'next';
import ContactForm from './contact-form';

export const metadata: Metadata = {
  title: 'Contact',
};

export default function ContactPage() {
  return (
    <section className="py-14 md:py-28 relative overflow-hidden">
      <div className="wrapper">
        <div className="relative max-w-[800px] mx-auto">
          <div className="contact-wrapper border p-6 sm:p-10 md:p-14 relative z-30 bg-white border-gray-100 dark:bg-dark-primary dark:border-gray-800">
            <div className="text-center mb-12">
              <h3 className="text-gray-800 font-bold dark:text-white text-3xl mb-2">
                Ask anything, anytime!
              </h3>
              <p className="text-gray-500 dark:text-gray-400">
                Have a question about Draftlane? Share your feedback or tell us what you are working on.
              </p>
            </div>
            <ContactForm>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" name="firstName" autoComplete="given-name" type="text" placeholder="Your first name" required pattern={'.*\\S.*'} title="Enter your first name." />
                </div>
                <div>
                  <Label htmlFor="lastName"> Last Name</Label>
                  <Input id="lastName" name="lastName" autoComplete="family-name" type="text" placeholder="Your last name" required pattern={'.*\\S.*'} title="Enter your last name." />
                </div>
                <div className="col-span-full">
                  <Label htmlFor="email">Email address</Label>
                  <Input id="email" name="email" autoComplete="email" type="email" placeholder="you@example.com" required />
                </div>
                <div className="col-span-full">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" name="message" rows={6} placeholder="Type your message" required />
                </div>
                <div className="col-span-full">
                  <button className="gradient-btn transition h-12 py-3 px-6 w-full font-medium text-white text-sm rounded-full">
                    Send Message
                  </button>
                </div>
              </div>
            </ContactForm>
          </div>
        </div>
      </div>
      <span className="absolute -bottom-32 left-1/2 -translate-x-1/2 z-0">
        <svg
          width="930"
          height="760"
          viewBox="0 0 930 760"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g opacity="0.3" filter="url(#filter0_f_9248_10254)">
            <circle cx="380.335" cy="380.335" r="179.665" fill="#FF58D5" />
          </g>
          <g opacity="0.7" filter="url(#filter1_f_9248_10254)">
            <circle cx="549.665" cy="380.335" r="179.665" fill="#4E6EFF" />
          </g>
          <defs>
            <filter
              id="filter0_f_9248_10254"
              x="0.669922"
              y="0.6698"
              width="759.33"
              height="759.33"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="BackgroundImageFix"
                result="shape"
              />
              <feGaussianBlur
                stdDeviation="100"
                result="effect1_foregroundBlur_9248_10254"
              />
            </filter>
            <filter
              id="filter1_f_9248_10254"
              x="170"
              y="0.6698"
              width="759.33"
              height="759.33"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="BackgroundImageFix"
                result="shape"
              />
              <feGaussianBlur
                stdDeviation="100"
                result="effect1_foregroundBlur_9248_10254"
              />
            </filter>
          </defs>
        </svg>
      </span>
    </section>
  );
}
