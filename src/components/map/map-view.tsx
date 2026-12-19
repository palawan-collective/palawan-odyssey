"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Destination } from "@/lib/destinations";
import type { JourneyStop } from "@/lib/journey";
import { useShortlist } from "@/lib/use-shortlist";

export type Basemap = "street" | "satellite" | "terrain";

type TileProvider = {
  id: Basemap;
  label: string;
  url: string;
  attribution: string;
  maxZoom: number;
  subdomains?: string[];
};

/** Open-source / openly licensed raster tile providers. */
export const basemaps: TileProvider[] = [
  {
    id: "street",
    label: "Street",
    url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 19,
  },
  {
    id: "satellite",
    label: "Satellite",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attribution: "Esri · Maxar · Earthstar Geographics",
    maxZoom: 18,
  },
  {
    id: "terrain",
    label: "Terrain",
    url: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
    attribution: "&copy; OpenStreetMap contributors · SRTM · OpenTopoMap",
    maxZoom: 16,
    subdomains: ["a", "b", "c"],
  },
];

type LeafletLike = any;

function buildIcon(
  L: LeafletLike,
  options: {
    name: string;
    isStop: boolean;
    stopNumber: string;
    days?: string;
    order: number;
    saved: boolean;
  },
) {
  const active = options.order >= 0;
  const classes = [
    "po-marker",
    options.isStop ? "po-stop" : "po-secondary",
    active ? "is-active" : "",
    options.saved ? "is-saved" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const badge = active
    ? String(options.order + 1).padStart(2, "0")
    : options.isStop
      ? options.stopNumber
      : "";
  const sub = options.days ? `<em>${options.days}</em>` : "";

  return L.divIcon({
    className: "po-div-icon",
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    popupAnchor: [0, -14],
    html: `<div class="${classes}"><span class="po-dot">${badge}</span><span class="po-label">${options.name}${sub}</span></div>`,
  });
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
      "'": "&#39;",
    };
    return entities[character] ?? character;
  });
}

function popupHtml(name: string, tagline: string, slug: string, region: string, selected: boolean) {
  const safeSlug = encodeURIComponent(slug);
  const actionLabel = selected ? "Remove from journey" : "Add to journey";
  return `
    <div class="po-popup">
      <p class="po-popup-region">${escapeHtml(region)}</p>
      <p class="po-popup-name">${escapeHtml(name)}</p>
      <p class="po-popup-tagline">${escapeHtml(tagline)}</p>
      <a class="po-popup-link" href="/destinations/${safeSlug}">Read more about this destination &rarr;</a>
      <button class="po-popup-route" type="button" data-po-toggle="${escapeHtml(slug)}" aria-pressed="${selected}">${actionLabel}</button>
    </div>
  `;
}

export type MapViewProps = {
  destinationsData: Destination[];
  stops: JourneyStop[];
  selected: string[];
  onToggle: (slug: string) => void;
  focusToken: number;
  fitToken: number;
};

export function MapView({ destinationsData, stops, selected, onToggle, focusToken, fitToken }: MapViewProps) {
  const destinations = destinationsData;
  const journeyStops = stops;
  const STOP_ORDER = journeyStops.map((stop) => stop.destinationSlug);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletLike>(null);
  const tileLayers = useRef<Record<string, LeafletLike>>({});
  const markers = useRef<Record<string, LeafletLike>>({});
  const routeLine = useRef<LeafletLike>(null);
  const LRef = useRef<LeafletLike>(null);
  const onToggleRef = useRef(onToggle);
  const selectedRef = useRef<string[]>(selected);

  onToggleRef.current = onToggle;
  selectedRef.current = selected;

  const { items } = useShortlist();
  const savedKey = useMemo(
    () =>
      items
        .filter((item) => item.kind === "destination")
        .map((item) => item.slug)
        .join(","),
    [items],
  );

  const [basemap, setBasemap] = useState<Basemap>("street");
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");

  const basemapRef = useRef<Basemap>(basemap);
  basemapRef.current = basemap;

  useEffect(() => {
    let disposed = false;
    let map: LeafletLike = null;
    let errorCount = 0;
    let timer = 0;
    let observer: ResizeObserver | null = null;

    (async () => {
      const L = (await import("leaflet")).default;
      if (disposed || !containerRef.current) return;
      LRef.current = L;

      map = L.map(containerRef.current, {
        zoomControl: false,
        attributionControl: false,
        scrollWheelZoom: false,
        minZoom: 5,
        maxZoom: 18,
        zoomSnap: 1,
        zoomDelta: 0.5,
        wheelPxPerZoomLevel: 120,
      }).setView([10.2, 119.35], 7);

      mapRef.current = map;

      L.control.zoom({ position: "topright" }).addTo(map);

      const initialBounds = L.latLngBounds(
        destinations.map((destination) => [
          destination.coords.lat,
          destination.coords.lng,
        ]),
      );
      map.fitBounds(initialBounds, { padding: [42, 42], maxZoom: 8 });

      // The container stretches with its grid row after first paint, so the map
      // has to re-measure itself or tiles lay out at the wrong scale.
      const invalidate = () => {
        if (map) map.invalidateSize({ animate: false });
      };
      requestAnimationFrame(invalidate);
      timer = window.setTimeout(invalidate, 350);
      observer = new ResizeObserver(invalidate);
      observer.observe(containerRef.current);

      basemaps.forEach((provider) => {
        const layer = L.tileLayer(provider.url, {
          attribution: provider.attribution,
          maxZoom: provider.maxZoom,
          subdomains: provider.subdomains ?? ["a", "b", "c"],
        });
        layer.on("load", () => {
          if (!disposed) setStatus("ready");
        });
        layer.on("tileerror", () => {
          errorCount += 1;
          if (errorCount > 6 && !disposed)
            setStatus((current) => (current === "ready" ? current : "failed"));
        });
        tileLayers.current[provider.id] = layer;
      });

      tileLayers.current[basemapRef.current].addTo(map);

      destinations.forEach((destination) => {
        const stopIndex = STOP_ORDER.indexOf(destination.slug);
        const isStop = stopIndex >= 0;
        const marker = L.marker([destination.coords.lat, destination.coords.lng], {
          icon: buildIcon(L, {
            name: destination.name,
            isStop,
            stopNumber: isStop ? String(stopIndex + 1).padStart(2, "0") : "",
            days: isStop ? journeyStops[stopIndex].days : undefined,
            order: -1,
            saved: false,
          }),
          keyboard: true,
          title: destination.name,
          alt: destination.name,
          riseOnHover: true,
        });
        marker.bindPopup(
          popupHtml(
            destination.name,
            destination.tagline,
            destination.slug,
            destination.region,
            selectedRef.current.includes(destination.slug),
          ),
          { closeButton: false, offset: [0, -12] },
        );
        marker.on("popupopen", (event: LeafletLike) => {
          const popup = event.popup?.getElement?.() as HTMLElement | undefined;
          const routeButton = popup?.querySelector("[data-po-toggle]") as HTMLButtonElement | null;
          if (!routeButton) return;
          routeButton.onclick = (clickEvent: MouseEvent) => {
            clickEvent.preventDefault();
            clickEvent.stopPropagation();
            onToggleRef.current(destination.slug);
          };
        });
        marker.addTo(map);
        markers.current[destination.slug] = marker;
      });

      if (!disposed) setStatus("ready");
    })();

    return () => {
      disposed = true;
      window.clearTimeout(timer);
      observer?.disconnect();
      if (map) {
        map.remove();
        map = null;
      }
    };
  }, []);

  // Swap the base map layer.
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    Object.values(tileLayers.current).forEach((layer) => {
      if (map.hasLayer(layer)) map.removeLayer(layer);
    });
    const next = tileLayers.current[basemap];
    if (next) next.addTo(map);
  }, [basemap]);

  // Redraw the route and restyle every marker when the selection or shortlist changes.
  useEffect(() => {
    const L = LRef.current;
    const map = mapRef.current;
    if (!L || !map) return;

    if (routeLine.current) {
      map.removeLayer(routeLine.current);
      routeLine.current = null;
    }

    const ordered = selected
      .map((slug) => destinations.find((destination) => destination.slug === slug))
      .filter(Boolean) as (typeof destinations)[number][];

    if (ordered.length > 1) {
      routeLine.current = L.polyline(
        ordered.map((destination) => [destination.coords.lat, destination.coords.lng]),
        {
          color: "#C8A96A",
          weight: 2.6,
          opacity: 0.95,
          dashArray: "7 8",
          lineJoin: "round",
          lineCap: "round",
        },
      ).addTo(map);
    }

    const savedSlugs = savedKey ? savedKey.split(",") : [];

    Object.entries(markers.current).forEach(([slug, marker]) => {
      const destination = destinations.find((item) => item.slug === slug);
      if (!destination) return;
      const stopIndex = STOP_ORDER.indexOf(slug);
      const isStop = stopIndex >= 0;
      const order = selected.indexOf(slug);

      marker.setIcon(
        buildIcon(L, {
          name: destination.name,
          isStop,
          stopNumber: isStop ? String(stopIndex + 1).padStart(2, "0") : "",
          days: isStop ? journeyStops[stopIndex].days : undefined,
          order,
          saved: savedSlugs.includes(slug),
        }),
      );
      marker.setPopupContent(popupHtml(destination.name, destination.tagline, destination.slug, destination.region, order >= 0));
      marker.setZIndexOffset(order >= 0 ? 600 : isStop ? 400 : 0);
    });
  }, [selected, savedKey, status]);

  // Fly to the most recently chosen destination.
  useEffect(() => {
    const map = mapRef.current;
    if (!map || focusToken === 0) return;
    const latest = selectedRef.current[selectedRef.current.length - 1];
    const destination = destinations.find((item) => item.slug === latest);
    if (!destination) return;
    map.flyTo([destination.coords.lat, destination.coords.lng], Math.max(map.getZoom(), 9), {
      duration: 1.1,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusToken]);

  // Fit the route (or the whole archipelago) on demand.
  useEffect(() => {
    const L = LRef.current;
    const map = mapRef.current;
    if (!map || !L || fitToken === 0) return;
    const pool = selectedRef.current.length
      ? selectedRef.current
          .map((slug) => destinations.find((item) => item.slug === slug))
          .filter(Boolean)
      : destinations;
    const bounds = L.latLngBounds(
      (pool as (typeof destinations)[number][]).map((destination) => [
        destination.coords.lat,
        destination.coords.lng,
      ]),
    );
    map.flyToBounds(bounds, { padding: [56, 56], maxZoom: 9, duration: 1 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fitToken]);

  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl border border-navy/10 bg-[#e9e4d8]">
      {/* Fallback surface shown while tiles load or if they never arrive. */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
          status === "ready" ? "opacity-0" : "opacity-100"
        }`}
        aria-hidden
      >
        <FallbackMap selected={selected} destinationsData={destinationsData} />
      </div>

      <div
        ref={containerRef}
        className="absolute inset-0 h-full w-full"
        role="application"
        aria-label="Interactive map of Palawan showing the Collective route"
      />

      {/* Base map switcher */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[1000] flex flex-wrap items-start justify-between gap-2 p-3">
        <div
          className="pointer-events-auto flex overflow-hidden rounded-[3px] border border-navy/15 bg-ivory/95 shadow-[0_10px_30px_rgba(11,31,42,0.12)] backdrop-blur"
          role="group"
          aria-label="Base map"
        >
          {basemaps.map((provider) => (
            <button
              key={provider.id}
              type="button"
              onClick={() => setBasemap(provider.id)}
              aria-pressed={basemap === provider.id}
              className={[
                "px-3.5 py-2 font-label text-[9px] uppercase tracking-[0.18em] transition-colors duration-300",
                basemap === provider.id
                  ? "bg-navy text-ivory"
                  : "text-navy/65 hover:bg-sand/60 hover:text-navy",
              ].join(" ")}
            >
              {provider.label}
            </button>
          ))}
        </div>

        {status === "failed" ? (
          <p className="pointer-events-auto rounded-[3px] border border-gold/50 bg-ivory/95 px-3 py-2 font-label text-[9px] uppercase tracking-[0.16em] text-navy/70">
            Map imagery unavailable — route outline shown
          </p>
        ) : null}
      </div>

      {/* Attribution */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1000] flex flex-wrap items-end justify-between gap-2 p-3">
        <p className="pointer-events-auto rounded-[3px] bg-ivory/85 px-2.5 py-1.5 font-label text-[8.5px] uppercase leading-relaxed tracking-[0.12em] text-navy/60 backdrop-blur">
          {basemaps
            .find((provider) => provider.id === basemap)
            ?.attribution.replace(/&copy;/g, "©")}
        </p>
      </div>
    </div>
  );
}

/** Compact illustrated fallback used while tiles load or when they are blocked. */
function FallbackMap({ selected, destinationsData }: { selected: string[]; destinationsData: Destination[] }) {
  const destinations = destinationsData;
  const project = (lat: number, lng: number) => ({
    x: 90 + (lng - 117.3) * 105,
    y: 760 - (lat - 7.6) * 140,
  });

  const ordered = selected
    .map((slug) => destinations.find((destination) => destination.slug === slug))
    .filter(Boolean) as (typeof destinations)[number][];

  return (
    <svg
      viewBox="0 0 640 790"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <rect width="640" height="790" fill="#e9e4d8" />
      <path
        d="M 160 706 C 120 690 150 620 180 540 C 198 470 225 400 275 330 C 305 265 318 218 332 265 C 305 330 293 400 275 470 C 268 540 235 620 200 690 Z"
        fill="#dcd2bd"
        stroke="#0B1F2A"
        strokeOpacity="0.3"
        strokeWidth="1.1"
      />
      <ellipse cx="400" cy="150" rx="38" ry="24" fill="#dcd2bd" stroke="#0B1F2A" strokeOpacity="0.3" />
      <g fill="#dcd2bd" stroke="#0B1F2A" strokeOpacity="0.26">
        <ellipse cx="460" cy="288" rx="14" ry="9" />
        <ellipse cx="482" cy="302" rx="8" ry="6" />
        <ellipse cx="332" cy="188" rx="11" ry="7" />
      </g>
      {ordered.length > 1 ? (
        <polyline
          points={ordered
            .map((destination) => {
              const point = project(destination.coords.lat, destination.coords.lng);
              return `${point.x},${point.y}`;
            })
            .join(" ")}
          fill="none"
          stroke="#C8A96A"
          strokeWidth="3"
          strokeDasharray="8 9"
        />
      ) : null}
      {destinations.map((destination) => {
        const point = project(destination.coords.lat, destination.coords.lng);
        const active = selected.includes(destination.slug);
        return (
          <circle
            key={destination.slug}
            cx={point.x}
            cy={point.y}
            r={active ? 10 : 7}
            fill={active ? "#C8A96A" : "#F7F3EC"}
            stroke={active ? "#9A7C3F" : "#0B1F2A"}
            strokeOpacity="0.6"
            strokeWidth="1.6"
          />
        );
      })}
    </svg>
  );
}
