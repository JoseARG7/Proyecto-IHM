import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#234f42] to-[#2d6a58] rounded-lg flex items-center justify-center text-white">
                NT
              </div>
              <div>
                <h3 className="text-white">New Top C.A.</h3>
                <p className="text-xs">Showroom Digital</p>
              </div>
            </div>
            <p className="text-sm text-gray-400">
              Especialistas en topes de granito, mármol y cuarzo. Transformando espacios con calidad y elegancia desde 2004.
            </p>
          </div>

          <div>
            <h4 className="text-white mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="hover:text-white transition-colors">Inicio</a></li>
              <li><a href="#inventory" className="hover:text-white transition-colors">Inventario</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">Galería</a></li>
              <li><a href="#quote" className="hover:text-white transition-colors">Cotizaciones</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white mb-4">Servicios</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#vr" className="hover:text-white transition-colors">Realidad Virtual</a></li>
              <li><a href="#ai" className="hover:text-white transition-colors">Asistente IA</a></li>
              <li><a href="#accessories" className="hover:text-white transition-colors">Accesorios</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">Acerca de</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>ventas@newtop.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+58 212 555 1234</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Caracas, Venezuela</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            © {currentYear} New Top C.A. Todos los derechos reservados.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-400 transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}