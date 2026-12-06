/* Cloudflare Pages Function: chạy trên máy chủ Cloudflare trước khi trả trang.
   Zalo, Messenger, Facebook chỉ đọc thẻ og:* trong HTML, không chạy JavaScript của thiệp, nên tiêu đề
   xem trước phải được sửa ở đây: link có ?to= thì thành "Thiệp mời gửi tới <tên khách>".
   Mã link (ví dụ Mai-Duc) được tra họ tên trong Google Sheet qua Apps Script. */

// Link Apps Script giống rsvpSheet trong config.js
const SHEET = 'https://script.google.com/macros/s/AKfycbzxZCXpN3LANsbER17SQ5EjZ5-zLv8U5dTqhiVFPuiJLkpr4oFvuFcmF_FOh6xhm3Btzg/exec';

async function guestName(to) {
  // Link ghi thẳng tên (có dấu cách hoặc dấu tiếng Việt) thì dùng luôn
  if (/\s/.test(to) || /[^\x21-\x7e]/.test(to)) return to;
  const fallback = to.replace(/[-_]+/g, ' ');
  try {
    const r = await fetch(SHEET + '?id=' + encodeURIComponent(to), { signal: AbortSignal.timeout(2500) });
    const d = await r.json();
    return d.name || fallback;
  } catch (_) {
    return fallback;
  }
}

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const res = await context.next();
  if (!(res.headers.get('content-type') || '').includes('text/html')) return res;

  const to = (url.searchParams.get('to') || '').trim().slice(0, 80);
  const name = to ? await guestName(to) : '';
  // Ảnh xem trước luôn lấy từ chính tên miền đang mở (….pages.dev hoặc tên miền riêng)
  const rw = new HTMLRewriter().on('meta[property="og:image"]', {
    element(e) { e.setAttribute('content', url.origin + '/img/og.jpg'); }
  });
  if (name) {
    rw.on('meta[property="og:title"]', {
      element(e) { e.setAttribute('content', 'Thiệp mời gửi tới ' + name); }
    });
    // Chèn sẵn họ tên (cột "Họ tên" trong sheet) vào màn cửa, để thiệp hiện đúng tên ngay khi mở, không chờ tra lại
    rw.on('#guest', {
      element(e) { e.setInnerContent(name); e.setAttribute('data-name', name); }
    });
  }
  return rw.transform(res);
}
