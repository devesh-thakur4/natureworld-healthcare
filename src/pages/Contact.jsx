import { useState } from 'react'

const contactInfo = [
  { icon: 'location_on', title: 'Our Location', lines: ['Natureworld Healthcare Therapy Centre', 'Sudamanagar, Indore', 'Madhya Pradesh, India'] },
  { icon: 'phone', title: 'Phone Number', lines: ['+91 XXXXX XXXXX', 'Mon–Sat: 9:00 AM – 7:00 PM'] },
  { icon: 'mail', title: 'Email Address', lines: ['info@natureworldhealthcare.com', 'appointments@natureworldhealthcare.com'] },
  { icon: 'schedule', title: 'Working Hours', lines: ['Monday – Saturday: 9 AM – 7 PM', 'Sunday: 10 AM – 2 PM'] },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="py-xl bg-primary-container">
        <div className="max-w-[1200px] mx-auto px-8 text-center">
          <span className="font-label-caps text-label-caps text-secondary-fixed block mb-4">GET IN TOUCH</span>
          <h1 className="font-h1 text-h1 text-white mb-md">Begin Your Healing Journey</h1>
          <p className="font-body-lg text-body-lg text-on-primary-container max-w-2xl mx-auto">
            Reach out to schedule a consultation or ask any questions. Our friendly team is ready to guide you
            toward recovery and wellness.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-xl">
        <div className="max-w-[1200px] mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md mb-xl">
            {contactInfo.map((info) => (
              <div key={info.title} className="bg-surface-container-lowest p-md rounded-xl border border-emerald-50 shadow-sm text-center">
                <div className="w-12 h-12 bg-secondary-container rounded-xl flex items-center justify-center mx-auto mb-md">
                  <span className="material-symbols-outlined text-on-secondary-container">{info.icon}</span>
                </div>
                <h3 className="font-h3 text-base font-bold text-primary mb-sm">{info.title}</h3>
                {info.lines.map((line, i) => (
                  <p key={i} className="text-sm text-on-surface-variant">{line}</p>
                ))}
              </div>
            ))}
          </div>

          {/* Form & Map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
            {/* Contact Form */}
            <div className="bg-surface-container-lowest rounded-xl p-lg border border-emerald-50 shadow-sm">
              <h2 className="font-h2 text-h2 text-primary mb-md">Send Us a Message</h2>
              {submitted ? (
                <div className="text-center py-xl">
                  <span className="material-symbols-outlined text-secondary text-6xl mb-4 block" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  <h3 className="font-h3 text-h3 text-primary mb-2">Message Sent!</h3>
                  <p className="text-on-surface-variant">Thank you. We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-md">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-primary mb-1">Full Name *</label>
                      <input
                        id="name" name="name" type="text" required
                        value={form.name} onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full px-md py-sm border border-outline-variant rounded-lg text-sm text-on-surface bg-surface focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-primary mb-1">Phone Number</label>
                      <input
                        id="phone" name="phone" type="tel"
                        value={form.phone} onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full px-md py-sm border border-outline-variant rounded-lg text-sm text-on-surface bg-surface focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-primary mb-1">Email Address *</label>
                    <input
                      id="email" name="email" type="email" required
                      value={form.email} onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full px-md py-sm border border-outline-variant rounded-lg text-sm text-on-surface bg-surface focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-sm font-semibold text-primary mb-1">Service Interested In</label>
                    <select
                      id="service" name="service"
                      value={form.service} onChange={handleChange}
                      className="w-full px-md py-sm border border-outline-variant rounded-lg text-sm text-on-surface bg-surface focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors"
                    >
                      <option value="">Select a service</option>
                      <option>Physiotherapy</option>
                      <option>Sports Injury Rehabilitation</option>
                      <option>Holistic Wellness</option>
                      <option>Mental Wellness</option>
                      <option>General Consultation</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-primary mb-1">Message</label>
                    <textarea
                      id="message" name="message" rows={4}
                      value={form.message} onChange={handleChange}
                      placeholder="Tell us about your condition or what you're looking for..."
                      className="w-full px-md py-sm border border-outline-variant rounded-lg text-sm text-on-surface bg-surface focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-primary text-white py-md rounded-lg font-label-caps text-label-caps hover:bg-secondary transition-all active:scale-95 shadow-md flex items-center justify-center gap-sm"
                  >
                    Send Message <span className="material-symbols-outlined">send</span>
                  </button>
                </form>
              )}
            </div>

            {/* Map */}
            <div className="rounded-xl overflow-hidden shadow-2xl border-4 border-white h-[500px] relative">
              <div className="absolute inset-0 bg-stone-200">
                <img
                  className="w-full h-full object-cover grayscale-[20%] opacity-80"
                  loading="lazy"
                  alt="Clinic location map in Indore."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVJObhcCKbSbuPxEE3lFZXOjiG4qDv15hTZ7Me4Yw1cLEDTT4OQdHsKMUaUg5mmyg9zvyT3J4M5IfRLkhQcD3L_KLcaoNov9HCQuBuLbSUapvsT7XSz8Qra96mVgiWdc2IuSaBHvYTLjxMwW8rP4fHc4FsCvIM2NOP1w_RGfLki79m_k5__urW1UbSZF8jaRcnptpHv0Ds-BZ5nIBo9liJYj0u-G9iixVJbYaCQeFjM1tbIb-RwHjh0N35Y055BXR6SQ0zcQo1Ta8"
                />
              </div>
              {/* Map Overlay */}
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md p-4 rounded-lg shadow-xl border border-emerald-50 max-w-xs">
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-secondary text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
                  <h3 className="font-semibold text-primary text-sm">Natureworld Healthcare</h3>
                </div>
                <p className="text-xs text-on-surface-variant">Sudamanagar, Indore, Madhya Pradesh</p>
                <a
                  href="https://maps.google.com/?q=Sudamanagar,Indore"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 mt-2 text-xs text-secondary font-semibold hover:underline"
                >
                  Open in Google Maps <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
