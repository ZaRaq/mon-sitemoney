export default function AffiliateTechSite() {
    const products = [
      {
        title: "ChatGPT Plus",
        description: "Le meilleur assistant IA pour travailler, apprendre et créer.",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop",
        link: "https://chatgpt.com"
      },
      {
        title: "Notion AI",
        description: "Organise tes projets et booste ta productivité avec l'IA.",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
        link: "https://www.notion.so/product/ai"
      },
      {
        title: "Canva Pro",
        description: "Crée des designs professionnels facilement.",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop",
        link: "https://www.canva.com"
      },
      {
        title: "Hostinger",
        description: "Hébergement rapide et pas cher pour créer ton business.",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop",
        link: "https://www.hostinger.fr"
      }
    ];
  
    return (
      <div className="min-h-screen bg-black text-white font-sans">
        {/* HERO */}
        <section className="relative overflow-hidden border-b border-white/10">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-transparent to-purple-500/20" />
  
          <div className="relative max-w-7xl mx-auto px-6 py-28 text-center">
            <div className="inline-block px-4 py-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 text-sm mb-6">
              IA • Business • Productivité
            </div>
  
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
              Les meilleurs outils IA
              <br />
              pour gagner du temps
            </h1>
  
            <p className="mt-6 text-lg text-zinc-400 max-w-2xl mx-auto">
              Découvre une sélection des meilleurs logiciels et outils tech
              utilisés par les créateurs, développeurs et entrepreneurs.
            </p>
  
            <div className="mt-10 flex items-center justify-center gap-4 flex-wrap">
              <a
                href="#products"
                className="px-7 py-4 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition"
              >
                Voir les outils
              </a>
  
              <a
                href="#about"
                className="px-7 py-4 rounded-2xl border border-white/20 hover:bg-white/10 transition"
              >
                En savoir plus
              </a>
            </div>
          </div>
        </section>
  
        {/* PRODUCTS */}
        <section id="products" className="max-w-7xl mx-auto px-6 py-24">
          <div className="flex items-center justify-between mb-12 flex-wrap gap-4">
            <div>
              <h2 className="text-4xl font-bold">Outils recommandés</h2>
              <p className="text-zinc-400 mt-2">
                Une sélection testée pour la productivité et le business.
              </p>
            </div>
  
            <input
              placeholder="Rechercher un outil..."
              className="bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 w-72 outline-none focus:border-cyan-400"
            />
          </div>
  
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <div
                key={index}
                className="bg-zinc-900/70 border border-white/10 rounded-3xl overflow-hidden hover:-translate-y-2 transition duration-300 shadow-2xl"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-56 w-full object-cover"
                />
  
                <div className="p-6">
                  <h3 className="text-2xl font-semibold mb-3">
                    {product.title}
                  </h3>
  
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {product.description}
                  </p>
  
                  <a
                    href={product.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-block w-full text-center px-5 py-3 rounded-2xl bg-cyan-400 text-black font-semibold hover:bg-cyan-300 transition"
                  >
                    Découvrir
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
  
        {/* ABOUT */}
        <section
          id="about"
          className="border-t border-white/10 bg-zinc-950"
        >
          <div className="max-w-5xl mx-auto px-6 py-24 text-center">
            <h2 className="text-4xl font-bold mb-6">
              Pourquoi ce site ?
            </h2>
  
            <p className="text-zinc-400 text-lg leading-relaxed max-w-3xl mx-auto">
              Ce site présente des outils digitaux utiles pour les étudiants,
              freelances, développeurs et créateurs de contenu. Certains liens
              sont des liens affiliés : cela signifie que nous pouvons toucher
              une commission sans coût supplémentaire pour toi.
            </p>
          </div>
        </section>
  
        {/* FOOTER */}
        <footer className="border-t border-white/10 py-10 text-center text-zinc-500 text-sm">
          © 2026 AI Tools Hub — Créé avec React & Tailwind
        </footer>
      </div>
    );
  }
  