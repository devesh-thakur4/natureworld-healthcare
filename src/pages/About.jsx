import { Link } from 'react-router-dom'

const facilityCards = [
  {
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAopDaqv7FOg-mNYTEfG7eU8A4BhXBGrxUuCoyI790VlVkKmVXIGToUtUxYP92nDELXCOIzSeHRMgQiXQYyQwb4EhBjH0dcKoBWYVtU0hE5z2dlMFTMq4l_3hzPGgccpDYQX6HOMpLRlqV88dzdypOctkQ9Fz1yukcuE_v52wtTi194NInIl72PzxmiruLcBdbDSl5Ucq7vZCdDv1qlexmvQ5dsArL-NitoMf85zKFG8ibDr7FBRaQlXRie8i8X8VzfhEt2yePZiOc',
    alt: 'Consultation room at Natureworld Healthcare.',
    title: 'Immaculate Spaces',
    desc: 'Our facility adheres to rigorous hygiene standards, ensuring a safe and pristine environment for every visitor.',
  },
  {
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5NyWQCLzZr1tii1lqSR0G5ZS0n5N5RnDyxBOPd_fFTpuY4Q8TMI5irj2sTU0q5nXqMqxQg-zFhdTk8E4V40Bu4FwEsDgvcI1A1UKgxolm5wcLp8ZgbFJzR7zkXyxLKho_H9WasFuRmzRTOFPL8d1Fejf5uHJM2Ey4eCNBLaIqHeblFVPyWXqfoLRUlrX9B43PyL5X_QZPdazcFjYZ9WRvCZtogYIaMk2wCOaDfCswP3O15BfZV6cRzTby4tRo-wvBEigdD-dSaRU',
    alt: 'Therapy hallway with natural textures.',
    title: 'Tactile Comfort',
    desc: 'We utilize natural textures like linen and warm wood to provide a grounding physical experience throughout your journey.',
  },
  {
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgl1TmseVWyJ6DGpMAgfp1naJdvxlheu9j8pnyxK5VUg7p3DzOaAE8wLNTnyEz8tJIVIljqaxQgZZVkXtxNACgxtzhTYwWbK3-pXaAozAY-dcsqjVCAug81oXywEmgSCw3EPOjHiUXAesjeid1QbmnJTStCqOsUnfRJ0wjGWACubliOU3eHNngq6hF_qXtMTFXhry4Si2-lmFM0XY-HNqxSaZ3oGjOuLqYTRcGe38JRAXu2Wum_nttwdbGwiTwcs2m2D-_8TEJd3I',
    alt: 'Expert care session at Natureworld.',
    title: 'Expert Care',
    desc: 'Our staff members are not only highly trained specialists but are chosen for their polite and empathetic nature.',
  },
]

export default function About() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative min-h-[614px] flex items-center justify-center overflow-hidden bg-primary-container">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
            loading="eager"
            fetchPriority="high"
            alt="Spa treatment room hero."
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlUxEwNp_dDdqeF_hrBodAhlWsNEDD4UXTqrfaS2XL8OOPtaSc85bUsmF378MBVIPcp3iOXSGC39GNlQ0tJHlOUoyONDuzrj7AZ2km1djPL44YEX40lcKNyD1FJLhyrIWn7NiLlpPcddXK_Hm9Y2iQcHgvbVeG4lKN6Ov9cZxE_b9v9jyy2aCXiz-nds4HyQEgzxolonNmh5Z4GhQuREGkbef23ZYl9Ulzm1BUzM-J3Fa3qMze00PR3tgBGO0XcSzM_cI6gRGKh1o"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary-container/20 to-primary-container/80" />
        </div>
        <div className="grainy-overlay absolute inset-0" />
        <div className="relative z-10 text-center px-8 max-w-4xl mx-auto">
          <span className="font-label-caps text-label-caps text-secondary-fixed block mb-4">OUR STORY</span>
          <h1 className="font-h1 text-h1 mb-6 leading-tight max-w-4xl mx-auto text-white">
            The Sanctuary Path to Holistic Recovery
          </h1>
          <p className="font-body-lg text-body-lg text-on-primary-container max-w-2xl mx-auto">
            Discover a balanced approach where clinical excellence meets organic tranquility in the heart of Indore.
          </p>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-xl max-w-[1200px] mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-md items-center">
        <div className="relative group">
          <div className="absolute -inset-4 bg-emerald-100/50 rounded-2xl blur-2xl group-hover:bg-emerald-200/50 transition-all duration-700" />
          <div className="relative rounded-xl overflow-hidden shadow-[0_20px_40px_rgba(27,67,50,0.1)]">
            <img
              className="w-full aspect-[4/5] object-cover"
              loading="lazy"
              alt="A professional therapist engaging with a patient in Indore clinic."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFxanSWB-YuNk7Zes45x90wb-khOE0o6LkPJW1RTJrrGJ5fOm0qTUHySSBGBm_qJpElbZgaOPDfcZlryMoPUrW6Hw3Ca3yDA1L18xGyMgnnNOnZ6BZFsoXSAGwWLWsA4TwWpE0d7Lvt4qEP4iL7fx4DjBOA8inh6uQwl6Mxaah_isgwviTMBpK5gnAdlf2V6wkE5WHSOTpcElYQtQycKjYlPl_aLWKoz2g3CWJ9zP0M9wpWNBBV57GBa3KcXUgWXjCO34HFlf3bug"
            />
          </div>
        </div>
        <div className="space-y-md md:pl-12">
          <div className="space-y-sm">
            <span className="font-label-caps text-label-caps text-secondary">ROOTED IN NATURE</span>
            <h2 className="font-h2 text-h2 text-primary">A Vision for Natural Healing</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Natureworld Healthcare Therapy Centre was born from a simple belief: healing happens best when science
              aligns with nature. Our philosophy, "The Sanctuary Path," integrates advanced therapeutic techniques
              with an environment that breathes calmness and relief.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
            <div className="p-sm bg-surface-container-lowest border border-emerald-50 rounded-lg shadow-sm">
              <span className="material-symbols-outlined text-secondary mb-2">clinical_notes</span>
              <h3 className="font-h3 text-base font-bold mb-1">Clinical Excellence</h3>
              <p className="text-xs text-on-surface-variant">Evidence-based therapies delivered with precision and medical expertise.</p>
            </div>
            <div className="p-sm bg-surface-container-lowest border border-emerald-50 rounded-lg shadow-sm">
              <span className="material-symbols-outlined text-secondary mb-2">potted_plant</span>
              <h3 className="font-h3 text-base font-bold mb-1">Organic Tranquility</h3>
              <p className="text-xs text-on-surface-variant">A healing environment designed to reduce stress and promote mental peace.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Facility Cards */}
      <section className="bg-surface-container py-xl">
        <div className="max-w-[1200px] mx-auto px-8">
          <div className="text-center mb-16">
            <span className="font-label-caps text-label-caps text-secondary block mb-2">OUR SANCTUARY</span>
            <h2 className="font-h2 text-h2 text-primary">Healing Atmosphere in Sudamanagar</h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto">
              Located in the peaceful enclave of Sudamanagar, Indore, our clinic is a meticulously maintained oasis
              of cleanliness and modern therapeutic design.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {facilityCards.map((card) => (
              <div key={card.title} className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_10px_30px_rgba(27,67,50,0.05)] border border-white">
                <img className="w-full h-48 object-cover" loading="lazy" alt={card.alt} src={card.img} />
                <div className="p-6">
                  <h3 className="font-h3 text-xl mb-2">{card.title}</h3>
                  <p className="text-sm text-on-surface-variant">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-xl">
        <div className="max-w-[1200px] mx-auto px-8">
          <div className="bg-primary-container rounded-2xl overflow-hidden flex flex-col md:flex-row shadow-[0_30px_60px_rgba(1,45,29,0.2)]">
            <div className="md:w-1/2 p-lg lg:p-xl space-y-md flex flex-col justify-center">
              <h2 className="font-h2 text-h2 text-secondary-fixed">Ready to begin your journey?</h2>
              <p className="font-body-lg text-on-primary-container">
                Experience the difference of a therapy center that prioritizes your peace of mind as much as your
                physical recovery. Visit us in Sudamanagar today.
              </p>
              <div>
                <Link
                  to="/contact"
                  className="inline-block bg-secondary-container text-on-secondary-container px-xl py-md rounded-lg font-h3 hover:bg-secondary-fixed transition-all active:scale-95 shadow-lg"
                >
                  Experience Natural Healing
                </Link>
              </div>
            </div>
            <div className="md:w-1/2 relative min-h-[400px]">
              <img
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
                alt="Tea plantations at sunrise."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuADieXkuU1jr7csYScc2o9wjMJGe7QgKgWhdeDGz6uhofyOEZnVOaXoktFJjzg-N_8Avf6ZihGym4EkllIC0ilx-DfXh2wvnsWpxdxKlGA51LgtXFlT017db9NF2m1bMYSZeKU-EvzFfVDzwyWxCqnnVuKMlrQkf4dW0GOfDMMI85Qdy21Bkqcdip20YfmfL_2_DpAbYxIdHwfPkzupV9KuYIb9vTZPjhPBctXtID5zQ1yEa6NUrqep9M6JjbJm6x-pFfY2P2hWIuc"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="pb-xl">
        <div className="max-w-[1200px] mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-md items-center bg-surface-container-low rounded-xl p-md">
            <div className="h-[400px] rounded-lg overflow-hidden bg-surface-dim flex items-center justify-center text-on-surface-variant bg-stone-200">
              <span className="material-symbols-outlined text-4xl mb-2">map</span>
              <span className="ml-4 font-bold">Indore, India</span>
            </div>
            <div className="space-y-sm">
              <span className="font-label-caps text-label-caps text-secondary">FIND US</span>
              <h2 className="font-h2 text-h2 text-primary">Sudamanagar, Indore</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Conveniently located in the serene neighbourhood of Sudamanagar, Natureworld Healthcare is easily
                accessible and provides ample parking for all patients.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-sm bg-primary text-white px-xl py-md rounded-lg font-label-caps text-label-caps hover:bg-secondary transition-all mt-4"
              >
                Get Directions <span className="material-symbols-outlined">directions</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
