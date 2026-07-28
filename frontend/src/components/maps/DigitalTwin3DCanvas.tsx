import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { useWater } from '../../store/waterContext';

export const DigitalTwin3DCanvas: React.FC = () => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersRef = useRef<{ [id: string]: L.Marker }>({});
  const auraCirclesRef = useRef<{ [id: string]: L.Circle }>({});

  const {
    stations,
    selectedStation,
    selectStation,
    mapTileStyle,
    showAuraRings,
    emergencyBanner,
  } = useWater();

  // Get tile URL based on mapTileStyle
  const getTileConfig = (style: 'vector' | 'satellite' | 'dark') => {
    switch (style) {
      case 'satellite':
        return {
          url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
          attribution: '&copy; Esri, Maxar, Earthstar Geographics, CNES/Airbus DS, USDA, USGS, AeroGRID, IGN, and the GIS User Community',
        };
      case 'dark':
        return {
          url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
          attribution: '&copy; <a href="https://carto.com/">CARTO</a> & &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        };
      case 'vector':
      default:
        return {
          url: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
          attribution: '&copy; <a href="https://carto.com/">CARTO</a> & &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        };
    }
  };

  // Initialize Real GIS Leaflet Map centered on Cần Thơ City
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    // Centered on Cần Thơ Bến Ninh Kiều (10.0335, 105.7865)
    const map = L.map(mapContainerRef.current, {
      center: [10.0335, 105.7865],
      zoom: 13.5,
      zoomControl: false,
      attributionControl: false,
    });

    mapInstanceRef.current = map;

    // Initial Tile Layer
    const config = getTileConfig('vector');
    const tileLayer = L.tileLayer(config.url, {
      maxZoom: 19,
      attribution: config.attribution,
    }).addTo(map);

    tileLayerRef.current = tileLayer;

    // Draw Sông Hậu River Path Polyline (Following actual blue river channel)
    const songHauPath: L.LatLngExpression[] = [
      [10.1145, 105.6360], // Ô Môn mid-river
      [10.0880, 105.7150], // Thới An mid-river
      [10.0680, 105.7600], // Bình Thủy / Cồn Sơn mid-river
      [10.0465, 105.7872], // Cái Khế mid-river
      [10.0335, 105.7980], // Sông Hậu mid-river in front of Ninh Kiều
      [10.0050, 105.8150], // Cầu Cần Thơ
      [9.9820, 105.8450],  // Downstream
    ];

    L.polyline(songHauPath, {
      color: '#0284C7',
      weight: 6,
      opacity: 0.85,
      dashArray: '8, 6',
    }).addTo(map);

    // Draw Sông Cần Thơ River Path Polyline
    const songCanThoPath: L.LatLngExpression[] = [
      [10.0465, 105.7872], // Cái Khế
      [10.0335, 105.7865], // Bến Ninh Kiều mid-river mouth
      [10.0260, 105.7770], // River loop
      [10.0165, 105.7680], // Cầu Hưng Lợi mid-river
      [10.0080, 105.7580], // Kênh 26/3
      [10.0015, 105.7485], // Chợ nổi Cái Răng mid-river
      [9.9850, 105.7300],  // Hướng về Phong Điền
    ];

    L.polyline(songCanThoPath, {
      color: '#008779',
      weight: 6,
      opacity: 0.9,
    }).addTo(map);

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update Tile Layer when mapTileStyle changes
  useEffect(() => {
    if (!mapInstanceRef.current || !tileLayerRef.current) return;
    const config = getTileConfig(mapTileStyle);
    tileLayerRef.current.setUrl(config.url);
  }, [mapTileStyle]);

  // Render & Update Water Quality Sensor Buoy Markers
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    stations.forEach((st) => {
      let buoyColorClass = 'bg-emerald-500 text-white';
      let ringColorClass = 'border-emerald-400 bg-emerald-500/20';
      let auraColor = '#10B981';

      if (st.wqiScore < 75) {
        buoyColorClass = 'bg-amber-500 text-white';
        ringColorClass = 'border-amber-400 bg-amber-500/20';
        auraColor = '#F59E0B';
      }
      if (st.wqiScore < 50) {
        buoyColorClass = 'bg-rose-600 text-white animate-pulse';
        ringColorClass = 'border-rose-500 bg-rose-600/30 animate-ping';
        auraColor = '#EF4444';
      }

      const isSelected = st.id === selectedStation.id;

      // Realistic Water Quality Sensor Buoy Graphic + Speech Bubble Badge
      const customBuoyIcon = L.divIcon({
        className: 'custom-buoy-marker',
        html: `
          <div class="relative cursor-pointer transition-all duration-300 flex flex-col items-center ${
            isSelected ? 'scale-110 z-50' : 'hover:scale-105'
          }">
            {/* Top Speech Bubble Badge */}
            <div class="bg-white text-slate-800 px-3 py-1.5 rounded-2xl shadow-2xl border-2 ${
              isSelected ? 'border-teal-500 ring-4 ring-teal-400/30' : 'border-slate-200'
            } flex items-center space-x-2 whitespace-nowrap min-w-[155px]">
              <div class="w-6 h-6 rounded-xl ${buoyColorClass} flex items-center justify-center text-xs font-black shadow-xs">
                🛟
              </div>
              <div class="flex-1 min-w-0">
                <div class="text-xs font-black text-slate-800 truncate">Trạm ${st.name}</div>
                <div class="text-[9px] text-slate-500 font-semibold">${st.code} · Phao quan trắc</div>
              </div>
              <div class="px-2 py-0.5 rounded-lg text-[11px] font-black ${buoyColorClass}">
                ${st.wqiScore}
              </div>
            </div>

            {/* Pointer Stem */}
            <div class="w-3.5 h-3.5 bg-white rotate-45 -mt-1 border-r-2 border-b-2 border-slate-200"></div>

            {/* Realistic Floating Sensor Buoy on Water Body */}
            <div class="relative mt-1 flex items-center justify-center">
              {/* Outer Pulsing Water Ripple Ring */}
              <div class="absolute w-12 h-12 rounded-full border-2 ${ringColorClass}"></div>
              
              {/* Floating Buoy Base Body */}
              <div class="w-8 h-8 rounded-full bg-amber-400 border-2 border-slate-900 shadow-xl flex items-center justify-center relative z-10">
                {/* Solar Panel / LED Strobe Light */}
                <div class="w-4 h-4 rounded-full ${buoyColorClass} border border-slate-900 flex items-center justify-center text-[8px] font-bold">
                  🛰️
                </div>
              </div>
            </div>
          </div>
        `,
        iconSize: [170, 95],
        iconAnchor: [85, 95], // Anchor tip rests directly on the sensor buoy floating on river water
      });

      // Update or create Marker
      if (!markersRef.current[st.id]) {
        const marker = L.marker([st.lat, st.lng], { icon: customBuoyIcon }).addTo(map);
        marker.on('click', () => selectStation(st.id));
        markersRef.current[st.id] = marker;
      } else {
        markersRef.current[st.id].setIcon(customBuoyIcon);
        markersRef.current[st.id].setLatLng([st.lat, st.lng]);
      }

      // Update or create WQI Pulsing Circle directly on the river water
      if (!auraCirclesRef.current[st.id]) {
        const circle = L.circle([st.lat, st.lng], {
          radius: isSelected ? 450 : 300,
          color: auraColor,
          fillColor: auraColor,
          fillOpacity: 0.3,
          weight: 2,
        }).addTo(map);
        auraCirclesRef.current[st.id] = circle;
      } else {
        const circle = auraCirclesRef.current[st.id];
        circle.setLatLng([st.lat, st.lng]);
        circle.setRadius(isSelected ? 450 : 300);
        circle.setStyle({
          color: auraColor,
          fillColor: auraColor,
        });
        if (showAuraRings) {
          circle.addTo(map);
        } else {
          circle.remove();
        }
      }
    });
  }, [stations, selectedStation, selectStation, showAuraRings]);

  // Pan & Zoom smoothly (`flyTo`) when selected station changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    map.flyTo([selectedStation.lat, selectedStation.lng], 14.5, {
      duration: 1.2,
      easeLinearity: 0.25,
    });
  }, [selectedStation]);

  return (
    <div className="w-full h-full min-h-[580px] relative overflow-hidden select-none bg-[#E2E8F0]">
      <div ref={mapContainerRef} className="w-full h-full absolute inset-0 z-10" />

      {/* Emergency Alert Pulsing Vignette Overlay */}
      {emergencyBanner && (
        <div className="absolute inset-0 pointer-events-none z-20 border-8 border-rose-600/60 animate-pulse ring-4 ring-rose-500/40" />
      )}
    </div>
  );
};
