import { useState } from "react";
import { THEMES, FONTS, SCENES } from "./config";

const TABS = ["Details", "Design", "Scene", "Guests"];

function Field({ label, children }) {
  return (
    <label className="field">
      <span className="field__label">{label}</span>
      {children}
    </label>
  );
}

function Text({ data, update, name, ...rest }) {
  return (
    <input
      className="field__input"
      value={data[name] ?? ""}
      onChange={(e) => update({ [name]: e.target.value })}
      {...rest}
    />
  );
}

export default function ControlPanel({ data, update, guests }) {
  const [tab, setTab] = useState("Details");
  const [draft, setDraft] = useState({ name: "", email: "" });

  const counts = data.guests.reduce(
    (a, g) => ((a[g.rsvp] = (a[g.rsvp] || 0) + 1), a),
    {}
  );

  return (
    <div className="panel">
      <div className="panel__tabs">
        {TABS.map((t) => (
          <button
            key={t}
            className={`panel__tab ${tab === t ? "is-active" : ""}`}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="panel__scroll">
        {tab === "Details" && (
          <div className="panel__group">
            <div className="field-row">
              <Field label="First partner">
                <Text data={data} update={update} name="partnerA" placeholder="Aria" />
              </Field>
              <Field label="Second partner">
                <Text data={data} update={update} name="partnerB" placeholder="Theodore" />
              </Field>
            </div>
            <Field label="Invitation line">
              <textarea
                className="field__input field__textarea"
                rows={2}
                value={data.message}
                onChange={(e) => update({ message: e.target.value })}
              />
            </Field>
            <div className="field-row">
              <Field label="Date">
                <Text data={data} update={update} name="dateText" placeholder="the twelfth of september" />
              </Field>
              <Field label="Year">
                <Text data={data} update={update} name="yearText" placeholder="two thousand twenty-six" />
              </Field>
            </div>
            <Field label="Time">
              <Text data={data} update={update} name="time" />
            </Field>
            <div className="field-row">
              <Field label="Venue">
                <Text data={data} update={update} name="venueName" />
              </Field>
              <Field label="City">
                <Text data={data} update={update} name="venueCity" />
              </Field>
            </div>
            <Field label="RSVP line">
              <Text data={data} update={update} name="rsvpBy" />
            </Field>
          </div>
        )}

        {tab === "Design" && (
          <div className="panel__group">
            <p className="panel__sub">Palette</p>
            <div className="swatches">
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  className={`swatch ${data.theme === t.id ? "is-active" : ""}`}
                  onClick={() => update({ theme: t.id })}
                  title={t.name}
                >
                  <span className="swatch__chips">
                    <i style={{ background: t.card.bg }} />
                    <i style={{ background: t.card.accent }} />
                    <i style={{ background: t.card.seal }} />
                  </span>
                  <span className="swatch__name">{t.name}</span>
                </button>
              ))}
            </div>

            <p className="panel__sub">Typeface</p>
            <div className="fonts">
              {FONTS.map((f) => (
                <button
                  key={f.id}
                  className={`fontpick ${data.font === f.id ? "is-active" : ""}`}
                  onClick={() => update({ font: f.id })}
                >
                  <span className="fontpick__sample" style={{ fontFamily: f.css }}>
                    {f.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {tab === "Scene" && (
          <div className="panel__group">
            <p className="panel__sub">Signature motion</p>
            <div className="scenes">
              {SCENES.map((s) => (
                <button
                  key={s.id}
                  className={`scenepick ${data.scene === s.id ? "is-active" : ""}`}
                  onClick={() => update({ scene: s.id })}
                >
                  <span className="scenepick__name">{s.name}</span>
                  <span className="scenepick__desc">{s.desc}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {tab === "Guests" && (
          <div className="panel__group">
            <div className="guest-summary">
              <span><b>{data.guests.length}</b> invited</span>
              <span className="g-yes"><b>{counts.yes || 0}</b> attending</span>
              <span className="g-no"><b>{counts.no || 0}</b> declined</span>
              <span className="g-pending"><b>{counts.pending || 0}</b> awaiting</span>
            </div>

            <div className="guest-add">
              <input
                className="field__input"
                placeholder="Guest name"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              />
              <input
                className="field__input"
                placeholder="Email"
                value={draft.email}
                onChange={(e) => setDraft({ ...draft, email: e.target.value })}
              />
              <button
                className="btn btn--gold guest-add__btn"
                disabled={!draft.name.trim()}
                onClick={() => {
                  guests.add(draft.name.trim(), draft.email.trim());
                  setDraft({ name: "", email: "" });
                }}
              >
                Add
              </button>
            </div>

            <ul className="guest-list">
              {data.guests.map((g) => (
                <li key={g.id} className="guest">
                  <span className="guest__info">
                    <span className="guest__name">{g.name}</span>
                    {g.email && <span className="guest__email">{g.email}</span>}
                  </span>
                  <select
                    className={`guest__rsvp g-${g.rsvp}`}
                    value={g.rsvp}
                    onChange={(e) => guests.update(g.id, { rsvp: e.target.value })}
                  >
                    <option value="yes">Attending</option>
                    <option value="no">Declined</option>
                    <option value="pending">Awaiting</option>
                  </select>
                  <button
                    className="guest__remove"
                    onClick={() => guests.remove(g.id)}
                    aria-label="Remove guest"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
