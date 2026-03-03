export default function MKSkinWellnessWebsite() {
  return (
    <div className="min-h-screen bg-[#fdf8f5] text-gray-800 font-sans">
      {/* Header */}
      <header className="bg-white py-6 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            {/* Replace /logo.png with your uploaded logo file path */}
            <img src="/logo.png" alt="MK Skin & Wellness Studio Logo" className="h-16 w-auto" />
          </div>
          <nav className="space-x-6 text-sm font-medium text-[#3f6f3f]">
            <a href="#services" className="hover:opacity-70">Services</a>
            <a href="#pricing" className="hover:opacity-70">Pricing</a>
            <a href="#about" className="hover:opacity-70">About</a>
            <a href="#contact" className="hover:opacity-70">Contact</a>
            <a href="#book" className="bg-[#3f6f3f] text-white px-5 py-2 rounded-2xl shadow hover:opacity-90">Book Now</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="text-center py-24 px-6 bg-[#f4f8f4]">
        <h2 className="text-4xl md:text-5xl font-light mb-6 text-[#3f6f3f]">Natural Beauty. Professional Care.</h2>
        <p className="max-w-2xl mx-auto text-lg text-gray-600">
          Personalized skin care and wellness treatments in a calm, private home studio in Barrie, Ontario.
        </p>
        <a href="#book" className="inline-block mt-10 bg-[#3f6f3f] text-white px-10 py-4 rounded-2xl shadow-lg hover:opacity-90 transition">
          Book Your Appointment
        </a>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white px-6">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-semibold text-center mb-14 text-[#3f6f3f]">Our Services</h3>
          <div className="grid md:grid-cols-3 gap-10">
            <div className="bg-[#f4f8f4] p-8 rounded-2xl shadow-md">
              <h4 className="text-xl font-semibold mb-3">Advanced Facials</h4>
              <p className="text-gray-600 text-sm">Microdermabrasion, Chemical & Herbal Peels, Dermaplaning, and Collagen Induction Therapy (CIT).</p>
            </div>
            <div className="bg-[#f4f8f4] p-8 rounded-2xl shadow-md">
              <h4 className="text-xl font-semibold mb-3">Relaxation Massage</h4>
              <p className="text-gray-600 text-sm">Stress-relieving full body massage designed to restore balance and relaxation.</p>
            </div>
            <div className="bg-[#f4f8f4] p-8 rounded-2xl shadow-md">
              <h4 className="text-xl font-semibold mb-3">Body & Waxing Services</h4>
              <p className="text-gray-600 text-sm">Detoxifying body wraps and professional waxing services for smooth, confident skin.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-6 bg-[#fdf8f5]">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-semibold text-center mb-14 text-[#3f6f3f]">Price List</h3>
          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-white p-8 rounded-2xl shadow-md">
              <h4 className="text-xl font-semibold mb-4">Facials</h4>
              <ul className="space-y-3 text-gray-600">
                <li>Classic Facial – $90</li>
                <li>Advanced Facial – $120</li>
                <li>Dermaplaning – $110</li>
                <li>Chemical Peel – $130</li>
                <li>Collagen Induction Therapy – $250</li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-md">
              <h4 className="text-xl font-semibold mb-4">Body & Waxing</h4>
              <ul className="space-y-3 text-gray-600">
                <li>Full Body Massage (60 min) – $100</li>
                <li>Body Wrap – $120</li>
                <li>Full Legs Wax – $60</li>
                <li>Brazilian Wax – $55</li>
                <li>Eyebrow Wax – $20</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Online Booking Section */}
      <section id="book" className="py-24 bg-[#3f6f3f] text-white px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h3 className="text-3xl font-semibold mb-6">Book Online</h3>
          <p className="mb-8 text-white/90">
            Schedule your appointment easily through our secure online booking system.
          </p>

          {/* Replace with your real booking link */}
          <a
            href="https://calendly.com/yourbookinglink"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-[#3f6f3f] px-10 py-4 rounded-2xl font-semibold shadow-lg hover:opacity-90 transition"
          >
            Schedule Now
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-semibold mb-6 text-[#3f6f3f]">About MK Skin & Wellness Studio</h3>
          <p className="text-gray-600 leading-relaxed">
            MK Skin & Wellness Studio is a private home-based spa offering personalized skin and wellness treatments for both men and women. With a strong focus on hygiene, professionalism, and visible results, every treatment is tailored to meet your individual skin needs in a calm and welcoming environment.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-[#f4f8f4] px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-3xl font-semibold mb-6 text-[#3f6f3f]">Contact</h3>
          <p className="text-gray-700 mb-2">📍 Barrie, Ontario</p>
          <p className="text-gray-700 mb-2">📧 info@mkskinwellness.ca</p>
          <p className="text-gray-700 mb-6">📞 437-997-2411</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#3f6f3f] text-white text-center py-6">
        <p className="text-sm">© {new Date().getFullYear()} MK Skin & Wellness Studio. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
