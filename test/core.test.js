const { test } = require('node:test'), assert = require('node:assert/strict');
const C = require('../core.js'), K = require('../card.js'), Q = require('../lib/vietqr.js');
const NOW = Date.UTC(2026, 11, 25), lun = (y, m, d) => { const l = C.solarToLunar(d, m, y); return `${l.day}/${l.month}${l.leap ? 'n' : ''}/${l.year}`; };

test('âm lịch: mùng Một Tết từ 2020 đến 2030', () => {
  const TET = { 2020: [1, 25], 2021: [2, 12], 2022: [2, 1], 2023: [1, 22], 2024: [2, 10], 2025: [1, 29], 2026: [2, 17], 2027: [2, 6], 2028: [1, 26], 2029: [2, 13], 2030: [2, 2] };
  for (const y in TET) { const [m, d] = TET[y]; assert.equal(lun(+y, m, d), `1/1/${y}`); const t = new Date(Date.UTC(+y, m - 1, d - 1)); assert.match(lun(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()), new RegExp(`^(29|30)/12/${y - 1}$`)); }
});
test('âm lịch: những năm Tết Việt Nam khác Trung Quốc vì lệch một múi giờ', () => {
  assert.equal(lun(1985, 1, 21), '1/1/1985'); assert.equal(lun(2007, 2, 17), '1/1/2007'); assert.equal(lun(2030, 2, 2), '1/1/2030');
  const cn = C.solarToLunar(3, 2, 2030, 8); assert.deepEqual([cn.day, cn.month], [1, 1]);
});
test('âm lịch: tháng nhuận', () => {
  const want = { 2012: 4, 2014: 9, 2017: 6, 2020: 4, 2023: 2, 2025: 6, 2028: 5, 2031: 3, 2033: 11 }, got = {};
  for (let t = Date.UTC(2012, 0, 1); t < Date.UTC(2034, 5, 1); t += 864e5) { const D = new Date(t), l = C.solarToLunar(D.getUTCDate(), D.getUTCMonth() + 1, D.getUTCFullYear()); if (l.leap) got[l.year] = l.month; }
  assert.deepEqual(got, want);
});
test('âm lịch: ngày chạy liên tục, tháng chỉ có 29 hoặc 30 ngày, suốt 1980 đến 2060', () => {
  let p = null; for (let t = Date.UTC(1980, 0, 1); t < Date.UTC(2060, 0, 1); t += 864e5) { const D = new Date(t), l = C.solarToLunar(D.getUTCDate(), D.getUTCMonth() + 1, D.getUTCFullYear()); if (p && l.day !== p.day + 1) { assert.equal(l.day, 1, D.toISOString()); assert.ok(p.day === 29 || p.day === 30, D.toISOString() + ' ' + p.day); assert.ok(l.leap ? l.month === p.month : l.month === (p.month % 12) + 1, D.toISOString()); } p = l; }
});
test('âm lịch: khớp lịch chinese của ICU khi tính theo UTC+8, trừ các điểm sóc sát nửa đêm', () => {
  const f = new Intl.DateTimeFormat('en-u-ca-chinese', { timeZone: 'UTC', day: 'numeric', month: 'numeric', year: 'numeric' }); let bad = 0, n = 0;
  for (let t = Date.UTC(2015, 0, 1); t < Date.UTC(2050, 0, 1); t += 864e5) { const D = new Date(t), g = f.formatToParts(D), q = (k) => (g.find((x) => x.type === k) || {}).value, l = C.solarToLunar(D.getUTCDate(), D.getUTCMonth() + 1, D.getUTCFullYear(), 8); n++; if (`${l.day}/${l.month}${l.leap ? 'bis' : ''}/${l.year}` !== `${q('day')}/${q('month')}/${q('relatedYear')}`) bad++; }
  assert.ok(bad / n < 0.01, `${bad} ngày lệch trong ${n}`);
});
test('can chi của năm và của ngày', () => {
  assert.equal(C.canChiYear(2024), 'Giáp Thìn'); assert.equal(C.canChiYear(2025), 'Ất Tỵ'); assert.equal(C.canChiYear(2026), 'Bính Ngọ'); assert.equal(C.canChiYear(2027), 'Đinh Mùi'); assert.equal(C.canChiYear(1975), 'Ất Mão');
  assert.equal(C.solarToLunar(10, 2, 2024).dayName, 'Giáp Thìn'); // mùng Một Tết Giáp Thìn cũng là ngày Giáp Thìn
});
test('câu ngày âm: mùng, tháng Giêng, tháng Chạp, tháng nhuận, ngày sai', () => {
  assert.equal(C.lunarText('2026-02-17'), 'Nhằm ngày mùng 1 tháng Giêng năm Bính Ngọ'); assert.match(C.lunarText('2026-02-10'), /^Nhằm ngày 23 tháng Chạp năm Ất Tỵ$/); assert.match(C.lunarText('2025-08-10'), /tháng 6 nhuận năm Ất Tỵ/);
  for (const x of ['', null, '2026-02-30', '2026-13-01', 'abc', '26-1-1']) assert.equal(C.lunarText(x), '');
});
test('đọc ngày bằng chữ', () => {
  assert.deepEqual(C.dateWords('2027-04-18'), { thu: 'Chủ nhật', ngay: 'mười tám', thang: 'tư', nam: 2027 }); const w = (d) => C.dateWords(`2027-01-${String(d).padStart(2, '0')}`).ngay;
  assert.equal(w(4), 'mùng bốn'); assert.equal(w(10), 'mùng mười'); assert.equal(w(11), 'mười một'); assert.equal(w(15), 'mười lăm'); assert.equal(w(20), 'hai mươi'); assert.equal(w(21), 'hai mươi mốt'); assert.equal(w(24), 'hai mươi tư'); assert.equal(w(25), 'hai mươi lăm'); assert.equal(w(31), 'ba mươi mốt'); assert.equal(C.dateWords('2027-12-01').thang, 'mười hai');
});
test('giờ lễ và đếm ngược theo giờ Việt Nam', () => {
  const ms = C.eventMs({ date: '2027-04-18', time: '17:30' }); assert.equal(new Date(ms).toISOString(), '2027-04-18T10:30:00.000Z');
  assert.deepEqual(C.countdown(ms, ms - 90061000), { done: false, d: 1, h: 1, m: 1, s: 1 }); assert.equal(C.countdown(ms, ms).done, true); assert.equal(C.countdown(NaN, 0).done, true);
});
test('link riêng: đi một vòng vẫn nguyên dấu, emoji và ký tự lạ', () => {
  for (const n of ['Anh Nam và gia đình', 'Nguyễn Thị Ứng Ỷ', '👨‍👩‍👧‍👦 Nhà Bống 🎉', '<b>"Tí" & \'Tèo\'</b>', '東京 العربية', 'a']) { const u = C.guestLink('https://example.com/thiep.html?x=1#cu', n); assert.match(u, /^https:\/\/example\.com\/thiep\.html\?x=1#g=[A-Za-z0-9_-]+$/); assert.equal(C.guestFromHash(u.slice(u.indexOf('#'))), n); }
});
test('link riêng: bị cắt, bị sửa hoặc rác thì trả về rỗng chứ không hiện tên sai', () => {
  const g = C.encodeGuest('Anh Nam và gia đình'); for (let i = 1; i < g.length; i++) assert.equal(C.decodeGuest(g.slice(0, i)), ''); assert.equal(C.decodeGuest('A' + g.slice(1) + 'A'), ''); for (const x of ['', '%%%', '<script>', 'A'.repeat(5000), null]) assert.equal(C.decodeGuest(x), '');
  assert.equal(C.encodeGuest('   '), ''); assert.equal(C.decodeGuest(C.encodeGuest('\ud800Nam')), 'Nam'); assert.equal(Array.from(C.decodeGuest(C.encodeGuest('😀'.repeat(300)))).length, 120);
});
test('danh sách khách: dòng trống, trùng, cột Excel, 5000 dòng', () => {
  const g = C.parseGuests('Anh Nam\r\n\n  anh   nam \nChị Thảo\t0900\n'); assert.deepEqual(g.list, ['Anh Nam', 'Chị Thảo']); assert.equal(g.dup, 1);
  const t = Date.now(), big = C.parseGuests(Array.from({ length: 9000 }, (x, i) => 'Khách số ' + i).join('\n')); assert.equal(big.list.length, 5000); assert.ok(Date.now() - t < 1500);
});
test('tin nhắn cho khách và CSV', () => {
  const d = C.sample(NOW), link = 'https://example.com/#g=x', m = C.guestMessage(C.TEMPLATE, d, 'Anh $& Nam', link); assert.match(m, /Kính gửi Anh \$& Nam,/); assert.match(m, /Đông Quân & Mai Khuê/); assert.ok(m.endsWith(link)); assert.ok(C.guestMessage('Chào {khách}', d, 'A', link).endsWith(link));
  assert.equal(C.csv([['a', 'b"c', '=1+1', 'x\ny']]), '\ufeffa,"b""c",\'=1+1,"x\ny"\r\n');
});
test('lời nhắn phản hồi', () => {
  const d = C.sample(NOW); assert.equal(C.rsvpText(d, { name: 'Chị Thảo', count: '3', going: 'yes', message: ' Chúc mừng! ' }), 'Gửi Đông Quân & Mai Khuê,\nChị Thảo sẽ tới dự, 3 người.\nLời chúc: Chúc mừng!'); assert.match(C.rsvpText(d, { name: 'A', count: 'x', going: 'no', message: '' }), /rất tiếc không tới dự được\.$/); assert.match(C.rsvpText(d, { name: 'A', count: '-4', going: 'yes' }), /1 người/);
});
test('file lịch .ics: giờ UTC, thoát ký tự, dòng không quá 75 byte', () => {
  const d = C.sample(NOW), ev = Object.assign({}, d.events[2], { date: '2027-04-18', time: '17:30', venue: 'Nhà hàng; A, B\\C', address: 'Địa chỉ rất dài '.repeat(12) }), s = C.ics(d, ev, NOW);
  assert.match(s, /DTSTART:20270418T103000Z\r\n/); assert.match(s, /DTEND:20270418T133000Z/); assert.ok(s.replace(/\r\n /g, '').includes('Nhà hàng\\; A\\, B\\\\C')); for (const l of s.split('\r\n')) assert.ok(Buffer.byteLength(l) <= 75, l); assert.ok(!/[^\r]\n/.test(s));
  assert.match(C.ics(d, Object.assign({}, ev, { time: '' }), NOW), /DTSTART;VALUE=DATE:20270418\r\nDTEND;VALUE=DATE:20270419/); assert.throws(() => C.ics(d, { title: 'x' }, NOW), /chưa có ngày/);
});
test('link bản đồ: chỉ http và https', () => {
  assert.equal(C.safeUrl('https://maps.example.com/a?b=1'), 'https://maps.example.com/a?b=1'); assert.equal(C.safeUrl('maps.example.com/a'), 'https://maps.example.com/a'); for (const x of ['javascript:alert(1)', 'data:text/html,x', 'https://a.vn/"onclick=', ' ', 'file:///etc', 'vbscript:x', 'https://a b']) assert.equal(C.safeUrl(x), '');
});
test('tên ngắn, chữ cái trên ấn, tên file', () => {
  assert.equal(C.shortName({ name: 'Phạm Đông Quân' }), 'Đông Quân'); assert.equal(C.shortName({ name: 'Lê An' }), 'Lê An'); assert.equal(C.shortName({ name: 'x', short: ' Bống ' }), 'Bống'); assert.equal(C.initial({ name: 'Trần Thị Ánh' }), 'Á'); const d = C.sample(NOW); assert.equal(C.fileName(d), 'thiep-cuoi-dong-quan-mai-khue.html'); assert.equal(C.fileName(C.blank()), 'thiep-cuoi-cua-chung-minh.html');
});
test('dữ liệu mẫu: chủ nhật ở tương lai, tránh tháng Bảy âm, tài khoản toàn số 0', () => {
  for (let i = 0; i < 40; i++) { const now = NOW + i * 13 * 864e5, d = C.sample(now), p = C.parseDate(d.events[2].date); assert.equal(p.dow, 0); assert.ok(C.eventMs(d.events[2]) > now + 90 * 864e5); assert.notEqual(C.solarToLunar(p.d, p.m, p.y).month, 7); assert.equal(d.gift.bride.account, '0000000000'); assert.equal(d.gift.groom.account, '0000000000'); }
});
test('đọc bản sao lưu: rác bị từ chối, trường lạ bị bỏ, giá trị sai bị sửa', () => {
  for (const x of [null, 1, 'x', [], {}, { bride: 1, groom: 2 }]) assert.equal(C.normalize(x), null); const d = C.sample(NOW); assert.deepEqual(C.normalize(JSON.parse(JSON.stringify(d))), d);
  const n = C.normalize({ bride: { name: 'A'.repeat(999), x: 1 }, groom: { name: {} }, theme: 'zz', events: [{ id: 'tiec', on: 'yes', date: '2027-02-31', time: '99:99' }], photos: [{ id: '../x' }, { id: 'ok1', x: 900, y: 'a' }], cover: 'zz', gift: { bride: { bin: 'abc' } }, __proto__: { hack: 1 } });
  assert.equal(n.bride.name.length, 90); assert.equal(n.groom.name, ''); assert.equal(n.theme, 'son-mai'); assert.equal(n.events[2].date, ''); assert.equal(n.events[2].time, ''); assert.deepEqual(n.photos, [{ id: 'ok1', x: 100, y: 50, w: 1, h: 1 }]); assert.equal(n.gift.bride.bin, ''); assert.equal(n.bride.x, undefined);
});
test('nhắc chỗ còn thiếu', () => { const m = C.missing(C.blank()).map((x) => x.text); assert.ok(m.includes('Chưa có tên cô dâu')); assert.ok(m.includes('Tiệc cưới chưa có ngày')); const d = C.sample(NOW); d.sample = false; assert.deepEqual(C.missing(d), []); d.events[2].map = 'javascript:x'; assert.match(C.missing(d)[0].text, /link bản đồ/); });

const EVIL = `<img src=x onerror="window.__hack=1">'"\`</script><script>window.__hack=1</script>`;
function evil(theme) { const d = C.sample(NOW); d.theme = theme; for (const k of ['bride', 'groom']) { for (const f in d[k]) d[k][f] = EVIL; d.gift[k].holder = EVIL; } d.invite = d.intro = d.thanks = d.gift.note = d.rsvp.note = EVIL; d.events.forEach((e) => { e.title = e.venue = e.address = EVIL; e.map = 'javascript:window.__hack=1'; }); d.story.forEach((s) => { s.when = s.title = s.text = EVIL; }); return d; }

for (const { id } of C.THEMES) {
  test(`thiệp ${id}: mọi ô nhập đều được thoát ký tự, không có tài nguyên ngoài`, () => {
    const qr = { bride: Q.svg(Q.payload({ bin: '970436', account: '0000000000' })), groom: '', brideBank: 'x' }, h = K.page(evil(id), { qr, guest: EVIL }); assert.ok(!h.includes('<img src=x')); assert.ok(!h.includes('javascript:window')); assert.equal((h.match(/<script/g) || []).length, 2 + 0, 'chỉ có script của thiệp');
    const g = K.page(C.sample(NOW), { qr }); assert.ok(!/<(script|img|link|iframe|audio|source|use|image)\b[^>]*\s(src|href)="(?!data:|#)/i.test(g)); assert.ok(!/(?<![\w])url\((?!["']?(data:|#))/i.test(g)); assert.ok(!/@import/.test(g)); assert.match(g, /default-src 'none'/);
  });
  test(`thiệp ${id}: thiệp gần như trống vẫn dựng được`, () => { const d = C.blank(); d.theme = id; d.art = false; d.events.forEach((e) => { e.on = false; }); const r = K.render(d, {}); assert.match(r.hero, /Chú rể[\s\S]*Cô dâu/); assert.equal(r.le.includes('undefined'), false); for (const k in r) assert.ok(!/undefined|NaN|null/.test(r[k]), k); });
}
