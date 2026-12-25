/* core.js: phần tính toán của Thiệp Cưới Tĩnh. Không đụng DOM, chạy được trong Node và trình duyệt.
   Cả hàm này được chép nguyên văn vào file thiệp xuất ra (xem card.js), nên không dùng biến bên ngoài. */
(function (root, make) {
  const api = make(); api.source = make.toString();
  if (typeof module === 'object' && module.exports) module.exports = api; else root.ThiepCore = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const TZ = 7, RAD = Math.PI / 180, DAY = 86400000;
  const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
  const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  const THU = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
  const mod = (a, n) => ((a % n) + n) % n;

  /* ---------- Âm lịch Việt Nam ----------
     Ba quy tắc: (1) tháng bắt đầu vào ngày có điểm sóc tính theo giờ UTC+7; (2) tháng chứa Đông chí là tháng 11;
     (3) nếu giữa hai tháng 11 có 13 tháng thì tháng đầu tiên không có trung khí là tháng nhuận.
     Điểm sóc và kinh độ Mặt Trời tính theo Jean Meeus, Astronomical Algorithms, chương 25 và 49. */
  const jdn = (y, m, d) => Math.round(Date.UTC(y, m - 1, d) / DAY) + 2440588;
  const deltaT = (y) => { const t = y - 2000; return (62.92 + 0.32217 * t + 0.005589 * t * t) / 86400; };
  function newMoon(k) {
    const T = k / 1236.85, s = (x) => Math.sin(x * RAD), E = 1 - 0.002516 * T - 0.0000074 * T * T;
    const M = 2.5534 + 29.1053567 * k, m = 201.5643 + 385.81693528 * k + 0.0107582 * T * T, F = 160.7108 + 390.67050284 * k - 0.0016118 * T * T, O = 124.7746 - 1.56375588 * k + 0.0020672 * T * T;
    const c = -0.4072 * s(m) + 0.17241 * E * s(M) + 0.01608 * s(2 * m) + 0.01039 * s(2 * F) + 0.00739 * E * s(m - M) - 0.00514 * E * s(m + M) + 0.00208 * E * E * s(2 * M)
      - 0.00111 * s(m - 2 * F) - 0.00057 * s(m + 2 * F) + 0.00056 * E * s(2 * m + M) - 0.00042 * s(3 * m) + 0.00042 * E * s(M + 2 * F) + 0.00038 * E * s(M - 2 * F) - 0.00024 * E * s(2 * m - M) - 0.00017 * s(O) + 0.000325 * s(299.77 + 0.107408 * k);
    return 2451550.09766 + 29.530588861 * k + 0.00015437 * T * T + c - deltaT(2000 + k / 12.3685);
  }
  const moonDay = (k, tz) => Math.floor(newMoon(k) + 0.5 + tz / 24);
  function sunLongitude(jd) {
    const T = (jd - 2451545) / 36525, M = (357.52911 + 35999.05029 * T - 0.0001537 * T * T) * RAD;
    const L = 280.46646 + 36000.76983 * T + 0.0003032 * T * T + (1.914602 - 0.004817 * T) * Math.sin(M) + (0.019993 - 0.000101 * T) * Math.sin(2 * M) + 0.000289 * Math.sin(3 * M);
    return mod(L - 0.00569 - 0.00478 * Math.sin((125.04 - 1934.136 * T) * RAD), 360);
  }
  // Cung 30 độ của Mặt Trời lúc 0 giờ địa phương của một ngày; sang cung mới nghĩa là có trung khí.
  const sector = (day, tz) => Math.floor(sunLongitude(day - 0.5 - tz / 24 + deltaT(2000 + (day - 2451545) / 365.25)) / 30);
  const kNear = (day) => Math.floor((day - 2451550.1) / 29.530588861);
  function kOf(day, tz) { let k = kNear(day) + 1; while (moonDay(k, tz) > day) k--; return k; }
  function kMonth11(y, tz) { const k = kOf(jdn(y, 12, 31), tz); return sector(moonDay(k, tz), tz) >= 9 ? k - 1 : k; }
  function solarToLunar(d, m, y, tz) {
    const z = tz == null ? TZ : tz, day = jdn(y, m, d), k = kOf(day, z), start = moonDay(k, z);
    let ay = y, a = kMonth11(y, z), b; if (k >= a) b = kMonth11(y + 1, z); else { b = a; ay = y - 1; a = kMonth11(ay, z); }
    const diff = k - a; let month = diff + 11, leap = false;
    if (b - a === 13) { let i = 1; while (i < 13 && sector(moonDay(a + i, z), z) !== sector(moonDay(a + i + 1, z), z)) i++; if (diff >= i) { month--; leap = diff === i; } }
    let year = ay + 1; if (month > 12) month -= 12; else if (month >= 11 && diff < 3) year = ay;
    return { day: day - start + 1, month, year, leap, yearName: canChiYear(year), dayName: CAN[mod(day + 9, 10)] + ' ' + CHI[mod(day + 1, 12)] };
  }
  const canChiYear = (y) => CAN[mod(y - 4, 10)] + ' ' + CHI[mod(y - 4, 12)];

  /* ---------- Ngày giờ ---------- */
  function parseDate(iso) { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || '')); if (!m) return null; const y = +m[1], mo = +m[2], d = +m[3], t = new Date(Date.UTC(y, mo - 1, d)); if (y < 1900 || y > 2199 || t.getUTCMonth() !== mo - 1 || t.getUTCDate() !== d) return null; return { y, m: mo, d, dow: t.getUTCDay() }; }
  function parseTime(s) { const m = /^(\d{1,2}):(\d{2})$/.exec(String(s || '')); return m && +m[1] < 24 && +m[2] < 60 ? { h: +m[1], i: +m[2] } : null; }
  const p2 = (n) => String(n).padStart(2, '0');
  const weekday = (iso) => { const p = parseDate(iso); return p ? THU[p.dow] : ''; };
  const dateText = (iso) => { const p = parseDate(iso); return p ? `${p2(p.d)}.${p2(p.m)}.${p.y}` : ''; };
  function lunarText(iso) { const p = parseDate(iso); if (!p) return ''; const l = solarToLunar(p.d, p.m, p.y); const th = l.month === 1 ? 'Giêng' : l.month === 12 ? 'Chạp' : l.month; return `Nhằm ngày ${l.day < 11 ? 'mùng ' + l.day : l.day} tháng ${th}${l.leap ? ' nhuận' : ''} năm ${l.yearName}`; }
  const SO = ['', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];
  function dayWords(n) { if (n <= 10) return 'mùng ' + SO[n]; const t = Math.floor(n / 10), u = n % 10; return (t === 1 ? 'mười' : SO[t] + ' mươi') + (u ? ' ' + (u === 5 ? 'lăm' : t > 1 && u === 1 ? 'mốt' : t > 1 && u === 4 ? 'tư' : SO[u]) : ''); }
  const monthWords = (n) => (n === 4 ? 'tư' : n > 10 ? 'mười ' + SO[n - 10] : SO[n]);
  /** 2027-04-18 -> { thu: 'Chủ nhật', ngay: 'mười tám', thang: 'tư', nam: 2027 } */
  const dateWords = (iso) => { const p = parseDate(iso); return p ? { thu: THU[p.dow], ngay: dayWords(p.d), thang: monthWords(p.m), nam: p.y } : null; };
  /** Thời điểm của lễ, tính theo giờ Việt Nam dù khách đang ở múi giờ nào. */
  function eventMs(ev) { const p = parseDate(ev && ev.date), t = parseTime(ev && ev.time); return p ? Date.UTC(p.y, p.m - 1, p.d, (t ? t.h : 0) - TZ, t ? t.i : 0) : NaN; }
  function countdown(target, now) { const s = Math.floor((target - now) / 1000); if (!(s > 0)) return { done: true, d: 0, h: 0, m: 0, s: 0 }; return { done: false, d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 }; }

  /* ---------- Chữ ---------- */
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"'`]/g, (c) => '&#' + c.charCodeAt(0) + ';');
  const clean = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u2028\u2029]/g, '').slice(0, n || 200);
  const words = (s) => String(s || '').trim().split(/\s+/).filter(Boolean);
  const shortName = (p) => { const s = String((p && p.short) || '').trim(); if (s) return s; const w = words(p && p.name); return (w.length >= 3 ? w.slice(-2) : w).join(' '); };
  const initial = (p) => { const w = words(shortName(p)); return w.length ? Array.from(w[w.length - 1])[0].toLocaleUpperCase('vi') : ''; };
  const plain = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');
  const slug = (s) => plain(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
  /** Chỉ nhận http và https; mọi thứ khác (javascript:, data:...) trả về chuỗi rỗng. */
  function safeUrl(s) { let t = String(s || '').trim(); if (!t) return ''; if (/^[a-z0-9-]+(\.[a-z0-9-]+)+([/?#]|$)/i.test(t)) t = 'https://' + t; if (!/^https?:\/\/[^\s"'<>`\\]+$/i.test(t)) return ''; return t.slice(0, 2000); }
  const couple = (d) => (d.first === 'bride' ? [d.bride, d.groom] : [d.groom, d.bride]);
  const coupleName = (d) => couple(d).map(shortName).filter(Boolean).join(' & ') || 'Cô dâu & Chú rể';
  const mainEvent = (d) => { const on = d.events.filter((e) => e.on); return on.find((e) => e.id === d.main) || on.find((e) => parseDate(e.date)) || on[0] || null; };

  /* ---------- Link riêng cho từng khách ----------
     #g= + base64url(UTF-8) + 2 ký tự kiểm tra. Link bị cắt cụt thì thiệp dùng lời mời chung, không hiện tên sai. */
  const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  const utf8 = (s) => { const u = unescape(encodeURIComponent(s)), a = []; for (let i = 0; i < u.length; i++) a.push(u.charCodeAt(i)); return a; };
  const check = (bytes) => { let h = 7; for (const b of bytes) h = (h * 131 + b) % 4093; return B64[h >> 6] + B64[h & 63]; };
  function encodeGuest(name) {
    const s = clean(name, 400).replace(/\s+/g, ' ').trim(); let t = Array.from(s).slice(0, 120).join(''); if (!t) return ''; try { encodeURIComponent(t); } catch (e) { t = t.replace(/[\ud800-\udfff]/g, ''); }
    const b = utf8(t); let o = ''; for (let i = 0; i < b.length; i += 3) { const n = (b[i] << 16) | ((b[i + 1] || 0) << 8) | (b[i + 2] || 0), k = Math.min(4, b.length - i + 1); for (let j = 0; j < k; j++) o += B64[(n >> (18 - 6 * j)) & 63]; } return o + check(b);
  }
  function decodeGuest(code) {
    const c = String(code || ''); if (!/^[A-Za-z0-9_-]{3,900}$/.test(c)) return ''; const body = c.slice(0, -2), b = []; let n = 0, bits = 0;
    for (const ch of body) { n = (n << 6) | B64.indexOf(ch); bits += 6; if (bits >= 8) { bits -= 8; b.push((n >> bits) & 255); n &= (1 << bits) - 1; } }
    if (check(b) !== c.slice(-2)) return ''; try { return decodeURIComponent(escape(String.fromCharCode.apply(null, b))); } catch (e) { return ''; }
  }
  const guestFromHash = (hash) => { const m = /[#&]g=([^&]*)/.exec(String(hash || '')); return m ? decodeGuest(m[1]) : ''; };
  const guestLink = (base, name) => { const u = safeUrl(base).replace(/#.*$/, ''), g = encodeGuest(name); return u && g ? u + '#g=' + g : ''; };
  function parseGuests(text) {
    const seen = new Set(), list = []; let dup = 0, long = 0;
    for (const raw of String(text || '').split(/\r\n|\r|\n/)) { let s = clean(raw.split('\t')[0], 1000).replace(/\s+/g, ' ').trim(); if (!s) continue; if (Array.from(s).length > 120) { long++; s = Array.from(s).slice(0, 120).join(''); } const k = s.toLocaleLowerCase('vi'); if (seen.has(k)) { dup++; continue; } seen.add(k); list.push(s); if (list.length >= 5000) break; }
    return { list, dup, long };
  }
  const TEMPLATE = 'Kính gửi {khách},\nChúng mình trân trọng mời {khách} tới dự lễ cưới của {đôi} vào {ngày}.\nThiệp mời ở đây: {link}';
  function guestMessage(tpl, d, name, link) { const ev = mainEvent(d) || {}, v = { 'khách': name, 'đôi': coupleName(d), 'ngày': ev.date ? `${weekday(ev.date).toLowerCase()}, ${dateText(ev.date)}` : 'ngày cưới', 'link': link }; const s = String(tpl || TEMPLATE).replace(/\{(khách|đôi|ngày|link)\}/gi, (m, k) => v[k.toLowerCase()]); return s.includes(link) || !link ? s : s + '\n' + link; }
  // Ô bắt đầu bằng = + - @ có thể bị Excel hiểu là công thức, nên thêm dấu nháy ở đầu.
  const cell = (s) => { let t = String(s == null ? '' : s); if (/^[=+\-@\t]/.test(t)) t = "'" + t; return /[",\n\r]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; };
  const csv = (rows) => '\ufeff' + rows.map((r) => r.map(cell).join(',')).join('\r\n') + '\r\n';

  /* ---------- Lời nhắn của khách và lịch ---------- */
  function rsvpText(d, f) {
    const L = [`Gửi ${coupleName(d)},`], n = Math.min(99, Math.max(1, Math.round(Number(f.count) || 1)));
    L.push(f.going === 'no' ? `${f.name} rất tiếc không tới dự được.` : `${f.name} sẽ tới dự, ${n} người.`); if (String(f.message || '').trim()) L.push('Lời chúc: ' + String(f.message).trim()); return L.join('\n');
  }
  const icsEsc = (s) => String(s || '').replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/([,;])/g, '\\$1');
  const icsTime = (ms) => new Date(ms).toISOString().replace(/[-:]|\.\d{3}/g, '');
  // Mỗi dòng .ics tối đa 75 byte, tính theo UTF-8 và không cắt giữa một ký tự.
  const fold = (line) => { const out = []; let cur = '', n = 0; for (const ch of line) { const b = utf8(ch).length; if (n + b > 73) { out.push(cur); cur = ' '; n = 1; } cur += ch; n += b; } out.push(cur); return out.join('\r\n'); };
  function ics(d, ev, now) {
    const t = eventMs(ev); if (!Number.isFinite(t)) throw new Error('Lễ này chưa có ngày'); const allDay = !parseTime(ev.time), ymd = (iso) => iso.replace(/-/g, '');
    const next = () => { const p = parseDate(ev.date); return new Date(Date.UTC(p.y, p.m - 1, p.d + 1)).toISOString().slice(0, 10); };
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//thiep-cuoi-tinh//VI', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT', `UID:${slug(coupleName(d)) || 'thiep'}-${ev.id}-${ymd(ev.date)}@thiep-cuoi-tinh`, 'DTSTAMP:' + icsTime(now),
      allDay ? 'DTSTART;VALUE=DATE:' + ymd(ev.date) : 'DTSTART:' + icsTime(t), allDay ? 'DTEND;VALUE=DATE:' + ymd(next()) : 'DTEND:' + icsTime(t + 3 * 3600000),
      'SUMMARY:' + icsEsc(`${ev.title}: ${coupleName(d)}`), 'LOCATION:' + icsEsc([ev.venue, ev.address].filter(Boolean).join(', ')), 'DESCRIPTION:' + icsEsc([lunarText(ev.date), safeUrl(ev.map)].filter(Boolean).join('\n')),
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEsc(ev.title), 'TRIGGER:-P1D', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].map(fold).join('\r\n') + '\r\n';
  }

  /* ---------- Dữ liệu ---------- */
  const THEMES = [
    { id: 'son-mai', name: 'Sơn mài', note: 'Đôi phượng thếp vàng, trăng khảm vỏ trứng' },
    { id: 'phap-lam', name: 'Pháp lam', note: 'Ô hộc tráng men, sen và mây xứ Huế' },
    { id: 'giay-do', name: 'Giấy dó', note: 'Trúc mực nho, khoảng trống, dấu son' },
    { id: 'phim-nhua', name: 'Phim nhựa', note: 'Ảnh tràn khung, tờ in liền của cuộn phim' }];
  const EVENTS = [['vu-quy', 'Lễ vu quy'], ['thanh-hon', 'Lễ thành hôn'], ['tiec', 'Tiệc cưới']];
  const person = () => ({ name: '', short: '', father: '', mother: '', home: '' }), bank = () => ({ bin: '', account: '', holder: '' });
  function blank() {
    return { v: 1, sample: false, theme: 'son-mai', first: 'groom', bride: person(), groom: person(), invite: 'Trân trọng kính mời', intro: 'Sự hiện diện của quý khách là niềm vui lớn của gia đình chúng tôi.',
      events: EVENTS.map(([id, title], i) => ({ id, title, on: i > 0, date: '', time: '', venue: '', address: '', map: '' })), main: 'tiec', story: [], photos: [], cover: '', art: true, music: null,
      gift: { on: false, note: 'Nếu ở xa không tới được, bạn có thể gửi lời mừng qua mã dưới đây.', bride: bank(), groom: bank() }, rsvp: { on: true, deadline: '', note: 'Bạn báo giúp để gia đình đón tiếp cho chu đáo.' }, thanks: 'Cảm ơn bạn đã chung vui cùng chúng mình.',
      send: { url: '', template: TEMPLATE, guests: '' } };
  }
  /** Dữ liệu mẫu: tên bịa, địa chỉ bịa, tài khoản toàn số 0. Ngày luôn ở tương lai, tránh tháng Bảy âm. */
  function sample(now) {
    const iso = (t) => new Date(t).toISOString().slice(0, 10); let t = now + 110 * DAY; while (new Date(t).getUTCDay() !== 0) t += DAY;
    for (let i = 0; i < 8; i++) { const p = parseDate(iso(t)); if (solarToLunar(p.d, p.m, p.y).month !== 7) break; t += 7 * DAY; }
    const y = new Date(t).getUTCFullYear(), d = blank(); d.sample = true;
    d.bride = { name: 'Lê Mai Khuê', short: '', father: 'Lê Văn Mẫu', mother: 'Hồ Thị Thử', home: 'Phường Mẫu, Huế' }; d.groom = { name: 'Phạm Đông Quân', short: '', father: 'Phạm Văn Ví', mother: 'Đinh Thị Dụ', home: 'Xã Thử, Quảng Trị' };
    Object.assign(d.events[0], { on: true, date: iso(t - DAY), time: '09:00', venue: 'Tư gia nhà gái', address: 'Số 0 đường Hoa Mẫu, phường Mẫu, Huế' });
    Object.assign(d.events[1], { date: iso(t), time: '08:30', venue: 'Tư gia nhà trai', address: 'Số 0 đường Lá Thử, xã Thử, Quảng Trị' });
    Object.assign(d.events[2], { date: iso(t), time: '17:30', venue: 'Nhà hàng Bến Mẫu', address: 'Số 0 đường Bờ Sông Mẫu, phường Mẫu, Huế', map: 'https://example.com/ban-do' });
    d.story = [{ when: String(y - 5), title: 'Chung một mái hiên', text: 'Trời mưa ở bến xe, hai người lạ đứng nhờ một mái hiên và chờ chung một chuyến.' }, { when: String(y - 3), title: 'Chuyến tàu ra Bắc', text: 'Lần đầu đi xa cùng nhau, hết pin điện thoại nên nói chuyện suốt đêm.' }, { when: String(y - 1), title: 'Lời hẹn', text: 'Trên cầu, lúc tan làm, không nến không hoa. Chỉ có một câu hỏi và một cái gật đầu.' }];
    d.gift = { on: true, note: d.gift.note, bride: { bin: '970436', account: '0000000000', holder: 'LE MAI KHUE' }, groom: { bin: '970422', account: '0000000000', holder: 'PHAM DONG QUAN' } };
    d.rsvp.deadline = iso(t - 14 * DAY); d.send = { url: '', template: TEMPLATE, guests: 'Anh Nam và gia đình\nChị Thảo\nCô chú Sáu\nNhóm bạn lớp 12A' }; return d;
  }
  /** Đọc dữ liệu lưu hoặc file sao lưu: chỉ lấy đúng trường, đúng kiểu, đúng độ dài. Trả null nếu không phải dữ liệu thiệp. */
  function normalize(x) {
    if (!x || typeof x !== 'object' || Array.isArray(x) || !x.bride || !x.groom || typeof x.bride !== 'object' || typeof x.groom !== 'object') return null;
    const d = blank(), o = (v) => (v && typeof v === 'object' ? v : {}), arr = (v) => (Array.isArray(v) ? v : []), str = (v, n) => (typeof v === 'string' || typeof v === 'number' ? clean(v, n) : ''), bool = (v, df) => (typeof v === 'boolean' ? v : df);
    const dt = (v) => (parseDate(v) ? v : ''), pc = (v) => { const n = Number(v); return Number.isFinite(n) ? Math.min(100, Math.max(0, Math.round(n))) : 50; };
    d.sample = x.sample === true; if (THEMES.some((t) => t.id === x.theme)) d.theme = x.theme; d.first = x.first === 'bride' ? 'bride' : 'groom';
    for (const k of ['bride', 'groom']) for (const f of Object.keys(d[k])) d[k][f] = str(x[k][f], 90);
    for (const [k, n] of [['invite', 120], ['intro', 400], ['thanks', 300]]) if (typeof x[k] === 'string') d[k] = clean(x[k], n);
    d.events.forEach((e) => { const s = o(arr(x.events).find((q) => q && q.id === e.id)); e.on = bool(s.on, e.on); e.title = str(s.title, 60) || e.title; e.date = dt(s.date); e.time = parseTime(s.time) ? s.time : ''; e.venue = str(s.venue, 120); e.address = str(s.address, 240); e.map = str(s.map, 2000); });
    if (EVENTS.some((e) => e[0] === x.main)) d.main = x.main; d.story = arr(x.story).slice(0, 20).map((s) => ({ when: str(o(s).when, 40), title: str(o(s).title, 80), text: str(o(s).text, 600) }));
    d.photos = arr(x.photos).slice(0, 60).filter((p) => p && /^[\w-]{1,40}$/.test(p.id)).map((p) => ({ id: p.id, x: pc(p.x), y: pc(p.y), w: Math.max(1, Math.round(Number(p.w)) || 1), h: Math.max(1, Math.round(Number(p.h)) || 1) }));
    d.cover = d.photos.some((p) => p.id === x.cover) ? x.cover : ''; d.art = bool(x.art, true); const mu = o(x.music); d.music = /^[\w-]{1,40}$/.test(mu.id || '') ? { id: mu.id, name: str(mu.name, 120), size: Math.max(0, Number(mu.size) || 0) } : null;
    const g = o(x.gift); d.gift.on = bool(g.on, false); if (typeof g.note === 'string') d.gift.note = clean(g.note, 300); for (const k of ['bride', 'groom']) { const s = o(g[k]); d.gift[k] = { bin: /^\d{6}$/.test(s.bin) ? s.bin : '', account: str(s.account, 24), holder: str(s.holder, 60) }; }
    const r = o(x.rsvp); d.rsvp.on = bool(r.on, true); d.rsvp.deadline = dt(r.deadline); if (typeof r.note === 'string') d.rsvp.note = clean(r.note, 300);
    const s = o(x.send); d.send.url = str(s.url, 2000); if (typeof s.template === 'string' && s.template.trim()) d.send.template = clean(s.template, 1500); d.send.guests = str(s.guests, 400000); return d;
  }
  /** Những chỗ còn thiếu trước khi gửi cho khách. */
  function missing(d) {
    const out = []; if (!words(d.bride.name).length) out.push({ at: 'doi', text: 'Chưa có tên cô dâu' }); if (!words(d.groom.name).length) out.push({ at: 'doi', text: 'Chưa có tên chú rể' });
    const on = d.events.filter((e) => e.on); if (!on.length) out.push({ at: 'le', text: 'Chưa bật buổi lễ nào' }); on.forEach((e) => { if (!parseDate(e.date)) out.push({ at: 'le', text: `${e.title} chưa có ngày` }); else if (!parseTime(e.time)) out.push({ at: 'le', text: `${e.title} chưa có giờ` }); if (!e.venue.trim() && !e.address.trim()) out.push({ at: 'le', text: `${e.title} chưa có địa điểm` }); if (e.map.trim() && !safeUrl(e.map)) out.push({ at: 'le', text: `${e.title}: link bản đồ phải bắt đầu bằng https://` }); });
    if (d.sample) out.push({ at: 'doi', text: 'Thiệp đang dùng dữ liệu mẫu' }); return out;
  }
  const LIMIT = 8 * 1024 * 1024, sizeText = (n) => (n < 1048576 ? Math.max(1, Math.round(n / 1024)) + ' KB' : (n / 1048576).toLocaleString('vi-VN', { maximumFractionDigits: 1 }) + ' MB');
  const fileName = (d) => 'thiep-cuoi-' + (couple(d).map((p) => slug(shortName(p))).filter(Boolean).join('-') || 'cua-chung-minh') + '.html';

  return { THEMES, TEMPLATE, LIMIT, solarToLunar, canChiYear, parseDate, parseTime, weekday, dateText, dateWords, lunarText, eventMs, countdown, esc, shortName, initial, plain, slug, safeUrl, couple, coupleName, mainEvent,
    encodeGuest, decodeGuest, guestFromHash, guestLink, parseGuests, guestMessage, csv, rsvpText, ics, blank, sample, normalize, missing, sizeText, fileName };
});
