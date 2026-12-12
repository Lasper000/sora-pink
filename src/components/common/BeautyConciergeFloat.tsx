import React, { useState } from 'react';
import { Sparkles, MessageCircle, X, Compass, Package, Gift, ChevronRight } from 'lucide-react';
import { showToast } from './Toast';

interface BeautyConciergeFloatProps {
  onOpenSkinQuiz: () => void;
  onOpenProfile: () => void;
  onOpenSecretPromo?: () => void;
}

export const BeautyConciergeFloat: React.FC<BeautyConciergeFloatProps> = ({
  onOpenSkinQuiz,
  onOpenProfile,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleCopySecretCode = () => {
    navigator.clipboard.writeText('GLOW20');
    showToast('คัดลอกโค้ดลับ GLOW20 (ลด 20%) สำเร็จแล้วค่ะ! นำไปกรอกในตะกร้าได้เลย 💖', 'success');
  };

  return (
    <>
      {/* Floating Action Button */}
      <div
        className="beauty-concierge-floating-wrapper"
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          zIndex: 995,
        }}
      >
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="beauty-concierge-fab"
          style={{
            width: '54px',
            height: '54px',
            borderRadius: '50%',
            background: 'var(--ios-accent-gradient)',
            color: '#FFFFFF',
            border: '1.5px solid rgba(255, 255, 255, 0.55)',
            boxShadow: 'inset 0 1.5px 0 rgba(255, 255, 255, 0.5), 0 12px 30px rgba(255, 45, 117, 0.38)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            transition: 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.07)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          title="Sora Pink VIP Concierge"
        >
          {isOpen ? <X size={23} /> : <Sparkles size={23} className="animate-pulse" />}
          {/* Notification dot */}
          <span
            style={{
              position: 'absolute',
              top: '2px',
              right: '2px',
              width: '13px',
              height: '13px',
              background: '#34C759',
              borderRadius: '50%',
              border: '2px solid rgba(255, 255, 255, 0.95)',
            }}
          />
        </button>
      </div>

      {/* Floating Concierge Drawer / Popup — iOS 27 Liquid Glass Popover */}
      {isOpen && (
        <div
          className="glass-card animate-pop beauty-concierge-drawer"
          style={{
            position: 'fixed',
            bottom: '90px',
            right: '24px',
            zIndex: 996,
            width: '320px',
            maxWidth: 'calc(100vw - 32px)',
            boxSizing: 'border-box',
            borderRadius: '28px',
            overflow: 'hidden',
          }}
        >
          {/* Header */}
          <div
            style={{
              background: 'var(--ios-accent-soft)',
              padding: '1.15rem 1.2rem',
              borderBottom: '1px solid var(--ios-glass-stroke)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
            }}
          >
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '14px',
                background: 'var(--ios-accent-gradient)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.4), 0 6px 16px rgba(255, 45, 117, 0.3)',
              }}
            >
              <Sparkles size={19} />
            </div>
            <div>
              <h4 style={{ margin: 0, fontSize: '0.96rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Sora Beauty Concierge
              </h4>
              <span style={{ fontSize: '0.72rem', color: 'var(--ios-accent-deep)', fontWeight: 600 }}>
                ผู้ช่วยผิวสวย & สิทธิพิเศษ VIP ✨
              </span>
            </div>
          </div>

          {/* Quick Menu Actions */}
          <div style={{ padding: '0.7rem' }}>
            {/* Action 1: Skin Quiz */}
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenSkinQuiz();
              }}
              className="concierge-item"
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.72rem 0.85rem',
                borderRadius: '16px',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'background 0.2s',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                <div style={{ background: 'rgba(0, 122, 255, 0.12)', color: 'var(--ios-blue)', padding: '7px', borderRadius: '12px' }}>
                  <Compass size={17} />
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    แบบทดสอบตรวจสภาพผิว
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>หาเซ็ตสกินแคร์ที่เหมาะกับคุณ</div>
                </div>
              </div>
              <ChevronRight size={15} color="var(--text-muted)" />
            </button>

            {/* Action 2: Track Orders */}
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenProfile();
              }}
              className="concierge-item"
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.72rem 0.85rem',
                borderRadius: '16px',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'background 0.2s',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                <div style={{ background: 'rgba(52, 199, 89, 0.14)', color: 'var(--ios-green)', padding: '7px', borderRadius: '12px' }}>
                  <Package size={17} />
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    ติดตามสถานะพัสดุ
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>ดูเลขพัสดุ & ประวัติคำสั่งซื้อ</div>
                </div>
              </div>
              <ChevronRight size={15} color="var(--text-muted)" />
            </button>

            {/* Action 3: Secret Promo Code */}
            <button
              onClick={handleCopySecretCode}
              className="concierge-item"
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.72rem 0.85rem',
                borderRadius: '16px',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'background 0.2s',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                <div style={{ background: 'var(--ios-accent-soft)', color: 'var(--ios-accent)', padding: '7px', borderRadius: '12px' }}>
                  <Gift size={17} />
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    โค้ดลับลด 20% (GLOW20)
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>คลิกเพื่อก็อปปี้โค้ดนำไปใช้</div>
                </div>
              </div>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--ios-accent-deep)', background: 'var(--ios-accent-soft)', padding: '3px 9px', borderRadius: '9999px' }}>
                คัดลอก
              </span>
            </button>

            {/* LINE Official Hotline */}
            <div
              style={{
                margin: '0.5rem 0 0.2rem 0',
                padding: '0.7rem 0.85rem',
                background: 'var(--ios-glass-recessed)',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '0.75rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
                <MessageCircle size={15} color="#06C755" />
                <span>ปรึกษาบิวตี้แอดมิน: <strong style={{ color: 'var(--text-primary)' }}>@sorapink</strong></span>
              </div>
              <span style={{ color: '#06C755', fontWeight: 700 }}>ออนไลน์ 24h</span>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .concierge-item:hover {
          background: #FFF1F2 !important;
        }
        [data-theme="dark"] .beauty-concierge-drawer {
          background: #161b27 !important;
          border-color: rgba(255, 180, 210, 0.25) !important;
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.6) !important;
        }
        [data-theme="dark"] .beauty-concierge-drawer > div:first-child {
          background: linear-gradient(135deg, #2a1525 0%, #1c1527 100%) !important;
          border-bottom-color: rgba(255, 255, 255, 0.08) !important;
        }
        [data-theme="dark"] .beauty-concierge-drawer h4 {
          color: #ff9bbb !important;
        }
        [data-theme="dark"] .beauty-concierge-drawer span {
          color: #cbd5e1 !important;
        }
        [data-theme="dark"] .concierge-item:hover {
          background: rgba(255, 141, 168, 0.15) !important;
        }
        [data-theme="dark"] .concierge-item div {
          color: #f8fafc !important;
        }
        [data-theme="dark"] .concierge-item div:last-child {
          color: #94a3b8 !important;
        }
        [data-theme="dark"] .beauty-concierge-drawer div[style*="background: rgb(248, 250, 252)"],
        [data-theme="dark"] .beauty-concierge-drawer div[style*="background: #F8FAFC"] {
          background: #1e2434 !important;
        }
      `}</style>
    </>
  );
};

