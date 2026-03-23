// @ts-ignore
import "ol/ol.css";
import { useGeographic } from "ol/proj.js";
import { View, Map } from "ol";
import TileLayer from "ol/layer/Tile.js";
import { OSM } from "ol/source.js";
import { useEffect, useRef } from "react";

useGeographic();

const map = new Map({
  view: new View({ center: [10.7, 59.9], zoom: 10 }),
  layers: [new TileLayer({ source: new OSM() })],
});

export function Application() {
  const mapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    map.setTarget(mapRef.current!);
  }, []);

  return <div ref={mapRef}></div>;
}
