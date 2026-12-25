/* card-css.js: CSS của thiệp. base dùng chung, mỗi mẫu một bố cục riêng. File xuất ra chỉ mang base và đúng một mẫu. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(require('./art.js')); else root.ThiepCss = make(root.ThiepArt); })(typeof self !== 'undefined' ? self : this, function (A) {
  'use strict';
  const bg = (svg) => `url("${A.uri(svg)}")`;
  const lens = (sel, a) => `${sel}{font-size:${a[0]}}${sel}[data-len=m]{font-size:${a[1]}}${sel}[data-len=l]{font-size:${a[2]}}${sel}[data-len=x]{font-size:${a[3]}}`;

  const base = `
*{box-sizing:border-box;margin:0;-webkit-tap-highlight-color:transparent}
[hidden]{display:none!important}
html{-webkit-text-size-adjust:100%;text-size-adjust:100%}
body{min-height:100svh;font-size:17px;line-height:1.6;overflow-wrap:break-word;-webkit-font-smoothing:antialiased}
main{display:block;position:relative;overflow-x:clip;outline:none}
.bia{display:none}.js .bia{display:block;position:fixed;top:0;left:0;width:100%;height:100vh;height:100svh;z-index:20;overflow:hidden;cursor:pointer}
.js:not(.mo-roi) body{overflow:hidden}.js.mo-roi .bia{pointer-events:none}
.mo{position:absolute;top:0;left:0;width:100%;height:100%;padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer;outline-offset:-8px}
.s{position:relative}ol{list-style:none;padding:0}h1,h2,h3{font-weight:inherit;font-size:inherit}
img,svg.scene{display:block;width:100%;height:100%;object-fit:cover}button,input,textarea{font:inherit;color:inherit}
.ten span{display:block}.ten[data-len=l] .va,.ten[data-len=x] .va{font-size:20px}.ong-ba span{display:block}
.can-js{display:none}.js .can-js{display:inline-flex}.js .phieu.can-js{display:block}.js .khong-js{display:none}
.ic{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.nut{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:9px 16px;border:1px solid currentColor;background:none;color:inherit;text-decoration:none;line-height:1.3;font-size:15px;cursor:pointer;transition:background-color .18s,color .18s,transform .18s}
.nut{white-space:nowrap}.nut:active{transform:scale(.97)}.nut.to{min-height:52px;padding:12px 26px;font-size:17px}
.phay{display:none}.moi b,.ten,.s h2,.tin,.cam-on,.loi-dan{text-wrap:balance}
.nut-le{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}
:focus-visible{outline:2px solid currentColor;outline-offset:3px}
.dem{display:flex;gap:22px;font-variant-numeric:tabular-nums}.dem p{min-width:44px}.dem b,.dem span{display:block}.dem b{white-space:nowrap;font-size:34px;line-height:1.15;font-weight:500}.dem span{font-size:15px}
.dem .toi-ngay{font-size:26px;line-height:1.3}html:not(.js) .dem,html:not(.js) img:not([src]){display:none}
.anh{display:block;padding:0;border:0;background:none;cursor:pointer;width:100%;text-align:left}.khung{display:block;overflow:hidden;height:100%}
.phieu{text-align:left}.phieu fieldset{border:0;padding:0;margin:18px 0}.phieu legend,.phieu label{display:block;font-size:15px;padding:0}.phieu .truong{margin:18px 0}
.phieu input[type=text],.phieu input:not([type]),.phieu textarea{display:block;width:100%;min-height:48px;padding:10px 12px;border:1px solid currentColor;border-radius:0;background:none;font-size:17px;line-height:1.5}.phieu textarea{resize:vertical}
.di label{display:flex;align-items:center;gap:10px;min-height:44px;font-size:17px;cursor:pointer}.di input{width:20px;height:20px;margin:0;accent-color:currentColor}
.buoc{display:inline-flex;margin-top:6px}.buoc button{width:48px;min-height:48px;border:1px solid currentColor;background:none;font-size:22px;line-height:1;cursor:pointer}.phieu .buoc input{width:64px;text-align:center;border-left:0;border-right:0;font-variant-numeric:tabular-nums}
.loi{margin:14px 0;font-weight:600}.ket{margin-top:26px}.ket textarea{margin-top:8px}.bao{margin-top:12px;min-height:1.6em}
.mung summary{list-style:none;width:max-content;max-width:100%}.mung summary::-webkit-details-marker{display:none}.hai-ma{display:flex;flex-wrap:wrap;justify-content:center;gap:28px;margin-top:30px}.qr{width:244px;max-width:100%;text-align:center}.qr h3{margin-bottom:10px}
.ma{position:relative;background:#fff;padding:6px}.ma svg{display:block;width:100%;height:auto}.dau-mau{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%) rotate(-18deg);padding:2px 16px;border:3px solid #b3261e;background:#fff;color:#b3261e;font-weight:700;font-size:30px;line-height:1.3;font-family:system-ui,sans-serif}
.tk{margin:12px 0}.tk span,.tk b{display:block;line-height:1.45}.tk b{font-size:20px;font-variant-numeric:tabular-nums;font-weight:600}
.tron{align-items:center;justify-content:center;width:48px;height:48px;padding:0;border-radius:50%;border:1px solid currentColor;cursor:pointer}
.nhac{position:fixed;z-index:15;right:calc(14px + env(safe-area-inset-right));bottom:calc(14px + env(safe-area-inset-bottom))}.nhac .ic{display:block}.nhac[aria-pressed=true] .i-off,.nhac[aria-pressed=false] .i-on{display:none}html:not(.mo-roi) .nhac{visibility:hidden}
.xem{width:100%;height:100%;max-width:none;max-height:none;padding:0;border:0;background:rgba(8,6,5,.95);color:#f3efe6;overflow:hidden}.xem::backdrop{background:none}.lon{display:flex;align-items:center;justify-content:center;width:100%;height:100%;padding:70px 12px}.lon img{width:auto;height:auto;max-width:100%;max-height:100%;object-fit:contain}.lon svg.scene{width:min(100%,64vh);height:auto;max-height:100%}
.xem .tron{display:inline-flex;position:absolute;background:rgba(20,16,14,.7);color:#f3efe6;border-color:rgba(243,239,230,.5)}.dong{top:12px;right:12px}.lui{left:12px;bottom:14px}.toi{right:12px;bottom:14px}.dem-anh{position:absolute;bottom:26px;left:0;width:100%;text-align:center;pointer-events:none;font-variant-numeric:tabular-nums}
.ghi-mau{margin-top:34px;font-size:15px}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
@media print{.bia,.nhac,.phieu,.xem{display:none!important}}`;

  /* ================= SƠN MÀI ================= */
  const GOLD = '#dcb566', shell = bg(A.shellTile(150, 210, '#1c0a07', 5)), fleck = bg(A.fleckTile());
  const sonmai = `
body{background:#160807;color:#ecdcc0;font-family:'Be Vietnam Pro',system-ui,sans-serif}
.ten{font-family:'Playfair Display',Georgia,serif;font-style:italic;font-weight:500;line-height:1.16;color:${GOLD}}
.canh{position:absolute;top:0;width:50%;height:100%;background:#4b0b0e ${fleck};overflow:hidden;will-change:transform}
.trai{left:0;border-right:1px solid #1d0505}.phai{right:0;border-left:1px solid #6d1a17}
.canh::before{content:'';position:absolute;z-index:1;top:0;bottom:0;width:10px;background:#160807;border:0 solid ${GOLD}}.trai::before{left:0;border-right-width:1px}.phai::before{right:0;border-left-width:1px}
.canh::after{content:'';position:absolute;z-index:1;left:0;right:0;top:0;height:10px;background:#160807;border-bottom:1px solid ${GOLD}}
.lac{position:absolute;top:0;height:100%;width:auto;aspect-ratio:195/844}.trai .lac{right:-1px}.phai .lac{left:-1px}
.mo .trang{position:absolute;left:50%;top:16.35%;width:15svh;height:15svh;margin:-7.5svh 0 0 -7.5svh;will-change:transform}
.mo .nhan{position:absolute;left:0;width:100%;bottom:calc(5.5% + env(safe-area-inset-bottom));text-align:center;color:#f0d9a6;font-size:16px}
.bia .chu{position:absolute;left:0;right:0;top:41%;text-align:center;padding:0 60px}
.moi span{display:block;font-size:15px;color:#e3c9a0}.moi b{display:block;font-weight:600;font-size:18px;line-height:1.4;color:#f7ecd6}
${lens('.bia .ten', ['min(13vw,6.6svh)', 'min(10.4vw,5.4svh)', 'min(8vw,4.6svh)', 'min(6.4vw,4svh)'])}
.bia .ten{margin:3svh 0 2svh}.va{font-size:.46em;line-height:1.5}.bia .ngay{font-size:17px;letter-spacing:.04em;font-variant-numeric:tabular-nums;color:#f0d9a6}
.bong{position:absolute;top:-10%;bottom:-10%;left:-60%;width:70%;z-index:2;pointer-events:none;background:linear-gradient(100deg,rgba(255,226,176,0) 8%,rgba(255,226,176,.05) 34%,rgba(255,232,190,.3) 50%,rgba(255,226,176,.05) 66%,rgba(255,226,176,0) 92%);mix-blend-mode:color-dodge;animation:bong 11s cubic-bezier(.45,0,.55,1) infinite}
@keyframes bong{0%{transform:translateX(0)}62%,100%{transform:translateX(330%)}}
.bia .chu,.mo{z-index:3}
.s{padding:92px 24px;text-align:center}.s h2{font-family:'Playfair Display',Georgia,serif;font-style:italic;font-weight:500;font-size:38px;line-height:1.2;color:${GOLD};margin-bottom:34px}
.s-hero{min-height:100vh;min-height:100svh;padding:64px 24px 60px;display:flex;flex-direction:column;justify-content:center;background:#160807 ${fleck};overflow:hidden}.s-hero>*{position:relative}.s-hero .bong{position:absolute}.vun{position:absolute!important;top:0;left:0;width:100%;height:100%;pointer-events:none}
.s-hero .ten{display:block;margin:0 auto 40px;max-width:460px;width:100%}.s-hero .ta{text-align:left}.s-hero .tb{text-align:right}.s-hero .va{position:absolute;opacity:0}.trang-o{width:200px;height:200px;margin:6px auto -2px}.trang-o .trang{display:block;width:100%;height:100%}
${lens('.s-hero .ten', ['66px', '50px', '37px', '30px'])}
.loi-dan{max-width:34em;margin:20px auto 0}
.s-nha{background:#4b0b0e ${fleck};padding-top:112px}.nep{position:absolute;top:0;left:0;right:0;height:26px;background:${shell};border-bottom:1px solid ${GOLD}}
.hai{display:flex;max-width:640px;margin:0 auto}.nha{flex:1;padding:4px 10px}.nha+.nha{border-left:1px solid ${GOLD}}.nha h3{color:${GOLD};font-family:'Playfair Display',serif;font-style:italic;font-size:22px;line-height:1.3;margin-bottom:8px}.ong-ba{font-weight:600;font-size:16px}.que{font-size:15px;margin-top:6px}
.tin{margin:44px auto 26px}.doi b{display:block;font-family:'Playfair Display',serif;font-weight:500;font-size:31px;line-height:1.25;color:#f7ecd6}.doi p+p{margin-top:16px}.doi span{font-size:15px;color:#e3c9a0}
.s-ngay{padding-bottom:104px;background:#160807 ${fleck}}.so-ngay svg{display:block;width:min(88vw,420px);margin:0 auto}
.thang{margin-top:14px}.thang b{display:block;font-family:'Playfair Display',serif;font-weight:500;font-size:32px;line-height:1.3;color:${GOLD}}.am{margin-top:8px}
.s-ngay .dem{justify-content:center;margin-top:40px}.dem b{font-family:'Playfair Display',serif;color:${GOLD};font-size:38px}
.s-le{background:#4b0b0e ${fleck}}.le{display:flex;gap:22px;max-width:720px;margin:0 auto;padding:30px 0;border-top:1px solid rgba(220,181,102,.45);text-align:left}.le:last-child{border-bottom:1px solid rgba(220,181,102,.45)}.gio{flex:0 0 96px}.gio b{display:block;font-family:'Playfair Display',serif;font-weight:500;font-size:34px;line-height:1.1;color:${GOLD};font-variant-numeric:lining-nums tabular-nums}.gio span{font-size:15px;line-height:1.45;display:block;margin-top:8px}.noi{flex:1}.noi h3{font-family:'Playfair Display',serif;font-style:italic;font-size:25px;line-height:1.3;color:#f7ecd6}.cho{font-weight:600}.noi .am{font-size:15px;color:#e3c9a0}
.nut{color:#f0d9a6;border-color:${GOLD}}
.s-chuyen{background:#160807 ${fleck}}.s-chuyen ol{max-width:600px;margin:0 auto;text-align:left;border-left:1px solid ${GOLD};padding-left:28px}.s-chuyen li{position:relative;padding:4px 0 40px}.s-chuyen li:last-child{padding-bottom:0}.s-chuyen li::before{content:'';position:absolute;left:-36px;top:16px;width:15px;height:15px;border-radius:50%;background:${shell} 0 0/52px;border:1px solid ${GOLD}}.nam{display:block;font-family:'Playfair Display',serif;font-style:italic;font-weight:500;font-size:30px;line-height:1.3;color:${GOLD}}.chuyen h3{font-weight:600;font-size:19px;line-height:1.4;color:#f7ecd6}
.s-anh{padding:20px 14px 96px;background:#160807 ${fleck}}.luoi{display:flex;flex-wrap:wrap;gap:12px;max-width:1080px;margin:0 auto}.anh{padding:6px;border:1px solid ${GOLD};background:#0d0403;flex:1 1 calc(50% - 6px);max-width:calc(50% - 6px);height:62vw}.anh:nth-child(5n+1){flex-basis:100%;max-width:100%;height:112vw}
.s-mung{background:#4b0b0e ${fleck}}.mung{margin-top:26px}.mung summary{margin:0 auto}.mung-loi p{max-width:32em;margin:0 auto}
.s-hoi{background:#160807 ${fleck};padding-left:14px;padding-right:14px}.hoi-loi{padding:0 10px}.han{color:#f0d9a6;margin-top:4px}.phieu{max-width:560px;margin:34px auto 0;padding:26px 22px 30px;background:#efe6d3;color:#2a0c0b;border-top:20px solid;border-image:${shell} 20 round;outline:1px solid ${GOLD}}.phieu .nut{color:#2a0c0b;border-color:#2a0c0b}.phieu .nut.to{width:100%;background:#4b0b0e;color:#f7ecd6}.loi{color:#8c1713}
.s-ket{padding-top:80px;background:#4b0b0e ${fleck}}.rule{width:300px;max-width:90%;margin:0 auto 26px;display:block}.cam-on{max-width:28em;margin:0 auto 34px;font-size:18px}
${lens('.s-ket .ten', ['46px', '40px', '32px', '27px'])}.ngay-cuoi{margin-top:16px;color:#f0d9a6;font-variant-numeric:tabular-nums}.ghi-mau{color:#e3c9a0}
.nhac{background:#4b0b0e;color:#f0d9a6}
@media (hover:hover){.nut:hover{background:${GOLD};color:#2a0c0b}.phieu .nut.to:hover{background:#64100f;color:#fff}}
@media (min-width:820px){body{font-size:18px}.trai .lac{right:11vw}.phai .lac{left:11vw}.mo .trang{top:21%;width:24svh;height:24svh;margin:-12svh 0 0 -12svh}.bia .chu{top:43%}${lens('.bia .ten', ['min(9.4svh,7.6vw)', 'min(8svh,6.4vw)', 'min(6.6svh,5vw)', 'min(5.4svh,4vw)'])}
.s{padding:132px 40px}.s-hero .ten{display:flex;align-items:center;justify-content:center;gap:2.4vw;max-width:1500px}.s-hero .ta,.s-hero .tb{flex:1}.s-hero .ta{text-align:right}.s-hero .tb{text-align:left}.trang-o{flex:none;width:23vw;height:23vw;max-width:360px;max-height:360px;margin:0}${lens('.s-hero .ten', ['6.2vw', '5vw', '3.7vw', '3vw'])}
.doi{display:flex;justify-content:center;gap:80px}.doi p+p{margin-top:0}.doi b{font-size:42px}.nha{padding:8px 44px}.ong-ba{font-size:19px}.le{padding:40px 0;gap:48px}.gio{flex-basis:170px}.gio b{font-size:56px}.so-ngay svg{width:560px}
.luoi{gap:20px}.anh{flex:1 1 calc(25% - 16px);max-width:calc(25% - 15px);height:460px;padding:8px}.anh:nth-child(5n+1){flex:1 1 calc(50% - 11px);max-width:calc(50% - 10px);height:460px}.phieu{padding:36px 44px 44px}}`;

  /* ================= PHÁP LAM ================= */
  const DONG = '#a86c34', LAM = '#1f3f95';
  const ring = (c) => `inset 0 0 0 5px ${c},inset 0 0 0 6px ${DONG}`;
  const phaplam = `
body{background:#122a6b;color:#17306f;font-family:'Fraunces',Georgia,serif;font-size:18px}
.ten{font-weight:500;line-height:1.16;color:${LAM}}
.o{position:relative;border:2px solid ${DONG};background-color:#f6f3ea;overflow:hidden;backface-visibility:hidden}
.o.hoa{border-color:${DONG};min-height:120px}.o .pic{position:absolute;top:0;left:0;display:block;width:100%;height:100%}
.tho{box-shadow:${ring('#f6f3ea')}}.san{background-color:#b8432c;color:#fffaf0;box-shadow:${ring('#b8432c')}}.ngoc{background-color:#8fd0c6;color:#12285f;box-shadow:${ring('#8fd0c6')}}.lam{background-color:${LAM};color:#f6f3ea;box-shadow:${ring(LAM)}}
.bia{background:#122866}.binh{position:absolute;top:0;left:0;width:100%;height:100%;padding:8px;display:grid;gap:8px;grid-template-columns:17% 1fr 17%;grid-template-rows:16fr 48fr 36fr;grid-template-areas:'may may may' 't1 giua t2' 'sen sen sen'}.may{grid-area:may}.may .doc{display:none!important}.t1{grid-area:t1}.t2{grid-area:t2}.giua{grid-area:giua}.bia .sen{grid-area:sen}
.giua{display:flex;flex-direction:column;justify-content:center;text-align:center;padding:14px 12px;box-shadow:${ring('#f6f3ea')}}.moi span{display:block;font-size:16px;line-height:1.4}.moi b{display:block;font-weight:600;font-size:19px;line-height:1.35;margin-top:2px}
${lens('.bia .ten', ['min(12vw,6.2svh)', 'min(9.6vw,5.2svh)', 'min(7.4vw,4.4svh)', 'min(6vw,3.8svh)'])}
.bia .ten{margin:3.4svh 0 2.6svh}.va{font-style:italic;font-weight:400;font-size:.5em;line-height:1.5;color:#b8432c}.bia .ngay{font-size:18px;font-variant-numeric:tabular-nums}
.mo .nhan{position:absolute;left:50%;bottom:calc(30px + env(safe-area-inset-bottom));transform:translateX(-50%);padding:12px 24px;border:2px solid ${DONG};background:#f6f3ea;color:${LAM};font-size:18px;font-weight:600;line-height:1.3;white-space:nowrap;box-shadow:${ring('#f6f3ea')}}
main{max-width:1240px;margin:0 auto;padding:8px 8px 0}
.s{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;margin-bottom:8px;grid-auto-flow:dense}
.o:not(.hoa):not(.anh){padding:28px 22px}
.ten-o{grid-column:span 6;padding:44px 22px 40px!important;text-align:center}${lens('.ten-o .ten', ['57px', '46px', '37px', '30px'])}
.s-hero .sen{grid-column:span 6;height:88vw}.moi-o{grid-column:span 4;display:flex;align-items:center}.moi-o b{font-size:23px}.cot1{grid-column:span 2}.dan-o{grid-column:span 6;font-size:20px;line-height:1.5;font-style:italic}
.s-nha .tho{grid-column:span 4}.cot2{grid-column:span 2;grid-row:span 2}.tin-o{grid-column:span 6;text-align:center}.nha h3{font-weight:600;font-size:23px;line-height:1.3;color:#b8432c;margin-bottom:6px}.ong-ba{font-weight:500}.que{font-size:16px;margin-top:4px}
.tin{font-style:italic;font-size:19px;margin-bottom:22px}.doi b{display:block;font-weight:500;font-size:31px;line-height:1.25}.doi p+p{margin-top:14px}.doi span{font-size:16px}
.so{grid-column:span 2;text-align:center;padding:20px 8px!important}.so b{display:block;font-weight:500;font-size:46px;line-height:1.12;font-variant-numeric:lining-nums tabular-nums}.so:nth-child(3) b{font-size:38px;line-height:51px}.so span{font-size:15px;line-height:1.3}.s-ngay .may{grid-area:auto;grid-column:span 6;height:150px}.am-o{grid-column:span 6;text-align:center}.am-o .am{font-size:20px;font-style:italic}.am-o .dem{justify-content:center;margin-top:20px}.dem b{color:${LAM};font-size:36px;font-weight:600}
.le{grid-column:span 6}.gio{display:flex;align-items:center;gap:16px;padding-bottom:14px;margin-bottom:16px;border-bottom:2px solid ${DONG}}.gio b{font-weight:500;font-size:42px;line-height:1.1;color:#b8432c;font-variant-numeric:lining-nums tabular-nums}.gio span{font-size:16px;line-height:1.35}.noi h3{font-weight:600;font-size:26px;line-height:1.25}.cho{font-weight:600;margin-top:6px}.noi .am{font-style:italic;margin-top:4px}
.nut{border:2px solid ${DONG};background:#fff;color:${LAM};font-weight:600}
.s-chuyen .chuyen{grid-column:span 4}.s-chuyen .hoa{grid-column:span 2}.s-chuyen .chuyen:nth-child(4n+3){grid-column:3/7}.s-chuyen .hoa:nth-child(4n){grid-column:1/3}.nam{display:block;font-weight:500;font-size:34px;line-height:1.2;color:#b8432c;font-variant-numeric:lining-nums}.chuyen h3{font-weight:600;font-size:22px;line-height:1.3;margin:4px 0 6px}
.anh{grid-column:span 3;height:58vw}.anh:nth-child(5n+1){grid-column:span 6;height:104vw}
.s-mung .o,.s-hoi .o{grid-column:span 6}.s h2{font-weight:500;font-size:36px;line-height:1.2;margin-bottom:12px}.mung{margin-top:20px}.han{font-weight:600;margin-top:4px}.phieu{max-width:640px}.phieu input:not([type]),.phieu textarea{background:#fff;border-color:${DONG}!important}.buoc button{border-color:${DONG};background:#fff}.phieu .nut.to{width:100%;background:${LAM};color:#fffaf0}.loi{color:#a3301c}.ma{border:2px solid ${DONG}}
.s-ket .lam{grid-column:span 6;text-align:center;padding:54px 22px!important}.cam-on{font-size:21px;font-style:italic;max-width:26em;margin:0 auto 26px}.s-ket .ten{color:#f6f3ea}.s-ket .va{color:#f6b3a0}${lens('.s-ket .ten', ['46px', '38px', '30px', '26px'])}.ngay-cuoi{margin-top:12px}.song{grid-column:span 6;min-height:0!important;height:54px}
.nhac{background:#f6f3ea;color:${LAM};border:2px solid ${DONG}}
@media (hover:hover){.nut:hover{background:${LAM};color:#fffaf0}.phieu .nut.to:hover{background:#17306f}}
@media (min-width:820px){.binh{padding:26px;gap:12px;grid-template-columns:1.1fr .72fr 2.2fr .72fr 1.1fr;grid-template-rows:1fr;grid-template-areas:'may t1 giua t2 sen'}${lens('.bia .ten', ['min(5.6vw,9.6svh)', 'min(4.6vw,8.4svh)', 'min(3.5vw,7svh)', 'min(2.9vw,6svh)'])}.may .doc{display:block!important}.mo .nhan{bottom:60px}
main{padding:12px 12px 0}.s{grid-template-columns:repeat(12,1fr);gap:12px;margin-bottom:12px}.o:not(.hoa):not(.anh){padding:36px 34px}
.ten-o{grid-column:span 7;display:flex;align-items:center;justify-content:center;min-height:400px}${lens('.ten-o .ten', ['104px', '82px', '60px', '46px'])}.s-hero .sen{grid-column:span 5;grid-row:span 2;height:auto}.moi-o{grid-column:span 3;min-height:240px}.cot1{grid-column:span 1}.dan-o{grid-column:span 3;display:flex;align-items:center;font-size:21px}
.s-nha .tho{grid-column:span 3}.cot2{grid-column:span 2;grid-row:span 1}.tin-o{grid-column:span 4}.so{grid-column:span 2;padding:36px 10px!important}.so b{font-size:76px}.so:nth-child(3) b{font-size:56px;line-height:85px}.s-ngay .may{grid-column:span 6;height:auto}.am-o{grid-column:span 12;display:flex;align-items:center;justify-content:space-around;text-align:left}.am-o .am{font-size:26px}.am-o .dem{margin-top:0;gap:34px}.dem b{font-size:46px}
.le{grid-column:span 4}.le:only-child{grid-column:span 12}.le:first-child:nth-last-child(2),.le:first-child:nth-last-child(2)~.le{grid-column:span 6}
.s-chuyen .chuyen,.s-chuyen .chuyen:nth-child(4n+3){grid-column:span 3}.s-chuyen .hoa,.s-chuyen .hoa:nth-child(4n){grid-column:span 1}
.anh{grid-column:span 3;height:290px}.anh:nth-child(5n+1){grid-column:span 6;grid-row:span 2;height:592px}.s-mung .o,.s-hoi .o,.s-ket .o{grid-column:span 12}.s-mung .o,.s-hoi .o{padding:56px 60px!important}.s-hoi .o{display:grid;grid-template-columns:5fr 7fr;gap:50px}.s h2{font-size:52px}.phieu .truong:first-child{margin-top:0}}`;

  /* ================= GIẤY DÓ ================= */
  const MUC = '#22252a', SON = '#b8241b', giay = `#e6e4da ${bg(A.paperTile())}`;
  const giaydo = `
body{background:${giay};color:${MUC};font-family:'Newsreader',Georgia,serif;font-size:19px;line-height:1.62}
.ten{font-weight:300;line-height:1.14;letter-spacing:-.015em}.va{font-style:italic;font-size:.44em;line-height:1.6;letter-spacing:0}
.seal text{font-family:'Newsreader',Georgia,serif}
.bia{background:${giay}}.truc{position:absolute;top:0;right:0;height:100%;width:72vw;max-width:460px}
.bia .chu{position:absolute;left:28px;right:28px;top:calc(9svh + env(safe-area-inset-top))}.moi span{display:block;font-style:italic}.moi b{display:block;font-weight:500;font-size:22px;line-height:1.35;max-width:9em}
${lens('.bia .ten', ['min(15.5vw,8svh)', 'min(12vw,7svh)', 'min(9vw,6svh)', 'min(7.4vw,5svh)'])}
.bia .ten{margin-top:33svh;max-width:7.5em}.bia .ngay{margin-top:1.2svh;font-size:20px;font-variant-numeric:lining-nums}
.mo .seal{position:absolute;left:28px;bottom:calc(6.5svh + env(safe-area-inset-bottom));width:88px;height:88px}.mo .nhan{position:absolute;left:134px;bottom:calc(6.5svh + 26px + env(safe-area-inset-bottom));text-align:left;max-width:7.5em;line-height:1.35;font-size:18px}
.s{padding:0 28px 168px}.cot{position:relative;max-width:560px}
.s-hero{min-height:100vh;min-height:100svh;padding-top:46svh;padding-bottom:140px}.truc-o{position:absolute;top:0;left:0;width:100%;height:100svh;overflow:hidden;transform:scaleX(-1);-webkit-mask-image:linear-gradient(#000 80%,transparent);mask-image:linear-gradient(#000 80%,transparent)}.s-hero .cot{margin-left:27%}
${lens('.s-hero .ten', ['min(12.9vw,56px)', 'min(10.4vw,46px)', 'min(8.8vw,40px)', 'min(7.2vw,32px)'])}.s-hero .moi{margin-top:34px}.loi-dan{margin-top:16px}
.cau-o{width:270px;margin:0 0 30px -14px}.cau{display:block;width:100%}.nha{margin-bottom:30px}.cot>div:nth-child(2) .nha{margin-left:26%}.nha h3{font-style:italic}.ong-ba{font-size:23px;line-height:1.4}.que{font-size:17px}
.tin{margin:56px 0 20px;font-style:italic}.doi b{display:block;font-weight:400;font-size:33px;line-height:1.25}.doi p+p{margin:14px 0 0 26%}.doi span{font-style:italic}
.chu-ngay{font-weight:300;font-size:47px;line-height:1.24;letter-spacing:-.015em}.chu-ngay span{display:block}.chu-ngay span:nth-child(2){margin-left:.55em}.chu-ngay span:nth-child(3){margin-left:1.1em}.chu-ngay span:nth-child(4){margin-left:1.65em}.s-ngay .am{margin-top:26px;font-style:italic}.dem{margin-top:44px}.dem b{font-weight:300;font-size:36px;font-variant-numeric:lining-nums tabular-nums}.dem span{font-style:italic;font-size:16px}
.le{padding:0 0 60px}.le:last-child{padding-bottom:0}.gio b{font-weight:300;font-size:40px;line-height:1.1;font-variant-numeric:lining-nums tabular-nums}.gio .phay{display:inline;font-style:normal}.gio span br{display:none}.gio span{display:block}.noi h3{font-weight:500;font-size:25px;line-height:1.3;margin-top:8px}.noi .am{font-style:italic}
.nut{border:0;border-bottom:1px solid ${MUC};padding:9px 2px;font-size:17px}.nut-le{gap:8px 26px}.nut.to{font-size:20px;padding:10px 2px}
.s-chuyen li{padding-bottom:64px}.s-chuyen li:nth-child(even){margin-left:26%}.s-chuyen li:last-child{padding-bottom:0}.nam{font-weight:400;font-style:italic;color:${SON};font-variant-numeric:lining-nums}.chuyen h3{font-weight:400;font-size:29px;line-height:1.25;margin-bottom:6px}
.s-anh{padding-left:0;padding-right:0}.anh{width:78%;height:98vw;margin-bottom:56px}.anh.ngang{width:88%;height:62vw}.anh:nth-child(even){margin-left:auto;width:64%;height:80vw}.anh:nth-child(3n){margin-left:12%}.anh:last-child{margin-bottom:0}
.anh .khung{clip-path:polygon(.4% .7%,14% 0,33% .5%,52% .1%,71% .6%,88% 0,99.5% .5%,100% 18%,99.4% 39%,100% 61%,99.5% 82%,99.8% 99.4%,83% 100%,64% 99.4%,45% 99.9%,27% 99.3%,11% 100%,.2% 99.5%,.6% 80%,0 59%,.5% 37%,.1% 17%)}
.s h2{font-weight:300;font-size:44px;line-height:1.18;letter-spacing:-.015em;margin-bottom:12px}.mung{margin-top:18px}.hai-ma{justify-content:flex-start}.qr{text-align:left}.ma{padding:4px}.han{color:#9c1d15;font-style:italic}
.phieu input:not([type]),.phieu textarea{border:0!important;border-bottom:1px solid ${MUC}!important;padding-left:0;padding-right:0}.phieu legend,.phieu label{font-style:italic;font-size:17px}.di label{font-style:normal;font-size:19px}.phieu .buoc input{border-bottom:1px solid ${MUC}!important}.buoc button{border:0;border-bottom:1px solid ${MUC}}.loi{color:#9c1d15}.ket textarea{border:1px solid ${MUC}!important;padding:12px!important}
.s-ket{padding-bottom:110px}.cam-on{font-size:24px;line-height:1.4;font-style:italic;margin-bottom:34px}${lens('.s-ket .ten', ['50px', '42px', '34px', '28px'])}.ngay-cuoi{margin-top:10px;font-variant-numeric:lining-nums}.an-cuoi{width:112px;margin:40px 0 0 26%}.an-cuoi .seal{display:block}
.nhac{background:#e6e4da;color:${MUC}}.xem{background:rgba(28,30,33,.96)}
@media (hover:hover){.nut:hover{color:#9c1d15;border-color:#9c1d15}}
@media (min-width:820px){body{font-size:21px}.bia .chu{left:11vw;top:13svh}.truc{width:40vw;max-width:620px;right:7vw}.mo .seal{left:11vw;bottom:10svh;width:112px;height:112px}.mo .nhan{left:calc(11vw + 138px);bottom:calc(10svh + 36px)}${lens('.bia .ten', ['12svh', '10svh', '8svh', '6.6svh'])}.bia .ten{margin-top:13svh}.truc{overflow:visible}
.s{padding:0 11vw 240px}.s-hero{padding-top:34svh}.truc-o{width:52vw}.s-hero .cot{margin-left:44%;max-width:620px}${lens('.s-hero .ten', ['112px', '88px', '64px', '50px'])}
.s-nha{display:flex;align-items:flex-start;gap:7vw}.moi b{max-width:16em}.cau-o{width:33vw;max-width:480px;margin:0;flex:none}.s-ngay .cot{margin-left:16%;max-width:none}.chu-ngay{font-size:92px;line-height:1.18}.dem{gap:48px}.dem b{font-size:54px}
.s-le .cot{max-width:860px;margin-left:26%}.le{display:flex;gap:56px}.gio{flex:0 0 200px}.gio b{font-size:60px}.noi h3{margin-top:0;font-size:31px}.s-chuyen ol{max-width:880px}.chuyen{max-width:480px}.s-chuyen li:nth-child(even){margin-left:42%}.chuyen h3{font-size:38px}
.anh{width:42%;height:52vw;margin-bottom:110px}.anh.ngang{width:58%;height:38vw}.anh:nth-child(even){width:30%;height:37vw;margin-right:11vw}.anh:nth-child(3n){margin-left:20%}.s h2{font-size:64px}.s-mung .cot{margin-left:26%}.an-cuoi{width:150px}.cam-on{font-size:32px}}`;

  /* ================= PHIM NHỰA ================= */
  const lo = bg('<svg xmlns="http://www.w3.org/2000/svg" width="26" height="24" viewBox="0 0 26 24"><path fill="#141413" d="M0 0h26v24H0z"/><rect x="7" y="6" width="12" height="13" rx="2.500" fill="#edece6"/></svg>');
  const phimnhua = `
body{background:#edece6;color:#141413;font-family:'Archivo',system-ui,sans-serif}
.ten{font-family:'Big Shoulders Display','Archivo Narrow',sans-serif;font-weight:800;line-height:1.12;text-transform:uppercase}
.lo{display:block;height:24px;background:${lo} 0 0/26px 24px repeat-x}.day{background:#141413;color:#edece6}
.bia{background:#141413;color:#f6f5f0}.nen{position:absolute;top:0;left:0;width:100%;height:100%;overflow:hidden}.bia .nen svg.scene{height:68%}.bia .nen::after{content:'';position:absolute;top:0;left:0;width:100%;height:100%;background:linear-gradient(180deg,rgba(12,12,11,.42) 0,rgba(12,12,11,.04) 24%,rgba(12,12,11,.14) 38%,rgba(12,12,11,.7) 56%,rgba(12,12,11,.93) 80%)}
.kinh{position:absolute;top:calc(20px + env(safe-area-inset-top));left:20px;right:20px;bottom:calc(20px + env(safe-area-inset-bottom));--c:rgba(246,245,240,.85);background:linear-gradient(var(--c),var(--c)) 0 0/26px 1.5px,linear-gradient(var(--c),var(--c)) 0 0/1.5px 26px,linear-gradient(var(--c),var(--c)) 100% 0/26px 1.5px,linear-gradient(var(--c),var(--c)) 100% 0/1.5px 26px,linear-gradient(var(--c),var(--c)) 0 100%/26px 1.5px,linear-gradient(var(--c),var(--c)) 0 100%/1.5px 26px,linear-gradient(var(--c),var(--c)) 100% 100%/26px 1.5px,linear-gradient(var(--c),var(--c)) 100% 100%/1.5px 26px;background-repeat:no-repeat}
.bia .chu{position:absolute;left:34px;right:34px;bottom:calc(158px + env(safe-area-inset-bottom))}.bia .moi{margin-bottom:12px}.moi b{display:block;font-weight:650;font-size:20px;line-height:1.35}.moi span{font-size:16px}
${lens('.bia .ten', ['min(20vw,11.5svh)', 'min(16vw,9.5svh)', 'min(11.6vw,8svh)', 'min(9vw,6.6svh)'])}.va{font-weight:500;font-size:.5em;line-height:1.05}.bia .ngay{margin-top:8px;font-variant-numeric:tabular-nums;font-size:18px}
.cua{position:absolute;left:50%;bottom:calc(66px + env(safe-area-inset-bottom));width:66px;height:66px;margin-left:-33px;border-radius:50%;background:#c23a22;border:5px solid #f6f5f0;outline:2px solid rgba(20,20,19,.6);transition:transform .15s}.mo:active .cua{transform:scale(.86)}.mo .nhan{position:absolute;left:0;width:100%;bottom:calc(32px + env(safe-area-inset-bottom));text-align:center;font-size:16px}
.man{position:absolute;left:0;width:100%;height:51%;background:#0c0c0b;z-index:5}.m1{top:0}.m2{bottom:0}
.s{padding:0 20px 104px}.s h2{font-family:'Big Shoulders Display',sans-serif;font-weight:800;font-size:54px;line-height:1.12;margin-bottom:12px}
.s-hero{padding:0 0 84px}.s-hero .day{position:relative}.s-hero .nen{position:relative;height:112vw;max-height:72svh}.mep{display:flex;justify-content:space-between;position:absolute;left:0;right:0;bottom:0;height:24px;padding:0 20px;font-size:0}
.s-hero .ten{padding:20px 18px 0}.s-hero .va{position:absolute;opacity:0}${lens('.s-hero .ten', ['23.4vw', '18.5vw', '13vw', '10vw'])}.duoi{padding:18px 20px 0}.loi-dan{margin-top:12px;max-width:32em}
.s-nha{padding-top:6px}.hai{display:flex;gap:20px;border-top:3px solid #141413}.nha{flex:1;padding-top:12px}.nha h3{font-family:'Big Shoulders Display',sans-serif;font-weight:800;font-size:31px;line-height:1.15;margin-bottom:8px}.ong-ba{font-weight:600}.que{font-size:16px}.tin{margin:40px 0 20px}.doi p{border-top:1px solid #141413;padding:12px 0 14px}.doi b{display:block;font-family:'Big Shoulders Display',sans-serif;font-weight:700;font-size:42px;line-height:1.15}
.s-ngay{background:#141413;color:#edece6;padding:52px 0 60px}.to-dung{font-family:'Big Shoulders Display',sans-serif;font-weight:800;font-size:47vw;line-height:.98;text-align:center;letter-spacing:-.02em;font-variant-numeric:lining-nums}.thang{font-size:21px;font-weight:600}.s-ngay .dem{margin-top:30px}.dem b{font-family:'Big Shoulders Display',sans-serif;font-weight:700;font-size:48px}
.s-le{padding-top:84px}.le{border-top:3px solid #141413;padding:14px 0 38px}.le:last-child{padding-bottom:0}.gio{display:flex;align-items:flex-end;justify-content:space-between;gap:16px}.gio b{font-family:'Big Shoulders Display',sans-serif;font-weight:800;font-size:76px;line-height:1;font-variant-numeric:lining-nums}.gio span{text-align:right;font-size:16px;line-height:1.4;padding-bottom:8px}.noi{margin-top:12px}.noi h3{font-family:'Big Shoulders Display',sans-serif;font-weight:700;font-size:33px;line-height:1.18}.cho{font-weight:650}.noi .am{color:#55554f}
.nut{border:2px solid #141413;font-weight:600}
.s-chuyen{padding:0 0 104px}.truot{overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain}.truot::-webkit-scrollbar{display:none}.truot ol{display:flex;width:max-content}.truot li{width:80vw;max-width:420px;flex:none;scroll-snap-align:center}.truot .khung{height:96vw;max-height:500px;padding:0 5px}.chuyen{padding:16px 18px 26px 8px;color:#edece6}.nam{font-weight:500;font-size:16px;color:#f0937f}.chuyen h3{font-family:'Big Shoulders Display',sans-serif;font-weight:700;font-size:33px;line-height:1.18;margin:2px 0 6px}
.s-anh{padding:0 0 104px}.to-in{position:relative;display:flex;flex-wrap:wrap;row-gap:16px}.anh{width:33.3333%;background:#141413}.anh .khung{height:41vw;padding:0 3px}.but-chi{position:absolute;z-index:2;top:8px;left:-1.500vw;width:37vw;height:calc(41vw + 38px);pointer-events:none}
.s-mung{padding-top:0}.mung-loi,.hoi-loi{border-top:3px solid #141413;padding-top:14px}.mung{margin-top:20px}.hai-ma{justify-content:flex-start}.qr{text-align:left}.han{font-weight:650}
.phieu input:not([type]),.phieu textarea,.buoc button{border-width:2px!important}.phieu .buoc input{border-left:0!important;border-right:0!important}.nut.to{background:#141413;color:#f6f5f0}.phieu .nut.to{width:100%;margin-top:4px}.loi{color:#a82c17}
.s-ket{background:#141413;color:#edece6;padding:64px 20px 90px}.cam-on{font-size:20px;margin-bottom:26px;max-width:26em}${lens('.s-ket .ten', ['21vw', '16.500vw', '12vw', '9vw'])}.ngay-cuoi{margin-top:12px;font-variant-numeric:tabular-nums}
.nhac{background:#141413;color:#f6f5f0}
@media (hover:hover){.nut:hover{background:#141413;color:#f6f5f0}.nut.to:hover{background:#c23a22;border-color:#c23a22}}
@media (min-width:820px){body{font-size:18px}.bia .chu{left:64px;right:236px;bottom:84px}.bia .ten span{display:inline}${lens('.bia .ten', ['min(9.4vw,24svh)', 'min(7.6vw,20svh)', 'min(5.6vw,16svh)', 'min(4.4vw,13svh)'])}.bia .nen svg.scene{width:62%;height:100%;margin-left:38%}.bia .nen::before{content:'';position:absolute;z-index:1;top:0;left:38%;width:26%;height:100%;background:linear-gradient(90deg,#141413,rgba(20,20,19,0))}.bia .nen:has(img)::before{display:none}.cua{left:auto;right:70px;bottom:116px;width:92px;height:92px}.mo .nhan{left:auto;right:40px;width:152px;bottom:52px}.kinh{left:36px;right:36px;top:36px;bottom:36px}
.s{padding:0 5vw 150px}.s-hero{padding:0 0 130px}.s-hero .nen{height:84svh;max-height:none}.s-hero .ten{padding:34px 5vw 0}.s-hero .ten span{display:inline}.s-hero .va{position:static;opacity:1;color:#c23a22}${lens('.s-hero .ten', ['10.8vw', '8.6vw', '6.2vw', '4.8vw'])}.s-hero .duoi{display:flex;gap:8vw;padding:52px 5vw 0;font-size:21px}.loi-dan{margin-top:0}
.s-nha{display:flex;flex-wrap:wrap;gap:0 6vw}.hai{flex:1 1 100%;gap:6vw}.nha h3{font-size:52px}.ong-ba{font-size:22px}.tin{flex:1 1 100%;font-size:21px}.doi{display:flex;flex:1 1 100%;gap:6vw}.doi p{flex:1}.doi b{font-size:72px}
.s-ngay{display:flex;align-items:center;padding:70px 5vw}.to-dung{font-size:27vw;flex:none}.s-ngay .duoi{padding:0 0 0 5vw}.thang{font-size:30px}.dem{gap:34px}.dem b{font-size:72px}
.s-le{display:flex;gap:4vw;padding-top:130px}.le{flex:1;padding-bottom:0}.gio b{font-size:7.4vw}.gio{flex-direction:column;align-items:flex-start;gap:4px}.gio span{text-align:left}
.s-chuyen,.s-anh{padding:0 0 150px}.truot li{width:33.3333vw;max-width:none}.truot .khung{height:38vw;max-height:none}.truot ol{min-width:100%}.anh{width:16.6667%}.anh .khung{height:20.5vw;padding:0 4px}.but-chi{width:18.6vw;height:calc(20.5vw + 38px);left:-.8vw}
.s-hoi{display:flex;gap:6vw}.hoi-loi{flex:0 0 32vw}.phieu{flex:1;border-top:3px solid #141413;padding-top:2px}.s h2{font-size:84px}.s-ket{padding:100px 5vw 120px}.s-ket .ten span{display:inline}${lens('.s-ket .ten', ['13vw', '10vw', '7.4vw', '5.6vw'])}}`;

  return { base, 'son-mai': sonmai, 'phap-lam': phaplam, 'giay-do': giaydo, 'phim-nhua': phimnhua };
});
