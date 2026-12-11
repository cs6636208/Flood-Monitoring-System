import { useState } from "react";
import { BrandMark, Icon, type IconName } from "../../components/Icon";
import { useActiveSection } from "../../components/SiteHeader";
import type { FloodCase, ModalState } from "../../types";
import { AlertSettings } from "./AlertSettings";
import { CaseTracking } from "./CaseTracking";
import { CommunityReports } from "./CommunityReports";
import { MapPanel } from "./MapPanel";
import { RoutePlanner } from "./RoutePlanner";
import { SafetyPlaces } from "./SafetyPlaces";
import { WaterInsights } from "./WaterInsights";

interface PublicDashboardProps {
  cases: FloodCase[];
  onOpenModal: (modal: ModalState) => void;
  onNotice: (title: string, detail: string) => void;
}

const warningLevels = [
  { level: 1, label: "ปกติ" },
  { level: 2, label: "เฝ้าระวัง" },
  { level: 3, label: "เตือนภัย" },
  { level: 4, label: "วิกฤต" },
];
const CURRENT_LEVEL = 2;

const guides: { title: string; body: string }[] = [
  { title: "ก่อนออกเดินทาง", body: "ตรวจเส้นทางและสถานะปลายทาง เตรียมยา น้ำดื่ม เอกสารสำคัญ โทรศัพท์ และแบตเตอรี่สำรอง" },
  { title: "เมื่อเจอน้ำท่วม", body: "อย่าเดินหรือขับรถฝ่ากระแสน้ำ หรือจุดที่มองไม่เห็นพื้นถนน หากไม่มั่นใจให้หยุดในที่ปลอดภัย" },
  { title: "ไฟฟ้าและสัตว์อันตราย", body: "หลีกเลี่ยงสายไฟที่ตกหรือบริเวณที่สงสัยว่าไฟรั่ว อย่าเข้าใกล้สัตว์อันตราย และแจ้งเหตุจากระยะปลอดภัย" },
];

const hotlines = [
  { name: "ศูนย์ ปภ. (สาธารณภัย)", number: "1784" },
  { name: "การแพทย์ฉุกเฉิน", number: "1669" },
  { name: "เหตุด่วนเหตุร้าย", number: "191" },
  { name: "ดับเพลิงและกู้ภัย", number: "199" },
];

const tabbarItems: { id: string; label: string; icon: IconName }[] = [
  { id: "map-section", label: "แผนที่", icon: "pin" },
  { id: "safe-section", label: "จุดปลอดภัย", icon: "shelter" },
  { id: "reports-section", label: "รายงาน", icon: "flag" },
  { id: "alerts-section", label: "แจ้งเตือน", icon: "bell" },
];
const tabbarIds = tabbarItems.map((item) => item.id);

export function PublicDashboard({ cases, onOpenModal, onNotice }: PublicDashboardProps) {
  const [timestamp, setTimestamp] = useState("14:20");
  const [activeTab] = useActiveSection(tabbarIds);
  const reports = cases.filter((item) => item.kind === "report");
  const pendingReports = reports.filter((item) => !["ถึงจุดเกิดเหตุ", "ช่วยเหลือแล้ว"].includes(item.status)).length;

  function refreshDemo() {
    setTimestamp(new Intl.DateTimeFormat("th-TH", { hour: "2-digit", minute: "2-digit" }).format(new Date()));
    onNotice("รีเฟรชข้อมูลแล้ว", "หน้าจอสาธิต · ไม่มีการดึงข้อมูลสถานการณ์จริง");
  }

  return (
    <>
      <main id="home">
        <section className="page-header">
          <div className="container page-header__inner">
            <div>
              <nav className="breadcrumb" aria-label="ตำแหน่งหน้า">
                <span>หน้าหลัก</span><Icon name="chevronRight" /><span aria-current="page">สถานการณ์น้ำ</span>
              </nav>
              <h1>สถานการณ์น้ำท่วม</h1>
              <p>ติดตามพื้นที่เสี่ยง จุดปลอดภัย และเส้นทาง ก่อนออกจากบ้าน</p>
            </div>
            <div className="page-header__meta">
              <button className="picker" type="button" onClick={() => onNotice("พื้นที่สาธิต", "ต้นแบบนี้แสดงเฉพาะพื้นที่ อ.เมืองเชียงใหม่")}>
                <Icon name="pin" />
                <span><small>พื้นที่ที่ติดตาม</small><b>อ.เมืองเชียงใหม่ จ.เชียงใหม่</b></span>
                <Icon name="chevronDown" />
              </button>
              <div className="timestamp">
                <small>อัปเดตล่าสุด</small>
                <time>{timestamp} น.</time>
              </div>
              <button className="icon-btn icon-btn--bordered" type="button" aria-label="รีเฟรชข้อมูล" onClick={refreshDemo}>
                <Icon name="refresh" />
              </button>
            </div>
          </div>
        </section>

        <div className="container page-body">
          <section className="advisory" aria-labelledby="advisory-title">
            <div className="advisory__level" aria-hidden="true"><Icon name="rain" /></div>
            <div className="advisory__body">
              <div className="advisory__eyebrow">
                <span className="chip chip--watch">ระดับ {CURRENT_LEVEL} · เฝ้าระวัง</span>
                <span>ประกาศเมื่อ 13:45 น. · มีผลถึง 18:00 น.</span>
              </div>
              <h2 id="advisory-title">เฝ้าระวังฝนตกหนักและระดับน้ำในลำน้ำเพิ่มขึ้น</h2>
              <p>คาดการณ์ช่วง 3–4 ชั่วโมงข้างหน้า หลีกเลี่ยงถนนริมน้ำและพื้นที่ลุ่มต่ำ · ข้อมูลจำลองเพื่อสาธิต</p>
            </div>
            <div className="advisory__side">
              <ol className="level-scale" aria-label={`ระดับการเตือนภัยปัจจุบัน: ระดับ ${CURRENT_LEVEL}`}>
                {warningLevels.map((item) => (
                  <li key={item.level} data-level={item.level} className={item.level === CURRENT_LEVEL ? "is-active" : undefined}>{item.label}</li>
                ))}
              </ol>
              <button className="btn btn--ghost btn--sm" type="button" onClick={() => onOpenModal({ type: "alerts" })}>
                ดูรายละเอียดประกาศ<Icon name="arrow" />
              </button>
            </div>
          </section>

          <section className="kpi-strip" aria-label="สรุปสถานการณ์">
            <div className="kpi kpi--warning">
              <div className="kpi__label"><i />พื้นที่เฝ้าระวัง</div>
              <div className="kpi__value"><b>4</b><span>จุด</span></div>
              <div className="kpi__meta">จากเซนเซอร์และรายงานชุมชน</div>
            </div>
            <div className="kpi kpi--watch">
              <div className="kpi__label"><i />รายงานรอตรวจสอบ</div>
              <div className="kpi__value"><b>{pendingReports}</b><span>รายการ</span></div>
              <div className="kpi__meta">ยังไม่ได้รับการยืนยัน</div>
            </div>
            <div className="kpi kpi--success">
              <div className="kpi__label"><i />จุดปลอดภัยที่เปิด</div>
              <div className="kpi__value"><b>3</b><span>แห่ง</span></div>
              <div className="kpi__meta">ในรัศมี 3 กม.</div>
            </div>
            <div className="kpi kpi--info">
              <div className="kpi__label"><i />เส้นทางที่ควรระวัง</div>
              <div className="kpi__value"><b>2</b><span>เส้นทาง</span></div>
              <div className="kpi__meta">ประเมินตามประเภทยานพาหนะ</div>
            </div>
          </section>

          <div className="grid-main">
            <MapPanel timestamp={timestamp} onNotice={onNotice} />
            <aside className="stack">
              <RoutePlanner onNotice={onNotice} />
              <SafetyPlaces onNotice={onNotice} />
            </aside>
          </div>

          <WaterInsights />

          <div className="grid-split">
            <CommunityReports reports={reports} onReport={() => onOpenModal({ type: "report" })} />
            <CaseTracking cases={cases} />
          </div>

          <section id="guide-section" aria-labelledby="guide-title">
            <div className="section-head">
              <div>
                <h2 id="guide-title">การเตรียมพร้อมและลดความเสี่ยง</h2>
                <p>คำแนะนำทั่วไป โปรดปฏิบัติตามประกาศของหน่วยงานในพื้นที่เป็นหลัก</p>
              </div>
            </div>
            <div className="guide-grid">
              {guides.map((guide, index) => (
                <article className="panel guide-card" key={guide.title}>
                  <span className="guide-card__index">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{guide.title}</h3>
                  <p>{guide.body}</p>
                  <button className="btn btn--link" type="button" onClick={() => onOpenModal({ type: "guide", title: guide.title })}>
                    อ่านคำแนะนำ<Icon name="arrow" />
                  </button>
                </article>
              ))}
            </div>
          </section>

          <div className="grid-split">
            <AlertSettings onNotice={onNotice} />
            <div className="stack">
              <section className="panel assist-card" aria-labelledby="assist-title">
                <header className="panel__header">
                  <div>
                    <h2 className="panel__title" id="assist-title">ขอรับถุงยังชีพ</h2>
                    <p className="panel__subtitle">ทีมช่วยเหลือจะจัดลำดับการส่งตามความเร่งด่วน</p>
                  </div>
                </header>
                <div className="panel__body">
                  <p>ปักหมุดจุดรับและระบุจำนวนที่ต้องการ ไม่ต้องสมัครสมาชิก</p>
                  <ul className="assist-checklist">
                    <li><Icon name="check" />ตำแหน่งจุดรับของ</li>
                    <li><Icon name="check" />จำนวนชุดและจำนวนผู้รับ</li>
                    <li><Icon name="check" />สิ่งจำเป็นเพิ่มเติม เช่น ยา นมเด็ก</li>
                  </ul>
                  <button className="btn btn--primary btn--block" type="button" onClick={() => onOpenModal({ type: "supply" })}>
                    <Icon name="box" />ส่งคำขอถุงยังชีพ
                  </button>
                </div>
              </section>

              <section className="panel" aria-labelledby="hotline-title">
                <header className="panel__header">
                  <div>
                    <h2 className="panel__title" id="hotline-title">สายด่วนฉุกเฉิน</h2>
                    <p className="panel__subtitle">โทรได้ฟรี ตลอด 24 ชั่วโมง</p>
                  </div>
                </header>
                <ul className="hotline-list">
                  {hotlines.map((item) => (
                    <li key={item.number}><span>{item.name}</span><a href={`tel:${item.number}`}>{item.number}</a></li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </div>
      </main>

      <footer className="site-footer">
        <div className="container site-footer__grid">
          <div>
            <a className="brand" href="#home"><BrandMark /><span className="brand__text"><b>น้ำทัน</b><small>Flood Monitor Thailand</small></span></a>
            <p className="site-footer__about">ระบบช่วยให้ประชาชนเข้าถึงข้อมูลน้ำท่วม จุดปลอดภัย และความช่วยเหลือได้รวดเร็ว โดยไม่ต้องสมัครสมาชิก</p>
          </div>
          <div>
            <h3>บริการ</h3>
            <ul>
              <li><button type="button" onClick={() => onOpenModal({ type: "help" })}>ขอความช่วยเหลือ</button></li>
              <li><button type="button" onClick={() => onOpenModal({ type: "report" })}>แจ้งจุดเสี่ยง</button></li>
              <li><button type="button" onClick={() => onOpenModal({ type: "supply" })}>ขอรับถุงยังชีพ</button></li>
              <li><a href="#alerts-section">ตั้งค่าการแจ้งเตือน</a></li>
            </ul>
          </div>
          <div>
            <h3>เกี่ยวกับระบบ</h3>
            <ul>
              <li><button type="button" onClick={() => onOpenModal({ type: "privacy" })}>นโยบายความเป็นส่วนตัว</button></li>
              <li><a href="#guide-section">คำแนะนำความปลอดภัย</a></li>
              <li><button type="button" onClick={() => onOpenModal({ type: "alerts" })}>ประกาศล่าสุด</button></li>
            </ul>
          </div>
          <div>
            <h3>สายด่วนฉุกเฉิน</h3>
            {hotlines.slice(0, 3).map((item) => (
              <div className="hotline" key={item.number}><span>{item.name}</span><a href={`tel:${item.number}`}>{item.number}</a></div>
            ))}
          </div>
        </div>
        <div className="site-footer__bar">
          <div className="container">
            <span>© 2026 น้ำทัน · ต้นแบบเพื่อการสาธิต ข้อมูลทั้งหมดเป็นข้อมูลจำลอง</span>
            <span className="mono">v0.1.0</span>
          </div>
        </div>
      </footer>

      <nav className="tabbar" aria-label="เมนูลัด">
        {tabbarItems.map((item) => (
          <a key={item.id} href={`#${item.id}`} aria-current={activeTab === item.id ? "location" : undefined}>
            <Icon name={item.icon} /><span>{item.label}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
