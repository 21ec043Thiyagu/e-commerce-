const Contact = () => {
  return (
    <section className="min-h-screen bg-[#0f0f0f] text-white flex items-center justify-center px-6 py-20">

      <div className="max-w-4xl w-full">

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif mb-4">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">Touch</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            Let’s create something timeless together. Reach out for collaborations, 
            custom designs, or premium interior consultations.
          </p>
          <div className="w-24 h-[2px] bg-yellow-400 mx-auto mt-6"></div>
        </div>

        {/* Contact Card */}
        <div className="bg-[#1b1b1b] rounded-3xl p-10 shadow-2xl border border-gray-800 hover:border-yellow-400 transition duration-500">

          <div className="grid md:grid-cols-2 gap-10">

            {/* Left Side */}
            <div className="space-y-8">

              <div>
                <p className="text-gray-400 text-sm uppercase tracking-widest mb-1">
                  Name
                </p>
                <h3 className="text-xl font-serif">
                  Thiyagarajan S
                </h3>
              </div>

              <div>
                <p className="text-gray-400 text-sm uppercase tracking-widest mb-1">
                  Phone
                </p>
                <a 
                  href="tel:+919677430709"
                  className="text-yellow-400 hover:underline"
                >
                  +91 96774 30709
                </a>
              </div>

              <div>
                <p className="text-gray-400 text-sm uppercase tracking-widest mb-1">
                  Email
                </p>
                <a 
                  href="mailto:syedthiyagu@gmail.com"
                  className="text-yellow-400 hover:underline break-all"
                >
                  syedthiyagu@gmail.com
                </a>
              </div>

            </div>

            {/* Right Side */}
            <div className="space-y-8">

              <div>
                <p className="text-gray-400 text-sm uppercase tracking-widest mb-1">
                  LinkedIn
                </p>
                <a
                  href="https://www.linkedin.com/in/thiyagarajan-s-66036233a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-yellow-400 hover:underline break-all"
                >
                  linkedin.com/in/thiyagarajan-s
                </a>
              </div>

              <div>
                <p className="text-gray-400 text-sm uppercase tracking-widest mb-1">
                  GitHub
                </p>
                <a
                  href="https://github.com/21ec043Thiyagu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-yellow-400 hover:underline break-all"
                >
                  github.com/21ec043Thiyagu
                </a>
              </div>

              {/* Decorative Element */}
              <div className="pt-4">
                <div className="w-16 h-[2px] bg-gradient-to-r from-yellow-400 to-orange-500"></div>
              </div>

            </div>

          </div>

        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-500 mb-6">
            Luxury • Architecture • Timeless Design
          </p>
         
        </div>

      </div>

    </section>
  );
};

export default Contact;