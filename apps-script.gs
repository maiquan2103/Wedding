/* Máy chủ nhỏ cho thiệp cưới, chạy trong Google Sheet "Danh sách khách mời".
   - Tab "Input": danh sách khách do trang quanly.html quản lý (thêm, sửa, xoá, nhập Excel).
     Có thể gõ thẳng tên vào cột "Họ tên" trong sheet, mã link sẽ tự tạo lần mở trang quản lý kế tiếp.
   - Tab "Output": xác nhận tham dự khách gửi từ thiệp.
   Cả hai tab đọc/ghi theo TÊN CỘT ở hàng 1, cột thiếu sẽ tự thêm vào cuối.
   Cách cài: Tiện ích mở rộng > Apps Script, xoá code mẫu, dán toàn bộ file này,
   bấm Triển khai > Quản lý các bản triển khai > sửa > Phiên bản mới (hoặc Tùy chọn triển khai mới > Ứng dụng web,
   "Thực thi dưới dạng: Tôi", "Ai có quyền truy cập: Bất kỳ ai"), rồi chép link /exec vào rsvpSheet trong config.js. */

const RSVP_SHEET = 'Output';
const GUEST_SHEET = 'Input';
// Cột của tab Input: tên cột chuẩn đứng đầu, các tên sau cũng được chấp nhận
const GUEST_COLS = {
  code: ['Mã', 'Mã link', 'Tên trên link', 'Tên trên link mời'],
  name: ['Họ tên', 'Tên khách'],
  side: ['Khách mời của'],
  note: ['Ghi chú'],
  link: ['Link mời', 'Link'],
  created: ['Ngày tạo']
};
// Tên cột trong tab Output  ->  tên trường thiệp gửi lên
const FIELDS = {
  'Họ tên': 'name',
  'Có tham dự không': 'go',
  'Buổi tham dự': 'event',
  'Số lượng tham dự': 'num',
  'Khách mời của': 'side',
  'Lời chúc': 'msg',
  'Tên trên link mời': 'invite',
  'Tên trên link': 'invite'
};
const TIME_COL = 'Thời gian gửi';

/* ---------- GET: thiệp tra họ tên khách, trang quản lý lấy danh sách ---------- */
function doGet(e) {
  const p = e.parameter || {};
  if (p.action === 'list') {
    const lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      fillCodes(guestSheet(), String(p.base || ''));
      return json({ guests: readGuests(), rsvps: readRsvps() });
    } finally {
      lock.releaseLock();
    }
  }
  // Lời chúc hiện công khai trên thiệp: chỉ trả họ tên và lời chúc, mới nhất trước
  if (p.action === 'wishes') {
    const wishes = readRsvps().filter(r => r.msg.trim())
      .sort((a, b) => (a.time < b.time ? 1 : -1)).slice(0, 200)
      .map(r => ({ name: r.name.trim() || 'Một người bạn', msg: r.msg.trim() }));
    return json({ wishes });
  }
  return json({ name: lookup(p.id) });
}

/* ---------- POST: trang quản lý gửi JSON (text/plain), thiệp gửi form xác nhận ---------- */
function doPost(e) {
  let body = null;
  try {
    if (e.postData && /^text\/plain/.test(e.postData.type)) body = JSON.parse(e.postData.contents);
  } catch (_) {}
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    if (body && body.action) return json(admin(body));
    appendRsvp(e.parameter || {});
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

function admin(b) {
  const sh = guestSheet(), c = guestCols(sh);
  const base = String(b.base || '');
  if (b.action === 'add') {
    const codes = readGuests().map(g => norm(g.code));
    const rows = (b.guests || []).filter(g => String(g.name || '').trim()).map(g => {
      const code = uniqueCode(g.name, codes);
      codes.push(norm(code));
      const row = new Array(c.width).fill('');
      row[c.code] = code; row[c.name] = clean(g.name, 120); row[c.side] = clean(g.side, 40); row[c.note] = clean(g.note, 300);
      row[c.link] = linkOf(base, code); row[c.created] = new Date();
      return row;
    });
    if (rows.length) sh.getRange(sh.getLastRow() + 1, 1, rows.length, c.width).setValues(rows);
  } else if (b.action === 'update') {
    const r = findRow(sh, c, b.code);
    if (r) {
      sh.getRange(r, c.name + 1).setValue(clean(b.name, 120));
      sh.getRange(r, c.side + 1).setValue(clean(b.side, 40));
      sh.getRange(r, c.note + 1).setValue(clean(b.note, 300));
    }
  } else if (b.action === 'delete') {
    (b.codes || []).map(code => findRow(sh, c, code)).filter(Boolean).sort((x, y) => y - x).forEach(r => sh.deleteRow(r));
  }
  return { ok: true, guests: readGuests() };
}

/* ---------- Tab Input ---------- */
function guestSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheetByName(GUEST_SHEET) || ss.insertSheet(GUEST_SHEET);
}

// Vị trí (0-based) từng cột theo tên ở hàng 1; cột nào chưa có thì thêm tên chuẩn vào cuối
function guestCols(sh) {
  const width = Math.max(sh.getLastColumn(), 1);
  const head = sh.getRange(1, 1, 1, width).getValues()[0].map(h => String(h).trim());
  const c = {};
  let next = head.filter(String).length ? head.length : 0;
  Object.keys(GUEST_COLS).forEach(k => {
    let i = GUEST_COLS[k].map(n => head.indexOf(n)).find(x => x >= 0);
    if (i === undefined) {
      i = next++;
      sh.getRange(1, i + 1).setValue(GUEST_COLS[k][0]).setFontWeight('bold');
    }
    c[k] = i;
  });
  c.width = Math.max(next, width, ...Object.keys(GUEST_COLS).map(k => c[k] + 1));
  return c;
}

// Dòng có họ tên nhưng chưa có mã (gõ tay trong sheet) thì tạo mã và link
function fillCodes(sh, base) {
  const c = guestCols(sh), last = sh.getLastRow();
  if (last < 2) return;
  const v = sh.getRange(2, 1, last - 1, c.width).getValues();
  const codes = v.map(r => norm(r[c.code])).filter(String);
  v.forEach((r, i) => {
    if (String(r[c.name]).trim() && !String(r[c.code]).trim()) {
      const code = uniqueCode(r[c.name], codes);
      codes.push(norm(code));
      sh.getRange(i + 2, c.code + 1).setValue(code);
      if (!String(r[c.link]).trim()) sh.getRange(i + 2, c.link + 1).setValue(linkOf(base, code));
      if (!r[c.created]) sh.getRange(i + 2, c.created + 1).setValue(new Date());
    }
  });
}

function readGuests() {
  const sh = guestSheet(), c = guestCols(sh), last = sh.getLastRow();
  if (last < 2) return [];
  return sh.getRange(2, 1, last - 1, c.width).getValues().filter(r => String(r[c.code]).trim()).map(r => ({
    code: String(r[c.code]).trim(), name: String(r[c.name]).trim(), side: String(r[c.side]), note: String(r[c.note]),
    created: r[c.created] instanceof Date ? r[c.created].toISOString() : ''
  }));
}

function linkOf(base, code) {
  return base ? base + '?to=' + encodeURIComponent(code) : '';
}

/* ---------- Tab Output ---------- */
function readRsvps() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(RSVP_SHEET);
  if (!sh) return [];
  const v = sh.getDataRange().getValues();
  const h = v[0].map(s => String(s).trim());
  const col = (...names) => names.map(n => h.indexOf(n)).find(i => i >= 0);
  const c = { time: col(TIME_COL), name: col('Họ tên'), invite: col('Tên trên link', 'Tên trên link mời'), go: col('Có tham dự không'), event: col('Buổi tham dự'), num: col('Số lượng tham dự'), msg: col('Lời chúc') };
  const get = (r, k) => c[k] === undefined ? '' : r[c[k]];
  return v.slice(1).map(r => ({
    time: get(r, 'time') instanceof Date ? get(r, 'time').toISOString() : String(get(r, 'time')),
    name: String(get(r, 'name')), invite: String(get(r, 'invite')), go: String(get(r, 'go')),
    event: String(get(r, 'event')), num: String(get(r, 'num')), msg: String(get(r, 'msg'))
  })).filter(x => x.time && (x.name || x.invite));
}

// Tra họ tên theo mã trên link: ưu tiên tab Input, sau đó tới cột "Tên trên link" của tab Output
function lookup(id) {
  id = norm(id);
  if (!id) return '';
  const g = readGuests().find(x => norm(x.code) === id);
  if (g) return g.name;
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(RSVP_SHEET);
  if (!sh) return '';
  const rows = sh.getDataRange().getValues();
  const head = rows[0].map(h => String(h).trim());
  const iName = head.indexOf('Họ tên');
  const iLink = Math.max(head.indexOf('Tên trên link'), head.indexOf('Tên trên link mời'));
  if (iName < 0 || iLink < 0) return '';
  const hit = rows.slice(1).find(r => norm(r[iLink]) === id && String(r[iName]).trim());
  return hit ? String(hit[iName]).trim() : '';
}

/* ---------- Ghi xác nhận tham dự (ghi theo tên cột ở hàng 1 của tab Output) ---------- */
function appendRsvp(p) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(RSVP_SHEET);
  const headers = sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), 1)).getValues()[0].map(h => String(h).trim());
  if (headers.indexOf(TIME_COL) < 0) {
    const col = headers.filter(String).length + 1;
    sheet.getRange(1, col).setValue(TIME_COL);
    headers[col - 1] = TIME_COL;
  }
  sheet.appendRow(headers.map(h => h === TIME_COL ? new Date() : FIELDS[h] ? clean(p[FIELDS[h]], 1000) : ''));
}

/* ---------- Tiện ích ---------- */
function findRow(sh, c, code) {
  const last = sh.getLastRow();
  if (last < 2) return 0;
  const codes = sh.getRange(2, c.code + 1, last - 1, 1).getValues();
  const i = codes.findIndex(r => norm(r[0]) === norm(code));
  return i >= 0 ? i + 2 : 0;
}

// "Gia đình cô Lan" -> "Gia-dinh-co-Lan"; trùng thì thêm -2, -3…
function uniqueCode(name, taken) {
  const base = String(name).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'khach';
  let code = base, n = 2;
  while (taken.indexOf(norm(code)) >= 0) code = base + '-' + n++;
  return code;
}

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function norm(v) {
  return String(v || '').trim().toLowerCase();
}

// Cắt bớt chữ quá dài và chặn công thức (ô bắt đầu bằng = + - @ sẽ bị Sheets hiểu là công thức)
function clean(v, max) {
  const s = String(v || '').trim().slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}