"use client";

import { useState } from "react";
import { contactEmail } from "@/lib/content";

type Status = "idle" | "ok" | "err";

export default function InquiryForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [disabled, setDisabled] = useState(false);

  const handleSend = () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatusMessage("Please fill in your name, email, and message.");
      setStatus("err");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatusMessage("Please enter a valid email address.");
      setStatus("err");
      return;
    }

    const sub = encodeURIComponent(
      (trimmedSubject || "Stills — Inquiry") + " · from " + trimmedName,
    );
    const bod = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`,
    );
    window.location.href = `mailto:${contactEmail}?subject=${sub}&body=${bod}`;

    setStatusMessage(
      `Your mail client should open now. If not, email ${contactEmail} directly.`,
    );
    setStatus("ok");
    setDisabled(true);

    setTimeout(() => {
      setDisabled(false);
      setStatusMessage("");
      setStatus("idle");
    }, 6000);
  };

  return (
    <div className="inquiry">
      <span className="inquiry-label">Inquire</span>
      <h2 className="inquiry-title">Send a message</h2>
      <div className="inquiry-fields">
        <input
          type="text"
          id="inq-name"
          placeholder="Your name"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          id="inq-email"
          placeholder="Your email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="text"
          id="inq-subject"
          placeholder="Subject — commission, print, collaboration…"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />
        <textarea
          id="inq-message"
          placeholder="Tell me about your project or idea."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>
      <button
        type="button"
        className="inquiry-send"
        id="inq-send"
        disabled={disabled}
        onClick={handleSend}
      >
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="1" y1="8" x2="15" y2="8" />
          <polyline points="9,2 15,8 9,14" />
        </svg>
        Send inquiry
      </button>
      <p
        className={`inquiry-status${status !== "idle" ? ` ${status}` : ""}`}
        id="inq-status"
        aria-live="polite"
      >
        {statusMessage}
      </p>
    </div>
  );
}
