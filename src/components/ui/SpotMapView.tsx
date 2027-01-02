import L from 'leaflet';
import { ArrowRight, MapPin, ShieldCheck, Zap } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { PublicSpot } from '@/types';
import { formatINR, humanizeEnum } from '@/utils';

interface SpotMapViewProps {
  spots: PublicSpot[];
  fallbackCenter: { lat: number; lng: number };
  onSelectSpot: (spot: PublicSpot) => void;
}

const getSpotRateLabel = (spot: PublicSpot) => {
  if (spot.pricing?.hourly) return `${formatINR(spot.pricing.hourly)}/hr`;
  if (spot.pricing?.daily) return `${formatINR(spot.pricing.daily)}/d`;
  if (spot.pricing?.monthly) return `${formatINR(spot.pricing.monthly)}/mo`;
  return 'View';
};

export function SpotMapView({ spots, fallbackCenter, onSelectSpot }: SpotMapViewProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerRef = useRef<L.LayerGroup | null>(null);
  const [activeSpotId, setActiveSpotId] = useState<string | null>(spots[0]?.id ?? null);

  const activeSpot = spots.find((s) => s.id === activeSpotId) ?? spots[0] ?? null;

  // Keep active spot in sync when filtered list changes
  useEffect(() => {
    if (!spots.length) {
      setActiveSpotId(null);
      return;
    }
    if (!activeSpotId || !spots.some((s) => s.id === activeSpotId)) {
      setActiveSpotId(spots[0].id);
    }
  }, [spots, activeSpotId]);

  // Initialize Leaflet map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [fallbackCenter.lat, fallbackCenter.lng],
      zoom: 12,
      zoomControl: true,
      scrollWheelZoom: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    layerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      layerRef.current = null;
    };
  }, []);

  // Render price-pill markers & fit bounds on spot updates
  useEffect(() => {
    const map = mapRef.current;
    const layer = layerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();
    const validSpots = spots.filter(
      (s) => Number.isFinite(s.lat) && Number.isFinite(s.lng) && !(s.lat === 0 && s.lng === 0)
    );

    if (validSpots.length === 0) {
      map.setView([fallbackCenter.lat, fallbackCenter.lng], 11);
      return;
    }

    const bounds = L.latLngBounds([]);

    validSpots.forEach((spot) => {
      const isSelected = spot.id === activeSpot?.id;
      const label = getSpotRateLabel(spot);
      const icon = L.divIcon({
        className: 'ps-map-pin-wrap',
        html: `<button type="button" class="ps-map-pin${isSelected ? ' active' : ''}">${label}</button>`,
        iconSize: [74, 30],
        iconAnchor: [37, 30],
      });

      const marker = L.marker([spot.lat, spot.lng], { icon, zIndexOffset: isSelected ? 500 : 0 });
      marker.on('click', () => {
        setActiveSpotId(spot.id);
        map.panTo([spot.lat, spot.lng], { animate: true, duration: 0.35 });
      });
      marker.addTo(layer);
      bounds.extend([spot.lat, spot.lng]);
    });

    if (validSpots.length === 1) {
      map.setView([validSpots[0].lat, validSpots[0].lng], 14, { animate: true });
    } else {
      map.fitBounds(bounds, { padding: [52, 52], maxZoom: 14 });
    }
  }, [spots, fallbackCenter.lat, fallbackCenter.lng, activeSpot?.id]);

  const handleListPick = (spot: PublicSpot) => {
    setActiveSpotId(spot.id);
    if (mapRef.current && Number.isFinite(spot.lat) && Number.isFinite(spot.lng)) {
      mapRef.current.panTo([spot.lat, spot.lng], { animate: true, duration: 0.35 });
    }
  };

  return (
    <div className="spot-map-layout">
      {/* Compact Side List */}
      <div className="spot-map-list card">
        <div className="spot-map-list-header">
          <span>Spots on Map</span>
          <span className="mono" style={{ color: 'var(--ps-ink-muted)', fontSize: 11.5 }}>
            {spots.length}
          </span>
        </div>
        <div className="spot-map-list-scroll">
          {spots.map((spot) => {
            const isSelected = spot.id === activeSpot?.id;
            return (
              <button
                key={spot.id}
                type="button"
                className={`spot-map-item${isSelected ? ' active' : ''}`}
                onClick={() => handleListPick(spot)}>
                <div style={{ minWidth: 0, textAlign: 'left' }}>
                  <div className="spot-map-item-title">{spot.title}</div>
                  <div className="spot-map-item-sub">
                    {spot.societyName ? `${spot.societyName} • ` : ''}
                    {spot.city}
                  </div>
                  <div style={{ display: 'flex', gap: 6, marginTop: 6, flexWrap: 'wrap' }}>
                    <span className="badge badge-neutral" style={{ fontSize: 10, padding: '2px 7px' }}>
                      {humanizeEnum(spot.type)}
                    </span>
                    {spot.hasEv ? (
                      <span className="badge badge-success" style={{ fontSize: 10, padding: '2px 7px' }}>
                        <Zap size={10} /> EV
                      </span>
                    ) : null}
                  </div>
                </div>
                <div className="mono spot-map-item-price">{getSpotRateLabel(spot)}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Map Canvas */}
      <div className="spot-map-canvas-wrap card">
        <div ref={containerRef} className="spot-map-canvas" />

        {activeSpot ? (
          <div className="spot-map-preview">
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, minWidth: 0 }}>
              {activeSpot.photos?.[0] ? (
                <img
                  src={activeSpot.photos[0]}
                  alt={activeSpot.title}
                  className="spot-map-preview-thumb"
                />
              ) : (
                <div className="spot-map-preview-thumb spot-map-preview-placeholder">
                  <MapPin size={18} />
                </div>
              )}
              <div style={{ minWidth: 0 }}>
                <div className="spot-map-preview-title">{activeSpot.title}</div>
                <div className="spot-map-preview-sub">
                  {activeSpot.address}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 5, flexWrap: 'wrap' }}>
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--ps-success)', fontSize: 13 }}>
                    {getSpotRateLabel(activeSpot)}
                  </span>
                  <span className="badge badge-success" style={{ fontSize: 10, padding: '2px 7px' }}>
                    <ShieldCheck size={10} /> Verified
                  </span>
                </div>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              style={{ flexShrink: 0 }}
              onClick={() => onSelectSpot(activeSpot)}>
              View Details <ArrowRight size={14} />
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
