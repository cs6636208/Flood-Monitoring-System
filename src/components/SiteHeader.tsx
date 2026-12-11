import { useEffect, useState } from "react";
import type { BackendStatus } from "../hooks/useDemoCases";
import { BrandMark, Icon } from "./Icon";

interface SiteHeaderProps {
  backendStatus: BackendStatus;
  onOpenTeam: () => void;
  onOpenHelp: () => void;
}

export const backendLabels: Record<BackendStatus, string> = {
  connecting: "กำลังเชื่อมต่อ API",
  connected: "API พร้อมใช้งาน",
  offline: "โหมดออฟไลน์ (ข้อมูลในเครื่อง)",
};

export const navItems = [
  { id: "map-section", label: "แผนที่" },
  { id: "safe-section", label: "จุดปลอดภัย" },
  { id: "water-section", label: "ระดับน้ำ" },
  { id: "reports-section", label: "รายงานเหตุ" },
  { id: "guide-section", label: "คำแนะนำ" },
];

/** Tracks which page section is currently under the sticky header. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    function update() {
      const headerBottom = document.querySelector(".app-header")?.getBoundingClientRect().bottom ?? 64;
      const line = headerBottom + 40;
      let current = ids[0];
      for (const id of ids) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= line) current = id;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8) current = ids[ids.length - 1];
      setActive(current);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ids]);

  return [active, setActive] as const;
}

const sectionIds = navItems.map((item) => item.id);

export function SiteHeader({ backendStatus, onOpenTeam, onOpenHelp }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useActiveSection(sectionIds);

  return (
    <>
      <div className="sys-banner">
        <div className="container sys-banner__inner">
          <span className="sys-banner__tag">ระบบสาธิต</span>
          <span className="sys-banner__text">ข้อมูลทั้งหมดในหน้านี้เป็นข้อมูลจำลองเพื่อการทดสอบ ไม่ใช่สถานการณ์จริง</span>
          <span className={`api-status api-status--${backendStatus}`} aria-live="polite"><i aria-hidden="true" />{backendLabels[backendStatus]}</span>
        </div>
      </div>

      <header className="app-header">
        <div className="container app-header__inner">
          <a className="brand" href="#home" aria-label="น้ำทัน หน้าหลัก">
            <BrandMark />
            <span className="brand__text"><b>น้ำทัน</b><small>ระบบเฝ้าระวังน้ำท่วม</small></span>
          </a>

          <nav className={`primary-nav${menuOpen ? " is-open" : ""}`} id="primary-nav" aria-label="เมนูหลัก">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={activeSection === item.id ? "location" : undefined}
                onClick={() => { setActiveSection(item.id); setMenuOpen(false); }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="app-header__actions">
            <button className="btn btn--secondary" type="button" onClick={onOpenTeam}>
              <Icon name="users" />ศูนย์ปฏิบัติการ
            </button>
            <button className="btn btn--danger" type="button" onClick={onOpenHelp} aria-label="ขอความช่วยเหลือ">
              <Icon name="phone" /><span>ขอความช่วยเหลือ</span>
            </button>
            <button
              className="icon-btn app-header__menu"
              type="button"
              aria-label={menuOpen ? "ปิดเมนู" : "เปิดเมนู"}
              aria-expanded={menuOpen}
              aria-controls="primary-nav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <Icon name={menuOpen ? "close" : "menu"} />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
