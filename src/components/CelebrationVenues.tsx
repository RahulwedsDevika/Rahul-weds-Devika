import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import L from 'leaflet';
import { Clock, ExternalLink, MapPin, X } from 'lucide-react';
import {
  VENUE_PINS,
  WEDDING_EVENTS,
  type VenuePin,
  getGoogleMapsUrl,
} from '../data/weddingData';
import { GoldDivider, TornEdgeBottom, TornEdgeTop } from './Ornaments';
import { useNearViewport } from '../hooks/useNearViewport';

export const CelebrationVenues: React.FC = () => {
  const { ref: sectionNearRef, isNear } = useNearViewport('500px 0px');
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const [selectedPin, setSelectedPin] = useState<VenuePin | null>(null);

  useEffect(() => {
    if (!isNear || !mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [25.16, 73.02],
      zoom: 9,
      scrollWheelZoom: false,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    VENUE_PINS.forEach((pin) => {
      const iconHtml = `
        <div style="position:relative;display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-100%);cursor:pointer;">
          <div style="background:#6d1324;color:#ffffff;font-family:'Plus Jakarta Sans',sans-serif;font-size:11px;font-weight:600;white-space:nowrap;padding:6px 12px;border-radius:999px;box-shadow:0 6px 18px rgba(70,12,24,0.34);margin-bottom:6px;border:1px solid rgba(235,204,142,0.55);">
            ${pin.label}
          </div>
          <div style="position:relative;width:30px;height:36px;display:flex;align-items:center;justify-content:center;">
            <span style="position:absolute;left:50%;top:100%;width:38px;height:14px;border-radius:50%;background:rgba(109,19,36,0.22);transform:translate(-50%,-50%);animation:pulsePin 2.2s ease-out infinite;"></span>
            <svg width="28" height="36" viewBox="0 0 28 36" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 4px 8px rgba(60,10,20,0.35));">
              <path d="M14 0C6.268 0 0 6.268 0 14C0 24.5 14 36 14 36C14 36 28 24.5 28 14C28 6.268 21.732 0 14 0Z" fill="#701425" stroke="#fff6e8" stroke-width="2"/>
              <circle cx="14" cy="14" r="5" fill="#fff6e8"/>
            </svg>
          </div>
        </div>
      `;

      const customIcon = L.divIcon({
        html: iconHtml,
        className: 'custom-venue-marker',
        iconSize: [0, 0],
        iconAnchor: [0, 0],
      });

      const marker = L.marker([pin.lat, pin.lng], { icon: customIcon }).addTo(map);
      marker.on('click', () => {
        setSelectedPin(pin);
      });
    });

    // Fit bounds comfortably so both Pali & Sirohi pins are framed beautifully
    const bounds = L.latLngBounds(VENUE_PINS.map((p) => [p.lat, p.lng]));
    map.fitBounds(bounds, { padding: [70, 90], maxZoom: 9 });

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [isNear]);

  const pinEvents = selectedPin
    ? WEDDING_EVENTS.filter((e) => selectedPin.events.includes(e.id))
    : [];

  return (
    <section
      id="celebration-venues"
      ref={sectionNearRef}
      className="relative bg-crimson-paper overflow-hidden"
    >
      <TornEdgeTop fill="#fdf5f0" className="relative z-10 -mt-px" />

      <div className="relative z-10 max-w-[1020px] mx-auto px-4 sm:px-6 pt-14 pb-20 sm:pt-20 sm:pb-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-10 sm:mb-12"
        >
          <p className="font-script-gold text-2xl sm:text-3xl text-[#e2b96d] mb-1">
            Find Your Way
          </p>
          <h2 className="font-serif-luxury text-4xl sm:text-5xl text-white font-normal tracking-[0.02em] mb-3">
            Celebration Venues
          </h2>
          <GoldDivider className="mb-4" color="#d4ab63" />
          <p className="text-xs sm:text-sm text-[#f7e7e0]/90">
            Tap a pin to see the event details and get directions.
          </p>
        </motion.div>

        {/* Mandap Backdrop + Overlapping Interactive Leaflet Map */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-[24px] overflow-hidden border-[3px] border-white/90 shadow-[0_28px_64px_rgba(32,2,10,0.48)] bg-[#fdf6ef] gpu-layer"
        >
          {/* Sunset Floral Mandap Header Image */}
          <div className="relative h-[220px] sm:h-[290px] w-full overflow-hidden">
            <picture className="block w-full h-full">
              <source type="image/webp" srcSet="/assets/optimized/venue_mandap.webp" />
              <img
                src="/assets/extracted/venue_mandap.jpg"
                alt="Decorated floral wedding mandap against a golden sunset sky"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
            </picture>
            <div
              className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/25 to-transparent pointer-events-none"
              aria-hidden="true"
            />
          </div>

          {/* Real Interactive Leaflet Map Card Overlapping Bottom */}
          <div className="relative -mt-12 mx-3 sm:mx-5 mb-3 sm:mb-5 rounded-[18px] overflow-hidden border-2 border-white shadow-[0_14px_34px_rgba(40,8,16,0.28)] bg-white">
            <div
              ref={mapContainerRef}
              className="w-full h-[340px] sm:h-[390px] z-10"
              aria-label="Interactive map of wedding venues in Pali and Sirohi, Rajasthan"
            />

            {/* Selected Pin Details Drawer / Popover */}
            {selectedPin && (
              <div
                role="dialog"
                aria-label={`${selectedPin.shortAddress} venue details`}
                className="absolute bottom-3 left-3 right-3 sm:left-auto sm:right-4 sm:bottom-4 sm:w-[360px] z-[500] bg-[#fffaf4]/98 backdrop-blur-md border border-[#d6b070]/60 rounded-[16px] shadow-[0_18px_40px_rgba(68,14,24,0.3)] p-4 sm:p-5 text-left"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-[#b4832c]">
                      VENUE DETAILS
                    </p>
                    <h3 className="font-serif-luxury text-xl text-[#7c1b2c] font-semibold leading-tight">
                      {selectedPin.shortAddress}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedPin(null)}
                    aria-label="Close venue details"
                    className="w-7 h-7 rounded-full hover:bg-[#f2e2d2] flex items-center justify-center text-[#7c2330] transition-colors cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="flex items-start gap-2 text-xs text-[#5d3935] leading-relaxed mb-3">
                  <MapPin className="w-3.5 h-3.5 text-[#8c1d31] shrink-0 mt-0.5" />
                  <span>{selectedPin.fullAddress}</span>
                </p>

                <div className="border-t border-[#e5cda8]/60 pt-2.5 mb-3 max-h-[160px] overflow-y-auto space-y-2">
                  {pinEvents.map((ev) => (
                    <div
                      key={ev.id}
                      className="flex items-center justify-between gap-2 text-xs"
                    >
                      <span className="font-serif-luxury text-sm font-semibold text-[#6e1626]">
                        {ev.title}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-[#7c4d44] whitespace-nowrap">
                        <Clock className="w-3 h-3" />
                        {ev.shortDate} · {ev.time.replace(/^.*—\s*/, '')}
                      </span>
                    </div>
                  ))}
                </div>

                <a
                  href={getGoogleMapsUrl(selectedPin.mapsQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-gradient-to-b from-[#9c2a40] to-[#741526] text-white text-xs font-medium hover:from-[#ad3048] hover:to-[#60101f] transition-all"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      <TornEdgeBottom fill="#fdf5f0" className="relative z-10 -mb-px" />
    </section>
  );
};
