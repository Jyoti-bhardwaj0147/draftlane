import Image from 'next/image';

const platforms = [
  { name: 'LinkedIn', file: 'linkedin' },
  { name: 'Facebook', file: 'facebook' },
  { name: 'Instagram', file: 'instagram' },
  { name: 'X', file: 'x' },
  { name: 'Threads', file: 'threads' },
];

export default function HeroLogos() {
  return (
    <div className="w-full px-5 md:px-6 xl:px-20">
      <div className="max-w-5xl relative z-30 mx-auto py-10 sm:py-14">
        <p className="text-center text-base font-semibold tracking-tight text-gray-950 sm:text-lg dark:text-white">Text previews for the platforms you write for</p>
        <div
          className="hero-logos__slider mt-5 rounded-2xl border border-white/60 bg-white/95 py-2 shadow-lg shadow-violet-950/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-950 sm:py-3"
          role="region"
          aria-label="Social platforms. Focus or hover to pause scrolling."
          tabIndex={0}
        >
          <div className="hero-logos__track">
            {[false, true].map((duplicate) => (
              <ul
                key={String(duplicate)}
                className="hero-logos__group"
                aria-hidden={duplicate || undefined}
              >
                {platforms.map(({ name, file }) => (
                  <li key={file} className="hero-logos__logo">
                    <Image
                      src={`/images/social/${file}.svg`}
                      alt={duplicate ? '' : name}
                      width={48}
                      height={48}
                      className="size-10 object-contain sm:size-12"
                      draggable={false}
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
