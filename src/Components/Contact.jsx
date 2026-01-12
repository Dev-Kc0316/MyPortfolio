import React, { useState } from "react";
import "./styles/contact.css";

const API_BASE = import.meta?.env?.VITE_API_BASE || "http://localhost:8000/api"; 

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ state: "idle", msg: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: "loading", msg: "Sending..." });

    try {
      const res = await fetch(`${API_BASE}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        let detail = "Failed to send message. Try again.";
        try {
          const json = await res.json();
          detail = json?.detail || json?.message || detail;
        } catch (_) {}
        setStatus({ state: "error", msg: detail });
        return;
      }

      setStatus({ state: "success", msg: "Message sent successfully!" });
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus({ state: "error", msg: "Network error: " + err.message });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="contact-form slide-up" aria-describedby="status">
      <input
        type="text"
        name="name"
        placeholder="Enter Your Name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Enter Your Email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <textarea
        name="message"
        placeholder="Write Your message"
        value={formData.message}
        onChange={handleChange}
        required
      />

      <button
        type="submit"
        className="cta"
        disabled={status.state === "loading"}
        aria-busy={status.state === "loading"}
      >
        {status.state === "loading" ? "Sending..." : "Send Message"}
      </button>

      <p id="status" className={`status ${status.state}`}>{status.msg}</p>
    </form>
  );
};

export default Contact;