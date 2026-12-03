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
    <div className="w-full px-2 md:px-6 xl:px-20">
      <div className="max-w-5xl relative z-30 mx-auto pt-14 pb-16">
        <p className="text-center text-white-500 dark:text-white-400 text-lg font-medium">Text previews for the platforms you write for</p>
        <div
          className="hero-logos__slider mt-10"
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
                      className="size-9 sm:size-12 object-contain"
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
