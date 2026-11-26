// ============================================================================
// SORA PINK - SERVERLESS ORDER NOTIFICATION ENDPOINT (VERCEL / NODE RUNTIME)
// ============================================================================
// Securely dispatches real-time order alerts from ANY customer device to
// Admin Telegram &/or Webhook using server-side Environment Variables:
//   - TELEGRAM_BOT_TOKEN
//   - TELEGRAM_CHAT_ID
//   - ORDER_WEBHOOK_URL
// ============================================================================

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, sent: false, message: 'Method Not Allowed' });
  }

  const tgToken = (process.env.TELEGRAM_BOT_TOKEN || '').trim();
  const tgChatId = (process.env.TELEGRAM_CHAT_ID || '').trim();
  const webhookUrl = (process.env.ORDER_WEBHOOK_URL || '').trim();

  const serverConfigured = Boolean((tgToken && tgChatId) || webhookUrl);
  if (!serverConfigured) {
    return res.status(200).json({
      ok: true,
      sent: false,
      serverConfigured: false,
      message: 'ยังไม่ได้ตั้งค่า TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID หรือ ORDER_WEBHOOK_URL ใน Environment Variables ของเซิร์ฟเวอร์',
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const order = body.order || {};
    const isTest = Boolean(body.isTest);

    const shipping = order.shipping_address || {};
    const items = Array.isArray(order.items) ? order.items.slice(0, 25) : [];
    const itemSummary = items
      .map((i) => {
        const name = String(i?.product?.name || i?.product_id || 'สินค้า').slice(0, 80);
        const shade = i?.selected_shade ? ` [${String(i.selected_shade).slice(0, 30)}]` : '';
        const qty = Number(i?.quantity || 1);
        return `• ${name}${shade} (x${qty})`;
      })
      .join('\n');

    const orderId = String(order.id || 'UNKNOWN').slice(0, 64);
    const fullName = String(shipping.fullName || '-').slice(0, 80);
    const phone = String(shipping.phone || '-').slice(0, 24);
    const paymentMethod = String(order.payment_method || 'promptpay').toUpperCase().slice(0, 24);
    const totalAmount = Number(order.total_amount || 0).toLocaleString();
    const addrText = `${String(shipping.address || '').slice(0, 160)} จ.${String(shipping.province || '').slice(0, 50)} ${String(shipping.postalCode || '').slice(0, 10)}`;

    const textMsg =
      `${isTest ? '🔔 [ทดสอบระบบแจ้งเตือน Server] ' : '🛍️ [ออเดอร์ใหม่ SORA PINK] '}\n` +
      `━━━━━━━━━━━━━━━\n` +
      `📦 เลขออเดอร์: ${orderId}\n` +
      `👤 ลูกค้า: ${fullName} (${phone})\n` +
      `💳 ช่องทางชำระ: ${paymentMethod}${order.has_slip || order.slip_url ? ' (แนบสลิปแล้ว ✅)' : ''}\n` +
      `💰 ยอดสุทธิ: ฿${totalAmount}\n` +
      `📍 ที่อยู่: ${addrText}\n` +
      (itemSummary ? `📋 รายการสินค้า:\n${itemSummary}\n` : '') +
      `━━━━━━━━━━━━━━━\n` +
      `⏳ สถานะ: รอแอดมินตรวจสอบและยืนยันในระบบหลังบ้าน`;

    let sentAny = false;

    if (tgToken && tgChatId) {
      const tgRes = await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: tgChatId,
          text: textMsg,
        }),
      });
      if (tgRes.ok) sentAny = true;
    }

    if (webhookUrl) {
      const whRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: textMsg,
          text: textMsg,
          order_id: orderId,
          total_amount: Number(order.total_amount || 0),
          customer: fullName,
          payment_method: paymentMethod,
        }),
      });
      if (whRes.ok) sentAny = true;
    }

    return res.status(200).json({
      ok: true,
      sent: sentAny,
      serverConfigured: true,
      message: sentAny
        ? 'ส่งแจ้งเตือนออเดอร์ผ่านเซิร์ฟเวอร์สำเร็จแล้วค่ะ!'
        : 'เซิร์ฟเวอร์เชื่อมต่อปลายทางแจ้งเตือนไม่สำเร็จ กรุณาตรวจสอบ Token/Webhook URL',
    });
  } catch {
    return res.status(500).json({
      ok: false,
      sent: false,
      serverConfigured: true,
      message: 'เกิดข้อผิดพลาดในการส่งแจ้งเตือนฝั่งเซิร์ฟเวอร์',
    });
  }
}
