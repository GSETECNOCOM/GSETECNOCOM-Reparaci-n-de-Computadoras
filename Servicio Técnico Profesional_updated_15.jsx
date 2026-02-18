function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState('inicio');

  const services = [
    {
      icon: '💻',
      title: 'Reparación de Laptops',
      description: 'Diagnóstico y reparación a nivel componente de todo tipo de laptops'
    },
    {
      icon: '🖨️',
      title: 'Reparación de Impresoras',
      description: 'Mantenimiento y reparación de impresoras láser e inyección de tinta'
    },
    {
      icon: '🎮',
      title: 'PC Gamer',
      description: 'Ensamblaje, optimización y reparación de equipos gaming de alto rendimiento'
    },
    {
      icon: '🔧',
      title: 'Mantenimiento Preventivo',
      description: 'Limpieza profunda, cambio de pasta térmica y optimización de sistemas'
    },
    {
      icon: '⚡',
      title: 'Reparación a Nivel Componente',
      description: 'Soldadura y reemplazo de componentes electrónicos en tarjetas madre'
    },
    {
      icon: '🖥️',
      title: 'Equipos de Escritorio',
      description: 'Optimizamos su computadora cambiando componentes con disco SSD y aumento de memoria RAM para que sea más rápida con Windows 11 y programas actuales'
    },
    {
      icon: '🛒',
      title: 'Venta de Componentes',
      description: 'Discos SSD, M.2, Memorias RAM, Tarjetas de Video, Impresoras'
    },
    {
      icon: '📦',
      title: 'Instalación de Programas',
      description: 'Office, AutoCAD, Photoshop, Corel, Ableton Live, etc.'
    },
    {
      icon: '📹',
      title: 'Instalación de Cámaras de Seguridad',
      description: 'Cámaras de 2, 4 y 5 MP Full Color, DVR de 4, 8 y 16 cámaras, cámaras vía WiFi y monitoreo remoto desde su celular'
    }
  ];

  const scrollToSection = (section) => {
    setActiveSection(section);
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header/Navigation */}
      <nav className="bg-blue-900 text-white fixed w-full top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <img src="GSE CON IA3.jpg" alt="GSE TECNOCOM Logo" className="h-12 w-auto" />
              <h1 className="text-2xl font-bold">GSETECNOCOM</h1>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-6">
              <a href="#inicio" onClick={() => scrollToSection('inicio')} className="hover:text-blue-300 transition">Inicio</a>
              <a href="#servicios" onClick={() => scrollToSection('servicios')} className="hover:text-blue-300 transition">Servicios</a>
              <a href="#nosotros" onClick={() => scrollToSection('nosotros')} className="hover:text-blue-300 transition">Nosotros</a>
              <a href="#contacto" onClick={() => scrollToSection('contacto')} className="hover:text-blue-300 transition">Contacto</a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-2xl"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              ☰
            </button>
          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-3">
              <a href="#inicio" onClick={() => scrollToSection('inicio')} className="block hover:text-blue-300">Inicio</a>
              <a href="#servicios" onClick={() => scrollToSection('servicios')} className="block hover:text-blue-300">Servicios</a>
              <a href="#nosotros" onClick={() => scrollToSection('nosotros')} className="block hover:text-blue-300">Nosotros</a>
              <a href="#contacto" onClick={() => scrollToSection('contacto')} className="block hover:text-blue-300">Contacto</a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="pt-20 bg-gradient-to-r from-blue-900 to-blue-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-center bg-no-repeat bg-contain" style={{backgroundImage: "url('cambio 1.png')"}}></div>
        <div className="container mx-auto px-4 py-20 text-center relative z-10">
          <h2 className="text-5xl font-bold mb-6">Reparación y Mantenimiento Profesional</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Especialistas en reparación a nivel componente de laptops, impresoras, PC gamer y equipos tecnológicos
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#servicios" className="bg-white text-blue-900 px-8 py-3 rounded-full font-bold hover:bg-blue-100 transition">
              Ver Servicios
            </a>
            <a href="#contacto" className="bg-transparent border-2 border-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-blue-900 transition">
              Contactar
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="bg-white bg-opacity-10 p-6 rounded-lg backdrop-blur">
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-lg">Equipos Reparados</div>
            </div>
            <div className="bg-white bg-opacity-10 p-6 rounded-lg backdrop-blur">
              <div className="text-4xl font-bold mb-2">100%</div>
              <div className="text-lg">Satisfacción</div>
            </div>
            <div className="bg-white bg-opacity-10 p-6 rounded-lg backdrop-blur">
              <div className="text-4xl font-bold mb-2">🏠 💻</div>
              <div className="text-lg">Servicio a Domicilio y Soporte Vía Remota</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">Nuestros Servicios</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Ofrecemos soluciones completas para todo tipo de equipos tecnológicos con garantía y calidad profesional
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-xl transition transform hover:scale-105">
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="nosotros" className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">Sobre Nosotros</h2>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <p className="text-lg text-gray-700 mb-6">
                Somos un equipo de técnicos especializados con años de experiencia en reparación y mantenimiento de equipos tecnológicos. Nuestro enfoque es la reparación a nivel componente, lo que nos permite ofrecer soluciones más económicas y duraderas.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <div className="flex items-start space-x-3">
                  <span className="text-2xl">✓</span>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">Experiencia Certificada</h4>
                    <p className="text-gray-600">Técnicos Certificados con más de 18 años de experiencia</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-2xl">✓</span>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">Garantía de Servicio</h4>
                    <p className="text-gray-600">Todos nuestros trabajos incluyen garantía</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-2xl">✓</span>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">Diagnóstico Gratuito</h4>
                    <p className="text-gray-600">Evaluación sin costo de tu equipo</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-2xl">✓</span>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">Repuestos Originales</h4>
                    <p className="text-gray-600">Utilizamos componentes de calidad garantizada</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-20 bg-blue-900 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Contáctanos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div>
              <h3 className="text-2xl font-bold mb-6">Información de Contacto</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <span className="text-2xl text-green-400">💬</span>
                  <div>
                    <h4 className="font-bold mb-1">WhatsApp</h4>
                    <p>222 140 6230</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-2xl">📧</span>
                  <div>
                    <h4 className="font-bold mb-1">Email</h4>
                    <p>contacto@gsetecnocom.com</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-2xl">📍</span>
                  <div>
                    <h4 className="font-bold mb-1">Dirección</h4>
                    <p>Calle 9 Norte 5A, Col. Centro<br/>San Pedro Cholula</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-2xl">🕐</span>
                  <div>
                    <h4 className="font-bold mb-1">Horario</h4>
                    <p>Lunes a Sábado: 11:00 AM - 7:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-6">Envíanos un Mensaje</h3>
              <form className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Nombre" 
                  className="w-full px-4 py-3 rounded bg-white text-gray-800"
                />
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="w-full px-4 py-3 rounded bg-white text-gray-800"
                />
                <input 
                  type="tel" 
                  placeholder="Teléfono" 
                  className="w-full px-4 py-3 rounded bg-white text-gray-800"
                />
                <textarea 
                  placeholder="Describe el problema de tu equipo" 
                  rows="4"
                  className="w-full px-4 py-3 rounded bg-white text-gray-800"
                ></textarea>
                <button 
                  type="submit" 
                  className="w-full bg-white text-blue-900 px-6 py-3 rounded font-bold hover:bg-blue-100 transition"
                >
                  Enviar Mensaje
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-4">© 2026 GSETECNOCOM Reparación de Computadoras - Todos los derechos reservados</p>
          <div className="flex justify-center space-x-6">
            <a href="#" className="hover:text-blue-400 transition">Facebook</a>
            <a href="#" className="hover:text-blue-400 transition">Instagram</a>
            <a href="#" className="hover:text-blue-400 transition">WhatsApp</a>
          </div>
        </div>
      </footer>
    </div>
  );
}