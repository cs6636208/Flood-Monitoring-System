import { useEffect, useState, type CSSProperties } from "react";
import { Icon, type IconName } from "../../components/Icon";

interface MapPanelProps {
  timestamp: string;
  onNotice: (title: string, detail: string) => void;
}

type LayerKey = "zones" | "routes" | "incidents" | "places";
type ChipTone = "warning" | "watch" | "success" | "info";

interface MapMarker {
  id: string;
  layer: Extract<LayerKey, "incidents" | "places">;
  label: string;
  status: string;
  tone: ChipTone;
  detail: string;
  icon: IconName;
  variant: string;
  x: number;
  y: number;
}

const markers: MapMarker[] = [
  { id: "flood-a", layer: "incidents", label: "น้ำท่วมขังบนถนนชุมชน", status: "เตือนภัย", tone: "warning", detail: "ระดับน้ำประมาณ 20–30 ซม. รถเก๋งไม่ควรผ่าน · รายงานชุมชน ยังไม่ยืนยัน", icon: "water", variant: "warning", x: 46, y: 44 },
  { id: "flood-b", layer: "incidents", label: "จุดเฝ้าระวังน้ำเพิ่ม", status: "เฝ้าระวัง", tone: "watch", detail: "ระดับน้ำในลำน้ำเพิ่มขึ้นต่อเนื่อง 4 ซม./ชม. · ข้อมูลเซนเซอร์จำลอง", icon: "alert", variant: "watch", x: 75, y: 70 },
  { id: "shelter-a", layer: "places", label: "ศูนย์พักพิงชุมชน", status: "เปิดให้บริการ", tone: "success", detail: "รองรับประมาณ 120 คน มีน้ำดื่มและห้องพยาบาล · สถานะตัวอย่าง", icon: "shelter", variant: "shelter", x: 71, y: 28 },
  { id: "parking-a", layer: "places", label: "จุดจอดรถยกระดับ", status: "มีที่ว่าง", tone: "info", detail: "ว่างประมาณ 40 คัน · ทางเข้าด้านถนนสายหลัก · สถานะตัวอย่าง", icon: "parking", variant: "parking", x: 18, y: 30 },
];

const layerOptions: { key: LayerKey; label: string; swatch: string }[] = [
  { key: "zones", label: "พื้นที่น้ำท่วม", swatch: "rgba(224,102,27,.45)" },
  { key: "routes", label: "เส้นทางแนะนำ", swatch: "var(--brand-600)" },
  { key: "incidents", label: "จุดเหตุ / เฝ้าระวัง", swatch: "var(--warning-500)" },
  { key: "places", label: "จุดปลอดภัย", swatch: "var(--success-600)" },
];

const ZOOM_LEVELS = [1, 1.25, 1.5, 1.75, 2];

export function MapPanel({ timestamp, onNotice }: MapPanelProps) {
  const [fullscreen, setFullscreen] = useState(false);
  const [zoomIndex, setZoomIndex] = useState(0);
  const [layersOpen, setLayersOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [layers, setLayers] = useState<Record<LayerKey, boolean>>({ zones: true, routes: true, incidents: true, places: true });

  const zoom = ZOOM_LEVELS[zoomIndex];
  const selected = markers.find((marker) => marker.id === selectedId && layers[marker.layer]);
  const visibleMarkers = markers.filter((marker) => layers[marker.layer]);

  useEffect(() => {
    document.body.classList.toggle("map-open", fullscreen);
    return () => document.body.classList.remove("map-open");
  }, [fullscreen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (layersOpen) setLayersOpen(false);
      else if (selectedId) setSelectedId(null);
      else setFullscreen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [layersOpen, selectedId]);

  const hidden = (key: LayerKey) => (layers[key] ? undefined : "map__layer-hidden");

  return (
    <section className="panel map-panel" aria-labelledby="map-title" id="map-section">
      <header className="panel__header">
        <div>
          <h2 className="panel__title" id="map-title">แผนที่สถานการณ์</h2>
          <p className="panel__subtitle">อ.เมืองเชียงใหม่ · พื้นที่สาธิต</p>
        </div>
        <div className="panel__actions">
          <span className="chip chip--warning">{visibleMarkers.filter((m) => m.layer === "incidents").length} จุดเฝ้าระวัง</span>
          <span className="chip chip--success">{visibleMarkers.filter((m) => m.layer === "places").length} จุดปลอดภัย</span>
        </div>
      </header>

      <div
        className={`map${fullscreen ? " map--fullscreen" : ""}`}
        role="group"
        aria-label="แผนที่สาธิต"
        style={{ "--inv-zoom": 1 / zoom } as CSSProperties}
      >
        <div className="map__canvas" style={{ transform: `scale(${zoom})` }} onClick={() => setSelectedId(null)}>
          <svg className="map__art" viewBox="0 0 900 570" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect className="land" width="900" height="570" />
            <g>
              <rect className="block" x="150" y="20" width="120" height="70" rx="3" />
              <rect className="block" x="420" y="40" width="80" height="60" rx="3" />
              <rect className="block" x="740" y="190" width="120" height="80" rx="3" />
              <rect className="block" x="40" y="470" width="110" height="70" rx="3" />
              <rect className="block" x="470" y="455" width="120" height="80" rx="3" />
              <rect className="block" x="780" y="420" width="100" height="90" rx="3" />
              <rect className="block" x="240" y="300" width="70" height="50" rx="3" />
            </g>
            <path className="park" d="M571 17c44 10 74 50 54 88-19 37-39 56-19 91 18 32-4 69-47 63-41-6-55-34-72-70-18-39-48-64-31-108C473 39 522 5 571 17Z" />
            <path className="park" d="M91 346c36-15 63 5 77 34 13 28 4 57-28 73-34 17-72 4-81-24-9-29-2-69 32-83Z" />
            <path className="road--local road" d="M35 48c93 33 138 70 196 80m-175 176c70-34 130-52 195-47m83-220c-20 57-24 103-2 151m45 298c-11-70-6-116 28-173m145-263c49 19 92 36 138 31m82 164c46-10 103-10 166 6M508 328c54-24 101-28 154-13M196 512c29-47 63-74 113-91" />
            <path className="road" d="M29 242c116 13 187 42 260 27s148-68 220-60 173 52 330 21" />
            <path className="road" d="M373-20c21 109 46 186 44 260s-25 154 17 349" />
            <path className="road" d="M692-12c-34 84-41 165-21 242s71 144 73 255" />
            <path className="road" d="M8 511c116-69 193-109 301-106s221 61 306 43 179-89 316-106" />
            <path className="road road--major" d="M-30 117C149 148 233 180 370 157s274-79 564-27" />
            <path className="road road--major" d="M104-34c-6 135 69 213 124 300s81 166 66 343" />
            <path className="road road--major" d="M-30 433c180-63 319-68 450-40s262 85 521 55" />
            <path className="river" d="M-40 301c99-37 153-16 230 12s129 48 204 29 131-74 217-77 164 36 226 18 77-43 108-55" />
            <path className="river-core" d="M-40 301c99-37 153-16 230 12s129 48 204 29 131-74 217-77 164 36 226 18 77-43 108-55" />
            <g className={hidden("zones")}>
              <path className="zone" d="M283 228c40-35 100-41 144-22 35 15 51 50 29 82-28 39-68 54-123 50-49-3-89-33-87-63 1-19 17-35 37-47Z" />
              <path className="zone zone--watch" d="M630 360c46-27 106-25 130 8s11 72-27 92-93 16-120-12-19-65 17-88Z" />
            </g>
            <g className={hidden("routes")}>
              <path className="route route--safe-halo" d="M122 186c76 22 112 46 152 81s68 64 125 66 106-22 141-57 55-78 105-102 110-13 168 13" />
              <path className="route route--safe" d="M122 186c76 22 112 46 152 81s68 64 125 66 106-22 141-57 55-78 105-102 110-13 168 13" />
              <path className="route route--caution" d="M122 186c52 21 92 22 130 44s75 45 92 78 10 66-17 95-71 50-93 84" />
            </g>
            <g className="label label--water"><text x="140" y="292">ลำน้ำตัวอย่าง</text></g>
            <g className="label"><text x="520" y="95">สวนสาธารณะ</text></g>
          </svg>

          <span className="map__road-label" style={{ left: "36%", top: "17%" }}>ถนนสายหลัก</span>
          <span className="map__road-label" style={{ left: "10%", bottom: "30%" }}>ถนนชุมชน</span>

          {visibleMarkers.map((marker) => (
            <button
              key={marker.id}
              className={`map-marker map-marker--${marker.variant}`}
              style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
              type="button"
              aria-label={`${marker.label} · ${marker.status}`}
              aria-expanded={selectedId === marker.id}
              onClick={(event) => { event.stopPropagation(); setSelectedId((id) => (id === marker.id ? null : marker.id)); }}
            >
              <Icon name={marker.icon} />
            </button>
          ))}

          {selected && (
            <div className={`map-popup${selected.y < 45 ? " map-popup--below" : ""}`} role="dialog" aria-label={selected.label} style={{ left: `${selected.x}%`, top: `${selected.y}%` }} onClick={(event) => event.stopPropagation()}>
              <div className="map-popup__head">
                <b>{selected.label}</b>
                <button className="icon-btn" type="button" aria-label="ปิด" onClick={() => setSelectedId(null)}><Icon name="close" /></button>
              </div>
              <span className={`chip chip--${selected.tone}`}>{selected.status}</span>
              <p>{selected.detail}</p>
            </div>
          )}
        </div>

        <div className="map__controls">
          <div className="map-ctrl-group">
            <button type="button" aria-label="ซูมเข้า" disabled={zoomIndex === ZOOM_LEVELS.length - 1} onClick={() => setZoomIndex((i) => Math.min(i + 1, ZOOM_LEVELS.length - 1))}><Icon name="plus" /></button>
            <button type="button" aria-label="ซูมออก" disabled={zoomIndex === 0} onClick={() => setZoomIndex((i) => Math.max(i - 1, 0))}><Icon name="minus" /></button>
          </div>
          <div className="map-ctrl-group">
            <button type="button" aria-label="ชั้นข้อมูลแผนที่" aria-pressed={layersOpen} aria-expanded={layersOpen} onClick={() => setLayersOpen((open) => !open)}><Icon name="layers" /></button>
            <button type="button" aria-label="ตำแหน่งของฉัน" onClick={() => onNotice("ไม่ได้เปิดใช้ GPS", "ต้นแบบนี้ไม่ใช้ตำแหน่งจริงของอุปกรณ์")}><Icon name="locate" /></button>
            <button type="button" aria-label={fullscreen ? "ออกจากโหมดเต็มจอ" : "ขยายเต็มจอ"} onClick={() => setFullscreen((value) => !value)}><Icon name={fullscreen ? "collapse" : "expand"} /></button>
          </div>
        </div>

        {layersOpen && (
          <div className="map-layers" role="group" aria-label="ชั้นข้อมูลแผนที่">
            <div className="map-layers__title">ชั้นข้อมูล</div>
            {layerOptions.map((option) => (
              <label key={option.key}>
                <input type="checkbox" checked={layers[option.key]} onChange={() => setLayers((value) => ({ ...value, [option.key]: !value[option.key] }))} />
                {option.label}
                <i style={{ "--swatch": option.swatch } as CSSProperties} />
              </label>
            ))}
          </div>
        )}

        <div className="map__legend" aria-label="คำอธิบายสัญลักษณ์">
          <b>สัญลักษณ์</b>
          <span><i className="lg-zone" />พื้นที่น้ำท่วม</span>
          <span><i className="lg-dot" style={{ "--sw": "var(--warning-500)" } as CSSProperties} />จุดเหตุ / เฝ้าระวัง</span>
          <span><i className="lg-dot" style={{ "--sw": "var(--success-600)" } as CSSProperties} />จุดปลอดภัย</span>
          <span><i className="lg-line" />เส้นทางแนะนำ</span>
          <span><i className="lg-line lg-line--caution" />เส้นทางควรระวัง</span>
        </div>

        <div className="map__scale" aria-hidden="true"><i />{Math.round(500 / zoom)} ม.</div>
        <div className="map__attribution">แผนที่จำลอง · ไม่ใช่แผนที่นำทาง</div>

        {fullscreen && (
          <button className="btn btn--secondary map__close" type="button" onClick={() => setFullscreen(false)}>
            <Icon name="close" />ปิดเต็มจอ
          </button>
        )}
      </div>

      <footer className="panel__footer">
        <span>ข้อมูลจำลอง · อัปเดต <span className="mono">{timestamp}</span> น.</span>
        <span>คลิกที่สัญลักษณ์เพื่อดูรายละเอียด</span>
      </footer>
    </section>
  );
}
