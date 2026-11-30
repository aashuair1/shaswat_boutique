import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  Menu,
  X,
  Heart,
  MessageCircle,
  Instagram,
  Facebook,
  Sparkles,
  ChevronDown,
} from 'lucide-react'
import { boutique, analyticsId } from './config'
import { trackContactClick, trackEvent } from './analytics'

const collections = [
  {
    id: 'bandhanwar',
    name: 'Bandhanwars & Torans',
    desc: 'Welcoming handmade door and mandir adornments.',
    image: '/bandanwar & toran.jpg',
    tag: 'Handcrafted details',
  },
  {
    id: 'maala',
    name: 'Malas & Garlands',
    desc: 'Decorative malas made for your sacred space.',
    image: '/mala.jpg',
    tag: 'Made with care',
  },
  {
    id: 'photoframe',
    name: 'Photoframe Cloth',
    desc: 'Beautiful fabric accents for devotional frames.',
    image: '/photoframe.jpg',
    tag: 'Custom sizes',
  },
  {
    id: 'accessories',
    name: 'Bhagwan Accessories',
    desc: 'Thoughtful accessories and shringar essentials.',
    image: '/bhagwan.jpg',
    tag: 'Personalized options',
  },
]

function whatsappLink(product = '') {
  const number = boutique.whatsappNumber.replace(/\D/g, '')
  const message = product
    ? `Hello Sashwat Boutique, I would like to enquire about ${product}. Please share details and customization options.`
    : 'Hello Sashwat Boutique, I would like to know more about your handcrafted products.'

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

function SocialLinks({ footer = false }) {
  return (
    <div className={`social-links ${footer ? 'social-links-footer' : ''}`}>
      <a
        href={boutique.instagramUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Open Sashwat Boutique Instagram"
        onClick={() => trackContactClick('instagram')}
      >
        <Instagram size={18} />
        <span>Instagram</span>
      </a>

      <a
        href={boutique.facebookUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Open Sashwat Boutique Facebook"
        onClick={() => trackContactClick('facebook')}
      >
        <Facebook size={18} />
        <span>Facebook</span>
      </a>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    trackEvent('page_view', {
      page_title: document.title,
      page_location: window.location.href,
    })
  }, [])

  const goTo = (id) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="site-shell">
      <div className="announcement">
        Thoughtfully made for your sacred space <span>✦</span> Custom orders welcome
      </div>

      <header className="header">
        <a className="brand" href="#home" aria-label="Sashwat Boutique home">
          <span className="brand-mark">
            <img src="/logo.png" alt="" />
          </span>
          <span>
            <strong>Sashwat Boutique</strong>
            <small>HANDCRAFTED WITH DEVOTION</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <button onClick={() => goTo('home')}>Home</button>
          <button onClick={() => goTo('collections')}>Collections</button>
          <button onClick={() => goTo('custom')}>Custom creations</button>
          <button onClick={() => goTo('about')}>Our story</button>
          <a
            className="nav-contact"
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackContactClick('whatsapp')}
          >
            Contact us <ArrowUpRight size={16} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span /> HANDMADE · HEARTFELT · YOURS
            </div>

            <h1>
              Make your
              <br />
              <em>mandir</em> beautiful.
            </h1>

            <p className="hero-text">
              Thoughtfully handcrafted decorations and devotional accessories
              that bring warmth, beauty and a little more devotion to your home.
            </p>

            <div className="hero-actions">
              <button
                className="button button-primary"
                onClick={() => goTo('collections')}
              >
                Explore our collections <ArrowUpRight size={18} />
              </button>

              <a
                className="text-link"
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackContactClick('whatsapp')}
              >
                Ask about a custom order <span>↗</span>
              </a>
            </div>

            <div className="hero-note">
              <span className="note-icon">
                <Heart size={16} />
              </span>
              <span>Made with care, for the moments that matter.</span>
            </div>
          </div>

          <div className="hero-art">
            <div className="hero-image-frame">
              <img
                src="/art-hero.svg"
                alt="Illustration of handcrafted mandir decorations in warm festive colors"
              />
            </div>

            <div className="hero-stamp">
              <img src="/logo.png" alt="" className="brand-logo" />
              <span>
                Made
                <br />
                with love
              </span>
            </div>

            <div className="hero-caption">
              A beautiful welcome
              <br />
              for your sacred space
            </div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Boutique highlights">
          <div>
            <Sparkles size={19} />
            <span>Handcrafted details</span>
          </div>

          <div>
            <Heart size={19} />
            <span>Custom-made with care</span>
          </div>

          <div>
            <img src="/logo.png" alt="" className="brand-logo-small" />
            <span>Made for your mandir</span>
          </div>
        </section>

        <section className="section collections-section" id="collections">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span /> OUR COLLECTIONS
              </div>
              <h2>
                Little details.
                <br />
                <em>Beautiful devotion.</em>
              </h2>
            </div>

            <p>
              Explore our handcrafted favorites. Each creation is made to add
              a personal touch to your home and your devotional space.
            </p>
          </div>

          <div className="collection-grid">
            {collections.map((item, index) => (
              <article
                className="collection-card"
                key={item.id}
                onClick={() =>
                  trackEvent('view_item', {
                    item_id: item.id,
                    item_name: item.name,
                  })
                }
              >
                <div className="card-image">
                  <img src={item.image} alt={item.name} loading="lazy" />
                  <span className="card-number">0{index + 1}</span>
                </div>

                <div className="card-content">
                  <span className="card-tag">{item.tag}</span>
                  <h3>{item.name}</h3>
                  <p>{item.desc}</p>

                  <a
                    href={whatsappLink(item.name)}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => trackContactClick('whatsapp', item.id)}
                  >
                    Enquire about this <ArrowUpRight size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="custom-section" id="custom">
          <div className="custom-art">
            <img
              src="/art-custom.svg"
              alt="Decorative illustration representing a custom-made mandir arrangement"
            />
          </div>

          <div className="custom-copy">
            <div className="eyebrow">
              <span /> MADE JUST FOR YOU
            </div>

            <h2>
              Your idea.
              <br />
              <em>Our hands.</em>
            </h2>

            <p>
              Have a particular color, size or design in mind? We welcome custom
              requests for mandir decorations, photoframe cloth and devotional
              accessories.
            </p>

            <ul>
              <li>Share your idea or reference photo</li>
              <li>Discuss size, colors and details</li>
              <li>Connect with us to plan your creation</li>
            </ul>

            <a
              className="button button-light"
              href={whatsappLink('a custom-made mandir decoration')}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackContactClick('whatsapp', 'custom_order')}
            >
              Discuss a custom order <MessageCircle size={18} />
            </a>
          </div>
        </section>

        <section className="about-section section" id="about">
          <div className="about-symbol">
            <img src="/logo.png" alt="" className="brand-logo-medium" />
          </div>

          <div className="about-copy">
            <div className="eyebrow">
              <span /> A NOTE FROM OUR BOUTIQUE
            </div>

            <h2>
              Created with care.
              <br />
              <em>Shared with devotion.</em>
            </h2>

            <p>
              Sashwat Boutique, owned by Babita Goenka, celebrates the beauty of
              handmade devotional décor. We believe the little details make a
              sacred space feel personal, warm and truly yours.
            </p>

            <p className="signature">
              With warmth, <strong>Babita Goenka</strong>
            </p>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-inner">
            <div className="eyebrow eyebrow-light">
              <span /> LET'S CONNECT
            </div>

            <h2>
              Have something
              <br />
              <em>beautiful in mind?</em>
            </h2>

            <p>
              We'd love to hear about it. Reach out to ask about a product,
              share a custom idea or simply say hello.
            </p>

            <div className="contact-actions">
              <a
                className="button button-cream"
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackContactClick('whatsapp')}
              >
                Message us on WhatsApp <MessageCircle size={18} />
              </a>

              <SocialLinks />
            </div>
          </div>

          <div className="contact-flower">
            <img src="/logo.png" alt="" className="brand-logo-large" />
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">
            <img src="/logo.png" alt="" />
          </span>
          <span>
            <strong>Sashwat Boutique</strong>
            <small>HANDCRAFTED WITH DEVOTION</small>
          </span>
        </a>

        <p>Handcrafted with care by Babita Goenka.</p>

        <SocialLinks footer />

        <span className="copyright">
          © {new Date().getFullYear()} Sashwat Boutique
        </span>
      </footer>

      <a
        className="floating-whatsapp"
        href={whatsappLink()}
        target="_blank"
        rel="noreferrer"
        aria-label="Contact Sashwat Boutique on WhatsApp"
        onClick={() => trackContactClick('whatsapp')}
      >
        <MessageCircle size={22} />
        <span>Chat with us</span>
      </a>

      {analyticsId && <span className="sr-only">Analytics enabled</span>}
    </div>
  )
}

export default App