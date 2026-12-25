/* card.js: dựng thiệp. Một nguồn duy nhất cho khung xem trước và file xuất ra, nên thấy sao thì gửi vậy.
   render(data, opts)  -> { bia, hero, ... } từng đoạn HTML (chuỗi, đã thoát ký tự)
   page(data, opts)    -> cả trang HTML độc lập
   run(...)            -> phần chạy trong thiệp; được chép nguyên văn vào file xuất ra. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(require('./core.js'), require('./art.js'), require('./card-css.js'));
  else root.ThiepCard = make(root.ThiepCore, root.ThiepArt, root.ThiepCss);
})(typeof self !== 'undefined' ? self : this, function (C, A, CSS) {
  'use strict';
  const e = C.esc, has = (s) => !!String(s || '').trim();
  const ic = (d) => `<svg class="ic" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const I = { map: ic('M12 21s-6.500-5.700-6.500-11a6.500 6.500 0 0 1 13 0c0 5.300-6.500 11-6.500 11zM12 12.300a2.300 2.300 0 1 0 0-4.600 2.300 2.300 0 0 0 0 4.600z'), cal: ic('M4.500 6.500h15v13h-15zM4.500 10.500h15M8.500 4v4M15.500 4v4M12 13v4M10 15h4'), copy: ic('M9 9h10.500v10.500H9zM15 9V4.500H4.500V15H9'), send: ic('M4 12l16-7.500-5 16-3.500-6.500zM11.500 14L20 4.500'), x: ic('M6 6l12 12M18 6L6 18'), left: ic('M14.500 5.500L8 12l6.500 6.500'), right: ic('M9.500 5.500L16 12l-6.500 6.500'), on: ic('M4.500 9.500v5h3.500l5 4v-13l-5 4zM16 9a4.200 4.200 0 0 1 0 6M18.300 6.500a7.800 7.800 0 0 1 0 11'), off: ic('M4.500 9.500v5h3.500l5 4v-13l-5 4zM16.500 9.500l5 5M21.500 9.500l-5 5') };
  const size = (s) => { const n = Array.from(s).length; return n <= 9 ? 's' : n <= 13 ? 'm' : n <= 19 ? 'l' : 'x'; };
  const p2 = (n) => String(n).padStart(2, '0');

  function model(d, o) {
    const [a, b] = C.couple(d), nm = (p, df) => C.shortName(p) || df, side = (p) => (p === d.groom ? 'Nhà trai' : 'Nhà gái'), role = (p) => (p === d.groom ? 'Chú rể' : 'Cô dâu');
    const A1 = nm(a, role(a)), B1 = nm(b, role(b)), ev = C.mainEvent(d), dt = ev && C.parseDate(ev.date), real = d.photos.map((p, i) => Object.assign({ src: o.src ? o.src(p.id) : '' }, p, { i })).filter((p) => p.src);
    const cover = real.find((p) => p.id === d.cover) || real[0] || null, album = real.length ? real : d.art ? Array.from({ length: A.SCENES }, (x, i) => ({ art: i, i })) : [];
    return { d, o, a, b, A1, B1, len: size(A1.length > B1.length ? A1 : B1), side, role, ev, dt, date: ev ? C.dateText(ev.date) : '', cover, album, evs: d.events.filter((x) => x.on), greet: has(d.invite) ? d.invite : 'Trân trọng kính mời', guest: o.guest || 'Quý khách' };
  }
  /* ref: ảnh này đã có trong phần album, nên file xuất ra chỉ ghi số thứ tự, tránh nhúng một ảnh nhiều lần */
  const pic = (v, p, alt, ref) => (p && p.src ? `<img ${ref && !v.o.live ? `data-nhu="${p.i}"` : `src="${e(p.src)}"`} alt="${e(alt || 'Ảnh cưới')}" width="${p.w}" height="${p.h}" style="object-position:${p.x}% ${p.y}%" decoding="async">` : A.scene(p ? p.art : 0, v.d.theme));
  const names = (v, tag, joiner) => `<${tag} class="ten" data-len="${v.len}"><span class="ta">${e(v.A1)}</span> <span class="va">${joiner || 'và'}</span> <span class="tb">${e(v.B1)}</span></${tag}>`;
  const kinh = (v) => `<p class="moi"><span>${e(v.greet)}</span> <b data-khach>${e(v.guest)}</b></p>`;
  const when = (x) => { const t = C.parseTime(x.time); return t ? `${p2(t.h)}:${p2(t.i)}` : ''; };
  const parents = (v, p) => { const L = [has(p.father) && `<span>Ông ${e(p.father)}</span>`, has(p.mother) && `<span>Bà ${e(p.mother)}</span>`].filter(Boolean); return `<div class="nha"><h3>${v.side(p)}</h3>${L.length ? `<p class="ong-ba">${L.join('')}</p>` : ''}${has(p.home) ? `<p class="que">${e(p.home)}</p>` : ''}</div>`; };
  const kids = (v) => `<div class="doi">${[v.a, v.b].map((p) => `<p><span>${v.role(p)}</span> <b>${e(has(p.name) ? p.name : C.shortName(p) || '…')}</b></p>`).join('')}</div>`;
  const clock = (v) => (v.dt ? `<div class="dem" data-dem="${C.eventMs(v.ev)}" role="timer" aria-label="Thời gian còn lại tới ngày cưới">${[['d', 'ngày'], ['h', 'giờ'], ['m', 'phút'], ['s', 'giây']].map((x) => `<p><b data-c="${x[0]}">0</b><span>${x[1]}</span></p>`).join('')}</div>` : '');
  const events = (v, extra) => v.evs.map((x, i) => { const u = C.safeUrl(x.map), t = when(x), p = C.parseDate(x.date); return `<article class="le" data-in>${extra ? extra(x, i) : ''}<div class="gio">${t ? `<b>${t}</b>` : ''}<span>${p ? `${C.weekday(x.date)}<i class="phay">, </i><br>${p2(p.d)}.${p2(p.m)}.${p.y}` : 'Ngày giờ báo sau'}</span></div><div class="noi"><h3>${e(x.title)}</h3>${has(x.venue) ? `<p class="cho">${e(x.venue)}</p>` : ''}${has(x.address) ? `<p>${e(x.address)}</p>` : ''}${p ? `<p class="am">${C.lunarText(x.date)}</p>` : ''}<p class="nut-le">${u ? `<a class="nut" href="${e(u)}" target="_blank" rel="noopener noreferrer">${I.map}Mở bản đồ</a>` : ''}${p ? `<button type="button" class="nut can-js" data-ics="${i}">${I.cal}Thêm vào lịch</button>` : ''}</p></div></article>`; }).join('');
  const story = (v, extra) => v.d.story.filter((s) => has(s.title) || has(s.text)).map((s, i) => `<li data-in>${extra ? extra(s, i) : ''}<div class="chuyen"><b class="nam">${e(s.when)}</b><h3>${e(s.title)}</h3><p>${e(s.text)}</p></div></li>`).join('');
  const photos = (v, wrap) => v.album.map((p, i) => { const k = p.src ? (p.w > p.h * 1.15 ? 'ngang' : 'doc') : 'doc'; return `<button type="button" class="anh ${k}" data-anh="${i}" data-in aria-label="Xem ảnh ${i + 1} trên ${v.album.length}">${wrap ? wrap(p, i) : ''}<span class="khung">${pic(v, p, `Ảnh cưới ${i + 1}`)}</span></button>`; }).join('');
  function gift(v) { const g = v.d.gift, q = v.o.qr || {}; const cards = [v.a, v.b].map((p) => { const k = p === v.d.groom ? 'groom' : 'bride', b = g[k]; if (!has(b.account) || !q[k]) return ''; const mau = /^0+$/.test(b.account); return `<div class="qr"><h3>${v.side(p)}</h3><div class="ma${mau ? ' mau' : ''}">${q[k]}${mau ? '<span class="dau-mau">MẪU</span>' : ''}</div><p class="tk"><span>${e(q[k + 'Bank'] || '')}</span><b>${e(b.account)}</b><span>${e(b.holder)}</span></p><button type="button" class="nut can-js" data-tk="${e(b.account)}">${I.copy}<span>Chép số tài khoản</span></button></div>`; }).join('');
    return cards ? `<div class="mung-loi" data-in><h2>Lời mừng</h2>${has(g.note) ? `<p>${e(g.note)}</p>` : ''}</div><details class="mung" data-in><summary class="nut to">Mở mã mừng cưới</summary><div class="hai-ma">${cards}</div></details>` : ''; }
  function rsvp(v) { const r = v.d.rsvp; if (!r.on) return ''; const dl = C.dateText(r.deadline); return `<div class="hoi-loi" data-in><h2>Bạn tới chứ?</h2>${has(r.note) ? `<p>${e(r.note)}</p>` : ''}${dl ? `<p class="han">Xin báo trước ngày ${dl}</p>` : ''}</div>
<form class="phieu can-js" data-in novalidate><p class="truong"><label for="h-ten">Tên của bạn</label><input id="h-ten" name="name" maxlength="120" autocomplete="name"></p>
<fieldset class="di"><legend>Bạn có tới dự được không?</legend><label><input type="radio" name="going" value="yes" checked><span>Mình sẽ tới</span></label><label><input type="radio" name="going" value="no"><span>Tiếc quá, không tới được</span></label></fieldset>
<div class="truong"><label for="h-so">Số người</label><span class="buoc"><button type="button" data-so="-1" aria-label="Bớt một người">−</button><input id="h-so" name="count" inputmode="numeric" value="1" maxlength="2"><button type="button" data-so="1" aria-label="Thêm một người">+</button></span></div>
<p class="truong"><label for="h-chuc">Lời chúc</label><textarea id="h-chuc" name="message" rows="3" maxlength="600"></textarea></p><p class="loi" role="alert" hidden></p><button class="nut to" type="submit">Soạn lời nhắn</button>
<div class="ket" hidden><label for="h-ket">Lời nhắn đã soạn. Gửi lại cho cô dâu chú rể nhé:</label><textarea id="h-ket" rows="5" readonly></textarea><p class="nut-le"><button type="button" class="nut" data-chia>${I.send}Gửi lời nhắn</button><button type="button" class="nut" data-chep>${I.copy}<span>Chép lời nhắn</span></button></p><p class="bao" aria-live="polite"></p></div></form><p class="khong-js">Bạn nhắn lại cho cô dâu chú rể tên và số người tới dự nhé.</p>`; }
  const thanks = (v, x) => `${x || ''}<p class="cam-on" data-in>${e(v.d.thanks)}</p>${names(v, 'p')}${v.date ? `<p class="ngay-cuoi">${v.date}</p>` : ''}${v.d.sample ? '<p class="ghi-mau">Thiệp mẫu. Tên, địa chỉ và tài khoản trong thiệp đều không có thật.</p>' : ''}`;
  const intro = (v) => (has(v.d.intro) ? `<p class="loi-dan" data-in>${e(v.d.intro)}</p>` : '');
  const mo = (inner, label) => `<button type="button" class="mo" data-mo>${inner}<span class="nhan">${label}</span></button>`;

  /* ---------- Bốn bố cục ---------- */
  const T = {
    'son-mai': (v) => ({
      bia: `${A.lacquerDefs()}<div class="canh trai">${A.lacquerHalf()}</div><div class="canh phai">${A.lacquerHalf(true)}</div><i class="bong" aria-hidden="true"></i><div class="chu">${kinh(v)}${names(v, 'p')}<p class="ngay">${v.date}</p></div>${mo(A.moonSvg(), 'Chạm vào trăng để mở thiệp')}`,
      hero: `<i class="bong" aria-hidden="true"></i><div class="hero-l"><h1 class="ten" data-len="${v.len}"><span class="ta" data-in>${e(v.A1)}</span> <span class="trang-o" aria-hidden="true">${A.moonSvg()}</span><span class="va">và</span> <span class="tb" data-in>${e(v.B1)}</span></h1></div>${kinh(v)}${intro(v)}`,
      nha: `<i class="nep"></i><div class="hai" data-in>${parents(v, v.a)}${parents(v, v.b)}</div><p class="tin" data-in>trân trọng báo tin lễ cưới của con chúng tôi</p>${kids(v)}`,
      ngay: v.dt ? `<div class="so-ngay" data-in><svg viewBox="0 0 300 200" role="img" aria-label="Ngày ${v.dt.d}"><defs><pattern id="vo" width="150" height="150" patternUnits="userSpaceOnUse">${A.shellTile(150, 210, '#1c0a07', 5).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</pattern></defs><text x="150" y="172" text-anchor="middle" fill="url(#vo)" font-size="216" font-weight="800" font-family="Playfair Display, Georgia, serif">${p2(v.dt.d)}</text></svg></div><p class="thang" data-in><span>${C.weekday(v.ev.date)}</span> <b>Tháng ${v.dt.m}, ${v.dt.y}</b></p><p class="am" data-in>${C.lunarText(v.ev.date)}</p>${clock(v)}` : '',
      le: `<h2 data-in>Lễ và tiệc</h2>${events(v)}`,
      chuyen: story(v) && `<h2 data-in>Chuyện hai đứa</h2><ol>${story(v)}</ol>`,
      anh: v.album.length ? `<div class="luoi">${photos(v)}</div>` : '',
      mung: gift(v), hoi: rsvp(v), ket: thanks(v, A.plumeRule()) }),
    'phap-lam': (v) => ({
      bia: `<div class="binh"><div class="o may">${A.lamSky()}${A.lamCloudTall().replace('class="pic"', 'class="pic doc"')}</div><div class="o tru t1">${A.lamBud()}</div><div class="o giua">${kinh(v)}${names(v, 'p')}<p class="ngay">${v.date}</p></div><div class="o tru t2">${A.lamBud(true)}</div><div class="o sen">${A.lamPond()}</div></div>${mo('', 'Mở bình phong')}`,
      hero: `<div class="o tho ten-o" data-in>${names(v, 'h1')}</div><div class="o hoa sen" data-in>${A.lamPond()}</div><div class="o san moi-o" data-in>${kinh(v)}</div><div class="o hoa cot1" data-in>${A.lamCloudTall()}</div>${has(v.d.intro) ? `<div class="o ngoc dan-o" data-in>${intro(v).replace(' data-in', '')}</div>` : ''}`,
      nha: `<div class="o tho" data-in>${parents(v, v.a)}</div><div class="o hoa cot2" data-in>${A.lamBud()}</div><div class="o tho" data-in>${parents(v, v.b)}</div><div class="o lam tin-o" data-in><p class="tin">trân trọng báo tin lễ cưới của con chúng tôi</p>${kids(v)}</div>`,
      ngay: v.dt ? `<div class="o san so" data-in><b>${p2(v.dt.d)}</b><span>${C.weekday(v.ev.date)}</span></div><div class="o ngoc so" data-in><b>${p2(v.dt.m)}</b><span>Tháng</span></div><div class="o tho so" data-in><b>${v.dt.y}</b><span>Năm</span></div><div class="o hoa may" data-in>${A.lamSky()}</div><div class="o tho am-o" data-in><p class="am">${C.lunarText(v.ev.date)}</p>${clock(v)}</div>` : '',
      le: events(v).replace(/class="le"/g, 'class="o tho le"'),
      chuyen: story(v) && v.d.story.filter((s) => has(s.title) || has(s.text)).map((s, i) => `<div class="o tho chuyen" data-in><b class="nam">${e(s.when)}</b><h3>${e(s.title)}</h3><p>${e(s.text)}</p></div><div class="o hoa" data-in>${i % 3 === 1 ? A.lamBud(true) : i % 3 === 2 ? A.lamPond() : A.lamCloudTall(true)}</div>`).join(''),
      anh: v.album.length ? photos(v).replace(/class="anh/g, 'class="o anh') : '',
      mung: gift(v) && `<div class="o san" data-g>${gift(v)}</div>`, hoi: rsvp(v) && `<div class="o tho" data-g>${rsvp(v)}</div>`, ket: `<div class="o lam">${thanks(v)}</div><div class="o hoa song">${A.lamWave()}</div>` }),
    'giay-do': (v) => { const w = v.ev && C.dateWords(v.ev.date), sl = () => A.seal(C.initial(v.a) || 'R', C.initial(v.b) || 'D', e); return {
      bia: `${A.bamboo('m1')}<div class="chu">${kinh(v)}${names(v, 'p')}<p class="ngay">${v.date}</p></div>${mo(sl(), 'Chạm vào ấn để mở thiệp')}`,
      hero: `<div class="truc-o">${A.bamboo('m2')}</div><div class="cot"><h1 class="ten" data-len="${v.len}"><span class="ta" data-in>${e(v.A1)}</span> <span class="va" data-in>cùng</span> <span class="tb" data-in>${e(v.B1)}</span></h1>${kinh(v)}${intro(v)}</div>`,
      nha: `<div class="cau-o" data-in>${A.arecaBetel()}</div><div class="cot"><div data-in>${parents(v, v.a)}</div><div data-in>${parents(v, v.b)}</div><p class="tin" data-in>trân trọng báo tin lễ cưới của con chúng tôi</p>${kids(v)}</div>`,
      ngay: w ? `<div class="cot"><p class="chu-ngay" data-in><span>${w.thu}</span><span>ngày ${w.ngay}</span><span>tháng ${w.thang}</span><span>năm ${w.nam}</span></p><p class="am" data-in>${C.lunarText(v.ev.date)}</p>${clock(v)}</div>` : '',
      le: `<div class="cot">${events(v)}</div>`,
      chuyen: story(v) && `<ol class="cot">${story(v)}</ol>`,
      anh: v.album.length ? photos(v) : '',
      mung: gift(v) && `<div class="cot">${gift(v)}</div>`, hoi: rsvp(v) && `<div class="cot">${rsvp(v)}</div>`, ket: `<div class="cot">${thanks(v)}<div class="an-cuoi" data-in>${sl()}</div></div>` }; },
    'phim-nhua': (v) => { const c0 = v.cover || { art: 0 }, edge = `<i class="lo" aria-hidden="true"></i>`, tx = v.date || 'Ngày cưới'; return {
      bia: `<div class="nen">${pic(v, c0, 'Ảnh bìa', true)}</div><i class="kinh" aria-hidden="true"></i><div class="chu">${kinh(v)}${names(v, 'p', '&amp;')}<p class="ngay">${v.date}</p></div>${mo('<i class="cua"></i>', 'Bấm máy để mở thiệp')}`,
      hero: `<div class="day">${edge}<div class="nen">${pic(v, c0, 'Ảnh cưới', true)}</div>${edge}<p class="mep" aria-hidden="true"><span>1</span><span>${tx}</span><span>1A</span></p></div><h1 class="ten" data-len="${v.len}"><span class="ta" data-in>${e(v.A1)}</span> <span class="va">&amp;</span> <span class="tb" data-in>${e(v.B1)}</span></h1><div class="duoi">${kinh(v)}${intro(v)}</div>`,
      nha: `<div class="hai">${parents(v, v.a)}${parents(v, v.b)}</div><p class="tin" data-in>trân trọng báo tin lễ cưới của con chúng tôi</p>${kids(v)}`,
      ngay: v.dt ? `<p class="to-dung" data-in>${p2(v.dt.d)}.${p2(v.dt.m)}</p><div class="duoi"><p class="thang" data-in>${C.weekday(v.ev.date)}, năm ${v.dt.y}</p><p class="am" data-in>${C.lunarText(v.ev.date)}</p>${clock(v)}</div>` : '',
      le: events(v),
      chuyen: story(v) && `<div class="day truot" tabindex="0" role="group" aria-label="Chuyện hai đứa, vuốt ngang để xem"><ol>${story(v, (s, i) => `${edge}<span class="khung">${pic(v, v.album.length ? v.album[(i + 1) % v.album.length] : { art: i + 1 }, 'Ảnh cưới', true)}</span>${edge}`)}</ol></div>`,
      anh: v.album.length ? `<div class="to-in">${photos(v, (p, i) => `<i class="lo" aria-hidden="true"></i>`).replace(/<\/span><\/button>/g, () => '</span><i class="lo" aria-hidden="true"></i></button>')}<svg class="but-chi" viewBox="0 0 200 240" aria-hidden="true"><path fill="none" stroke="#c23a22" stroke-width="5" stroke-linecap="round" d="M168 34C126 6 52 10 24 62S14 196 66 222S176 214 188 150S176 44 118 20"/></svg></div>` : '',
      mung: gift(v), hoi: rsvp(v), ket: thanks(v) }; } };
  const ORDER = ['hero', 'nha', 'ngay', 'le', 'chuyen', 'anh', 'mung', 'hoi', 'ket'];
  const LABEL = { hero: 'Đôi mình', nha: 'Gia đình', ngay: 'Ngày cưới', le: 'Lễ và tiệc', chuyen: 'Chuyện hai đứa', anh: 'Ảnh', mung: 'Mừng cưới', hoi: 'Phản hồi', ket: 'Lời cảm ơn' };
  function render(d, o) { const v = model(d, o || {}), r = T[d.theme](v), out = { bia: r.bia }; ORDER.forEach((k) => { out[k] = r[k] || ''; }); return out; }

  /* ---------- Dữ liệu nhỏ mà thiệp cần khi chạy ---------- */
  const lite = (d) => ({ theme: d.theme, first: d.first, bride: { name: d.bride.name, short: d.bride.short }, groom: { name: d.groom.name, short: d.groom.short }, events: d.events.filter((x) => x.on).map((x) => Object.assign({}, x, { map: C.safeUrl(x.map) })), main: d.main });
  const safeJson = (x) => JSON.stringify(x).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
  const BG = { 'son-mai': '#160807', 'phap-lam': '#1f3f95', 'giay-do': '#e6e4da', 'phim-nhua': '#141413' };

  function page(d, o) {
    const q = o || {}, r = render(d, q), v = model(d, q), title = `${C.coupleName(d)}${v.date ? ', ' + v.date : ''}`, desc = `${v.greet} tới dự lễ cưới của ${C.coupleName(d)}${v.ev && v.ev.venue ? ' tại ' + v.ev.venue : ''}.`;
    const fav = A.uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path fill="${BG[d.theme]}" d="M0 0h32v32H0z"/><path d="M12 9a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 9a7 7 0 1 0 0 14 7 7 0 0 0 0-14z" fill="none" stroke="${d.theme === 'giay-do' ? '#b8241b' : '#e9cf92'}" stroke-width="2"/></svg>`);
    return `<!doctype html>
<html lang="vi" data-mau="${d.theme}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data: blob:; media-src data: blob:; font-src data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'none'; form-action 'none'; base-uri 'none'">
<title>${e(title)}</title><meta name="description" content="${e(desc)}"><meta property="og:title" content="${e('Thiệp cưới ' + title)}"><meta property="og:description" content="${e(desc)}"><meta property="og:type" content="website"><meta name="theme-color" content="${BG[d.theme]}"><meta name="referrer" content="no-referrer"><link rel="icon" href="${fav}">
<style>${q.fonts || ''}\n${CSS.base}\n${CSS[d.theme]}</style><script>document.documentElement.className='js'</script></head>
<body class="${d.theme}">
<div class="bia" data-s="bia">${r.bia}</div>
<main id="thiep">${ORDER.map((k) => `<section class="s s-${k}" data-s="${k}" data-g aria-label="${LABEL[k]}"${r[k] ? '' : ' hidden'}>${r[k]}</section>`).join('\n')}</main>
<dialog class="xem" aria-label="Xem ảnh"><button type="button" class="tron dong" data-dong aria-label="Đóng">${I.x}</button><div class="lon"></div><button type="button" class="tron lui" data-buoc="-1" aria-label="Ảnh trước">${I.left}</button><button type="button" class="tron toi" data-buoc="1" aria-label="Ảnh sau">${I.right}</button><p class="dem-anh" aria-live="polite"></p></dialog>
${q.music ? `<audio id="nhac" loop preload="none" src="${e(q.music)}"></audio><button type="button" class="tron nhac can-js" aria-pressed="false" aria-label="Bật nhạc"><span class="i-on">${I.on}</span><span class="i-off">${I.off}</span></button>` : ''}
<script>(${run.toString()})(window,(${C.source})(),${safeJson(lite(d))},${q.live ? 'true' : 'false'})</script>
</body></html>`;
  }

  /* =====================================================================
     Phần chạy trong thiệp. Hàm này được chép nguyên văn, nên không dùng biến nào ở ngoài.
     Nếu nó lỗi hoặc trình duyệt tắt JavaScript, bìa không hiện và toàn bộ nội dung vẫn đọc được.
     ===================================================================== */
  function run(w, C, D, live) {
    'use strict';
    const doc = w.document, root = doc.documentElement, $ = (s, r) => (r || doc).querySelector(s), $$ = (s, r) => Array.from((r || doc).querySelectorAll(s)), theme = D.theme;
    const mq = w.matchMedia ? w.matchMedia('(prefers-reduced-motion: reduce)') : { matches: true }, still = () => mq.matches || !w.Element.prototype.animate;
    const OUT = 'cubic-bezier(.16,1,.3,1)', INOUT = 'cubic-bezier(.7,0,.2,1)';
    const go = (el, k, o) => (el && !still() ? el.animate(k, Object.assign({ duration: 800, easing: OUT, fill: 'backwards' }, o)) : null), done = (a) => (a ? a.finished.catch(() => {}) : Promise.resolve());

    $$('img[data-nhu]').forEach((n) => { const s = $(`.s-anh [data-anh="${n.dataset.nhu}"] img`); if (s) n.src = s.src; });

    /* --- tên khách trong link #g= --- */
    const guest = C.guestFromHash(w.location && w.location.hash), putGuest = (r) => { if (guest) $$('[data-khach]', r).forEach((n) => { n.textContent = guest; }); }; putGuest();
    if (guest) { const t = $('#h-ten'); if (t) t.value = guest; }

    /* --- nhạc: chỉ chạy sau khi khách chạm mở thiệp --- */
    const au = $('#nhac'), nb = $('.nhac'); let fade = 0;
    const mark = () => { if (!nb) return; const on = !au.paused; nb.setAttribute('aria-pressed', on); nb.setAttribute('aria-label', on ? 'Tắt nhạc' : 'Bật nhạc'); };
    const play = () => { if (!au) return; try { au.volume = 0; const p = au.play(); if (p && p.catch) p.catch(mark); clearInterval(fade); fade = setInterval(() => { au.volume = Math.min(0.8, au.volume + 0.04); if (au.volume >= 0.8) clearInterval(fade); }, 90); } catch (x) { mark(); } };
    if (au && nb) { nb.onclick = () => (au.paused ? play() : (clearInterval(fade), au.pause())); au.addEventListener('play', mark); au.addEventListener('pause', mark); let was = false; doc.addEventListener('visibilitychange', () => { if (doc.hidden) { was = !au.paused; if (was) au.pause(); } else if (was) play(); }); }

    /* --- hiện dần khi cuộn tới. Trạng thái ẩn chỉ do hoạt ảnh tạo ra, không nằm trong CSS --- */
    const wait = new Map(); let io = null, order = 0;
    function enter(el, i) {
      const c = el.classList, d = Math.min(i, 9);
      if (theme === 'phap-lam') return [[{ transform: `perspective(1100px) rotateY(${i % 2 ? 84 : -84}deg)`, transformOrigin: i % 2 ? '100% 50%' : '0% 50%', opacity: 0 }, { opacity: 1, offset: 0.25 }, { transform: 'perspective(1100px) rotateY(0deg)', transformOrigin: i % 2 ? '100% 50%' : '0% 50%', opacity: 1 }], { duration: 850, delay: d * 80 }];
      if (theme === 'phim-nhua') return c.contains('anh') || el.tagName === 'LI' ? [[{ transform: 'translateX(110%)' }, { transform: 'translateX(0)' }], { duration: 620, delay: d * 70, easing: 'cubic-bezier(.3,0,.1,1)' }] : [[{ clipPath: 'inset(0 0 100% 0)', transform: 'translateY(26px)' }, { clipPath: 'inset(-20% -10% -20% -10%)', transform: 'none' }], { duration: 620, delay: d * 60 }];
      if (theme === 'giay-do') return c.contains('an-cuoi') ? [[{ opacity: 0, transform: 'scale(1.9) rotate(-9deg)' }, { opacity: 1, transform: 'scale(.95) rotate(-3deg)', offset: 0.55 }, { opacity: 1, transform: 'none' }], { duration: 620, delay: 250, easing: 'cubic-bezier(.5,0,.2,1)' }] : [[{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }, { opacity: 1, clipPath: 'inset(-10% -10% -10% -10%)' }], { duration: 1300, delay: d * 130, easing: 'cubic-bezier(.35,0,.15,1)' }];
      return c.contains('anh') || c.contains('so-ngay') ? [[{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 1100, delay: d * 90, easing: INOUT }] : [[{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], { duration: 900, delay: d * 90 }];
    }
    /* Trúc, trầu cau: mỗi lá là một nhát bút phẩy từ cuống ra */
    function inkDraw(box, delay) {
      $$('.dot', box).forEach((n, i) => go(n, [{ clipPath: 'inset(100% -20% 0 -20%)' }, { clipPath: 'inset(-5% -20% -5% -20%)' }], { duration: 260, delay: delay + i * 45, easing: 'ease-out' }));
      $$('.canh', box).forEach((n, i) => go(n, [{ opacity: 0 }, { opacity: getComputedStyle(n).opacity }], { duration: 240, delay: delay + 420 + i * 60 }));
      $$('.la', box).forEach((n, i) => go(n, [{ transform: 'scale(0)', easing: 'cubic-bezier(.2,.8,.2,1)' }, { transform: 'scale(1)' }], { duration: 300, delay: delay + 480 + Math.min(i, 70) * 22 }));
    }
    function watch(scope) {
      if (still() || !w.IntersectionObserver) return;
      io = io || new w.IntersectionObserver((es) => es.forEach((x) => { if (!x.isIntersecting) return; io.unobserve(x.target); (wait.get(x.target) || []).forEach((a) => a.play()); wait.delete(x.target); if (x.target.classList.contains('cau-o')) inkDraw(x.target, -350); }), { threshold: 0.01, rootMargin: '0px 0px -7% 0px' });
      $$('[data-in]', scope).forEach((el) => { const trig = el.parentElement.closest('.truot,.to-in') || (theme === 'giay-do' && el) || (el.closest('li,.o') || el), sib = $$('[data-in]', trig.parentElement), [k, o] = enter(el, Math.max(0, sib.indexOf(el)) % 6), a = go(el, k, el.closest('.s-hero') ? Object.assign(o, { delay: (o.delay || 0) + 750 }) : o); if (!a) return; a.pause(); a.currentTime = 0; if (!wait.has(trig)) { wait.set(trig, []); io.observe(trig); } wait.get(trig).push(a); });
    }

    /* --- mở thiệp: mỗi mẫu một cách --- */
    const bia = $('.bia'); let opened = !bia, opening = false;
    const OPEN = {
      'son-mai': () => { const m = $('.mo .trang', bia), h = $('.s-hero .trang'); go($('.mo .nhan', bia), [{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'forwards' }); go($('.chu', bia), [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.96)' }], { duration: 420, fill: 'forwards' });
        const a = m.getBoundingClientRect(), b = h.getBoundingClientRect(); /* vầng trăng ở bìa bay thành vầng trăng trong thiệp */
        go(m, [{ transform: 'none' }, { transform: 'scale(.9)', offset: 0.16 }, { transform: `translate(${b.left + b.width / 2 - a.left - a.width / 2}px,${b.top + b.height / 2 - a.top - a.height / 2}px) scale(${b.width / a.width})` }], { duration: 1500, easing: INOUT, fill: 'forwards' });
        go($('.bong', bia), [{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'forwards' });
        go($('.trai', bia), [{ transform: 'perspective(1600px) rotateY(0) translateX(0)' }, { transform: 'perspective(1600px) rotateY(16deg) translateX(-104%)' }], { duration: 1500, delay: 260, easing: INOUT, fill: 'both' }); return done(go($('.phai', bia), [{ transform: 'perspective(1600px) rotateY(0) translateX(0)' }, { transform: 'perspective(1600px) rotateY(-16deg) translateX(104%)' }], { duration: 1500, delay: 260, easing: INOUT, fill: 'both' })); },
      'phap-lam': () => { const P = { may: ['rotateX(-96deg)', '50% 0%', 120], sen: ['rotateX(96deg)', '50% 100%', 200], t1: ['rotateY(96deg)', '0% 50%', 0], t2: ['rotateY(-96deg)', '100% 50%', 60], giua: ['rotateY(-92deg)', '0% 50%', 330] }; go($('.mo', bia), [{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'forwards' });
        go(bia, [{ backgroundColor: 'rgb(18,40,102)' }, { backgroundColor: 'rgba(18,40,102,0)' }], { duration: 700, delay: 250, fill: 'both' }); return Promise.all(Object.keys(P).map((k) => done(go($('.' + k, bia), [{ transform: 'perspective(1200px) rotateY(0deg)', transformOrigin: P[k][1] }, { transform: 'perspective(1200px) ' + P[k][0], transformOrigin: P[k][1] }], { duration: 760, delay: P[k][2], easing: 'cubic-bezier(.6,0,.4,1)', fill: 'both' })))); },
      'giay-do': async () => { const s = $('.mo .seal', bia); /* ấn đóng xuống, rồi tờ giấy gấp đôi mở ra */ await done(go(s, [{ transform: 'none' }, { transform: 'scale(1.35) rotate(-5deg)', offset: 0.45, easing: 'cubic-bezier(.6,0,1,1)' }, { transform: 'scale(.93) rotate(1deg)', offset: 0.7 }, { transform: 'none' }], { duration: 560, easing: 'ease-out' })); if (still()) return null;
        const under = bia.cloneNode(true); under.setAttribute('aria-hidden', 'true'); under.inert = true; bia.after(under); bia.style.clipPath = 'inset(0 0 50% 0)'; under.style.clipPath = 'inset(50% 0 0 0)';
        go(under, [{ transform: 'perspective(1500px) rotateX(0)', transformOrigin: '50% 100%' }, { transform: 'perspective(1500px) rotateX(92deg)', transformOrigin: '50% 100%' }], { duration: 900, delay: 130, easing: INOUT, fill: 'both' }); await done(go(bia, [{ transform: 'perspective(1500px) rotateX(0)', transformOrigin: '50% 0%' }, { transform: 'perspective(1500px) rotateX(-92deg)', transformOrigin: '50% 0%' }], { duration: 900, easing: INOUT, fill: 'both' })); await new Promise((r) => setTimeout(r, 130)); under.remove(); return null; },
      'phim-nhua': async () => { const mk = (c) => { const n = doc.createElement('i'); n.className = 'man ' + c; bia.append(n); return n; }, a = mk('m1'), b = mk('m2'), cl = 'cubic-bezier(.5,0,.5,1)'; /* màn trập hai lá chạy qua, rồi phim lên một kiểu */ go(a, [{ transform: 'translateY(-101%)' }, { transform: 'translateY(0)' }], { duration: 130, easing: cl, fill: 'both' }); await done(go(b, [{ transform: 'translateY(101%)' }, { transform: 'translateY(0)' }], { duration: 130, easing: cl, fill: 'both' })); await new Promise((r) => setTimeout(r, still() ? 0 : 70)); go(a, [{ transform: 'translateY(0)' }, { transform: 'translateY(-101%)' }], { duration: 170, easing: cl, fill: 'both' }); await done(go(b, [{ transform: 'translateY(0)' }, { transform: 'translateY(101%)' }], { duration: 170, easing: cl, fill: 'both' }));
        go($('#thiep'), [{ transform: 'translateX(100%)' }, { transform: 'none' }], { duration: 780, delay: 160, easing: INOUT }); return done(go(bia, [{ transform: 'none' }, { transform: 'translateX(-100%)' }], { duration: 780, delay: 160, easing: INOUT, fill: 'both' })); } };
    async function open(fast) { if (opened || opening) return; opening = true; if (!fast) play(); root.classList.add('mo-roi'); w.scrollTo(0, 0); if (!live || !fast) watch(doc); if (!fast) { if (theme === 'giay-do') inkDraw($('.truc-o'), 700); try { await OPEN[theme](); } catch (x) { /* mở thẳng */ } } opened = true; if (bia) bia.hidden = true; root.classList.add('xong'); const m = $('#thiep'); m.inert = false; if (!fast) { m.tabIndex = -1; m.focus({ preventScroll: true }); } }
    if (bia) { $('#thiep').inert = true; bia.addEventListener('click', () => open()); if (theme === 'giay-do') { inkDraw(bia, 0); go($('.mo .seal', bia), [{ opacity: 0, transform: 'scale(1.8) rotate(-8deg)' }, { opacity: 1, transform: 'scale(.95)', offset: 0.6 }, { opacity: 1, transform: 'none' }], { duration: 480, delay: 1300, easing: 'cubic-bezier(.5,0,.2,1)' }); $$('.chu > *', bia).forEach((n, i) => go(n, [{ opacity: 0 }, { opacity: 1 }], { duration: 800, delay: 300 + i * 180 })); }
      if (theme === 'phap-lam') $$('.o', bia).forEach((n, i) => go(n, [{ transform: `perspective(1200px) rotateY(${i % 2 ? -88 : 88}deg)`, opacity: 0 }, { opacity: 1, offset: 0.2 }, { transform: 'perspective(1200px) rotateY(0)', opacity: 1 }], { duration: 800, delay: i * 80 }));
      if (theme === 'son-mai') { $$('.canh .lac', bia).forEach((n) => go(n, [{ opacity: 0.12 }, { opacity: 1 }], { duration: 1500, easing: 'ease-out' })); $$('.chu > *', bia).forEach((n, i) => go(n, [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { delay: 200 + i * 110 })); }
      if (theme === 'phim-nhua') { go($('.nen', bia), [{ transform: 'scale(1.08)' }, { transform: 'none' }], { duration: 1800 }); $$('.chu > *', bia).forEach((n, i) => go(n, [{ clipPath: 'inset(0 0 100% 0)', transform: 'translateY(30px)' }, { clipPath: 'inset(-20% 0 -20% 0)', transform: 'none' }], { duration: 700, delay: 150 + i * 90 })); } }

    /* --- đếm ngược, nghỉ khi trang bị ẩn --- */
    function tick() { const box = $('[data-dem]'); if (!box) return; const t = C.countdown(+box.dataset.dem, Date.now()); box.classList.toggle('het', t.done); if (t.done) { if (!box.dataset.het) { box.dataset.het = 1; box.textContent = ''; const p = doc.createElement('p'); p.className = 'toi-ngay'; p.textContent = 'Ngày vui đã tới'; box.append(p); } return; }
      $$('[data-c]', box).forEach((n) => { const v = String(t[n.dataset.c]).padStart(n.dataset.c === 'd' ? 1 : 2, '0'); if (n.textContent !== v) { n.textContent = v; if (opened && n.dataset.c !== 's') go(n, [{ opacity: 0, transform: 'translateY(-30%)' }, { opacity: 1, transform: 'none' }], { duration: 300 }); } }); }
    tick(); setInterval(() => { if (!doc.hidden) tick(); }, 1000);

    /* --- chép, chia sẻ, tải lịch --- */
    async function copy(text, field) { try { await w.navigator.clipboard.writeText(text); return true; } catch (x) { if (field) { field.focus(); field.select(); try { return doc.execCommand('copy') === true; } catch (y) { return false; } } const t = doc.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;top:0;left:0;opacity:0'; doc.body.append(t); t.select(); let ok = false; try { ok = doc.execCommand('copy') === true; } catch (y) { /* chép tay */ } t.remove(); return ok; } }
    const flash = (b, s) => { const n = $('span', b); if (!n) return; if (!b._t) b._t = n.textContent; n.textContent = s; clearTimeout(b._k); b._k = setTimeout(() => { n.textContent = b._t; }, 2200); };
    const message = () => { const f = $('.phieu'), q = (k) => f.elements[k]; return { name: q('name').value.trim(), count: q('count').value, going: q('going').value, message: q('message').value }; };
    doc.addEventListener('click', async (ev) => { const t = ev.target.closest && ev.target.closest('button,a'); if (!t) return; const s = t.dataset;
      if (s.ics != null) { const x = D.events[+s.ics]; if (!x) return; try { const u = w.URL.createObjectURL(new w.Blob([C.ics(D, x, Date.now())], { type: 'text/calendar;charset=utf-8' })), a = doc.createElement('a'); a.href = u; a.download = C.slug(x.title) + '.ics'; doc.body.append(a); a.click(); a.remove(); setTimeout(() => w.URL.revokeObjectURL(u), 4000); } catch (x2) { /* trình duyệt chặn tải */ } }
      else if (s.tk) { flash(t, (await copy(s.tk)) ? 'Đã chép' : 'Hãy chép tay số ở trên'); }
      else if (s.so) { const i = $('#h-so'); i.value = Math.min(99, Math.max(1, (parseInt(i.value, 10) || 1) + +s.so)); }
      else if (s.chep != null) { const ok = await copy($('#h-ket').value, $('#h-ket')); $('.bao').textContent = ok ? 'Đã chép. Mở khung chat với cô dâu chú rể rồi dán vào.' : 'Máy không cho chép tự động. Hãy giữ vào ô trên để chép.'; }
      else if (s.chia != null) { const text = $('#h-ket').value; if (w.navigator.share) { try { await w.navigator.share({ text }); $('.bao').textContent = 'Đã chuyển lời nhắn sang ứng dụng bạn chọn.'; } catch (x) { if (x && x.name !== 'AbortError') $('.bao').textContent = 'Chưa gửi được. Bạn bấm Chép lời nhắn rồi dán vào khung chat.'; } } else { const ok = await copy(text, $('#h-ket')); $('.bao').textContent = ok ? 'Đã chép lời nhắn. Mở khung chat rồi dán vào.' : 'Hãy giữ vào ô trên để chép lời nhắn.'; } }
      else if (s.anh != null) view(+s.anh, t); else if (s.buoc) step(+s.buoc); else if (s.dong != null) close(); });
    doc.addEventListener('submit', (ev) => { if (!ev.target.matches('.phieu')) return; ev.preventDefault(); const m = message(), er = $('.phieu .loi'), n = $('#h-ten'); if (!m.name) { er.hidden = false; er.textContent = 'Bạn điền tên để cô dâu chú rể biết là ai nhé.'; n.setAttribute('aria-invalid', 'true'); n.focus(); return; } er.hidden = true; n.removeAttribute('aria-invalid'); const k = $('.ket'), first = k.hidden; k.hidden = false; $('#h-ket').value = C.rsvpText(D, m); $('.bao').textContent = ''; if (first) go(k, [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 450 }); $('#h-ket').focus(); });
    doc.addEventListener('toggle', (ev) => { const x = ev.target; if (x.matches && x.matches('.mung') && x.open) $$('.qr', x).forEach((n, i) => go(n, [{ opacity: 0, transform: 'translateY(24px) scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 520, delay: i * 90 })); }, true);

    /* --- xem ảnh lớn --- */
    const dlg = $('.xem'); let at = 0, from = null;
    const list = () => $$('.s-anh [data-anh]'), show = (dir) => { const L = list(), src = $('img,svg.scene', L[at]), big = $('.lon', dlg); big.textContent = ''; const n = src.cloneNode(true); n.removeAttribute('style'); big.append(n); $('.dem-anh', dlg).textContent = `${at + 1} / ${L.length}`; if (dir) go(n, theme === 'phim-nhua' ? [{ transform: `translateX(${dir * 100}%)` }, { transform: 'none' }] : [{ opacity: 0, transform: `translateX(${dir * 40}px)` }, { opacity: 1, transform: 'none' }], { duration: 420 }); return n; };
    function view(i, btn) { at = i; from = btn; const a = $('.khung', btn).getBoundingClientRect(), n = show(0); if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); const b = n.getBoundingClientRect(); if (b.width) go(n, [{ transform: `translate(${a.left + a.width / 2 - b.left - b.width / 2}px,${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${a.width / b.width})` }, { transform: 'none' }], { duration: 520 }); go(dlg, [{ backgroundColor: 'rgba(0,0,0,0)' }, {}], { duration: 300 }); }
    const step = (d) => { const n = list().length; at = (at + d + n) % n; show(d); }, close = () => { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); if (from) from.focus(); };
    dlg.addEventListener('keydown', (ev) => { if (ev.key === 'ArrowLeft') step(-1); if (ev.key === 'ArrowRight') step(1); }); dlg.addEventListener('click', (ev) => { if (ev.target === dlg || ev.target.classList.contains('lon')) close(); });
    let tx = null; dlg.addEventListener('touchstart', (ev) => { tx = ev.touches[0].clientX; }, { passive: true }); dlg.addEventListener('touchend', (ev) => { if (tx == null) return; const dx = ev.changedTouches[0].clientX - tx; tx = null; if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1); });

    /* --- vụn vàng rơi: chỉ ở mẫu sơn mài, chỉ khi đang nhìn thấy đoạn đầu --- */
    if (theme === 'son-mai' && !still()) { const cv = doc.createElement('canvas'); cv.className = 'vun'; cv.setAttribute('aria-hidden', 'true'); let g = null; try { g = cv.getContext('2d'); } catch (x) { /* không vẽ */ }
      if (g) { $('.s-hero').append(cv); let W = 0, H = 0, raf = 0, last = 0, P = []; const fit = () => { const r = $('.s-hero').getBoundingClientRect(), k = Math.min(2, w.devicePixelRatio || 1); W = r.width; H = r.height; cv.width = W * k; cv.height = H * k; g.setTransform(k, 0, 0, k, 0, 0); if (!P.length) P = Array.from({ length: Math.min(34, Math.round(W / 12)) }, () => ({ x: Math.random(), y: Math.random(), z: 0.8 + Math.random() * 2.2, v: 7 + Math.random() * 14, a: Math.random() * 6, s: 0.6 + Math.random() * 1.6 })); };
        const draw = (t) => { raf = w.requestAnimationFrame(draw); if (t - last < 30) return; const dt = Math.min(0.06, (t - last) / 1000); last = t; g.clearRect(0, 0, W, H); for (const p of P) { p.y += (p.v * dt) / H; p.a += p.s * dt; if (p.y > 1.02) { p.y = -0.02; p.x = Math.random(); } const f = Math.cos(p.a * 2), x = p.x * W + Math.sin(p.a) * 14; g.globalAlpha = 0.25 + 0.6 * Math.abs(f); g.fillStyle = f > 0 ? '#f0d596' : '#b98a3c'; g.beginPath(); g.moveTo(x - p.z, p.y * H); g.lineTo(x, p.y * H - p.z * Math.abs(f)); g.lineTo(x + p.z, p.y * H + p.z * 0.3); g.lineTo(x + p.z * 0.2, p.y * H + p.z * Math.abs(f)); g.fill(); } };
        const stop = () => { w.cancelAnimationFrame(raf); raf = 0; }, start = () => { if (!raf && !doc.hidden) { last = w.performance.now(); raf = w.requestAnimationFrame(draw); } }; let seen = false; fit(); w.addEventListener('resize', fit); new w.IntersectionObserver((es) => { seen = es[0].isIntersecting; if (seen) start(); else stop(); }).observe($('.s-hero')); doc.addEventListener('visibilitychange', () => (doc.hidden ? stop() : seen && start())); } }

    /* --- chế độ xem trước: nhận từng đoạn đã đổi, giữ nguyên chỗ đang xem --- */
    if (live) { w.addEventListener('message', (ev) => { const m = ev.data; if (!m || m.thiep !== 1) return; if (m.sections) { D = m.data || D; for (const k in m.sections) { const n = $(`[data-s="${k}"]`); if (!n) continue; if (k === 'bia' && opened) { n.innerHTML = m.sections[k]; continue; } const c = k === 'hero' ? $('.vun', n) : null, op = $('details[open]', n); n.innerHTML = m.sections[k]; if (c) n.append(c); if (op && $('details', n)) $('details', n).open = true; if (k !== 'bia') n.hidden = !m.sections[k]; } tick(); }
      if (m.open) open(true); if (m.go) { const n = $(`[data-s="${m.go}"]`); if (n && !n.hidden && opened) n.scrollIntoView({ behavior: still() ? 'auto' : 'smooth', block: 'start' }); } }); if (w.parent !== w) { w.parent.postMessage({ thiep: 1, ready: true }, '*'); const say = () => w.parent.postMessage({ thiep: 1, opened: true }, '*'); if (bia) bia.addEventListener('click', say); } }
  }
  return { render, page, run, ORDER, BG };
});
