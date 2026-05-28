import { useNavigate } from "react-router-dom";
import "./Home.css";

const features2 = [
  {
    id: "methodes",
    title: "Méthodes de Livraison",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="1" y="3" width="15" height="13" rx="1" />
        <path d="M16 8h4l3 3v5h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
    body: (
      <>
        Nous vous offrons une expérience d'achat pratique avec plusieurs méthodes de
        livraison adaptées à vos préférences. Vous pouvez choisir entre:
        <br />
        <span className="highlight">- la livraison à domicile</span>
        <br />
        <span className="highlight">- le retrait en magasin</span>
        <br />
        <span className="highlight">- parking drive</span>
      </>
    ),
  },
  {
    id: "delais",
    title: "Délais de Livraison",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="1" y="3" width="15" height="13" rx="1" />
        <path d="M16 8h4l3 3v5h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
        <circle cx="12" cy="8" r="3" />
        <path d="M12 6v2l1 1" />
      </svg>
    ),
    body: (
      <>
        <span className="highlight">• Pour les petits gabarits :</span>
        <br />
        TECH OCCAZ s'engage de vous livrer :
        <br />
        Entre 24h et 48h (Grand-Tunis).
        <br />
        Entre 24h et 72h (le reste des régions).
        <br />
        <span className="highlight">• Pour les grands gabarits :</span>
        <br />
        TECH OCCAZ s'engage de vous livrer :
        <br />
        Entre 24h et 72h (Grand-Tunis).
        <br />
        Entre 48h et 5 jours ouvrables (le reste des régions).
      </>
    ),
  },
  {
    id: "paiement",
    title: "Modes de Paiement",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
        <line x1="1" y1="10" x2="23" y2="10" />
      </svg>
    ),
    body: (
      <>
        Nous vous proposons une diversité de modes de paiement pour une expérience
        d'achat sans ennui. Choisissez parmi nos options préférées, telles que:
        <br />
        <span className="highlight">- le paiement en espèces</span>
        <br />
        <span className="highlight">- le paiement par carte bancaire</span>
        <br />
        <span className="highlight">- le paiement par chèques</span>
        <br />
        <span className="highlight">- le paiement par TPE</span>
        <br />
        <span className="highlight">- les virements bancaires</span>
      </>
    ),
  },
  {
    id: "paiement-securise",
    title: "Paiement Sécurisé",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
        <line x1="1" y1="10" x2="23" y2="10" />
        <rect x="14" y="13" width="4" height="3" rx="0.5" />
        <path d="M16 13v-1a2 2 0 0 0-4 0v1" />
      </svg>
    ),
    body: (
      <>
        Vivez une expérience d'achat en ligne sereine grâce à notre solution de
        paiement sécurisé, qui garantit la sûreté de toutes vos transactions
        électroniques. Nous utilisons des protocoles de chiffrement de pointe pour
        garantir que vos données de paiement sont sécurisées à chaque étape du
        processus.
      </>
    ),
  },
];

const features = [
  {
    id: "connexion",
    title: "Connexion sécurisée",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2" y="11" width="20" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        <circle cx="12" cy="16" r="1.5" fill="#1a73e8" stroke="none" />
      </svg>
    ),
    body: (
      <>
        Naviguez sur le site TECH OCCAZ via la connexion sécurisée pour une expérience
        d'achat en ligne fiable. Nous nous engageons à maintenir une connexion
        sécurisée sur notre site internet{" "}
        <a href="https://www.techoccaz.tn" target="_blank" rel="noreferrer">
          www.techoccaz.tn
        </a>{" "}
        pour garantir la confiance de nos clients.
      </>
    ),
  },
  {
    id: "commande",
    title: "Commande Rapide",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        <path d="M16 10l-4 4-2-2" />
      </svg>
    ),
    body: (
      <>
        Besoin d'une commande rapide ? Nous vous proposons la flexibilité de passer
        votre commande en ligne sans avoir à créer ou vous connecter à un compte
        client. Il vous suffit de naviguer sur notre site web TECH OCCAZ.tn via votre
        smartphone et de choisir l'une des deux options suivantes :{" "}
        <span className="highlight">- Passer votre commande par SMS</span>
        <br />
        <span className="highlight">- Passer votre commande par WhatsApp</span>
      </>
    ),
  },
  {
    id: "assistance",
    title: "Assistance Clients",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        <circle cx="12" cy="10" r="3" />
        <path d="M8 10a4 4 0 0 0 8 0" />
      </svg>
    ),
    body: (
      <>
        Pour toute question relative au suivi de commande de vos articles, n'hésitez
        pas à contacter notre service client. Vous pouvez nous joindre aux
        coordonnées suivantes :<br />
        <span className="highlight">Téléphone :</span> 98 010 009 / 98 360 000
        <br />
        <span className="highlight">Adresse e-mail :</span>{" "}
        <a href="mailto:livraison@techoccaz.tn">livraison@techoccaz.tn</a> /{" "}
        <a href="mailto:contact@techoccaz.tn">contact@techoccaz.tn</a>
        <br />
        <span className="highlight">WhatsApp :</span> 98 345 678
      </>
    ),
  },
  {
    id: "livraison",
    title: "Frais de Livraison",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="1" y="3" width="15" height="13" rx="1" />
        <path d="M16 8h4l3 3v5h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
    body: (
      <>
        Les frais de Livraison sont calculés en fonction du poids et du volume de la
        commande :<br />
        <span className="highlight">- Livraison gratuite</span> pour un seul colis
        dont le montant est supérieur ou égal à 300 dinars et le poids est inférieur
        ou égal à 30Kg.
        <br />
        <span className="highlight">- Livraison coûte 8,5 dinars</span> : si votre
        achat est inférieur à 300 dinars.
        <br />
        <span className="highlight">- Coût de transport à partir de 30 dinars</span>{" "}
        : si le colis dépasse 30 Kg (par rapport volume et poids).
      </>
    ),
  },
];

const stats = [
  { value: "10K+", label: "Produits disponibles" },
  { value: "98%", label: "Clients satisfaits" },
  { value: "24h", label: "Livraison express" },
  { value: "5 ans", label: "D'expérience" },
];

const categories = [
  { name: "Laptops", icon: "💻", count: "342 articles" },
  { name: "Smartphones", icon: "📱", count: "218 articles" },
  { name: "Composants PC", icon: "🔧", count: "491 articles" },
  { name: "Écrans", icon: "🖥️", count: "156 articles" },
  { name: "Périphériques", icon: "🖱️", count: "283 articles" },
  { name: "Réseau & Wi-Fi", icon: "📡", count: "97 articles" },
];


const featuredProducts = [
  {
    id: 1,
    name: "Carte graphique 3070ti",
    category: "Accessoire",
    price: 1000,
    oldPrice: 2200,
    rating: 4.8,
    reviews: 124,
    badge: "Vérifié",
    badgeType: "verified",
    image:
      "https://www.affare.tn/large/01_2026_18bb40d3.JPG",
    etat: "Très bon état",
  },
  {
    id: 2,
    name: "Canon pixma ip1800",
    category: "Imprimante",
    price: 200,
    oldPrice: 1600,
    rating: 2.6,
    reviews: 87,
    badge: "Occasion",
    badgeType: "Occasion",
    image:
      "https://www.affare.tn/large/09_2025_4ac31878.JPG",
    etat: "Occasion",
  },
  {
    id: 3,
    name: "dell vostro complet",
    category: "PC portable/bureau",
    price: 385,
    oldPrice: 1300,
    rating: 4.5,
    reviews: 63,
    badge: "-25%",
    badgeType: "discount",
    image:
      "https://www.affare.tn/large/10_2025_77cbc869.JPG",
    etat: "Bon état",
  },
  {
    id: 4,
    name: "Lenovo ThinkPad X1",
    category: "PC Portable/Bureau",
    price: 150,
    oldPrice: null,
    rating: 3.9,
    reviews: 201,
    badge: "Top vente",
    badgeType: "top",
    image:
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&q=80",
    etat: "Reconditionné A+",
  },
];


function Stars({ rating }) {
  return (
    <div className="stars" aria-label={`Note : ${rating} sur 5`}>
      {[1, 2, 3, 4, 5].map((s) => (
        <span
          key={s}
          className={
            s <= Math.floor(rating)
              ? "star star--full"
              : s - 0.5 <= rating
              ? "star star--half"
              : "star star--empty"
          }
        >
          ★
        </span>
      ))}
    </div>
  );
}

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-root">
    
      <section className="hero">
        <div className="hero__bg-grid" aria-hidden="true" />
        <div className="hero__glow hero__glow--1" aria-hidden="true" />
        <div className="hero__glow hero__glow--2" aria-hidden="true" />

        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            Tunisie's #1 Marketplace Informatique
          </div>
          <h1 className="hero__title">
            L'informatique d'occasion,
            <br />
            <span className="hero__title-accent">à petits prix.</span>
          </h1>
          <p className="hero__subtitle">
            Des milliers de produits reconditionnés et vérifiés — livrés chez
            vous en 24h à 72h partout en Tunisie.
          </p>
          <div className="hero__actions">
            <button
              className="btn btn--primary"
              onClick={() => navigate("/Nosproduit")}
            >
              Explorer les produits
              <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero__device">
            <div className="hero__device-screen">
              <div className="hero__device-item">
                <span className="hero__device-item-icon">💻</span>
                <div>
                  <div className="hero__device-item-name">MacBook Pro M2</div>
                  <div className="hero__device-item-price">1 850 DT</div>
                </div>
                <span className="hero__device-badge">Vérifié</span>
              </div>
              <div className="hero__device-item hero__device-item--dim">
                <span className="hero__device-item-icon">📱</span>
                <div>
                  <div className="hero__device-item-name">iPhone 13 128GB</div>
                  <div className="hero__device-item-price">1 200 DT</div>
                </div>
                <span className="hero__device-badge">Neuf</span>
              </div>
              <div className="hero__device-item hero__device-item--dim">
                <span className="hero__device-item-icon">🖥️</span>
                <div>
                  <div className="hero__device-item-name">Dell 27" 4K IPS</div>
                  <div className="hero__device-item-price">680 DT</div>
                </div>
                <span className="hero__device-badge">-30%</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      <div className="stats-bar">
        {stats.map((s) => (
          <div className="stats-bar__item" key={s.label}>
            <span className="stats-bar__value">{s.value}</span>
            <span className="stats-bar__label">{s.label}</span>
          </div>
        ))}
      </div>

      {/* CATEGORIES */}
      <section className="categories-section">
        <div className="section-header">
          <h2 className="section-title">Parcourir par catégorie</h2>
          <button
            className="section-link"
            onClick={() => navigate("/Nosproduit")}
          >
            Tout voir →
          </button>
        </div>
        <div className="categories-grid">
          {categories.map((cat) => (
            <button
              key={cat.name}
              className="cat-card"
              onClick={() =>
                navigate(`/produits?cat=${cat.name.toLowerCase()}`)
              }
            >
              <span className="cat-card__icon">{cat.icon}</span>
              <span className="cat-card__name">{cat.name}</span>
              <span className="cat-card__count">{cat.count}</span>
            </button>
          ))}
        </div>
      </section>

      
      <section className="featured-section">
        <div className="section-header">
          <h2 className="section-title">Meuilleurs Produits </h2>
          <button
            className="section-link"
            onClick={() => navigate("/Nosproduit")}
          >
            Voir tout →
          </button>
        </div>

        <div className="product-grid">
          {featuredProducts.map((p) => (
            <article
              key={p.id}
              className="product-card"
              onClick={() => navigate(`/produit/${p.id}`)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) =>
                e.key === "Enter" && navigate(`/produit/${p.id}`)
              }
              aria-label={`Voir ${p.name}`}
            >
              {/* Image */}
              <div className="product-card__img-wrap">
                <img
                  src={p.image}
                  alt={p.name}
                  className="product-card__img"
                  loading="lazy"
                />
                {/* Badge */}
                <span className={`product-card__badge product-card__badge--${p.badgeType}`}>
                  {p.badge}
                </span>
                {/* Wishlist */}
                <button
                  className="product-card__wish"
                  aria-label="Ajouter aux favoris"
                  onClick={(e) => e.stopPropagation()}
                >
                  ♡
                </button>
              </div>

          
              <div className="product-card__body">
                <p className="product-card__cat">{p.category}</p>
                <h3 className="product-card__name">{p.name}</h3>

                
                <span className="product-card__etat">{p.etat}</span>

              
                <div className="product-card__rating">
                  <Stars rating={p.rating} />
                  <span className="product-card__reviews">
                    {p.rating.toFixed(1)} ({p.reviews})
                  </span>
                </div>

              
                <div className="product-card__pricing">
                  <span className="product-card__price">{p.price} DT</span>
                  {p.oldPrice && (
                    <span className="product-card__old-price">
                      {p.oldPrice} DT
                    </span>
                  )}
                </div>

                
                <button
                  className="product-card__cta"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/produit/${p.id}`);
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </svg>
                  Ajouter au panier
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      
      <section className="features-section-wrap">
        <div className="section-header">
          <h2 className="section-title">Nos services</h2>
        </div>
        <div className="features-section">
          {features.map((feature) => (
            <div className="feature-card" key={feature.id}>
              <div className="feature-card__icon">{feature.icon}</div>
              <h3 className="feature-card__title">{feature.title}</h3>
              <div className="feature-card__divider" />
              <p className="feature-card__body">{feature.body}</p>
            </div>
          ))}
        </div>
      </section>

      
      <section className="features-section-wrap">
        <div className="section-header">
          <h2 className="section-title">Livraison & Paiement</h2>
        </div>
        <div className="features-section">
          {features2.map((feature) => (
            <div className="feature-card" key={feature.id}>
              <div className="feature-card__icon">{feature.icon}</div>
              <h3 className="feature-card__title">{feature.title}</h3>
              <div className="feature-card__divider" />
              <p className="feature-card__body">{feature.body}</p>
            </div>
          ))}
        </div>
      </section>

    
      <section className="cta-banner">
        <div className="cta-banner__inner">
          <h2 className="cta-banner__title">
            Vous avez un appareil à vendre ?
          </h2>
          <p className="cta-banner__sub">
            Déposez votre annonce gratuitement et touchez des milliers
            d'acheteurs en Tunisie.
          </p>
          <button
            className="btn btn--white1"
            onClick={() => navigate("/Vendre")}
          >
            Déposer une annonce
          </button>
        </div>
      </section>
    </div>
  );
}

export default Home;