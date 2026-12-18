
import { useEffect, useState } from 'react'
import {
  ArrowUpRight, Menu, X, Heart, MessageCircle, Instagram, Facebook,
  Sparkles, Phone, MapPin, Users, Tag, ChevronRight, ChevronLeft,
} from 'lucide-react'

import { boutique, analyticsId } from './config'
import { trackContactClick, trackEvent } from './analytics'
import { catalog, gallery } from './data/catalog'

const [primary] = boutique.contacts

const firstName = (name) => name.split(' ')[0]

function whatsappLink(what = '', person = primary) {
  const text = what
    ? `Hello ${boutique.name}, I would like to enquire about ${what}. Please share details and customisation options.`
    : `Hello ${boutique.name}, I would like to know more about your customised products.`

  return `https://wa.me/${person.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`
}

// Supports any number of images per design.
// Also supports existing catalog entries containing only src.
function getItemImages(item) {
  if (Array.isArray(item.images) && item.images.length > 0) {
    return item.images
      .map((image) => typeof image === 'string' ? image : image?.src)
      .filter(Boolean)
  }

  return item.src ? [item.src] : []
}

// Logo
function Mark() {
  return boutique.logoImage
    ? <img src={boutique.logoImage} alt="" />
    : <span className="monogram">{boutique.monogram}</span>
}

// Social links
function SocialLinks({ footer = false }) {
  return (
    <div className={`social-links ${footer ? 'social-links-footer' : ''}`}>
      <a
        href={boutique.instagramUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${boutique.shortName} Instagram`}
        onClick={() => trackContactClick('instagram')}
      >
        <Instagram size={18} />
        <span>Instagram</span>
      </a>

      <a
        href={boutique.facebookUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${boutique.shortName} Facebook`}
        onClick={() => trackContactClick('facebook')}
      >
        <Facebook size={18} />
        <span>Facebook</span>
      </a>
    </div>
  )
}

// =====================================================
// CATEGORY CARD
// =====================================================

function CategoryCard({ cat, onPick }) {
  const [broken, setBroken] = useState(false)

  const cover = cat.items
    .map((item) => getItemImages(item)[0])
    .find(Boolean)

  return (
    <button
      className="cat-card"
      onClick={onPick}
      aria-label={`View ${cat.name} designs`}
    >
      <span className="cat-cover">
        {cover && !broken ? (
          <img
            src={cover}
            alt={cat.name}
            loading="lazy"
            onError={() => setBroken(true)}
          />
        ) : (
          <span className="monogram">{boutique.monogram}</span>
        )}
      </span>

      <span className="cat-text">
        <strong>{cat.name}</strong>

        <small>
          {cat.items.length} {cat.items.length === 1 ? 'design' : 'designs'}
        </small>
      </span>

      <span className="category-view">
        View designs <ArrowUpRight size={17} />
      </span>
    </button>
  )
}

// =====================================================
// INDIVIDUAL DESIGN CARD INSIDE POPUP
// =====================================================

function DesignSample({ item, lineName }) {
  const images = getItemImages(item)

  const [activeImage, setActiveImage] = useState(0)
  const [brokenImages, setBrokenImages] = useState([])

  const availableImages = images.filter(
    (_, index) => !brokenImages.includes(index)
  )

  const currentImage = images[activeImage]
  const hasImages = availableImages.length > 0

  const changeImage = (index) => {
    setActiveImage(index)
  }

  return (
    <article className="design-sample">

      {/* Main image */}
      <div className="sample-main-image">
        {hasImages ? (
          <img
            src={currentImage}
            alt={item.title}
            loading="lazy"
            onError={() => {
              setBrokenImages((previous) => [...previous, activeImage])

              const next = images.findIndex(
                (_, index) =>
                  index > activeImage && !brokenImages.includes(index)
              )

              setActiveImage(next >= 0 ? next : 0)
            }}
          />
        ) : (
          <span className="monogram">{boutique.monogram}</span>
        )}
      </div>

      {/* Multiple image thumbnails */}
      {images.length > 1 && (
        <div className="sample-thumbnails">
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              className={
                activeImage === index ? 'thumbnail-active' : ''
              }
              onClick={() => changeImage(index)}
              aria-label={`View image ${index + 1} of ${item.title}`}
              aria-pressed={activeImage === index}
            >
              <img
                src={image}
                alt={`${item.title} view ${index + 1}`}
                loading="lazy"
                onError={() => {
                  setBrokenImages((previous) =>
                    previous.includes(index)
                      ? previous
                      : [...previous, index]
                  )
                }}
              />
            </button>
          ))}
        </div>
      )}

      {/* Design information */}
      <div className="sample-content">
        <h3>{item.title}</h3>

        {item.description && (
          <p>{item.description}</p>
        )}

        <span className="sample-image-count">
          {images.length} {images.length === 1 ? 'photo' : 'photos'}
        </span>

        <a
          href={whatsappLink(`${item.title} (${lineName})`)}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackContactClick('whatsapp', item.category)}
        >
          Enquire about this design
          <ArrowUpRight size={16} />
        </a>
      </div>
    </article>
  )
}

// =====================================================
// CATEGORY POPUP
// =====================================================

function CategoryModal({ cat, lineName, onClose }) {
  useEffect(() => {
    if (!cat) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [cat, onClose])

  if (!cat) return null

  return (
    <div
      className="category-modal-overlay"
      onClick={onClose}
    >
      <div
        className="category-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="category-modal-title"
        onClick={(event) => event.stopPropagation()}
      >

        {/* Close button */}
        <button
          className="category-modal-close"
          type="button"
          onClick={onClose}
          aria-label="Close category"
        >
          <X size={22} />
        </button>

        {/* Category heading */}
        <div className="category-modal-heading">
          <span>{lineName}</span>

          <h2 id="category-modal-title">
            {cat.name}
          </h2>

          <p>{cat.description}</p>

          <small>
            Explore our handcrafted designs and choose your favourite.
          </small>
        </div>

        {/* All designs */}
        {cat.items.length > 0 ? (
          <div className="sample-grid">
            {cat.items.map((item, index) => (
              <DesignSample
                key={`${item.id || item.title}-${index}`}
                item={item}
                lineName={lineName}
              />
            ))}
          </div>
        ) : (
          <p className="empty-note">
            New designs are being added. Message us to see what we have made recently.
          </p>
        )}

        {/* Popup footer */}
        <div className="category-modal-footer">
          <span>
            Custom sizes, colours and designs available.
          </span>

          <a
            href={whatsappLink(`${cat.name} (${lineName})`)}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackContactClick('whatsapp', cat.id)}
          >
            <MessageCircle size={17} />
            Enquire about this collection
          </a>
        </div>

      </div>
    </div>
  )
}

// =====================================================
// COLLECTIONS SECTION
// =====================================================

function Collections() {
  const [lineId, setLineId] = useState(catalog[0]?.id)

  const [selectedCategory, setSelectedCategory] = useState(null)

  const line = catalog.find((l) => l.id === lineId)

  const pickLine = (id) => {
    setLineId(id)
    setSelectedCategory(null)
  }

  const pickCategory = (category) => {
    setSelectedCategory(category)

    trackEvent('select_category', {
      item_id: category.id,
      item_name: category.name,
    })
  }

  const closeCategory = () => {
    setSelectedCategory(null)
  }

  if (!line) return null

  return (
    <section
      className="section collections-section"
      id="collections"
    >

      <div className="section-heading">
        <div>
          <div className="eyebrow">
            <span /> OUR COLLECTIONS
          </div>

          <h2>
            Two collections.
            <br />
            <em>Every piece made to order.</em>
          </h2>
        </div>

        <p>
          Pick a collection, open a category and browse our work.
          Like something? Message us and we will make it in your
          size and colours.
        </p>
      </div>

      {/* Collection tabs */}
      <div className="line-tabs" role="tablist">

        {catalog.map((l) => (
          <button
            key={l.id}
            role="tab"
            aria-selected={l.id === lineId}
            className={
              l.id === lineId
                ? 'line-tab line-active'
                : 'line-tab'
            }
            onClick={() => pickLine(l.id)}
          >
            <strong>{l.name}</strong>
            <small>{l.blurb}</small>
          </button>
        ))}

      </div>

      {/* Vertical category list */}
      <div className="cat-grid">

        {line.categories.map((category) => (
          <CategoryCard
            key={category.id}
            cat={category}
            onPick={() => pickCategory(category)}
          />
        ))}

      </div>

      {/* Category popup */}
      {selectedCategory && (
        <CategoryModal
          cat={selectedCategory}
          lineName={line.name}
          onClose={closeCategory}
        />
      )}

    </section>
  )
}

// =====================================================
// JOURNEY GALLERY
// =====================================================

function WorkPhoto({ g }) {
  const [broken, setBroken] = useState(false)

  if (broken) return null

  return (
    <figure>
      <img
        src={g.src}
        alt={g.caption || 'Our work'}
        loading="lazy"
        onError={() => setBroken(true)}
      />

      {g.caption && (
        <figcaption>{g.caption}</figcaption>
      )}
    </figure>
  )
}

// =====================================================
// MAIN APPLICATION
// =====================================================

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

    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
    })
  }

  return (
    <div className="site-shell">

      {/* Announcement */}
      <div className="announcement">
        Customised goods, made to order
        <span>✦</span>
        Products from as low as {boutique.startingPrice}
      </div>

      {/* Header */}
      <header className="header">

        <a
          className="brand"
          href="#home"
          aria-label={`${boutique.name} home`}
        >
          <span className="brand-mark">
            <Mark />
          </span>

          <span>
            <strong>Sashwat &amp; Bhagwati</strong>
            <small>COLLECTION</small>
          </span>
        </a>

        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <button onClick={() => goTo('collections')}>
            Collections
          </button>

          <button onClick={() => goTo('custom')}>
            Custom orders
          </button>

          <button onClick={() => goTo('journey')}>
            Our journey
          </button>

          <button onClick={() => goTo('contact')}>
            Contact
          </button>
        </nav>

        <div className="header-contacts">
          {boutique.contacts.map((p) => (
            <a
              key={p.phone}
              href={`tel:${p.phone.replace(/\s/g, '')}`}
              aria-label={`Call ${p.name}`}
              onClick={() => trackContactClick('call', firstName(p.name))}
            >
              <Phone size={15} />
              <span>{firstName(p.name)}</span>
            </a>
          ))}
        </div>

        <button
          className="menu-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

      </header>

      <main>

        {/* Hero */}
        <section className="hero" id="home">

          <div className="hero-copy">
            <div className="eyebrow">
              <span /> CUSTOMISED · HANDMADE · YOURS
            </div>

            <h1>
              Made for you,
              <br />
              <em>by hand.</em>
            </h1>

            <p className="hero-text">
              {boutique.name} makes customised devotional and
              boutique goods around your size, colours and occasion.
              Products start from as low as {boutique.startingPrice}.
            </p>

            <div className="hero-actions">
              <button
                className="button button-primary"
                onClick={() => goTo('collections')}
              >
                Browse our collections
                <ArrowUpRight size={18} />
              </button>

              <a
                className="text-link"
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackContactClick('whatsapp')}
              >
                Ask about a custom order
                <span>↗</span>
              </a>
            </div>

            <div className="hero-note">
              <span className="note-icon">
                <Heart size={16} />
              </span>

              <span>
                Made with care, for the moments that matter.
              </span>
            </div>
          </div>

          <div className="hero-art">
            <div className="hero-image-frame">
              <img
                src="/art-hero.svg"
                alt="Illustration of handcrafted decorations in warm festive colours"
              />
            </div>

            <div className="hero-stamp">
              <span className="monogram">{boutique.monogram}</span>
              <span>Made<br />with love</span>
            </div>

            <div className="hero-caption">
              A beautiful welcome
              <br />
              for your sacred space
            </div>
          </div>

        </section>

        {/* Trust strip */}
        <section className="trust-strip" aria-label="Highlights">
          <div>
            <Sparkles size={19} />
            <span>Custom-made to order</span>
          </div>

          <div>
            <Tag size={19} />
            <span>From as low as {boutique.startingPrice}</span>
          </div>

          <div>
            <MapPin size={19} />
            <span>{boutique.cities.join(' & ')}</span>
          </div>
        </section>

        {/* Collections */}
        <Collections />

        {/* Custom orders */}
        <section className="custom-section" id="custom">

          <div className="custom-art">
            <img
              src="/art-custom.svg"
              alt="Illustration of a custom-made decoration"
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
              We are not a ready-made shop. Most of what we make
              is customised: a colour that matches your room, a size
              that fits your frame, a design from your reference photo.
            </p>

            <ul>
              <li>Share your idea or reference photo</li>
              <li>Discuss size, colours and details</li>
              <li>We make it and send it to you</li>
            </ul>

            <a
              className="button button-light"
              href={whatsappLink('a custom-made order')}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackContactClick('whatsapp', 'custom_order')}
            >
              Discuss a custom order
              <MessageCircle size={18} />
            </a>
          </div>

        </section>

        {/* Journey */}
        <section className="section journey-section" id="journey">

          <div className="journey-top">

            <div className="journey-copy">
              <div className="eyebrow">
                <span /> OUR JOURNEY
              </div>

              <h2>
                One person, two cities,
                <br />
                <em>a team of {boutique.teamSize}.</em>
              </h2>

              <p>
                It began with {boutique.owner} in Patna, making
                devotional pieces by hand for people who wanted
                something personal. Word spread, orders grew,
                and today the work is shared by a team across
                {` ${boutique.cities.join(' and ')}.`}
              </p>

              <ol className="timeline">
                <li>
                  <strong>Patna</strong>
                  <span>
                    {boutique.owner} starts the boutique on her own.
                  </span>
                </li>

                <li>
                  <strong>Katihar</strong>
                  <span>
                    A second workshop opens in Katihar.
                  </span>
                </li>

                <li>
                  <strong>Today</strong>
                  <span>
                    A team of {boutique.teamSize} making customised goods to order.
                  </span>
                </li>
              </ol>
            </div>

            <div className="stats">
              <div>
                <Users size={22} />
                <strong>{boutique.teamSize}</strong>
                <span>team members</span>
              </div>

              <div>
                <MapPin size={22} />
                <strong>{boutique.cities.length}</strong>
                <span>cities: {boutique.cities.join(' & ')}</span>
              </div>

              <div>
                <Tag size={22} />
                <strong>{boutique.startingPrice}</strong>
                <span>starting from</span>
              </div>
            </div>

          </div>

          {gallery.length > 0 ? (
            <div className="work-grid">
              {gallery.map((g, i) => (
                <WorkPhoto key={`${g.image}-${i}`} g={g} />
              ))}
            </div>
          ) : (
            import.meta.env.DEV && (
              <p className="work-hint">
                Dev hint: add workspace and work photos to
                <code>public/work/</code> and list them in
                <code> src/data/gallery.csv</code>.
                This note is hidden on the live site.
              </p>
            )
          )}

        </section>

        {/* Contact */}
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
              Call or message either of us to ask about a design,
              share a custom idea or simply say hello.
            </p>

            <div className="people">
              {boutique.contacts.map((p) => (
                <div className="person-card" key={p.phone}>
                  <strong>{p.name}</strong>

                  <small>
                    {p.role} · {p.phone}
                  </small>

                  <div>
                    <a
                      className="button button-cream"
                      href={`tel:${p.phone.replace(/\s/g, '')}`}
                      onClick={() => trackContactClick('call', firstName(p.name))}
                    >
                      <Phone size={16} />
                      Call
                    </a>

                    <a
                      className="button button-cream"
                      href={whatsappLink('', p)}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => trackContactClick('whatsapp', firstName(p.name))}
                    >
                      <MessageCircle size={16} />
                      WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <SocialLinks />
          </div>

        </section>

      </main>

      {/* Footer */}
      <footer className="footer">

        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">
            <Mark />
          </span>

          <span>
            <strong>{boutique.name}</strong>
            <small>{boutique.shortName.toUpperCase()}</small>
          </span>
        </a>

        <p>
          Handcrafted with care by {boutique.owner} and team.
        </p>

        <SocialLinks footer />

        <span className="copyright">
          © {new Date().getFullYear()} {boutique.name}
        </span>

      </footer>

      {/* Floating WhatsApp */}
      <a
        className="floating-whatsapp"
        href={whatsappLink()}
        target="_blank"
        rel="noreferrer"
        aria-label={`Contact ${boutique.shortName} on WhatsApp`}
        onClick={() => trackContactClick('whatsapp')}
      >
        <MessageCircle size={22} />
        <span>Chat with us</span>
      </a>

      {analyticsId && (
        <span className="sr-only">Analytics enabled</span>
      )}

    </div>
  )
}

export default App
