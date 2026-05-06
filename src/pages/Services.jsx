import { Link } from 'react-router-dom'

export default function Services() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative min-h-[400px] flex items-center justify-center overflow-hidden bg-primary-container">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary-container/30 to-primary-container/90" />
        </div>
        <div className="grainy-overlay absolute inset-0" />
        <div className="relative z-10 text-center px-8 max-w-4xl mx-auto">
          <span className="font-label-caps text-label-caps text-secondary-fixed block mb-4">WHAT WE OFFER</span>
          <h1 className="font-h1 text-h1 text-white mb-6 leading-tight">Our Therapeutic Services</h1>
          <p className="font-body-lg text-body-lg text-on-primary-container max-w-2xl mx-auto">
            A comprehensive range of evidence-based and holistic treatments, each delivered with the precision of
            clinical science and the calm of nature.
          </p>
        </div>
      </section>

      {/* Physiotherapy */}
      <section className="py-xl">
        <div className="max-w-[1200px] mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-stretch">
            <div className="lg:col-span-7 bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_20px_40px_rgba(27,67,50,0.08)] group">
              <div className="h-80 overflow-hidden">
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  alt="Therapy session in modern clinic."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCleJNh7HuD-oNTAKQN8EGyieaWa1s3uQsXDYXQ7TM3YhaIlt6LoS7BwR1dEXF_CuM5arI8k3QTvuL6UFJDTxE3m0hNke28tJGvwVsJPV9ntU09eRZmKMzi6iyMtRRmc_QaXTeJbHGFH2EsJ99F7EFMlFFsKtldNMT8FP124gv_4uHeJWawSeM9yAr5LsT4OL_gp36BJ1fAudGfKG-BNU_S2q6bnRflG06-wfEY5S2rDmooeT5G1GOzZd2Q3J-vupq352-MGTH-a3k"
                />
              </div>
              <div className="p-md lg:p-lg space-y-md">
                <div className="flex items-center gap-2 text-on-secondary-container">
                  <span className="material-symbols-outlined">physical_therapy</span>
                  <span className="font-label-caps text-label-caps text-secondary">CORE SERVICE</span>
                </div>
                <h2 className="font-h2 text-h2 text-primary">Advanced Physiotherapy</h2>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Our physiotherapy services are built on the foundation of evidence-based clinical practice. Whether
                  you are recovering from surgery, managing chronic pain, or healing a sports injury, our specialist
                  therapists design a bespoke treatment protocol for your specific needs.
                </p>
                <ul className="space-y-2">
                  {['Manual Therapy & Joint Mobilization', 'Electrotherapy (TENS, Ultrasound)', 'Dry Needling & Myofascial Release', 'Post-Surgical Rehabilitation Protocols'].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-on-surface-variant">
                      <span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="inline-flex items-center gap-sm bg-primary text-white px-xl py-md rounded-lg font-label-caps text-label-caps hover:bg-secondary transition-all active:scale-95">
                  Inquire Now <span className="material-symbols-outlined">arrow_forward</span>
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-gutter">
              <div className="bg-surface-container-lowest p-md rounded-xl border border-emerald-50 shadow-sm flex-1">
                <span className="material-symbols-outlined text-secondary mb-3">sports_gymnastics</span>
                <h3 className="font-h3 text-h3 text-primary mb-2">Sports Injury Management</h3>
                <p className="text-sm text-on-surface-variant">Specialized protocols for athletes recovering from ligament, muscle, and joint injuries.</p>
              </div>
              <div className="bg-surface-container-lowest p-md rounded-xl border border-emerald-50 shadow-sm flex-1">
                <span className="material-symbols-outlined text-secondary mb-3">elderly</span>
                <h3 className="font-h3 text-h3 text-primary mb-2">Geriatric Physiotherapy</h3>
                <p className="text-sm text-on-surface-variant">Gentle, targeted care for age-related conditions including osteoarthritis and balance disorders.</p>
              </div>
              <div className="relative rounded-xl overflow-hidden flex-1 min-h-[240px]">
                <img
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                  alt="Physiotherapy technology device."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyGHK5NFV5jYvl99x3QGfMmVGwqJIzF0N5oeQNkqZzMZjYBgGhATU71b7UgI6tnTZj9HkR5S3Q8q8wI2nCV7zZ2ROvu6dvbEksnaAhWJrSOsKqeHsNoe90jOqRkUrsqQTkKnxl9tRTnt2VBLmv-QGf-kjPq3aUMQtbsjQKwsdS6tHDVhnsEaQI1ozexGVwmj613wOaelbMllLxNY2w-2a5ek8s0Zkzu118GHf0I11nWcHqcvs7rcuyJppXUlpSTbfaNEeGziqbtaQ"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                  <p className="text-white font-medium italic">"Restoring balance to your foundation."</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rehabilitation */}
      <section className="py-xl bg-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-stretch">
            <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col gap-gutter">
              <div className="bg-surface-container-lowest p-md rounded-xl border border-emerald-50 shadow-sm flex-1">
                <span className="material-symbols-outlined text-secondary mb-3">exercise</span>
                <h3 className="font-h3 text-h3 text-primary mb-2">Functional Movement Training</h3>
                <p className="text-sm text-on-surface-variant">Rebuilding core strength, stability, and natural movement patterns after injury or surgery.</p>
              </div>
              <div className="bg-surface-container-lowest p-md rounded-xl border border-emerald-50 shadow-sm flex-1">
                <span className="material-symbols-outlined text-secondary mb-3">directions_run</span>
                <h3 className="font-h3 text-h3 text-primary mb-2">Return-to-Sport Programs</h3>
                <p className="text-sm text-on-surface-variant">Structured, progressive programs to safely return athletes to peak performance levels.</p>
              </div>
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2 bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_20px_40px_rgba(27,67,50,0.08)] group">
              <div className="h-80 overflow-hidden">
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  alt="Rehabilitation gym with natural light."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnrRFUMhj51VrMZ5MTWnyFYeVpQxUjen3GY7UfujeRYc_u3M1p9l9B5m8B0DhBTe9_deOPhS3739ML_f63r0jqMmam9jmQCjUmTPilnYKiYFKIlKoMDrFcieH1aQ8bvvBp5DndJ2c5G1NMrDC9f-Sj0HBKM8zFOdhcmZnhw810JLzRtXu9Ga44h0Mla8xyTc6UA1BZ8CQHnhmTFJR9QJNng_mU_duLT2Q5XymFLutjtpvYwCNtoD4g6XD4wkgutAE-DIFREh3q3Ac"
                />
              </div>
              <div className="p-md lg:p-lg space-y-md">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary">fitness_center</span>
                  <span className="font-label-caps text-label-caps text-secondary">RECOVERY PROGRAM</span>
                </div>
                <h2 className="font-h2 text-h2 text-primary">Rehabilitation & Strength</h2>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Our state-of-the-art rehabilitation gym is equipped to guide patients from initial recovery through
                  to advanced strength and conditioning. Every program is tailored to your body and your goals.
                </p>
                <ul className="space-y-2">
                  {['Progressive Resistance Training', 'Balance & Proprioception Work', 'Cardiovascular Conditioning', 'Neuromuscular Re-education'].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-on-surface-variant">
                      <span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="inline-flex items-center gap-sm bg-primary text-white px-xl py-md rounded-lg font-label-caps text-label-caps hover:bg-secondary transition-all active:scale-95">
                  Start Rehabilitation <span className="material-symbols-outlined">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Holistic Wellness */}
      <section className="py-xl">
        <div className="max-w-[1200px] mx-auto px-8">
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_20px_40px_rgba(27,67,50,0.08)] border border-emerald-50">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="h-[400px] lg:h-auto overflow-hidden">
                <img
                  className="w-full h-full object-cover"
                  loading="lazy"
                  alt="Holistic wellness space."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOlUbNBIYSAOSlnkEQAXTrgs-Ax5HNCSlnD7tM8ZuNRZRxHPWLDXk6ZYsCaX5n9S53PBSoMDPruJMjOtpEfDVPkHe0iPcRqGsOKsvfs3ONKJMskUa2YiKh25skrlX9eryY99qbTbuPAM1FlJztROtr7dOwy16dFk4eg3wD7XPfLyBDRRhdkiSVOe_oR1WwNQ88NIAQhvJzxgCABIh3i58wEQPhRBFC_aUhkjbhtUnf8Zw4Ox474IZBbUECwO5DExUTo_kpYaBJJxM"
                />
              </div>
              <div className="p-md lg:p-xl space-y-md flex flex-col justify-center">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary">spa</span>
                  <span className="font-label-caps text-label-caps text-secondary">HOLISTIC CARE</span>
                </div>
                <h2 className="font-h2 text-h2 text-primary">Wellness & Natural Therapies</h2>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Beyond physical rehabilitation, we offer a range of holistic treatments designed to restore mental
                  peace and organic vitality. Our wellness programs integrate ancient wisdom with modern science.
                </p>
                <ul className="space-y-2">
                  {['Therapeutic Yoga & Meditation', 'Ayurvedic-Inspired Treatments', 'Stress & Anxiety Management', 'Nutritional Wellness Guidance'].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-on-surface-variant">
                      <span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center gap-md">
                  <Link to="/contact" className="inline-flex items-center gap-sm bg-primary text-white px-xl py-md rounded-lg font-label-caps text-label-caps hover:bg-secondary transition-all active:scale-95">
                    Inquire Now <span className="material-symbols-outlined">arrow_forward</span>
                  </Link>
                  <div className="flex -space-x-3">
                    <img className="w-10 h-10 rounded-full border-2 border-white object-cover" loading="lazy" alt="Satisfied patient." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtoe_kk9b12noWmPQFvsu0LGVz1R9AITf_eG71COHzknSRo70OySsBPHRNF7JvC7IOlbNnhcINxUcvqL9oLHO981FtP5tL4iT7OiHe-5kty0TNg7UMSyPJZHtOBt4Rk-2QsHbKIAB3xSYzjeGNzyXwuTawB3hcRYyrNqD9jHYEspKzMfhW1jj0cL2nKrDWQf5g70NCqkqe_DlIiw3yoLadiVBCTxQUIl8d1Kmh1Ys9H8ovNP6DSHVi9E8vT54qfWeV6b9b4nw-fvE" />
                    <img className="w-10 h-10 rounded-full border-2 border-white object-cover" loading="lazy" alt="Satisfied wellness client." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEo2xAzXNVh18jCGCaBHrYcbDR3ZBQ2qywbi00sifGF-BmG5Y_Y1ihfSg46rDmg_7I5An28KaEfH-FSCeJD5hwHfJaz_HOOLxOTHF-2br7fazt83MrK2fv_xxY-ld3BGHr9av6Xiayl57UXEuzqL6ESJCwInbPCfqUVnfMenQVlu-RRY9j4Jaq31fFPUr2FZyPfJObXEwt6tYg993DsRnD13GL86ZQK-ujZqh2ddlQ5kGEIqemuYSBsflTjPVBAypDJjXgVuHYEws" />
                    <div className="w-10 h-10 rounded-full border-2 border-white bg-surface-container flex items-center justify-center text-[10px] font-bold text-primary">+2k</div>
                  </div>
                  <p className="text-sm text-on-surface-variant">Trusted by thousands for wellness.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
