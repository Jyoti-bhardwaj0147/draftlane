import Image from "next/image";
import { CORE_FEATURES } from "./data";

export function CoreFeatures() {
  return (
    <section id="features" className="py-14 md:py-30 bg-gray-50 dark:bg-white/1 px-5">
      <div className="max-w-[72rem] mx-auto">
        <div className="mb-12 text-center">
          <h2 className="mb-3 font-bold text-gray-800 text-3xl dark:text-white/90 md:text-title-lg max-w-xl mx-auto">
            A little help for every first draft
          </h2>

          <p className="max-w-xl mx-auto leading-6 text-gray-500 dark:text-gray-400">
            Start with an idea, shape your message, and leave with words
            you can use. A focused writing space for your everyday content.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
          {CORE_FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="relative bg-white p-6 sm:p-9 border border-gray-200 dark:bg-white/5 dark:border-white/3 rounded-[20px] shadow-[0px_30px_50px_-32px_rgba(107,110,148,0.04)]
                after:pointer-events-none after:absolute after:-inset-px after:rounded-[inherit] after:p-[3px] after:content-['']
                after:bg-linear-135 after:from-[#4E6EFF] after:to-[#FF58D5]
                after:[-webkit-mask-image:linear-gradient(#fff_0_0),linear-gradient(#fff_0_0)] after:[-webkit-mask-clip:content-box,border-box] after:[-webkit-mask-composite:xor]
                after:[mask-image:linear-gradient(#fff_0_0),linear-gradient(#fff_0_0)] after:[mask-clip:content-box,border-box] after:[mask-composite:exclude]
                after:opacity-0 after:transition-opacity after:duration-200 after:ease-[ease] hover:after:opacity-100 motion-reduce:after:transition-none"
            >
              <div className="core-feature-icon mb-9">
                <Image
                  src={feature.iconUrl}
                  alt={feature.title}
                  role="presentation"
                  width={40}
                  height={40}
                />
              </div>

              <h3 className="mb-4 text-gray-800 dark:text-white/90 font-bold text-xl md:text-2xl">
                {feature.title}
              </h3>
              <p className="text-gray-500 dark:text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
