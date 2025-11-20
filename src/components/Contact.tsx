import { Mail, MapPin, Phone, ArrowRight } from 'lucide-react';

export function Contact() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl mb-12">
          Reach Out
          <br />
          to Me
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2 mb-2 opacity-60">
              <MapPin className="w-4 h-4" />
              <h3>Address</h3>
            </div>
            <p className="opacity-80">12 Frieda st, Regents Park 
              Johannesburg, 2197</p>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2 mb-2 opacity-60">
              <Mail className="w-4 h-4" />
              <h3>Email</h3>
            </div>
            <p className="opacity-80">vuyomtshakazi3@gmail.com</p>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2 mb-2 opacity-60">
              <Phone className="w-4 h-4" />
              <h3>Phone</h3>
            </div>
            <p className="opacity-80">0703113544</p>
          </div>
        </div>
        
        <div className="mt-12 flex justify-end">
          <button className="flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
            <ArrowRight className="w-4 h-4" />
            <span>Let's collaborate</span>
          </button>
        </div>
      </div>
    </section>
  );
}
