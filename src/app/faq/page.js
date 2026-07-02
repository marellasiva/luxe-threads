'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQ_DATA = [
  { q: 'What are the shipping charges?', a: 'We offer FREE standard shipping on all orders above ₹999. For orders below ₹999, a flat shipping fee of ₹99 applies. Express shipping is available at ₹199 for delivery within 2-3 business days.' },
  { q: 'How long does delivery take?', a: 'Standard delivery takes 5-7 business days across India. Express delivery takes 2-3 business days for metro cities. Remote areas may take an additional 2-3 days. You will receive a tracking link via email and SMS once your order is shipped.' },
  { q: 'What is your return policy?', a: 'We offer a hassle-free 30-day return policy. Items must be unworn, unwashed, and in their original packaging with all tags attached. Once we receive the returned item and verify its condition, your refund will be processed within 5-7 business days.' },
  { q: 'How do I track my order?', a: 'You can track your order by logging into your account and navigating to "My Orders." Alternatively, use the tracking link sent to your email and SMS after shipment. Our tracking page shows real-time updates from our delivery partner.' },
  { q: 'What payment methods do you accept?', a: 'We accept all major payment methods including Credit/Debit Cards (Visa, Mastercard, RuPay), UPI (Google Pay, PhonePe, Paytm), Net Banking, and Wallets. All payments are processed securely through Razorpay with 256-bit SSL encryption.' },
  { q: 'Do you offer international shipping?', a: 'Currently, we ship within India only. We are working on expanding to international markets soon. Subscribe to our newsletter to be the first to know when we launch international shipping.' },
  { q: 'How do I find my size?', a: 'Each product page has a "Size Guide" link that provides detailed measurement charts. We recommend measuring yourself with a tape measure and comparing with our charts for the best fit. If you are between sizes, we recommend sizing up for a more relaxed fit.' },
  { q: 'What is your exchange policy?', a: 'Exchanges are available within 30 days of delivery for a different size or color of the same product, subject to availability. The original item must be in unworn condition with tags attached. Exchange shipping is free.' },
  { q: 'How do I contact customer support?', a: 'You can reach us via email at support@luxethreads.in, phone at +91 22 4000 5000 (Mon-Sat, 10AM-8PM), or through the Contact Us page on our website. We typically respond within 24 hours on business days.' },
  { q: 'Can I cancel my order?', a: 'You can cancel your order within 24 hours of placing it, provided it has not been shipped yet. Go to "My Orders" in your account, select the order, and click "Cancel." Refunds for cancelled orders are processed immediately.' },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="container" style={{ paddingTop: 'var(--space-10)', paddingBottom: 'var(--space-20)', maxWidth: '750px' }} id="faq-page">
      <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
        <p className="subheading" style={{ marginBottom: 'var(--space-2)' }}>Need Help?</p>
        <h1 className="heading-2">Frequently Asked Questions</h1>
        <p style={{ color: 'var(--color-gray-500)', marginTop: 'var(--space-3)', fontSize: 'var(--text-sm)' }}>
          Can&apos;t find your answer? <a href="/contact" style={{ color: 'var(--color-gold)', textDecoration: 'underline' }}>Contact us</a>
        </p>
      </div>

      <div className="accordion">
        {FAQ_DATA.map((item, idx) => (
          <div key={idx} className="accordion__item">
            <button
              className="accordion__trigger"
              onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
              aria-expanded={openIndex === idx}
              id={`faq-${idx}`}
            >
              {item.q}
              <ChevronDown size={16} className="accordion__trigger-icon" />
            </button>
            <div className={`accordion__content ${openIndex === idx ? 'accordion__content--open' : ''}`}>
              <div className="accordion__body">
                {item.a}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
