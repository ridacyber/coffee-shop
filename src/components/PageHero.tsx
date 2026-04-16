interface PageHeroProps {
  imageSrc: string;
  title: string;
  subtitle?: string;
  height?: string;
}

export default function PageHero({ imageSrc, title, subtitle, height = 'h-96' }: PageHeroProps) {
  return (
    <div className={`${height} relative mb-12 overflow-hidden rounded-sm mt-16`}>
      {/* Background Image */}
      <img
        src={imageSrc}
        alt={title}
        className="w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center text-white px-4">
          <h1 className="font-display text-5xl md:text-6xl font-bold mb-4 drop-shadow-lg text-sage-200" style={{ WebkitTextStroke: '0.5px white' }}>
            {title}
          </h1>
          {subtitle && (
            <p className="text-lg md:text-xl drop-shadow-md text-cream-50">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
