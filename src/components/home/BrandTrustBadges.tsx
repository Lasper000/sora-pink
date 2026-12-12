import React from 'react';
import { Sparkles, Heart, ShieldCheck, Truck } from 'lucide-react';

interface TrustBadgeItem {
  icon: React.ReactNode;
  tag: string;
  title: string;
  subtitle: string;
}

export const BrandTrustBadges: React.FC = () => {
  const badges: TrustBadgeItem[] = [
    {
      icon: <Sparkles size={18} color="var(--ios-accent)" />,
      tag: 'CLEAN FORMULA',
      title: 'สูตรอ่อนโยน Clean & Gentle',
      subtitle: 'ปราศจากแอลกอฮอล์ พาราเบน และสารอันตราย 0%',
    },
    {
      icon: <Heart size={18} color="var(--ios-accent)" />,
      tag: 'ETHICAL BEAUTY',
      title: 'Cruelty-Free & Vegan',
      subtitle: 'ไม่ทดลองกับสัตว์ สารสกัดจากธรรมชาติและออร์แกนิก',
    },
    {
      icon: <ShieldCheck size={18} color="var(--ios-accent)" />,
      tag: 'DERMA TESTED',
      title: 'Dermatologist Verified',
      subtitle: 'ผ่านการทดสอบโดยแพทย์ผิวหนัง สำหรับผิวแพ้ง่าย',
    },
    {
      icon: <Truck size={18} color="var(--ios-accent)" />,
      tag: 'COMPLIMENTARY',
      title: 'จัดส่งด่วนฟรี ฿500+',
      subtitle: 'แพ็กเกจจิ้งพรีเมียม จัดส่งไว 1-2 วัน พร้อมรับประกัน',
    },
  ];

  return (
    <section className="brand-trust-section" style={{ padding: '1.25rem 0', position: 'relative' }}>
      <div className="container">
        <div className="trust-badges-grid">
          {badges.map((item, index) => (
            <div
              key={index}
              className="trust-badge-card"
              style={{
                borderRadius: '24px',
                padding: '1.25rem 1.35rem',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.9rem',
                transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <div
                className="trust-badge-icon-box"
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '14px',
                  background: 'var(--ios-accent-soft)',
                  border: '1px solid var(--ios-glass-border)',
                  boxShadow: 'var(--ios-glass-rim)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {item.icon}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2px' }}>
                  <span
                    style={{
                      fontSize: '0.64rem',
                      fontWeight: 700,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'var(--ios-accent-deep)',
                    }}
                  >
                    {item.tag}
                  </span>
                </div>
                <h4
                  className="trust-badge-title"
                  style={{
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    marginBottom: '0.15rem',
                    lineHeight: 1.3,
                  }}
                >
                  {item.title}
                </h4>
                <p
                  className="trust-badge-subtitle"
                  style={{
                    fontSize: '0.78rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.45,
                    margin: 0,
                  }}
                >
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .trust-badges-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 1rem;
          width: 100%;
          box-sizing: border-box;
        }
        .trust-badge-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px -4px rgba(28, 25, 23, 0.08) !important;
          border-color: rgba(140, 46, 65, 0.25) !important;
        }
        @media (max-width: 992px) {
          .trust-badges-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.85rem;
          }
        }
        @media (max-width: 640px) {
          .trust-badges-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.65rem;
          }
          .trust-badge-card {
            padding: 0.85rem 0.75rem !important;
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 0.5rem !important;
            border-radius: 18px !important;
          }
          .trust-badge-title {
            font-size: 0.82rem !important;
          }
          .trust-badge-subtitle {
            font-size: 0.72rem !important;
            line-height: 1.35 !important;
          }
        }
        [data-theme="dark"] .trust-badge-card {
          background: var(--ios-glass-bg) !important;
          border-color: var(--ios-glass-border) !important;
        }
        [data-theme="dark"] .trust-badge-icon-box {
          background: var(--ios-accent-soft) !important;
          border-color: rgba(255, 255, 255, 0.14) !important;
        }
      `}</style>
    </section>
  );
};
