import { useCallback, useEffect, useState } from "react";
import { Icon } from "./components/Icon";
import { SiteHeader } from "./components/SiteHeader";
import { ActionDialog } from "./features/public/ActionDialog";
import { PublicDashboard } from "./features/public/PublicDashboard";
import { TeamDashboard } from "./features/team/TeamDashboard";
import { useDemoCases } from "./hooks/useDemoCases";
import type { ModalState } from "./types";

interface ToastMessage {
  id: number;
  title: string;
  detail: string;
}

export function App() {
  const [view, setView] = useState<"public" | "team">("public");
  const [modal, setModal] = useState<ModalState | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const { cases, createCase, updateCaseStatus, metrics, backendStatus } = useDemoCases();

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(null), 4800);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [view]);

  const notify = useCallback((title: string, detail = "") => {
    setToast({ id: Date.now(), title, detail });
  }, []);

  async function addCase(input: Parameters<typeof createCase>[0]) {
    return (await createCase(input)).id;
  }

  return (
    <>
      {view === "public" ? (
        <>
          <SiteHeader backendStatus={backendStatus} onOpenTeam={() => setView("team")} onOpenHelp={() => setModal({ type: "help" })} />
          <PublicDashboard cases={cases} onOpenModal={setModal} onNotice={notify} />
        </>
      ) : (
        <TeamDashboard cases={cases} metrics={metrics} backendStatus={backendStatus} onStatusChange={updateCaseStatus} onOpenPublic={() => setView("public")} onNotice={notify} />
      )}

      <ActionDialog modal={modal} onClose={() => setModal(null)} onCreate={addCase} onNotice={notify} />

      <div className="toast-region" role="status" aria-live="polite">
        {toast && (
          <div className="toast" key={toast.id}>
            <Icon name="info" />
            <div>
              <b>{toast.title}</b>
              {toast.detail && <small>{toast.detail}</small>}
            </div>
            <button className="icon-btn" type="button" aria-label="ปิดการแจ้งเตือน" onClick={() => setToast(null)}>
              <Icon name="close" />
            </button>
          </div>
        )}
      </div>
    </>
  );
}
