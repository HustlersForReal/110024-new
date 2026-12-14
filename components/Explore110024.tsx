import Link from 'next/link';
import { MapPin, ArrowRight } from 'lucide-react';
import { areaProfiles } from '@/lib/data';

export function Explore110024() {
  const residentialAreas = areaProfiles.filter((a) => a.category === 'residential');
  const roadAreas = areaProfiles.filter((a) => a.category === 'roads');
  const marketAreas = areaProfiles.filter((a) => a.category === 'markets');

  return (
    <section id="explore" className="py-14 sm:py-20 md:py-24 lg:py-32 bg-light-navy/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10 sm:mb-14">
          {/* <span className="text-gold-accent font-semibold tracking-widest uppercase text-[11px] sm:text-xs mb-3 sm:mb-4 block">Neighbourhoods</span> */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-navy mb-3 sm:mb-4 tracking-tight">
            Explore Pincode 110024
          </h2>
          <p className="text-secondary-text text-base sm:text-lg">
            Discover the neighbourhoods, markets, residential pockets and every locality that comes under New Delhi - 110024.
          </p>
        </div>

        <div className="space-y-8 sm:space-y-10">
          <div>
            <h3 className="text-sm sm:text-base font-bold uppercase tracking-[0.15em] text-primary-navy mb-4 sm:mb-5 pb-2 border-b-[3px] border-primary-navy">
              Residential Colonies
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {residentialAreas.map((area) => (
                <Link
                  key={area.slug}
                  href={`/area/${area.slug}`}
                  className="group flex items-center gap-3 sm:gap-4 px-5 sm:px-6 py-4 sm:py-5 bg-white border-[3px] border-primary-navy hover:border-gold-accent hover:shadow-md transition-all duration-200"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary-navy flex items-center justify-center shrink-0 group-hover:bg-gold-accent transition-colors">
                    <MapPin className="w-5 h-5 text-white group-hover:text-primary-navy transition-colors" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-sm sm:text-base font-semibold text-primary-navy leading-tight block group-hover:text-gold-accent transition-colors">
                      {area.name}
                    </span>
                    <span className="text-[11px] text-secondary-text leading-tight block mt-1 truncate">
                      {area.tagline}
                    </span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-secondary-text/40 group-hover:text-gold-accent group-hover:translate-x-1 transition-all shrink-0" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm sm:text-base font-bold uppercase tracking-[0.15em] text-primary-navy mb-4 sm:mb-5 pb-2 border-b-[3px] border-primary-navy">
              Roads & Connectors
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {roadAreas.map((area) => (
                <Link
                  key={area.slug}
                  href={`/area/${area.slug}`}
                  className="group flex items-center gap-3 sm:gap-4 px-5 sm:px-6 py-4 sm:py-5 bg-white border-[3px] border-primary-navy hover:border-gold-accent hover:shadow-md transition-all duration-200"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary-navy flex items-center justify-center shrink-0 group-hover:bg-gold-accent transition-colors">
                    <MapPin className="w-5 h-5 text-white group-hover:text-primary-navy transition-colors" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-sm sm:text-base font-semibold text-primary-navy leading-tight block group-hover:text-gold-accent transition-colors">
                      {area.name}
                    </span>
                    <span className="text-[11px] text-secondary-text leading-tight block mt-1 truncate">
                      {area.tagline}
                    </span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-secondary-text/40 group-hover:text-gold-accent group-hover:translate-x-1 transition-all shrink-0" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm sm:text-base font-bold uppercase tracking-[0.15em] text-primary-navy mb-4 sm:mb-5 pb-2 border-b-[3px] border-primary-navy">
              Markets & Commercial
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {marketAreas.map((area) => (
                <Link
                  key={area.slug}
                  href={`/area/${area.slug}`}
                  className="group flex items-center gap-3 sm:gap-4 px-5 sm:px-6 py-4 sm:py-5 bg-white border-[3px] border-primary-navy hover:border-gold-accent hover:shadow-md transition-all duration-200"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary-navy flex items-center justify-center shrink-0 group-hover:bg-gold-accent transition-colors">
                    <MapPin className="w-5 h-5 text-white group-hover:text-primary-navy transition-colors" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-sm sm:text-base font-semibold text-primary-navy leading-tight block group-hover:text-gold-accent transition-colors">
                      {area.name}
                    </span>
                    <span className="text-[11px] text-secondary-text leading-tight block mt-1 truncate">
                      {area.tagline}
                    </span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-secondary-text/40 group-hover:text-gold-accent group-hover:translate-x-1 transition-all shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 sm:mt-14">
          <div className="overflow-hidden rounded-xl border border-border-color shadow-sm">
            <iframe
              title="Map of Pincode 110024"
              src="https://maps.google.com/maps?q=110024&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="w-full h-[300px] sm:h-[420px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
