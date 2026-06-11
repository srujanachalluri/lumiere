import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import InvitationCard from "./InvitationCard";

const slugify = (s) =>
  (s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // strip diacritics
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export default function PublishModal({ data, onClose }) {
  const slug =
    `${slugify(data.partnerA)}-${slugify(data.partnerB)}`.replace(/^-|-$/g, "") ||
    "our-wedding";
  const link = `lumiere.love/i/${slug}-${Date.now().toString(36).slice(-4)}`;
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`https://${link}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="modal__backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="modal"
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          <button className="modal__close" onClick={onClose} aria-label="Close">×</button>

          <div className="modal__preview">
            <InvitationCard data={data} scale={0.62} />
          </div>

          <div className="modal__body">
            <p className="eyebrow">Ready to send</p>
            <h3 className="modal__title">Your invitation is composed.</h3>
            <p className="modal__copy">
              Share this private link with your guests — it opens your living
              invitation in any browser, no app required.
            </p>

            <div className="modal__link">
              <span>{link}</span>
              <button className="btn btn--gold" onClick={copy}>
                {copied ? "Copied ✓" : "Copy link"}
              </button>
            </div>

            <div className="modal__actions">
              <button className="btn btn--ghost" onClick={onClose}>
                Keep editing
              </button>
              <span className="modal__note">
                {data.guests.length} guests · printed suite ships in 7 days
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
