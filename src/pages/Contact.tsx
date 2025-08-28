import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Contact.css";

const Contact: React.FC = () => {
  const [status, setStatus] = useState<"idle"|"sending"|"sent"|"error">("idle");

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    const fd = new FormData(e.currentTarget);
    const name = fd.get("name") as string;
    const email = fd.get("email") as string;
    const contact = fd.get("contact") as string;
    const projectDetails = fd.get("projectDetails") as string;
    const skills = fd.get("skills") as string;
    const budget = fd.get("budget") as string;
    const message = fd.get("message") as string;

    // Build WhatsApp message
    const whatsappMessage = `
New Project Inquiry 🚀

👤 Name: ${name}
📧 Email: ${email}
📱 Contact: ${contact}
📝 Project Details: ${projectDetails}
🛠 Skills Required: ${skills}
💰 Budget: ${budget}
💡 Message: ${message}
`;

    // ✅ Send message to your WhatsApp
    window.open(
      `https://wa.me/919928430128?text=${encodeURIComponent(whatsappMessage)}`,
      "_blank"
    );

    setStatus("sent");
    toast.success("Your project request has been sent via WhatsApp 🚀");
    e.currentTarget.reset();
  };

  return (
    <div className="container">
      <h1 className="section-title">Let’s Build Something </h1>

      <form onSubmit={onSubmit} className="card contact-card">
        <label>Name
          <input
            name="name"
            required
            placeholder="Your full name"
            className="contact-input"
          />
        </label>

        <label>Email
          <input
            type="email"
            name="email"
            required
            placeholder="you@example.com"
            className="contact-input"
          />
        </label>

        <label>Contact Number
          <input
            type="tel"
            name="contact"
            required
            placeholder="+91 9876543210"
            className="contact-input"
          />
        </label>

        <label>Project Details
          <input
            name="projectDetails"
            required
            placeholder="Website, Mobile App, ML Project..."
            className="contact-input"
          />
        </label>

        <label>Skills Required
          <select name="skills" required className="contact-input">
            <option value="">Select from my skill set</option>
            <option value="Full-Stack Development">Full-Stack Development</option>
            <option value="Machine Learning">Machine Learning</option>
            <option value="React / Frontend">React / Frontend</option>
            <option value="Django / Backend">Django / Backend</option>
            <option value="UI/UX Design">UI/UX Design</option>
          </select>
        </label>

        <label>Project Budget
          <select name="budget" required className="contact-input">
            <option value="">Select budget range</option>
            <option value="$300 - $800">$300 - $800</option>
            <option value="$800 - $1500">$800 - $1500</option>
            <option value="$1500 - $2500">$1500 - $2500</option>
          </select>
        </label>

        <label>Attach Figma / Files
          <input
            type="file"
            name="figma"
            className="contact-input file-input"
            accept=".fig,.pdf,.png,.jpg,.jpeg"
          />
        </label>

        <label>Message
          <textarea
            name="message"
            required
            rows={5}
            placeholder="Tell me more about your project..."
            className="contact-textarea"
          />
        </label>

        <button
          disabled={status === "sending"}
          type="submit"
          className="contact-button"
        >
          {status === "sending" ? "Sending..." : "Send via WhatsApp"}
        </button>
      </form>

      <ToastContainer position="bottom-right" autoClose={3000} />
    </div>
  );
};

export default Contact;
