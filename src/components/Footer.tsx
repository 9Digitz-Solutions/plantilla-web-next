import { Building2, Phone, Mail, MapPin, } from "lucide-react";


export default function Footer() {
  return (
   
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Building2 className="h-8 w-8" />
              <span className="font-lora text-2xl font-bold">PLANTILLA</span>
            </div>
            <p className="text-gray-300 leading-relaxed">
              La teva immobiliària de confiança. Trobem la casa dels teus somnis amb professionalitat i dedicació.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
              
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                
              </a>
            </div>
          </div>

          {/* Quick as */}
          <div className="space-y-4">
            <h3 className="font-lora text-xl font-semibold">Enllaços ràpids</h3>
            <ul className="space-y-2">
              <li>
                <a href="/immobles" className="text-gray-300 hover:text-white transition-colors">
                  Immobles
                </a>
              </li>
              <li>
                <a href="/serveis" className="text-gray-300 hover:text-white transition-colors">
                  Serveis
                </a>
              </li>
              <li>
                <a href="/llogar" className="text-gray-300 hover:text-white transition-colors">
                  Llogar
                </a>
              </li>
              <li>
                <a href="/vendre" className="text-gray-300 hover:text-white transition-colors">
                  Vendre
                </a>
              </li>
              <li>
                <a href="/contacte" className="text-gray-300 hover:text-white transition-colors">
                  Contacte
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-lora text-xl font-semibold">Contacte</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span className="text-gray-300">Carrer Principal, 123, 08001 Barcelona</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <span className="text-gray-300">+34 932 123 456</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <span className="text-gray-300">info@PLANTILLA.cat</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
  <p>
    PLANTILLA. Tots els drets reservats. Web development
    {" "}
    <a
      href="https://bytcat.cat"
      target="_blank"
      rel="noopener noreferrer"
      className="transition-colors hover:text-white hover:underline"
    >
      BYTCAT
    </a>
  </p>
</div>
      </div>
    </footer>
  );
}