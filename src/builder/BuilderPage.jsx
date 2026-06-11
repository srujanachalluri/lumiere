import { useState } from "react";
import { Link } from "react-router-dom";
import "./builder.css";
import useInvitation from "./useInvitation";
import ControlPanel from "./ControlPanel";
import InvitationCard from "./InvitationCard";
import ScenePreview from "./ScenePreview";
import PublishModal from "./PublishModal";
import { getTheme, getScene } from "./config";

export default function BuilderPage() {
  const { data, update, reset, addGuest, updateGuest, removeGuest, savedAt } =
    useInvitation();
  const [view, setView] = useState("card"); // 'card' | 'scene'
  const [publishing, setPublishing] = useState(false);

  const theme = getTheme(data.theme);

  return (
    <div className="builder">
      <header className="builder__bar">
        <div className="builder__bar-left">
          <Link to="/" className="builder__logo">
            Lumière <span>✦</span>
          </Link>
          <span className="builder__divider" />
          <span className="builder__crumb">Invitation Atelier</span>
        </div>

        <div className="builder__bar-right">
          <span className="builder__saved">
            {savedAt ? "All changes saved" : "Editing"}
          </span>
          <button className="builder__reset" onClick={reset}>
            Reset
          </button>
          <button className="btn btn--gold" onClick={() => setPublishing(true)}>
            Publish &amp; Share
          </button>
        </div>
      </header>

      <div className="builder__body">
        <aside className="builder__panel-wrap">
          <ControlPanel
            data={data}
            update={update}
            guests={{ add: addGuest, update: updateGuest, remove: removeGuest }}
          />
        </aside>

        <main
          className="builder__stage"
          style={{ "--stage-bg": theme.sceneBg }}
        >
          <div className="stage__toggle">
            <button
              className={view === "card" ? "is-active" : ""}
              onClick={() => setView("card")}
            >
              Invitation
            </button>
            <button
              className={view === "scene" ? "is-active" : ""}
              onClick={() => setView("scene")}
            >
              {getScene(data.scene).name}
            </button>
          </div>

          <div className="stage__view">
            {view === "card" ? (
              <div className="stage__card">
                <InvitationCard data={data} />
              </div>
            ) : (
              <div className="stage__scene">
                <ScenePreview data={data} />
                <span className="stage__hint">live preview · loops automatically</span>
              </div>
            )}
          </div>
        </main>
      </div>

      {publishing && (
        <PublishModal data={data} onClose={() => setPublishing(false)} />
      )}
    </div>
  );
}
