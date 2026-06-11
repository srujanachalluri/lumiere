import { getTheme, getFont } from "./config";

/* The live, themeable invitation card. Pure DOM so text edits read
   crisply and instantly. Colours + display typeface come from the
   couple's chosen theme/font. */
export default function InvitationCard({ data, scale = 1 }) {
  const theme = getTheme(data.theme);
  const font = getFont(data.font);
  const { bg, text, accent, paper } = theme.card;

  const initials =
    (data.partnerA?.[0] || "").toUpperCase() +
    (data.partnerB?.[0] || "").toUpperCase();

  return (
    <div
      className="ic"
      style={{
        "--ic-bg": bg,
        "--ic-text": text,
        "--ic-accent": accent,
        "--ic-paper": paper,
        "--ic-display": font.css,
        transform: `scale(${scale})`,
      }}
    >
      <div className="ic__frame">
        <span className="ic__monogram">{initials || "·"}</span>

        <p className="ic__eyebrow">{data.message}</p>

        <h2 className="ic__names">
          {data.partnerA || "Partner"}
          <span className="ic__amp">&amp;</span>
          {data.partnerB || "Partner"}
        </h2>

        <div className="ic__rule" />

        <p className="ic__date">
          {data.dateText}
          {data.yearText ? ` · ${data.yearText}` : ""}
        </p>
        {data.time && <p className="ic__time">{data.time}</p>}

        <div className="ic__venue">
          <span className="ic__venue-name">{data.venueName}</span>
          {data.venueCity && <span className="ic__venue-city">{data.venueCity}</span>}
        </div>

        {data.rsvpBy && <p className="ic__rsvp">{data.rsvpBy}</p>}
      </div>
    </div>
  );
}
