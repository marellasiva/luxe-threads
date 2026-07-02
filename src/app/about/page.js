import Image from 'next/image';
import Link from 'next/link';
import { Leaf, Gem, Scissors } from 'lucide-react';

export const metadata = { title: 'About Us' };

export default function AboutPage() {
  const values = [
    { icon: Gem, title: 'Quality Materials', desc: 'We source only the finest fabrics — from Italian wool and Japanese denim to organic cotton and Grade A cashmere. Every material is chosen for its feel, durability, and beauty.' },
    { icon: Leaf, title: 'Sustainable Fashion', desc: 'We are committed to reducing our environmental footprint. Our packaging is 100% recyclable, and we partner with ethical manufacturers who share our values.' },
    { icon: Scissors, title: 'Expert Craftsmanship', desc: 'Every garment is designed in-house and crafted by skilled artisans. We obsess over the details — from stitching to finishing — so you don\'t have to.' },
  ];

  return (
    <div className="page-enter" id="about-page">
      {/* Hero */}
      <section style={{ position: 'relative', height: '50vh', minHeight: 350, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Image
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80"
          alt="LUXE THREADS store"
          fill
          priority
          style={{ objectFit: 'cover' }}
          sizes="100vw"
        />
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)' }} />
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', color: '#fff' }}>
          <p className="subheading" style={{ color: 'var(--color-gold)', marginBottom: 'var(--space-3)' }}>About Us</p>
          <h1 className="heading-1">Our Story</h1>
        </div>
      </section>

      {/* Brand Story */}
      <section className="section" style={{ textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '720px' }}>
          <div style={{ width: 40, height: 2, backgroundColor: 'var(--color-gold)', margin: '0 auto var(--space-8)' }} />
          <h2 className="heading-4" style={{ marginBottom: 'var(--space-6)' }}>
            Fashion With Purpose
          </h2>
          <p className="body-large" style={{ color: 'var(--color-gray-600)', marginBottom: 'var(--space-6)' }}>
            LUXE THREADS was founded with a simple belief: premium fashion should be accessible to everyone. We bridge the gap between luxury craftsmanship and attainable pricing, bringing you pieces that look and feel extraordinary without the extraordinary price tag.
          </p>
          <p className="body-large" style={{ color: 'var(--color-gray-600)' }}>
            Based in India, we draw inspiration from global fashion capitals while celebrating the rich textile heritage of our homeland. Every collection is a conversation between tradition and modernity, comfort and elegance, simplicity and sophistication.
          </p>
        </div>
      </section>

      {/* Values */}
      <section style={{ backgroundColor: 'var(--color-gray-50)', padding: 'var(--space-20) 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
            <p className="subheading" style={{ marginBottom: 'var(--space-2)' }}>What Drives Us</p>
            <h2 className="heading-3">Our Values</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-10)' }}>
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} style={{ textAlign: 'center' }}>
                <div style={{
                  width: 60, height: 60, borderRadius: '50%',
                  backgroundColor: 'var(--color-linen)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto var(--space-5)',
                }}>
                  <Icon size={24} style={{ color: 'var(--color-gold)' }} />
                </div>
                <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 600, marginBottom: 'var(--space-3)', fontFamily: 'var(--font-heading)' }}>
                  {title}
                </h3>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-gray-600)', lineHeight: 'var(--leading-relaxed)' }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="section" style={{ textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '600px' }}>
          <p className="subheading" style={{ color: 'var(--color-gold)', marginBottom: 'var(--space-4)' }}>Our Mission</p>
          <h2 className="heading-4" style={{ marginBottom: 'var(--space-6)' }}>
            Dressing Confidence, One Thread at a Time
          </h2>
          <p style={{ color: 'var(--color-gray-600)', lineHeight: 'var(--leading-relaxed)', marginBottom: 'var(--space-8)' }}>
            We exist to empower you to express your authentic self through what you wear. Fashion is not about following trends — it is about finding your own rhythm and wearing it with confidence.
          </p>
          <Link href="/shop" className="btn btn-primary">
            Explore Our Collection
          </Link>
        </div>
      </section>
    </div>
  );
}
