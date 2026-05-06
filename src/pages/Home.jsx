import { Link } from 'react-router-dom'

const services = [
  {
    icon: 'self_improvement',
    title: 'Physiotherapy',
    desc: 'Evidence-based manual therapy, electrotherapy, and therapeutic exercise programs to restore mobility and manage pain.',
    link: '/services',
  },
  {
    icon: 'spa',
    title: 'Holistic Wellness',
    desc: 'Integrated therapies including yoga, meditation, and ayurvedic principles, designed to rejuvenate the mind and body.',
    link: '/services',
  },
  {
    icon: 'psychology',
    title: 'Mental Wellness',
    desc: 'Supportive counseling and stress-reduction techniques to help you build emotional resilience and inner calm.',
    link: '/services',
  },
  {
    icon: 'monitor_heart',
    title: 'Rehabilitation',
    desc: 'Post-surgical and sports injury rehabilitation programs that guide you safely back to full function and activity.',
    link: '/services',
  },
]

const testimonials = [
  {
    quote: "The team at Natureworld is exceptional. After my knee surgery, their rehabilitation program had me walking without pain in just six weeks. Their dedication to holistic care is truly unique.",
    name: "Priya Sharma",
    role: "Knee Rehabilitation Patient",
    rating: 5,
  },
  {
    quote: "I've been struggling with chronic back pain for years. The physiotherapy and yoga sessions at Natureworld have transformed my life. I feel stronger and more balanced than ever before.",
    name: "Rajesh Malhotra",
    role: "Chronic Pain Management",
    rating: 5,
  },
  {
    quote: "As an athlete, I was devastated by my sports injury. Natureworld's team not only healed my physical injury but also supported my mental recovery. I'm back on the field and stronger than before.",
    name: "Aditya Patel",
    role: "Sports Injury Recovery",
    rating: 5,
  },
]

export default function Home() {
  return (
    <main className="mt-20">
      {/* Hero Section */}
      <section className="relative min-h-[870px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover"
            loading="eager"
            fetchPriority="high"
            alt="A serene and professional physiotherapy clinic environment in Indore."
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCk9SoEh096vFwRGM9uvScuSIlJtYKSXd3fi561YpGjMl7S2AU24ZYDAEQAdKLAeayqdrOaDieuPfo_tPuKkC8YHoo-Q--m1E1xVmBz1b1EuJjLuXlBxkcn5vG6Qv_d-yEBom1ycjf9la8OeQLDjrOfuXOCfe8eL_Z2EFpVjSklIuTkK3DEOR17UoQQE8aGPt_RU9ZwFwVq1uYIfe-lBe5948iOYnwpdp8uqGHCcLHxk87ntOXKrthYcrNQRWo-RhDx0EiNGpWVdzY"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-container-lowest/95 via-surface-container-lowest/60 to-transparent" />
          <div className="grainy-overlay absolute inset-0" />
        </div>
        <div className="container mx-auto max-w-[1200px] px-8 relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full mb-md">
              <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="font-label-caps text-label-caps">5.0 RATING (21 REVIEWS)</span>
            </div>
            <h1 className="font-h1 text-h1 text-primary mb-md">
              Natural Healing &amp; Professional{' '}
              <span className="text-secondary">Physiotherapy in Indore</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-lg max-w-lg">
              Experience The Sanctuary Path. We combine advanced physical rehabilitation with holistic natural
              therapies to create personalized recovery plans tailored to your body's unique needs.
            </p>
            <div className="flex flex-wrap gap-md items-center">
              <Link
                to="/contact"
                className="bg-primary text-white px-xl py-md rounded-lg font-label-caps text-label-caps text-lg shadow-lg hover:bg-secondary transition-all flex items-center gap-sm"
              >
                Book Appointment <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
              <div className="flex items-center gap-sm px-md py-md">
                <div className="flex -space-x-3">
                  <img className="w-10 h-10 rounded-full border-2 border-white object-cover" loading="lazy" alt="Satisfied clinic patient." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXOcl_bbDGldiqfN2APEDPQG4uxrFPg8AkuM0wtAPDrrZY8cBVvS370Rse86VZ_0DK5shrblgc1nskUqhAgIkc6V4Pau4z4x9aiImtgVU-4XxhhKSJQbDzHz95TaiuvESERVr81_FzXzRkwEhngyV9wTkf_AshEKax-RqVaV8nzeB_7BKh-9s286fQl5jdIzALpvKB42AIvKH-oTqhJ913SjALQE55X4QsCBNk0b5lU4v9inR4B45l3nMIOwXpzx9kQf2v4Q509rE" />
                  <img className="w-10 h-10 rounded-full border-2 border-white object-cover" loading="lazy" alt="Happy physiotherapy client." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAumVkssQ0fNn6au4qT9O-EwvgpN429PAGcYa44W-bY4ZbwjHJvK1V1jmIkkiXnXYiL-PDInqDBGCOujVcmdgQKWqq2P11P2qWNkKzuBkSOofIy8DoCbY4bhqqEnM5y6B9v1v6AVxUz9xOjovhylj1BkLwMc4OAny-ahlV5nwQ1bnVLUQ3sI1_HvFP99Lgb0dHJ3KLftkLWgnqaOzDfsT6LgvmWN5d8udmnCuPfdoqG35_GnStMwq1pXyEUWetkSUW-WT375Y87dXM" />
                </div>
                <span className="text-sm font-medium text-primary">Trusted by 500+ locals</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Stats */}
      <section className="bg-white py-md border-y border-emerald-50">
        <div className="max-w-[1200px] mx-auto px-8 grid grid-cols-2 md:grid-cols-4 gap-md text-center">
          {[['12+', 'Years Experience'], ['5.0', 'Google Rating'], ['2k+', 'Happy Patients'], ['100%', 'Personalized Care']].map(([val, label]) => (
            <div key={label}>
              <div className="text-h3 font-h3 text-primary">{val}</div>
              <div className="text-label-caps text-label-caps text-on-surface-variant">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="py-xl bg-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-8">
          <div className="text-center mb-16">
            <span className="font-label-caps text-label-caps text-secondary block mb-2">OUR EXPERTISE</span>
            <h2 className="font-h2 text-h2 text-primary">Services Tailored to Your Healing</h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto mt-4">
              Each service is delivered by specialists who blend modern medicine with a deep respect for natural healing principles.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md">
            {services.map((s) => (
              <div key={s.title} className="bg-surface-container-lowest p-md rounded-xl border border-emerald-50 shadow-sm hover:shadow-md transition-shadow group">
                <div className="w-12 h-12 bg-secondary-container rounded-xl flex items-center justify-center mb-md group-hover:bg-primary-container transition-colors">
                  <span className="material-symbols-outlined text-on-secondary-container">{s.icon}</span>
                </div>
                <h3 className="font-h3 text-h3 text-primary mb-sm">{s.title}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant text-sm">{s.desc}</p>
                <Link to={s.link} className="inline-flex items-center gap-1 mt-md text-secondary text-sm font-semibold hover:gap-2 transition-all">
                  Learn More <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="py-xl">
        <div className="max-w-[1200px] mx-auto px-8">
          <div className="text-center mb-16">
            <span className="font-label-caps text-label-caps text-secondary block mb-2">PATIENT STORIES</span>
            <h2 className="font-h2 text-h2 text-primary">Voices from Our Community</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-surface-container-lowest p-lg rounded-xl border border-emerald-50 shadow-sm flex flex-col gap-md">
                <div className="flex text-yellow-400 gap-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  ))}
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant italic">"{t.quote}"</p>
                <div>
                  <div className="font-semibold text-primary">{t.name}</div>
                  <div className="text-sm text-on-surface-variant">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-lg">
            <Link to="/testimonials" className="inline-flex items-center gap-sm bg-primary text-white px-xl py-md rounded-lg font-label-caps text-label-caps hover:bg-secondary transition-all">
              Read All Stories <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-xl bg-primary-container">
        <div className="max-w-[1200px] mx-auto px-8 text-center">
          <span className="font-label-caps text-label-caps text-secondary-fixed block mb-4">BEGIN YOUR JOURNEY</span>
          <h2 className="font-h2 text-h2 text-white mb-md">Ready to Experience The Sanctuary Path?</h2>
          <p className="font-body-lg text-body-lg text-on-primary-container mb-lg max-w-2xl mx-auto">
            Take the first step toward holistic recovery. Book a consultation today and let our specialists design a personalized healing plan for you.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-sm bg-secondary-container text-on-secondary-container px-xl py-md rounded-lg font-label-caps text-label-caps hover:bg-secondary-fixed transition-all active:scale-95 shadow-lg"
          >
            Book Your Appointment <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>
      </section>
    </main>
  )
}
