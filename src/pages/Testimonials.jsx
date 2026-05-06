import { Link } from 'react-router-dom'

const testimonials = [
  { quote: "The team at Natureworld is exceptional. After my knee surgery, their rehabilitation program had me walking without pain in just six weeks. Their dedication to holistic care is truly unique.", name: "Priya Sharma", role: "Knee Rehabilitation Patient", rating: 5 },
  { quote: "I've been struggling with chronic back pain for years. The physiotherapy and yoga sessions at Natureworld have transformed my life. I feel stronger and more balanced than ever before.", name: "Rajesh Malhotra", role: "Chronic Pain Management", rating: 5 },
  { quote: "As an athlete, I was devastated by my sports injury. Natureworld's team not only healed my physical injury but also supported my mental recovery. I'm back on the field and stronger than before.", name: "Aditya Patel", role: "Sports Injury Recovery", rating: 5 },
  { quote: "The holistic approach at Natureworld is unlike anything I've experienced before. The blend of modern physiotherapy and natural wellness therapies is exactly what I needed.", name: "Sunita Verma", role: "Holistic Wellness Program", rating: 5 },
  { quote: "From the moment I walked in, I felt completely at ease. The staff are deeply knowledgeable, patient, and caring. My recovery exceeded all my expectations.", name: "Vikram Singh", role: "Post-Surgical Rehabilitation", rating: 5 },
  { quote: "I was skeptical at first, but the results speak for themselves. My shoulder pain is completely gone and I've learned so many techniques for maintaining my wellness at home.", name: "Anita Gupta", role: "Shoulder Physiotherapy", rating: 5 },
]

const stats = [
  { icon: 'star', value: '5.0', label: 'Average Rating' },
  { icon: 'people', value: '500+', label: 'Patients Served' },
  { icon: 'favorite', value: '98%', label: 'Satisfaction Rate' },
  { icon: 'military_tech', value: '12+', label: 'Years of Excellence' },
]

export default function Testimonials() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="py-xl bg-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg items-center">
            <div className="space-y-md">
              <span className="font-label-caps text-label-caps text-secondary">PATIENT VOICES</span>
              <h1 className="font-h1 text-h1 text-primary">Stories of Healing &amp; Hope</h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Real experiences from real patients. Discover how The Sanctuary Path has transformed lives through
                the power of holistic, expert-led care.
              </p>
              <div className="grid grid-cols-2 gap-md">
                {stats.map((s) => (
                  <div key={s.label} className="bg-surface-container-lowest p-md rounded-xl border border-emerald-50 shadow-sm text-center">
                    <span className="material-symbols-outlined text-secondary text-3xl mb-2 block" style={{ fontVariationSettings: "'FILL' 1" }}>{s.icon}</span>
                    <div className="text-h3 font-h3 text-primary">{s.value}</div>
                    <div className="text-xs text-on-surface-variant mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl relative group">
                <img
                  alt="Therapy Session"
                  className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="eager"
                  fetchPriority="high"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlxeq2d6wfsWtFRVQnfBZk1Zj4Zynp-krlxRk1a6Myd9AsgLgTb2CdRCoNXsLtBuRO-AzB5Xoo0chpAUYYX9KeGB8aQRJtz2eO0gIs7CzAh2RNrW4NWyN6RWhBHn1H9sA-bkXUIYXu1k6d_4MbQgj6RX669UA77Xw4QQlDqmgF4SDjcVlSP0vTxWlPwF_yBNtTQEMzfGPOHr-8zMWv-oH8L7b1-xwMM8Ps4RFOI9UolUDuNM2X2Vi-KzVRA7bO872DoRit4EDlRs8"
                />
                <div className="absolute inset-0 grainy-overlay" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-secondary-container p-6 rounded-xl border border-emerald-100 max-w-[240px] shadow-lg">
                <div className="flex text-yellow-400 gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  ))}
                </div>
                <p className="text-sm font-medium text-on-secondary-container italic">"A truly life-changing experience."</p>
                <p className="text-xs text-on-surface-variant mt-2">— Verified Patient</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-xl">
        <div className="max-w-[1200px] mx-auto px-8">
          <div className="text-center mb-16">
            <span className="font-label-caps text-label-caps text-secondary block mb-2">REVIEWS</span>
            <h2 className="font-h2 text-h2 text-primary">What Our Patients Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-surface-container-lowest p-lg rounded-xl border border-emerald-50 shadow-sm flex flex-col gap-md">
                <div className="flex text-yellow-400 gap-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  ))}
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant italic flex-1">"{t.quote}"</p>
                <div>
                  <div className="font-semibold text-primary">{t.name}</div>
                  <div className="text-sm text-on-surface-variant">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Patient Interaction Photo */}
      <section className="py-xl bg-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-8">
          <div className="rounded-xl overflow-hidden border border-emerald-50 shadow-lg">
            <img
              alt="Patient Interaction"
              className="w-full h-64 object-cover"
              loading="lazy"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTrbWX70Tsv7EoUXJwbl3FVczp0YF0LXxzN0zk9bUne2bH09hrglGp8SPi37ZjnCGW8hcbsy0cDgJIRvU0Fo86w7CaLVoIwmr1tIISpSdLrtiN2HJagJGDTwQixVIeEQoJYB0QzCLpZnAz9FCvTyMIqux3g5crplFu7aY3xO48LN0AoT0cv7qAU6toyC9POb0m-grwQwAZSiKtGkp1QyuaKtLuFyQxXvCL4wCdSaQ8bL43TSEO_m8OJhak8OJoTkgdCgCnwfrDPxo"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-xl bg-primary-container">
        <div className="max-w-[1200px] mx-auto px-8 text-center">
          <h2 className="font-h2 text-h2 text-white mb-md">Ready to Write Your Own Story?</h2>
          <p className="font-body-lg text-body-lg text-on-primary-container mb-lg max-w-2xl mx-auto">
            Join hundreds of patients who have found healing and vitality at Natureworld Healthcare Therapy Centre.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-sm bg-secondary-container text-on-secondary-container px-xl py-md rounded-lg font-label-caps text-label-caps hover:bg-secondary-fixed transition-all active:scale-95 shadow-lg"
          >
            Book Your Consultation <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>
      </section>
    </main>
  )
}
