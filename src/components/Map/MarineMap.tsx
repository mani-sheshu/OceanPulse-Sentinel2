/**
 * OceanPulse Sentinel - Interactive GIS Operations Map
 * Uses Leaflet with OpenStreetMap / Esri Imagery and vector overlays:
 * - Multi-spectral anomaly bounding polygons
 * - 24h/48h/72h Lagrangian drift forecast tracks with uncertainty ellipses
 * - Coastal accumulation risk hotspots
 * - GEBCO 2024 Global Bathymetric WMS Layer (Public open access, zero API key)
 * - Click/cursor depth inspection via GEBCO bathymetric contours
 */

import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { MarineDebrisAnomaly } from '../../types/marine';
import { estimateSeabedDepth, BathymetryResult } from '../../utils/gebcoBathymetry';
import { 
  Layers, 
  Compass, 
  Wind, 
  AlertTriangle, 
  Navigation, 
  Eye, 
  Maximize2, 
  Sliders, 
  ShieldAlert,
  Anchor,
  Radio,
  Waves,
  Info
} from 'lucide-react';

interface MarineMapProps {
  anomalies: MarineDebrisAnomaly[];
  activeAnomaly: MarineDebrisAnomaly | null;
  onSelectAnomaly: (anomaly: MarineDebrisAnomaly) => void;
  timeHorizon: 'now' | '24h' | '48h' | '72h';
  setTimeHorizon: (val: 'now' | '24h' | '48h' | '72h') => void;
  onDepthInspected?: (depth: BathymetryResult, coords: { lat: number; lng: number }) => void;
}

export const MarineMap: React.FC<MarineMapProps> = ({
  anomalies,
  activeAnomaly,
  onSelectAnomaly,
  timeHorizon,
  setTimeHorizon,
  onDepthInspected,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);
  const bathymetryLayerRef = useRef<L.TileLayer.WMS | null>(null);

  // Map layer controls
  const [basemap, setBasemap] = useState<'satellite' | 'ocean_dark' | 'gebco_bathymetry'>('gebco_bathymetry');
  const [showDriftCone, setShowDriftCone] = useState(true);
  const [showAccumulationHotspots, setShowAccumulationHotspots] = useState(true);
  const [showSpectralIndexView, setShowSpectralIndexView] = useState<'rgb' | 'fdi_heat' | 'false_nir'>('rgb');
  
  // GEBCO WMS state
  const [gebcoWmsStatus, setGebcoWmsStatus] = useState<'active' | 'fallback' | 'unavailable'>('active');
  const [inspectedDepth, setInspectedDepth] = useState<BathymetryResult | null>(null);
  const [inspectCoordinates, setInspectCoordinates] = useState<{ lat: number; lng: number } | null>(null);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return; // already initialized

    // Default center on Indian Arabian Sea / Kochi coast
    const initialLat = activeAnomaly ? activeAnomaly.coordinates.lat : 9.8824;
    const initialLng = activeAnomaly ? activeAnomaly.coordinates.lng : 76.1245;

    const map = L.map(mapContainerRef.current, {
      center: [initialLat, initialLng],
      zoom: 9,
      zoomControl: false,
      attributionControl: false,
    });

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Initial depth estimate at anomaly centroid
    const initDepth = estimateSeabedDepth(initialLat, initialLng);
    setInspectedDepth(initDepth);
    setInspectCoordinates({ lat: initialLat, lng: initialLng });
    onDepthInspected?.(initDepth, { lat: initialLat, lng: initialLng });

    // Map click listener for interactive seabed depth querying
    map.on('click', (e: L.LeafletMouseEvent) => {
      const { lat, lng } = e.latlng;
      const depthInfo = estimateSeabedDepth(lat, lng);
      setInspectedDepth(depthInfo);
      setInspectCoordinates({ lat, lng });
      onDepthInspected?.(depthInfo, { lat, lng });
    });

    const layerGroup = L.layerGroup().addTo(map);
    layerGroupRef.current = layerGroup;
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update Basemap & GEBCO Bathymetry WMS Layer
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Remove existing tile layers and WMS layers
    map.eachLayer((layer) => {
      if (layer instanceof L.TileLayer || layer instanceof L.TileLayer.WMS) {
        map.removeLayer(layer);
      }
    });

    if (basemap === 'satellite') {
      // Esri World Imagery (Public open access)
      const tileLayer = L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        { maxZoom: 18, attribution: 'Esri World Imagery' }
      ).addTo(map);
      tileLayer.bringToBack();
    } else if (basemap === 'ocean_dark') {
      // Esri World Dark Gray Canvas (Public Open Basemap, Zero API Key Required)
      const tileLayer = L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
        { maxZoom: 16, attribution: 'Esri World Dark Gray Canvas' }
      ).addTo(map);
      tileLayer.bringToBack();
    } else if (basemap === 'gebco_bathymetry') {
      // 1. Underlay Esri World Dark Gray Canvas for clean dark coastlines without watermarks
      const underlay = L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
        { maxZoom: 16 }
      ).addTo(map);
      underlay.bringToBack();

      // 2. Add public GEBCO Web Map Service (WMS) directly with ZERO API key
      try {
        const gebcoWms = L.tileLayer.wms('https://wms.gebco.net/mapserv?', {
          layers: 'GEBCO_LATEST',
          format: 'image/png',
          transparent: true,
          version: '1.3.0',
          attribution: 'GEBCO 2024 (General Bathymetric Chart of the Oceans)',
          opacity: 0.85,
        });

        gebcoWms.on('tileload', () => {
          setGebcoWmsStatus('active');
        });

        gebcoWms.on('tileerror', () => {
          setGebcoWmsStatus('fallback');
        });

        gebcoWms.addTo(map);
        bathymetryLayerRef.current = gebcoWms;
      } catch (err) {
        setGebcoWmsStatus('unavailable');
      }
    }
  }, [basemap]);

  // Update Anomaly Overlays, Drift Tracks & Hotspots
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layerGroup = layerGroupRef.current;
    if (!map || !layerGroup) return;

    layerGroup.clearLayers();

    // 1. Draw all anomalies
    anomalies.forEach((anomaly) => {
      const isSelected = activeAnomaly?.id === anomaly.id;

      // Color coding by class
      let strokeColor = '#06b6d4'; // cyan for plastic
      let fillColor = '#0891b2';
      if (anomaly.primaryClassification === 'fishing_gear_nets') {
        strokeColor = '#f59e0b';
        fillColor = '#d97706';
      } else if (anomaly.primaryClassification === 'unknown_uncertain') {
        strokeColor = '#eab308';
        fillColor = '#ca8a04';
      } else if (anomaly.primaryClassification === 'sea_foam') {
        strokeColor = '#94a3b8';
        fillColor = '#64748b';
      }

      // Spectral index false color modifier
      if (showSpectralIndexView === 'fdi_heat') {
        strokeColor = '#ef4444';
        fillColor = '#dc2626';
      } else if (showSpectralIndexView === 'false_nir') {
        strokeColor = '#ec4899';
        fillColor = '#db2777';
      }

      // Polygon boundary
      const polygon = L.polygon(anomaly.polygonCoordinates, {
        color: strokeColor,
        weight: isSelected ? 3 : 2,
        fillColor: fillColor,
        fillOpacity: isSelected ? 0.65 : 0.45,
        dashArray: isSelected ? '4, 4' : undefined,
      }).addTo(layerGroup);

      polygon.on('click', () => {
        onSelectAnomaly(anomaly);
        const depth = estimateSeabedDepth(anomaly.coordinates.lat, anomaly.coordinates.lng);
        setInspectedDepth(depth);
        setInspectCoordinates(anomaly.coordinates);
      });

      // Centroid marker with Priority tag
      const pulseHtml = `
        <div class="relative flex items-center justify-center">
          <div class="absolute w-8 h-8 rounded-full ${isSelected ? 'bg-cyan-400/40 animate-ping' : 'bg-blue-400/20'}"></div>
          <div class="relative w-4 h-4 rounded-full border-2 border-white shadow-lg ${
            anomaly.priorityRank === 1 ? 'bg-rose-500' : anomaly.priorityRank === 2 ? 'bg-amber-500' : 'bg-cyan-500'
          } flex items-center justify-center text-[9px] font-bold text-white">
            P${anomaly.priorityRank}
          </div>
        </div>
      `;

      const customIcon = L.divIcon({
        className: 'custom-anomaly-pin',
        html: pulseHtml,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });

      const marker = L.marker([anomaly.coordinates.lat, anomaly.coordinates.lng], {
        icon: customIcon,
      }).addTo(layerGroup);

      marker.on('click', () => {
        onSelectAnomaly(anomaly);
        const depth = estimateSeabedDepth(anomaly.coordinates.lat, anomaly.coordinates.lng);
        setInspectedDepth(depth);
        setInspectCoordinates(anomaly.coordinates);
      });

      // Tooltip
      polygon.bindTooltip(`
        <div class="font-sans text-xs bg-slate-900/95 text-white p-2 rounded-xl shadow-xl border border-slate-700">
          <div class="font-bold text-cyan-300">${anomaly.name}</div>
          <div class="text-[11px] text-slate-300">Confidence: <span class="text-emerald-400 font-semibold">${anomaly.confidenceScore}%</span> (±${anomaly.uncertaintyMargin}%)</div>
          <div class="text-[11px] text-slate-300">Estimated Area: <span class="font-semibold">${anomaly.estimatedAreaHectares} ha</span> (±${anomaly.areaUncertaintyHectares} ha)</div>
          <div class="text-[11px] text-sky-300">Seabed Depth: <span class="font-semibold text-white">${anomaly.seabedDepthMeters || 45}m</span> (${anomaly.seabedZone?.replace('_', ' ') || 'continental shelf'})</div>
          <div class="text-[10px] text-amber-300 mt-1 uppercase font-semibold">Priority P${anomaly.priorityRank} • Score: ${anomaly.priorityScore}/100</div>
        </div>
      `, { sticky: true, opacity: 0.95 });
    });

    // 2. Draw Predicted/Probable Drift Trajectory for Active Anomaly
    if (activeAnomaly && showDriftCone) {
      const coords = [
        [activeAnomaly.coordinates.lat, activeAnomaly.coordinates.lng] as [number, number],
        ...activeAnomaly.driftForecast.map(wp => [wp.latitude, wp.longitude] as [number, number]),
      ];

      // Polyline for probable drift trajectory
      L.polyline(coords, {
        color: '#38bdf8',
        weight: 3,
        dashArray: '6, 6',
        opacity: 0.85,
      }).addTo(layerGroup);

      // Uncertainty Ellipses / Circles at 24h, 48h, 72h
      activeAnomaly.driftForecast.forEach((wp) => {
        const isCurrentHorizon = 
          (timeHorizon === '24h' && wp.hourOffset === 24) ||
          (timeHorizon === '48h' && wp.hourOffset === 48) ||
          (timeHorizon === '72h' && wp.hourOffset === 72);

        // Uncertainty radius in meters
        const radiusMeters = wp.uncertaintyRadiusKm * 1000;

        const circle = L.circle([wp.latitude, wp.longitude], {
          radius: radiusMeters,
          color: isCurrentHorizon ? '#f43f5e' : '#38bdf8',
          fillColor: isCurrentHorizon ? '#f43f5e' : '#0284c7',
          fillOpacity: isCurrentHorizon ? 0.25 : 0.12,
          weight: isCurrentHorizon ? 2 : 1,
          dashArray: '3, 5',
        }).addTo(layerGroup);

        circle.bindTooltip(`
          <div class="font-sans text-xs bg-slate-900 text-white p-2 rounded-xl border border-cyan-500/40">
            <div class="font-bold text-sky-300">+${wp.hourOffset}h Probable Region Centroid</div>
            <div class="text-[10px] text-slate-300">Forecast Error Radius: ±${wp.uncertaintyRadiusKm} km</div>
            <div class="text-[10px] text-slate-300">Surface Current: ${wp.dominantCurrentBearing}° @ ${wp.projectedSpeedKnots} kn</div>
            <div class="text-[9px] text-amber-300 mt-0.5">Physical model: Lagrangian advection + 2.5% wind leeway</div>
          </div>
        `, { sticky: true });

        // Forecast Waypoint Pin
        const wpIcon = L.divIcon({
          className: 'drift-wp-pin',
          html: `
            <div class="w-5 h-5 rounded-full border-2 border-white ${
              isCurrentHorizon ? 'bg-rose-500 ring-4 ring-rose-400/40' : 'bg-sky-500'
            } flex items-center justify-center text-[9px] font-black text-white shadow-md">
              ${wp.hourOffset}h
            </div>
          `,
          iconSize: [20, 20],
          iconAnchor: [10, 10],
        });

        L.marker([wp.latitude, wp.longitude], { icon: wpIcon }).addTo(layerGroup);
      });
    }

    // 3. Draw Coastal Accumulation Hotspots
    if (activeAnomaly && showAccumulationHotspots) {
      activeAnomaly.accumulationHotspots.forEach((spot) => {
        const isCritical = spot.ecologicalSensitivity === 'CRITICAL';
        const isHigh = spot.probabilityPercent >= 70;

        const spotHtml = `
          <div class="flex items-center gap-1 bg-slate-950/90 border ${
            isCritical ? 'border-rose-500 text-rose-400' : 'border-amber-400 text-amber-300'
          } px-2 py-0.5 rounded-full shadow-lg text-[10px] font-bold backdrop-blur-sm whitespace-nowrap">
            <span class="w-2 h-2 rounded-full ${isHigh ? 'bg-rose-500 animate-pulse' : 'bg-amber-400'}"></span>
            ${spot.locationName.split(' ')[0]}: ${spot.probabilityPercent}%
          </div>
        `;

        const spotIcon = L.divIcon({
          className: 'coastal-hotspot-pin',
          html: spotHtml,
          iconSize: [120, 24],
          iconAnchor: [60, 12],
        });

        const spotMarker = L.marker([spot.latitude, spot.longitude], { icon: spotIcon }).addTo(layerGroup);

        spotMarker.bindTooltip(`
          <div class="font-sans text-xs bg-slate-900 text-slate-100 p-2 rounded-xl border border-rose-500/50 shadow-xl max-w-xs">
            <div class="font-bold text-rose-400 flex items-center gap-1">
              <span class="w-2 h-2 rounded-full bg-rose-500"></span> ${spot.locationName}
            </div>
            <div class="text-[11px] text-slate-300 mt-1">Accumulation Probability: <span class="font-bold text-white">${spot.probabilityPercent}%</span></div>
            <div class="text-[11px] text-slate-300">Shoreline Type: <span class="capitalize font-medium text-amber-300">${spot.coastalType.replace('_', ' ')}</span></div>
            <div class="text-[11px] text-slate-300">Ecological Sensitivity: <span class="font-bold ${isCritical ? 'text-rose-400' : 'text-amber-400'}">${spot.ecologicalSensitivity}</span></div>
            <div class="text-[10px] text-sky-300 mt-1">Estimated beaching time: ~${spot.estimatedStrandingHours} hours</div>
          </div>
        `, { sticky: true });
      });
    }

    // 4. Center map on active anomaly if selected
    if (activeAnomaly) {
      map.setView([activeAnomaly.coordinates.lat, activeAnomaly.coordinates.lng], map.getZoom(), {
        animate: true,
      });
    }

  }, [anomalies, activeAnomaly, showDriftCone, showAccumulationHotspots, showSpectralIndexView, timeHorizon]);

  return (
    <div className="relative w-full h-full bg-slate-950 overflow-hidden select-none">
      {/* Map Container */}
      <div ref={mapContainerRef} className="w-full h-full z-0 cursor-crosshair" />

      {/* Top Floating Controls Bar */}
      <div className="absolute top-4 left-4 z-10 flex flex-wrap items-center gap-2 bg-slate-900/95 backdrop-blur-md p-2 rounded-xl border border-slate-800 shadow-2xl">
        {/* Basemap Toggle - Fully Public, Zero API Key */}
        <div className="flex bg-slate-800/80 p-0.5 rounded-lg border border-slate-700/60 text-xs font-medium">
          <button
            onClick={() => setBasemap('ocean_dark')}
            className={`px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 ${
              basemap === 'ocean_dark' ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm' : 'text-slate-300 hover:text-white'
            }`}
            title="Esri World Dark Gray Canvas (Public Open Basemap, No Key Required)"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Dark Vector</span>
          </button>

          <button
            onClick={() => setBasemap('satellite')}
            className={`px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 ${
              basemap === 'satellite' ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm' : 'text-slate-300 hover:text-white'
            }`}
            title="Public Esri World Imagery (No API Key Required)"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Satellite TrueColor</span>
          </button>

          <button
            onClick={() => setBasemap('gebco_bathymetry')}
            className={`px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 ${
              basemap === 'gebco_bathymetry' ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm' : 'text-slate-300 hover:text-white'
            }`}
            title="Public GEBCO 2024 WMS Bathymetry Grid (No API Key Required)"
          >
            <Waves className="w-3.5 h-3.5" />
            <span>GEBCO Bathymetry</span>
          </button>
        </div>

        {/* Spectral Index Overlay Toggle */}
        <div className="flex bg-slate-800/80 p-0.5 rounded-lg border border-slate-700/60 text-xs font-medium">
          <button
            onClick={() => setShowSpectralIndexView('rgb')}
            className={`px-2.5 py-1.5 rounded-md transition-all ${
              showSpectralIndexView === 'rgb' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
            title="Natural RGB composite (Sentinel-2 B04-B03-B02)"
          >
            RGB
          </button>
          <button
            onClick={() => setShowSpectralIndexView('fdi_heat')}
            className={`px-2.5 py-1.5 rounded-md transition-all ${
              showSpectralIndexView === 'fdi_heat' ? 'bg-rose-600 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
            title="Floating Debris Index (Biermann et al. 2020) Sub-pixel Heatmap"
          >
            FDI Heatmap
          </button>
          <button
            onClick={() => setShowSpectralIndexView('false_nir')}
            className={`px-2.5 py-1.5 rounded-md transition-all ${
              showSpectralIndexView === 'false_nir' ? 'bg-pink-600 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
            title="False-Color Infrared (B8A-B04-B03) highlights vegetation vs polymer"
          >
            NIR False-Color
          </button>
        </div>

        {/* Feature toggles */}
        <button
          onClick={() => setShowDriftCone(!showDriftCone)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
            showDriftCone 
              ? 'bg-sky-500/20 text-sky-300 border-sky-500/40 shadow-sm' 
              : 'bg-slate-800/60 text-slate-400 border-slate-700 hover:text-white'
          }`}
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>Probable Drift</span>
        </button>

        <button
          onClick={() => setShowAccumulationHotspots(!showAccumulationHotspots)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
            showAccumulationHotspots 
              ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-sm' 
              : 'bg-slate-800/60 text-slate-400 border-slate-700 hover:text-white'
          }`}
        >
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>Coastal Stranding</span>
        </button>

        {/* GEBCO WMS Status indicator */}
        {basemap === 'gebco_bathymetry' && (
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800/90 border border-slate-700 text-[11px] text-cyan-300 font-mono">
            <span className={`w-2 h-2 rounded-full ${gebcoWmsStatus === 'active' ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`}></span>
            <span>GEBCO WMS: {gebcoWmsStatus === 'active' ? 'Online' : 'Fallback'}</span>
          </div>
        )}
      </div>

      {/* Bottom Center Time-Horizon Slider & Movement Location Box */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 w-[94%] max-w-3xl bg-slate-900/95 backdrop-blur-md px-4 py-3 rounded-2xl border border-slate-800 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Step Buttons */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 text-xs font-bold text-slate-300 pr-2 border-r border-slate-800 shrink-0">
            <Compass className="w-4 h-4 text-cyan-400" />
            <span className="hidden sm:inline">Movement Horizon:</span>
          </div>

          <div className="flex bg-slate-950/90 p-1 rounded-xl border border-slate-800 gap-1 text-xs font-semibold">
            <button
              onClick={() => setTimeHorizon('now')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                timeHorizon === 'now' ? 'bg-cyan-500 text-slate-950 font-bold shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Detected (T=0)
            </button>
            <button
              onClick={() => setTimeHorizon('24h')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                timeHorizon === '24h' ? 'bg-cyan-500 text-slate-950 font-bold shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              +24h Predicted
            </button>
            <button
              onClick={() => setTimeHorizon('48h')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                timeHorizon === '48h' ? 'bg-cyan-500 text-slate-950 font-bold shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              +48h Predicted
            </button>
            <button
              onClick={() => setTimeHorizon('72h')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                timeHorizon === '72h' ? 'bg-cyan-500 text-slate-950 font-bold shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              +72h Predicted
            </button>
          </div>
        </div>

        {/* Movement Location Coordinates & Status Text */}
        <div className="text-right text-xs">
          {activeAnomaly ? (
            <div>
              {timeHorizon === 'now' && (
                <div className="flex items-center gap-1.5 text-cyan-300 font-mono">
                  <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                  <span>Origin: <strong>{activeAnomaly.coordinates.lat.toFixed(4)}°N, {activeAnomaly.coordinates.lng.toFixed(4)}°E</strong> (Overpass centroid)</span>
                </div>
              )}
              {timeHorizon === '24h' && (
                <div className="flex items-center gap-1.5 text-emerald-300 font-mono">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span>Probable: <strong>{activeAnomaly.driftForecast[0].latitude.toFixed(4)}°N, {activeAnomaly.driftForecast[0].longitude.toFixed(4)}°E</strong> • {activeAnomaly.driftForecast[0].projectedSpeedKnots} kn • ±{activeAnomaly.driftForecast[0].uncertaintyRadiusKm} km</span>
                </div>
              )}
              {timeHorizon === '48h' && (
                <div className="flex items-center gap-1.5 text-amber-300 font-mono">
                  <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                  <span>Probable: <strong>{activeAnomaly.driftForecast[1].latitude.toFixed(4)}°N, {activeAnomaly.driftForecast[1].longitude.toFixed(4)}°E</strong> • {activeAnomaly.driftForecast[1].projectedSpeedKnots} kn • ±{activeAnomaly.driftForecast[1].uncertaintyRadiusKm} km</span>
                </div>
              )}
              {timeHorizon === '72h' && (
                <div className="flex items-center gap-1.5 text-rose-300 font-mono">
                  <span className="w-2 h-2 rounded-full bg-rose-400"></span>
                  <span>Probable: <strong>{activeAnomaly.driftForecast[2].latitude.toFixed(4)}°N, {activeAnomaly.driftForecast[2].longitude.toFixed(4)}°E</strong> • Nearshore Stranding Forecast</span>
                </div>
              )}
            </div>
          ) : (
            <span className="text-slate-400 text-xs">Select an anomaly to preview drift trajectory</span>
          )}
        </div>
      </div>
    </div>
  );
};
