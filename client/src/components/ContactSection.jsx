import { useState } from 'react';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    preferredProduct: 'Cookies',
    message: '',
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });
    setSubmitting(true);

    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data?.success) {
        throw new Error(data?.error || 'Something went wrong.');
      }

      setStatus({
        type: 'success',
        message:
          data.message ||
          'Thank you for reaching out! We will get back to you shortly.',
      });
      setForm({
        name: '',
        email: '',
        phone: '',
        preferredProduct: 'Cookies',
        message: '',
      });
    } catch (err) {
      setStatus({
        type: 'error',
        message:
          err.message ||
          'We could not send your message. Please try again in a moment.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="bh-section"
      aria-labelledby="contact-heading"
    >
      <div className="bh-container bh-contact-grid">
        <div className="bh-contact-copy">
          <p className="bh-eyebrow">Say hi</p>
          <h2 id="contact-heading">Let&apos;s plan your next dessert moment</h2>
          <p>
            Tell us what you&apos;re dreaming of — cookie boxes, cheesecake
            trays, brownie platters or a custom dessert table. We&apos;ll reply
            with availability, pricing and ideas.
          </p>
          <div className="bh-contact-highlight">
            <p>
              For fastest replies, DM us on Instagram (
              <a
                href="https://instagram.com/bakehug"
                target="_blank"
                rel="noreferrer"
              >
                @bakehug
              </a>
              ) or send a WhatsApp.
            </p>
          </div>
          <div className="bh-contact-details">
            <p>
              <strong>Email:</strong>{' '}
              <a href="mailto:hello@bakehug.com">hello@bakehug.com</a>
            </p>
            <p>
              <strong>Phone / WhatsApp:</strong>{' '}
              <a href="tel:+918101299282">+91‑8101299282</a>
            </p>
            <p>
              <strong>Instagram:</strong>{' '}
              <a
                href="https://instagram.com/bakehug"
                target="_blank"
                rel="noreferrer"
              >
                @bakehug
              </a>
            </p>
          </div>
        </div>

        <div className="bh-contact-form-card" aria-label="Contact form">
          <h3>Send us a sweet message</h3>
          <form onSubmit={handleSubmit} className="bh-form">
            <div className="bh-field">
              <label htmlFor="name">Name *</label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={form.name}
                onChange={handleChange}
              />
            </div>
            <div className="bh-field">
              <label htmlFor="email">Email *</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={form.email}
                onChange={handleChange}
              />
            </div>
            <div className="bh-field">
              <label htmlFor="phone">Phone / WhatsApp</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={form.phone}
                onChange={handleChange}
              />
            </div>
            <div className="bh-field">
              <label htmlFor="preferredProduct">What are you craving?</label>
              <select
                id="preferredProduct"
                name="preferredProduct"
                value={form.preferredProduct}
                onChange={handleChange}
              >
                <option>Cookies</option>
                <option>Brownies</option>
                <option>Cheesecakes</option>
                <option>Cupcakes</option>
                <option>Tarts</option>
                <option>Mixed dessert box</option>
                <option>Something custom</option>
              </select>
            </div>
            <div className="bh-field">
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Event date, quantity, flavours you love, vibe (pastel, chocolatey, minimal)..."
              />
            </div>
            {status.message && (
              <p
                className={
                  status.type === 'success'
                    ? 'bh-form-status bh-form-status-success'
                    : 'bh-form-status bh-form-status-error'
                }
              >
                {status.message}
              </p>
            )}
            <button
              type="submit"
              className="bh-btn bh-btn-primary bh-btn-full"
              disabled={submitting}
            >
              {submitting ? 'Sending...' : 'Send message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;

