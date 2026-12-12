import React, { useState } from 'react';
import { ShieldCheck, HeartHandshake, Truck, RotateCcw, Send, Check, Sparkles } from 'lucide-react';
import { showToast } from '../common/Toast';

import type { PolicyTopic } from '../common/PolicyModal';

interface FooterProps {
  onOpenAdmin?: () => void;
  onSelectCategory?: (categoryId: string) => void;
  onOpenPolicy?: (topic: PolicyTopic) => void;
  onOpenSkinQuiz?: () => void;
  onOpenOrders?: () => void;
  onOpenMemberPage?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenAdmin,
  onSelectCategory,
  onOpenPolicy,
  onOpenSkinQuiz,
  onOpenOrders,
  onOpenMemberPage,
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleCategoryClick = (categoryId: string) => {
    if (onSelectCategory) {
      onSelectCategory(categoryId);
    } else {
      const el = document.getElementById('categories');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    showToast('ขอบคุณที่สมัครรับข่าวสาร! คุณได้รับโค้ด WELCOMEPINK ลด ฿100', 'success');
    setEmail('');
  };

  return (
    <footer
      style={{
        color: 'var(--text-primary)',
        marginTop: '5rem',
        paddingTop: '3.75rem',
        paddingBottom: 'calc(2.75rem + env(safe-area-inset-bottom, 0px))',
      }}
    >
      <div className="container">
        {/* Editorial Guarantees Ribbon — iOS 27 Squircle Glass Tiles */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.75rem',
            paddingBottom: '2.75rem',
            borderBottom: '1px solid var(--ios-glass-stroke)',
            marginBottom: '3.25rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: '14px',
                background: 'var(--ios-accent-soft)',
                border: '1px solid var(--ios-glass-border)',
                boxShadow: 'var(--ios-glass-rim)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--ios-accent)',
                flexShrink: 0,
              }}
            >
              <ShieldCheck size={20} />
            </div>
            <div>
              <h5 style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>100% Guaranteed Authentic</h5>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>คัดสรรจากห้องแล็บและแบรนด์ชั้นนำ</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: '14px',
                background: 'var(--ios-accent-soft)',
                border: '1px solid var(--ios-glass-border)',
                boxShadow: 'var(--ios-glass-rim)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--ios-accent)',
                flexShrink: 0,
              }}
            >
              <HeartHandshake size={20} />
            </div>
            <div>
              <h5 style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>Dermatologist Tested</h5>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>ปลอดภัยสำหรับผิวบอบบางแพ้ง่าย</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: '14px',
                background: 'var(--ios-accent-soft)',
                border: '1px solid var(--ios-glass-border)',
                boxShadow: 'var(--ios-glass-rim)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--ios-accent)',
                flexShrink: 0,
              }}
            >
              <Truck size={20} />
            </div>
            <div>
              <h5 style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>Complimentary Delivery</h5>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>จัดส่งด่วนพิเศษฟรีเมื่อช้อปครบ ฿500</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: '14px',
                background: 'var(--ios-accent-soft)',
                border: '1px solid var(--ios-glass-border)',
                boxShadow: 'var(--ios-glass-rim)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--ios-accent)',
                flexShrink: 0,
              }}
            >
              <Sparkles size={20} />
            </div>
            <div>
              <h5 style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>Clean & Gentle Formula</h5>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>ปราศจากพาราเบนและสารระคายเคือง</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: '14px',
                background: 'var(--ios-accent-soft)',
                border: '1px solid var(--ios-glass-border)',
                boxShadow: 'var(--ios-glass-rim)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--ios-accent)',
                flexShrink: 0,
              }}
            >
              <RotateCcw size={20} />
            </div>
            <div>
              <h5 style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>Satisfaction Promise</h5>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>การันตีเปลี่ยนสินค้าภายใน 7 วัน</p>
            </div>
          </div>
        </div>

        {/* Links & Newsletter */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '3rem',
            marginBottom: '3.5rem',
          }}
        >
          {/* Brand Info */}
          <div style={{ gridColumn: 'span 1' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1.25rem' }}>
              <img
                src="/logo.png"
                alt="SORA PINK Logo"
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: '14px',
                  objectFit: 'cover',
                  border: '1px solid #FAD1DC',
                  boxShadow: '0 4px 14px rgba(216, 74, 110, 0.22)',
                  flexShrink: 0,
                }}
              />
              <div>
                <div
                  className="font-serif"
                  style={{
                    fontSize: '1.6rem',
                    fontWeight: 600,
                    letterSpacing: '0.12em',
                    color: 'var(--text-primary)',
                    textTransform: 'uppercase',
                    lineHeight: 1,
                    marginBottom: '0.4rem',
                  }}
                >
                  SORA PINK
                </div>
                <div
                  style={{
                    fontSize: '0.68rem',
                    letterSpacing: '0.2em',
                    color: '#C73D62',
                    textTransform: 'uppercase',
                    fontWeight: 700,
                  }}
                >
                  Atelier de Beauté • Seoul & Bangkok
                </div>
              </div>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: '1.25rem' }}>
              ห้องปฏิบัติการแห่งความงามที่หลอมรวมศิลปะชั้นสูงเข้ากับนวัตกรรมชีววิทยาผิวพรรณ รังสรรค์ผลิตภัณฑ์เพื่อผิวสว่างกระจ่างใสอย่างยั่งยืน
            </p>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '4px 11px',
                  borderRadius: '9999px',
                  background: 'var(--ios-accent-soft)',
                  border: '1px solid var(--ios-glass-border)',
                  color: 'var(--ios-accent-deep)',
                  fontSize: '0.68rem',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                }}
              >
                Cruelty-Free
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '4px 11px',
                  borderRadius: '9999px',
                  background: 'var(--ios-accent-soft)',
                  border: '1px solid var(--ios-glass-border)',
                  color: 'var(--ios-accent-deep)',
                  fontSize: '0.68rem',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                }}
              >
                Clean Formulation
              </span>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h5
              style={{
                fontWeight: 700,
                fontSize: '0.82rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: 'var(--text-primary)',
                marginBottom: '1.15rem',
              }}
            >
              Collections
            </h5>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem', color: '#706064' }}>
              <li>
                <button
                  type="button"
                  onClick={() => handleCategoryClick('c1000000-0000-0000-0000-000000000001')}
                  className="footer-link-btn"
                >
                  เมคอัพและเครื่องสำอาง (Cosmetics)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleCategoryClick('c1000000-0000-0000-0000-000000000002')}
                  className="footer-link-btn"
                >
                  สกินแคร์ดูแลผิวหน้า (Facial Care)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleCategoryClick('c1000000-0000-0000-0000-000000000003')}
                  className="footer-link-btn"
                >
                  ผลิตภัณฑ์บำรุงผิวกาย (Body Curation)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleCategoryClick('c1000000-0000-0000-0000-000000000004')}
                  className="footer-link-btn"
                >
                  ทรีตเมนต์เส้นผม (Hair Rituals)
                </button>
              </li>
              <li>
                <a href="#flash-sale" style={{ color: '#C73D62', textDecoration: 'none', fontWeight: 600 }}>
                  ข้อเสนอพิเศษ (Private Offers)
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h5
              style={{
                fontWeight: 600,
                fontSize: '0.82rem',
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                color: 'var(--text-primary)',
                marginBottom: '1.25rem',
              }}
            >
              Concierge Service
            </h5>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem', color: '#706064' }}>
              {onOpenMemberPage && (
                <li>
                  <button type="button" onClick={onOpenMemberPage} className="footer-link-btn" style={{ color: '#C73D62', fontWeight: 600 }}>
                    สิทธิพิเศษสมาชิก (Sora Club Member)
                  </button>
                </li>
              )}
              <li>
                <button type="button" onClick={() => onOpenOrders?.()} className="footer-link-btn">
                  ติดตามสถานะคำสั่งซื้อ (Order Tracking)
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenPolicy?.('shipping')} className="footer-link-btn">
                  เงื่อนไขการจัดส่งและเปลี่ยนคืน
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenSkinQuiz?.()} className="footer-link-btn">
                  คำปรึกษาการเลือกสกินแคร์เฉพาะบุคคล
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenPolicy?.('privacy')} className="footer-link-btn">
                  นโยบายความเป็นส่วนตัว (PDPA)
                </button>
              </li>
              <li>
                <a href="#faq-section" className="footer-link-btn" style={{ textDecoration: 'none' }}>
                  คำถามที่พบบ่อย (Client Inquiries)
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Box */}
          <div>
            <h5
              style={{
                fontWeight: 700,
                fontSize: '0.82rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: 'var(--text-primary)',
                marginBottom: '0.5rem',
              }}
            >
              The Atelier Gazette
            </h5>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '1.15rem', lineHeight: 1.6 }}>
              รับสิทธิพิเศษ ข่าวสารการเปิดตัวคอลเลกชันใหม่ และโค้ดส่วนลด ฿100 สำหรับคำสั่งซื้อแรก
            </p>
            <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '0.45rem', minWidth: 0 }}>
              <input
                type="email"
                required
                placeholder="อีเมลของคุณ..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="newsletter-input form-input"
                style={{
                  fontSize: '0.84rem',
                  padding: '0.62rem 1.1rem',
                  flex: 1,
                  minWidth: 0,
                }}
              />
              <button
                type="submit"
                className="btn btn-primary"
                style={{
                  padding: '0.62rem 1.15rem',
                  flexShrink: 0,
                }}
              >
                {subscribed ? <Check size={16} /> : <Send size={15} />}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom copyright & payment methods */}
        <div
          style={{
            borderTop: '1px solid rgba(222, 83, 119, 0.12)',
            paddingTop: '1.75rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1.25rem',
            fontSize: '0.78rem',
            color: '#9E8D92',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <span>© 2026 SORA PINK ATELIER. ALL RIGHTS RESERVED.</span>
            {onOpenPolicy && (
              <>
                <button type="button" onClick={() => onOpenPolicy('privacy')} className="footer-link-btn" style={{ fontSize: '0.75rem', color: '#9E8D92' }}>
                  • นโยบาย PDPA
                </button>
                <button type="button" onClick={() => onOpenPolicy('terms')} className="footer-link-btn" style={{ fontSize: '0.75rem', color: '#9E8D92' }}>
                  • เงื่อนไขการใช้งาน
                </button>
              </>
            )}
            {onOpenAdmin && (
              <button
                onClick={onOpenAdmin}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#9E8D92',
                  fontSize: '0.75rem',
                  cursor: 'pointer',
                  padding: 0,
                  transition: 'color 0.2s',
                  letterSpacing: '0.04em',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#C73D62')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#9E8D92')}
                title="เข้าสู่ระบบจัดการร้านค้าสำหรับเจ้าหน้าที่"
              >
                • ร้านค้าและคลังสินค้า (Admin)
              </button>
            )}
          </div>
          <div className="footer-payment-methods" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            <span style={{ letterSpacing: '0.04em', color: '#706064', fontWeight: 500 }}>SECURED CHECKOUT:</span>
            <span style={{ background: '#FFFFFF', padding: '4px 12px', borderRadius: '9999px', border: '1px solid rgba(222, 83, 119, 0.2)', fontWeight: 600, color: '#C73D62', fontSize: '0.72rem' }}>
              PromptPay QR
            </span>
            <span style={{ background: '#FFFFFF', padding: '4px 12px', borderRadius: '9999px', border: '1px solid rgba(222, 83, 119, 0.2)', fontWeight: 600, color: '#C73D62', fontSize: '0.72rem' }}>
              VISA
            </span>
            <span style={{ background: '#FFFFFF', padding: '4px 12px', borderRadius: '9999px', border: '1px solid rgba(222, 83, 119, 0.2)', fontWeight: 600, color: '#C73D62', fontSize: '0.72rem' }}>
              Mastercard
            </span>
            <span style={{ background: '#FFFFFF', padding: '4px 12px', borderRadius: '9999px', border: '1px solid rgba(222, 83, 119, 0.2)', fontWeight: 600, color: '#C73D62', fontSize: '0.72rem' }}>
              COD
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
