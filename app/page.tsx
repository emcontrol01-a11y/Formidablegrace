import Image from 'next/image'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Briefcase,
  Calculator,
  ClipboardList,
  Check,
  Cog,
  Crown,
  Egg,
  HeartHandshake,
  House,
  Lightbulb,
  MapPin,
  Navigation,
  Menu,
  Megaphone,
  MessageCircle,
  Package,
  Phone,
  Quote,
  ShoppingBasket,
  Shirt,
  Star,
  SprayCan,
  Sprout,
  Store,
  Truck,
  Wallet,
  Warehouse,
  X,
} from 'lucide-react'

const navLinks = [
  { href: '#about', label: 'Our story' },
  { href: '#products', label: 'What we do' },
  { href: '#merchandise', label: 'General merchandise' },
  { href: '#team', label: 'Our people' },
  { href: '#contact', label: 'Contact' },
]

const offerings = [
  {
    number: '01',
    title: 'Livestock',
    description: 'Healthy livestock for individuals, farmers and businesses.',
    image: '/livestock.jpg',
    position: 'center 58%',
    alt: 'Cattle feeding together on a green pasture',
    icon: Sprout,
  },
  {
    number: '02',
    title: 'Poultry & eggs',
    description: 'Fresh poultry products and quality eggs, supplied with care.',
    image: '/eggs-poultry.jpg',
    position: 'center 78%',
    alt: 'Fresh brown eggs on a tray in front of a layer poultry house',
    icon: Egg,
  },
  {
    number: '03',
    title: 'Poultry feed',
    description: 'Dependable feed to help your poultry thrive at every stage.',
    image: '/poultry-feed.jpg',
    position: 'center 38%',
    alt: 'Healthy white poultry birds on a farm',
    icon: Package,
  },
  {
    number: '04',
    title: 'General merchandise',
    description:
      'Everyday consumer goods and essentials for individuals, retailers and wholesale customers.',
    image: '/general-merchandise.jpg',
    position: 'center 50%',
    alt: 'A spread of groceries and household essentials',
    icon: ShoppingBasket,
    href: '#merchandise',
  },
  {
    number: '05',
    title: 'Mobile Money',
    description: 'Quick, convenient Mobile Money transfer services nearby.',
    image: '/mobile-money.jpg',
    position: 'center 6%',
    alt: 'Formidable Grace Enterprise Mobile Money Services: fast, safe, reliable',
    icon: Wallet,
  },
]

const merchandise = [
  {
    title: 'Household products',
    text: 'Practical everyday items that keep a home running smoothly.',
    icon: House,
    image: '/merch-household.jpg',
    alt: 'Household appliances including a blender, microwave, washing machine, kettle, toaster and fan',
    bg: '#fbcdb0',
  },
  {
    title: 'Foodstuffs & groceries',
    text: 'Pantry staples and daily groceries for families and shops.',
    icon: ShoppingBasket,
    image: '/merch-groceries.jpg',
    alt: 'A basket filled with packaged foodstuffs and groceries',
    bg: '#ffffff',
  },
  {
    title: 'Toiletries & cleaning products',
    text: 'Personal care and cleaning supplies for home and business.',
    icon: SprayCan,
    image: '/merch-cleaning.jpg',
    alt: 'Cleaning products including dishwash liquid, handwash, glass cleaner and toilet cleaner',
    bg: '#e2e2e3',
  },
  {
    title: 'Clothing & accessories',
    text: 'Wardrobe basics and accessories for everyday wear.',
    icon: Shirt,
    image: '/merch-clothing.jpg',
    alt: 'Clothing accessories including a hat, belt, watch, shoes, sunglasses and wallets',
    bg: '#f4e2cd',
  },
  {
    title: 'Other general consumer goods',
    text: 'Looking for something else? Ask us, and we will help you find it.',
    icon: Boxes,
    image: '/merch-other.jpg',
    alt: 'Consumer electronics including laptops, headphones, tablets, phones and accessories',
    bg: '#e8eaee',
  },
]

const showcase = [
  {
    src: '/showcase-supermarket.jpg',
    width: 735,
    height: 420,
    alt: 'Shop staff and customers browsing well-stocked shelves in a modern store',
    label: 'Retail & wholesale',
  },
  {
    src: '/showcase-baskets.jpg',
    width: 736,
    height: 1104,
    alt: 'A woman seated among handwoven baskets in a warehouse',
    label: 'Everyday essentials',
  },
  {
    src: '/showcase-team.jpg',
    width: 1000,
    height: 666,
    alt: 'Two young men looking at a laptop together',
    label: 'Friendly, helpful service',
  },
  {
    src: '/hero-market.jpg',
    width: 736,
    height: 736,
    alt: 'A smiling vendor arranging fresh tomatoes at a market stall',
    label: 'Fresh from the market',
  },
]

const buyerTypes = [
  {
    label: 'Retail',
    title: 'For individuals & households',
    text: 'Pick up the everyday essentials you need, in the quantities that suit you.',
    icon: Store,
  },
  {
    label: 'Wholesale',
    title: 'For retailers & businesses',
    text: 'Restock your shelves with dependable supply for your shop or business.',
    icon: Warehouse,
  },
]

const tickerItems = [
  'LIVESTOCK',
  'POULTRY & EGGS',
  'POULTRY FEED',
  'GENERAL MERCHANDISE',
  'MOBILE MONEY',
  'RETAIL & WHOLESALE',
  'NATIONWIDE DELIVERY',
]

const stats = [
  { value: '2023', label: 'Serving customers since' },
  { value: '5', label: 'Products & services under one roof' },
  { value: 'Retail + Wholesale', label: 'Orders welcome' },
  { value: 'Nationwide', label: 'Delivery across Ghana' },
]

// NOTE: These are SAMPLE reviews so the layout can be seen.
// Replace each entry with a real customer review (and the customer's permission) before launch.
const reviews = [
  {
    quote:
      'Ordering was simple and the goods arrived exactly as promised. The quality is consistent, and I know I can rely on them every time I restock my shop.',
    role: 'Shop owner',
    icon: Store,
  },
  {
    quote:
      'From the first call, the team was friendly and honest about what was available. Delivery was on time, and I will keep ordering for my farm.',
    role: 'Farmer',
    icon: Sprout,
  },
  {
    quote:
      'Fresh products, fair prices and real care for the customer. It feels good to buy from a business that treats you like a neighbour.',
    role: 'Household customer',
    icon: House,
  },
]

const promises = [
  'Quality products you can count on',
  'Friendly, reliable customer service',
  'Convenient retail and wholesale orders',
  'Delivery available nationwide',
  'A genuine commitment to your satisfaction',
]

const steps = [
  {
    number: '01',
    title: 'Reach out',
    text: 'Tell us what you are looking for, whether it is for your home, your shop or your farm.',
    icon: Phone,
  },
  {
    number: '02',
    title: 'Confirm your order',
    text: 'We talk you through what is available so you can order with confidence.',
    icon: Check,
  },
  {
    number: '03',
    title: 'Receive your goods',
    text: 'We deliver nationwide, so quality products reach you wherever you are in Ghana.',
    icon: Truck,
  },
]

const ceo = {
  name: 'Mohammed Derrick Yimbil',
  title: 'CEO / Managing Director',
  text: 'Provides overall leadership, makes major business decisions and oversees the growth and development of the enterprise.',
  photo: '/team-mohammed-derrick-yimbil.jpg',
  icon: Crown,
}

const gm = {
  name: 'Fouzia Ayinpoka Avole',
  title: 'General Manager',
  text: 'Supervises the daily activities of the business and ensures that all departments operate effectively.',
  photo: '/team-fouzia-ayinpoka-avole.jpg',
  icon: Briefcase,
}

const departments = [
  {
    name: 'Ibrahim Amadu Ayamga',
    title: 'Operations Manager',
    text: 'Oversees daily business operations, including stock management, procurement, storage, distribution and delivery of products.',
    photo: '/team-ibrahim-amadu-ayamga.jpg',
    icon: Cog,
  },
  {
    name: 'Eric Quarshie',
    title: 'Finance and Accounts Officer',
    text: 'Manages financial records, prepares budgets, records income and expenditure, and monitors business transactions.',
    photo: '/team-eric-quarshie.jpg',
    icon: Calculator,
  },
  {
    name: 'Paul Aboah',
    title: 'Sales and Marketing Officer',
    text: 'Handles sales, product promotion, marketing and customer relations.',
    photo: '/team-paul-aboah.jpg',
    icon: Megaphone,
  },
  {
    name: 'Joseph Atampugre Nbitor',
    title: 'Business Development Officer',
    text: 'Responsible for identifying new business opportunities, developing expansion strategies, establishing business partnerships and exploring ways to increase sales and profitability.',
    photo: '/team-joseph-atampugre-nbitor.jpg',
    icon: Lightbulb,
  },
]

const admin = {
  name: 'Ilham Seidu Abugre',
  title: 'Administrative Officer',
  text: 'Handles office administration, staff records, correspondence, documentation and general office activities.',
  photo: '/team-ilham-seidu-abugre.jpg',
  icon: ClipboardList,
}

function Portrait({ name, photo }: { name: string; photo: string }) {
  return (
    <div className="portrait">
      <Image
        src={photo}
        alt={`Portrait of ${name}`}
        fill
        sizes="(max-width: 700px) 70vw, 320px"
      />
    </div>
  )
}

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a
      className={`brand${footer ? ' footer-brand' : ''}`}
      href="#home"
      aria-label="Formidable Grace Enterprise home"
    >
      <Image
        className="brand-logo"
        src="/logo.png"
        alt="Formidable Grace Enterprise logo: Excellence Powered by Grace"
        width={1000}
        height={286}
        priority={!footer}
      />
    </a>
  )
}

export default function Home() {
  return (
    <main>
      <div className="announcement">
        <span className="announcement-dot" /> Proudly Ghanaian-owned · Retail &amp; wholesale · Nationwide
        delivery
      </div>

      <header className="site-header">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href="#contact">
          Let&apos;s talk <ArrowUpRight size={16} />
        </a>
        <details className="mobile-menu">
          <summary aria-label="Open menu">
            <Menu className="icon-open" size={22} />
            <X className="icon-close" size={22} />
          </summary>
          <nav className="mobile-panel" aria-label="Mobile navigation">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label} <ArrowUpRight size={16} />
              </a>
            ))}
          </nav>
        </details>
      </header>

      <section className="hero" id="home">
        <div className="hero-backdrop" aria-hidden="true">
          <Image src="/hero-market.jpg" alt="" fill priority sizes="100vw" />
        </div>
        <div className="hero-orb hero-orb-a" aria-hidden="true" />
        <div className="hero-orb hero-orb-b" aria-hidden="true" />
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="eyebrow light">
            <span /> ROOTED IN GHANA. READY TO SERVE.
          </div>
          <h1>
            Good business.
            <br />
            <em>Grace in every</em>
            <br />
            deal.
          </h1>
          <p>
            Quality products and dependable service for the people, farms and businesses that keep our
            communities growing.
          </p>
          <div className="hero-actions">
            <a className="button button-gold" href="#products">
              Explore what we do <ArrowRight size={17} />
            </a>
            <a className="text-link light-link" href="#merchandise">
              Shop general merchandise <ArrowDownRight size={17} />
            </a>
          </div>
          <div className="hero-chip">
            <Truck size={16} /> Nationwide delivery · Call or WhatsApp 0533580071
          </div>
        </div>
        <div className="hero-media">
          <div className="hero-frame">
            <Image
              src="/hero-market.jpg"
              alt="A smiling vendor arranging fresh tomatoes and vegetables at a market stall"
              width={736}
              height={736}
              priority
              sizes="(max-width: 1100px) 86vw, 460px"
            />
          </div>
          <span className="hero-float hero-float-a">
            <Sprout size={15} /> Fresh produce
          </span>
          <span className="hero-float hero-float-b">
            <Egg size={15} /> Eggs &amp; poultry
          </span>
          <span className="hero-float hero-float-c">
            <Truck size={15} /> Nationwide delivery
          </span>
        </div>
        <div className="hero-note">
          <span className="hero-note-line" /> Excellence powered by grace
        </div>
        <div className="hero-index">
          01 <span /> 05
        </div>
      </section>


      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((n) => (
            <span key={n}>
              {tickerItems.map((t) => (
                <span key={t}>
                  {t} <i>✦</i>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <section className="stats" aria-label="At a glance">
        <div className="section-wrap stats-grid">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="intro section-wrap" id="about">
        <div className="intro-label">
          <span className="eyebrow">
            <span /> A LITTLE ABOUT US
          </span>
          <span className="intro-since">
            EST. 2023 <span>·</span> ACCRA, GHANA
          </span>
        </div>
        <div className="intro-copy">
          <h2>
            Local roots.
            <br />
            <em>A higher standard.</em>
          </h2>
          <div className="intro-description">
            <p>
              Formidable Grace Enterprise is a Ghanaian-owned business built around a simple promise: good
              products, honest service, and a better experience every time.
            </p>
            <p>
              From farm essentials to everyday goods and convenient Mobile Money, we bring the things our
              neighbours need together in one reliable place.
            </p>
            <a href="#contact" className="text-link">
              Meet your local partner <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <div className="intro-values">
          <div>
            <span className="value-number">01</span>
            <strong>Our mission</strong>
            <p>
              Provide quality products and reliable services while building lasting relationships with our
              customers.
            </p>
          </div>
          <div>
            <span className="value-number">02</span>
            <strong>Our vision</strong>
            <p>
              Become a trusted and recognised business through excellence, integrity and customer
              satisfaction.
            </p>
          </div>
        </div>
      </section>

      <section className="showcase" aria-label="Photo showcase">
        <div className="showcase-glow showcase-glow-a" aria-hidden="true" />
        <div className="showcase-glow showcase-glow-b" aria-hidden="true" />
        <div className="section-wrap showcase-head">
          <span className="eyebrow">
            <span /> SERVING GHANA EVERY DAY
          </span>
          <h2>
            Real people.
            <br />
            <em>Real good deals.</em>
          </h2>
        </div>
        <div className="showcase-viewport">
          <div className="showcase-track">
            {[0, 1].map((n) => (
              <div className="showcase-group" key={n} aria-hidden={n === 1 ? 'true' : undefined}>
                {showcase.map((item) => (
                  <figure className="show-card" key={`${n}-${item.src}`}>
                    <Image
                      src={item.src}
                      alt={n === 1 ? '' : item.alt}
                      width={item.width}
                      height={item.height}
                      style={{ aspectRatio: `${item.width} / ${item.height}` }}
                      sizes="(max-width: 700px) 70vw, 420px"
                    />
                    <figcaption>{item.label}</figcaption>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="kente" aria-hidden="true" />

      <section className="offerings" id="products">
        <div className="section-wrap">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <span /> WHAT WE BRING TO THE TABLE
              </span>
              <h2>
                One partner.
                <br />
                <em>Many ways to help.</em>
              </h2>
            </div>
            <p>
              Whether you&apos;re shopping for home, stocking your shelves or caring for your farm,
              we&apos;re here to make it easier.
            </p>
          </div>
          <div className="offer-grid">
            {offerings.map((item) => {
              const Icon = item.icon
              return (
                <article className="offer-card" key={item.number}>
                  <div className="offer-image">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 700px) 100vw, 33vw"
                      style={{ objectPosition: item.position }}
                    />
                    <span className="offer-number">{item.number}</span>
                    <span className="offer-icon">
                      <Icon size={19} strokeWidth={1.7} />
                    </span>
                  </div>
                  <div className="offer-content">
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                    <a href={item.href ?? '#contact'} aria-label={`Learn more about ${item.title}`}>
                      <ArrowUpRight size={18} />
                    </a>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="merch" id="merchandise">
        <div className="section-wrap">
          <div className="merch-top">
            <div className="merch-visual">
              <Image
                src="/general-merchandise.jpg"
                alt="A spread of groceries, cooking oil, toiletries and household essentials"
                fill
                sizes="(max-width: 900px) 100vw, 46vw"
                style={{ objectPosition: 'center 50%' }}
              />
              <div className="merch-tag">
                <ShoppingBasket size={18} />
                <span>
                  RETAIL
                  <br />
                  &amp; WHOLESALE
                </span>
              </div>
            </div>
            <div className="merch-copy">
              <span className="eyebrow light">
                <span /> GENERAL MERCHANDISE
              </span>
              <h2>
                General merchandise
                <br />
                <em>&amp; retail trading.</em>
              </h2>
              <p className="merch-lead">
                A wide range of consumer goods and everyday essentials, available for retail and wholesale
                purchases.
              </p>
              <p className="merch-body">
                We offer a variety of everyday consumer goods and essential products to individuals,
                retailers and wholesale customers, so the things you rely on every day are never far away.
              </p>
              <div className="buyer-grid">
                {buyerTypes.map((b) => {
                  const Icon = b.icon
                  return (
                    <div className="buyer" key={b.label}>
                      <span className="buyer-icon">
                        <Icon size={20} strokeWidth={1.7} />
                      </span>
                      <div>
                        <small>{b.label}</small>
                        <strong>{b.title}</strong>
                        <p>{b.text}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="merch-examples">
            <div className="merch-examples-head">
              <span className="eyebrow light">
                <span /> EXAMPLES OF PRODUCTS
              </span>
              <h3>
                Everyday essentials,
                <em> all in one place.</em>
              </h3>
            </div>
            <div className="merch-grid">
              {merchandise.map((m, i) => {
                const Icon = m.icon
                return (
                  <article className="merch-card" key={m.title}>
                    <div className="merch-card-media" style={{ backgroundColor: m.bg }}>
                      <Image src={m.image} alt={m.alt} fill sizes="(max-width: 600px) 45vw, (max-width: 1100px) 30vw, 230px" />
                      <span className="merch-card-no">0{i + 1}</span>
                    </div>
                    <span className="merch-card-icon">
                      <Icon size={22} strokeWidth={1.6} />
                    </span>
                    <h4>{m.title}</h4>
                    <p>{m.text}</p>
                  </article>
                )
              })}
            </div>
            <div className="merch-cta">
              <p>Looking to stock your shop or restock your home? We deliver nationwide. Tell us what you need.</p>
              <a className="button button-gold" href="#contact">
                Enquire about merchandise <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="why section-wrap">
        <div className="why-visual">
          <Image
            src="/formidable-eggs.jpg"
            alt="A hand picking a fresh egg from stacked trays of eggs at a market"
            fill
            sizes="(max-width: 760px) 100vw, 50vw"
          />
          <div className="why-stamp">
            <HeartHandshake size={21} />
            <span>
              GOOD PEOPLE.
              <br />
              GOOD BUSINESS.
            </span>
          </div>
        </div>
        <div className="why-copy">
          <span className="eyebrow">
            <span /> THE FORMIDABLE DIFFERENCE
          </span>
          <h2>
            We believe every
            <br />
            deal should feel
            <br />
            <em>like a good one.</em>
          </h2>
          <p className="why-lead">
            The best business is built on trust. We bring that belief to every customer, every order and
            every conversation.
          </p>
          <ul>
            {promises.map((promise) => (
              <li key={promise}>
                <span>
                  <Check size={14} />
                </span>
                {promise}
              </li>
            ))}
          </ul>
          <a href="#contact" className="text-link">
            A good deal starts here <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <section className="process">
        <div className="section-wrap">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <span /> HOW IT WORKS
              </span>
              <h2>
                Simple from
                <br />
                <em>start to finish.</em>
              </h2>
            </div>
            <p>Ordering from us is meant to be easy, friendly and stress-free.</p>
          </div>
          <div className="steps">
            {steps.map((s) => {
              const Icon = s.icon
              return (
                <div className="step" key={s.number}>
                  <div className="step-top">
                    <span className="step-number">{s.number}</span>
                    <span className="step-icon">
                      <Icon size={18} strokeWidth={1.8} />
                    </span>
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="reviews" id="reviews">
        <div className="reviews-glow reviews-glow-a" aria-hidden="true" />
        <div className="reviews-glow reviews-glow-b" aria-hidden="true" />
        <div className="section-wrap">
          <div className="reviews-head">
            <span className="eyebrow light">
              <span /> WHAT OUR CUSTOMERS SAY
            </span>
            <h2>
              Trusted by people
              <br />
              <em>who keep coming back.</em>
            </h2>
          </div>
          <div className="reviews-grid">
            {reviews.map((r, i) => {
              const Icon = r.icon
              return (
                <figure className="review-card" key={r.role}>
                  <Quote className="review-mark" size={38} aria-hidden="true" />
                  <div className="review-stars" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((n) => (
                      <Star key={n} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <blockquote>{r.quote}</blockquote>
                  <figcaption>
                    <span className="review-avatar">
                      <Icon size={20} />
                    </span>
                    <span>
                      <strong>{r.role}</strong>
                      <small>Customer review 0{i + 1}</small>
                    </span>
                  </figcaption>
                </figure>
              )
            })}
          </div>
          <div className="reviews-cta">
            <p>Had a good experience with us? We would love to hear it.</p>
            <a
              className="button button-gold"
              href="https://wa.me/233533580071?text=Hello%20Formidable%20Grace%20Enterprise%2C%20I%20would%20like%20to%20share%20my%20experience."
              target="_blank"
              rel="noopener noreferrer"
            >
              Share your experience <MessageCircle size={17} />
            </a>
          </div>
        </div>
      </section>

      <section className="leaders" id="team">
        <div className="section-wrap">
          <div className="leaders-head">
            <span className="eyebrow">
              <span /> THE PEOPLE BEHIND THE PROMISE
            </span>
            <h2>
              Led by people
              <br />
              <em>who care.</em>
            </h2>
            <p>
              From the vision at the top to the daily work that keeps every order moving, meet the
              team behind Formidable Grace Enterprise.
            </p>
          </div>

          <div className="org">
            <article className="leader leader-ceo">
              <Portrait name={ceo.name} photo={ceo.photo} />
              <div className="leader-body">
                <span className="leader-rank">
                  <ceo.icon size={15} /> 01 · EXECUTIVE LEADERSHIP
                </span>
                <h3>{ceo.name}</h3>
                <strong>{ceo.title}</strong>
                <p>{ceo.text}</p>
              </div>
            </article>

            <div className="org-stem">
              <span>Management</span>
            </div>

            <article className="leader leader-gm">
              <Portrait name={gm.name} photo={gm.photo} />
              <div className="leader-body">
                <span className="leader-rank">
                  <gm.icon size={15} /> 02 · MANAGEMENT
                </span>
                <h3>{gm.name}</h3>
                <strong>{gm.title}</strong>
                <p>{gm.text}</p>
              </div>
            </article>

            <div className="org-stem">
              <span>Departments</span>
            </div>

            <div className="org-row">
              {departments.map((d, i) => {
                const Icon = d.icon
                return (
                  <article className="leader leader-dept" key={d.name}>
                    <Portrait name={d.name} photo={d.photo} />
                    <div className="leader-body">
                      <span className="leader-rank">
                        <Icon size={15} /> 0{i + 3}
                      </span>
                      <h3>{d.name}</h3>
                      <strong>{d.title}</strong>
                      <p>{d.text}</p>
                    </div>
                  </article>
                )
              })}
            </div>

            <div className="org-row org-row-extra">
              <article className="leader leader-dept">
                <Portrait name={admin.name} photo={admin.photo} />
                <div className="leader-body">
                  <span className="leader-rank">
                    <admin.icon size={15} /> 07
                  </span>
                  <h3>{admin.name}</h3>
                  <strong>{admin.title}</strong>
                  <p>{admin.text}</p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-top section-wrap">
          <div>
            <span className="eyebrow light">
              <span /> HERE WHEN YOU NEED US
            </span>
            <h2>
              Let&apos;s make your
              <br />
              <em>next deal a good one.</em>
            </h2>
          </div>
          <div className="contact-action">
            <p>
              Orders, wholesale enquiries or just want to say hello? Call or WhatsApp us. We deliver
              nationwide.
            </p>
            <div className="contact-buttons">
              <a className="button button-gold" href="tel:+233533580071">
                Call 0533580071 <Phone size={17} />
              </a>
              <a
                className="button button-outline"
                href="https://wa.me/233533580071?text=Hello%20Formidable%20Grace%20Enterprise%2C%20I%20would%20like%20to%20make%20an%20enquiry."
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp us <MessageCircle size={17} />
              </a>
            </div>
          </div>
        </div>
        <div className="section-wrap">
          <div className="contact-map" id="find-us">
            <div className="map-info">
              <span className="map-pin-badge">
                <MapPin size={22} />
              </span>
              <span className="map-eyebrow">VISIT US</span>
              <h3>Abeka Lapaz, Accra</h3>
              <p>
                Find us in Abeka Lapaz. Open the map for directions, or call ahead and we will guide you to
                our location.
              </p>
              <div className="map-buttons">
                <a
                  className="button button-gold"
                  href="https://www.google.com/maps/dir/?api=1&destination=Abeka+Lapaz+Accra+Ghana"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get directions <Navigation size={17} />
                </a>
                <a
                  className="button button-outline"
                  href="https://www.google.com/maps/search/?api=1&query=Abeka+Lapaz+Accra+Ghana"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open in Maps <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
            <div className="map-frame">
              <iframe
                title="Formidable Grace Enterprise location: Abeka Lapaz, Accra, Ghana"
                src="https://www.google.com/maps?q=Abeka+Lapaz,+Accra,+Ghana&z=15&output=embed"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
        <div className="contact-details section-wrap" id="contact-details">
          <div className="contact-detail">
            <MapPin size={18} />
            <div>
              <span>FIND US</span>
              <strong>Abeka Lapaz, Accra, Ghana</strong>
            </div>
          </div>
          <div className="contact-detail">
            <Phone size={18} />
            <div>
              <span>CALL OR WHATSAPP · NATIONWIDE DELIVERY</span>
              <strong>
                <a href="tel:+233533580071">0533580071</a>
              </strong>
            </div>
          </div>
          <div className="contact-motto">
            Excellence
            <br />
            <em>powered by grace.</em>
          </div>
        </div>
      </section>

      <a
        className="wa-float"
        href="https://wa.me/233533580071?text=Hello%20Formidable%20Grace%20Enterprise%2C%20I%20would%20like%20to%20make%20an%20enquiry."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        <MessageCircle size={22} /> <span>WhatsApp us</span>
      </a>

      <footer className="footer section-wrap">
        <Brand footer />
        <span className="footer-copy">
          © {new Date().getFullYear()} Formidable Grace Enterprise. Made with care in Ghana.
        </span>
        <a className="back-top" href="#home">
          BACK TO TOP <ArrowUpRight size={14} />
        </a>
      </footer>
    </main>
  )
}
