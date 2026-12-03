/**
 * Kitap Okuyorum · Kitap Ekleme Talebi — Web Uygulaması
 * Kullanıcı ekranı:  <web app linki>   (Kitap öner · Talebimi sorgula · Bizimle çalışın)
 * Yönetim paneli:   <web app linki>?page=admin
 *
 * Kurulum adımları için README'ye bakın. Kısaca:
 *  1) script.google.com > Yeni proje. Code.gs, App.html, Logo.html dosyalarını ekleyin.
 *  2) "kurulum" fonksiyonunu bir kez çalıştırın (E-Tablo + Drive klasörü + yönetici hesabı oluşur).
 *  3) Dağıt > Yeni dağıtım > Web uygulaması: "Ben olarak çalıştır", erişim "Herkes".
 */

const UYG = {
  ad: 'Kitap Okuyorum',
  iletisim: 'info@kitapokuyorum.org',
  maxDosya: 5,
  maxBoyutMB: 10
};

const SUTUNLAR = ['ID', 'Tarih', 'Bölge', 'Ad', 'Soyad', 'E-posta', 'Telefon', 'Kurum türü', 'Kurum adı',
  'Kitap', 'Yazar', 'Yayınevi', 'Yaş grubu', 'ISBN', 'Soru istiyor', 'Not', 'Dosyalar',
  'Durum', 'Geri bildirim', 'Karar tarihi', 'E-posta gönderildi', 'Dil'];
const ALAN = ['id', 'at', 'region', 'name', 'surname', 'email', 'phone', 'orgType', 'org',
  'title', 'author', 'pub', 'age', 'isbn', 'wantQ', 'note', 'files',
  'status', 'feedback', 'decidedAt', 'mailedAt', 'lang'];
const DURUMLAR = ['Bekliyor', 'İnceleniyor', 'Onaylandı', 'Reddedildi', 'Eklendi'];
const SABLON = {
  'İnceleniyor': 'Talebinizi aldık, kitabı inceliyoruz.',
  'Onaylandı': 'Talebiniz onaylandı. Kitap okuma listesine eklenecek; soruları hazırlandığında size haber vereceğiz.',
  'Eklendi': 'Kitap ve soruları Okuma Zamanı\'na eklendi. Öğrencileriniz artık kullanabilir.',
  'Reddedildi': 'Teşekkür ederiz; ancak bu kitabı şu an ekleyemiyoruz.'
};

// "Bizimle çalışın" başvuruları
const B_SUTUN = ['ID', 'Tarih', 'Ad', 'Soyad', 'E-posta', 'Telefon', 'Bölge', 'Müsait günler', 'Müsait saatler',
  'Haftalık süre', 'Rol', 'Geçmiş / deneyim', 'Kitap Okuyorum kullanımı', 'Sisteme hakimiyet', 'Düzenli istişareler',
  'Katkı alanları', 'Not', 'Durum', 'Mesaj', 'Karar tarihi', 'E-posta gönderildi', 'Dil'];
const B_ALAN = ['id', 'at', 'name', 'surname', 'email', 'phone', 'region', 'days', 'times',
  'hours', 'role', 'background', 'usage', 'skill', 'meetings',
  'areas', 'note', 'status', 'feedback', 'decidedAt', 'mailedAt', 'lang'];
const B_DURUM = ['Yeni', 'Görüşülecek', 'Kabul edildi', 'Uygun değil'];
const B_SABLON = {
  'Görüşülecek': 'Başvurunuz için teşekkürler! Sizinle tanışmak için kısa bir görüşme planlamak istiyoruz. Uygun olduğunuz gün ve saatleri bu e-postaya yanıt olarak yazabilir misiniz?',
  'Kabul edildi': 'Ekibimize hoş geldiniz! Başvurunuz kabul edildi. İlk istişare toplantımızın bilgilerini kısa süre içinde paylaşacağız.',
  'Uygun değil': 'Başvurunuz ve ilginiz için çok teşekkür ederiz. Şu an ekibimizde uygun bir görev bulunmuyor; ihtiyaç olduğunda sizinle iletişime geçmek isteriz.'
};

// İngilizce metinler (formu İngilizce dolduranlar için)
const DURUM_EN = { 'Bekliyor': 'Pending', 'İnceleniyor': 'In review', 'Onaylandı': 'Approved', 'Reddedildi': 'Declined', 'Eklendi': 'Added',
  'Yeni': 'New', 'Görüşülecek': 'Interview', 'Kabul edildi': 'Accepted', 'Uygun değil': 'Not a fit' };
const SABLON_EN = {
  'İnceleniyor': "We've received your request and are reviewing the book.",
  'Onaylandı': "Your request has been approved. The book will be added to the reading list; we'll let you know when its questions are ready.",
  'Eklendi': 'The book and its questions have been added to Reading Time. Your students can use them now.',
  'Reddedildi': "Thank you; unfortunately we can't add this book right now."
};
const B_SABLON_EN = {
  'Görüşülecek': "Thank you for applying! We'd love to set up a short call to get to know you. Could you reply to this email with the days and times that work for you?",
  'Kabul edildi': "Welcome to the team! Your application has been accepted. We'll share the details of our first team meeting soon.",
  'Uygun değil': "Thank you very much for your application and interest. We don't have a suitable role on the team right now; we'd love to reach out when one opens up."
};
const en_ = o => String(o && o.lang) === 'en';

/* ================= Kurulum ================= */
function kurulum() {
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty('SHEET_ID')) {
    const ss = SpreadsheetApp.create('Kitap Talepleri – ' + UYG.ad);
    const sh = ss.getSheets()[0];
    sh.setName('Talepler');
    sh.getRange(1, 1, 1, SUTUNLAR.length).setValues([SUTUNLAR])
      .setFontWeight('bold').setBackground('#ee8a48').setFontColor('#ffffff');
    sh.setFrozenRows(1);
    sh.getRange(1, 1, sh.getMaxRows(), SUTUNLAR.length).setNumberFormat('@'); // tarih/telefon metin olarak kalsın
    p.setProperty('SHEET_ID', ss.getId());
  }
  basvuruSayfasi_();
  if (!p.getProperty('FOLDER_ID')) {
    p.setProperty('FOLDER_ID', DriveApp.createFolder('Kitap Talepleri – Dosyalar').getId());
  }
  if (!p.getProperty('ADMIN_USER')) p.setProperty('ADMIN_USER', 'admin');
  if (!p.getProperty('ADMIN_PASS')) {
    const sifre = Utilities.getUuid().replace(/-/g, '').slice(0, 12);
    p.setProperty('ADMIN_PASS', sifre);
    Logger.log('Geçici yönetici şifresi: ' + sifre + '  (Proje Ayarları > Komut dosyası özellikleri > ADMIN_PASS ile değiştirin)');
  }
  Logger.log('E-Tablo: ' + SpreadsheetApp.openById(p.getProperty('SHEET_ID')).getUrl());
  Logger.log('Dosya klasörü: ' + DriveApp.getFolderById(p.getProperty('FOLDER_ID')).getUrl());
  Logger.log('Kullanıcı adı: ' + p.getProperty('ADMIN_USER'));
}

/* ================= Sayfa ================= */
function doGet(e) {
  const t = HtmlService.createTemplateFromFile('App');
  t.page = (e && e.parameter && e.parameter.page === 'admin') ? 'admin' : 'user';
  t.lang = (e && e.parameter && e.parameter.lang === 'en') ? 'en' : 'tr';
  return t.evaluate()
    .setTitle(t.page === 'admin' ? 'Yönetim · Kitap Okuyorum' : 'Kitap Öner · Kitap Okuyorum')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
function include(ad) { return HtmlService.createHtmlOutputFromFile(ad).getContent().trim(); }

/* ================= Kullanıcı ================= */
function submitRequest(d) {
  d = d || {};
  const zorunlu = { region: 'Bölge', name: 'Ad', surname: 'Soyad', email: 'E-posta', phone: 'Telefon',
    orgType: 'Kurum türü', title: 'Kitabın adı', author: 'Yazar', age: 'Yaş grubu' };
  for (const k in zorunlu) if (!temiz_(d[k])) throw new Error(zorunlu[k] + ' alanı boş olamaz.');
  if (!/^\S+@\S+\.\S+$/.test(temiz_(d.email))) throw new Error('E-posta adresi geçerli değil.');
  const files = Array.isArray(d.files) ? d.files : [];
  if (!files.length) throw new Error('Lütfen kapak resmi veya PDF ekleyin.');
  if (files.length > UYG.maxDosya) throw new Error('En çok ' + UYG.maxDosya + ' dosya ekleyebilirsiniz.');

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const id = yeniId_();
    const klasor = DriveApp.getFolderById(prop_('FOLDER_ID'));
    const kayit = files.map(f => {
      const mime = String(f.type || '');
      if (!(mime.indexOf('image/') === 0 || mime === 'application/pdf')) throw new Error('Yalnızca resim veya PDF yükleyebilirsiniz.');
      const bytes = Utilities.base64Decode(String(f.data || ''));
      if (bytes.length > UYG.maxBoyutMB * 1048576) throw new Error(f.name + ' çok büyük (en fazla ' + UYG.maxBoyutMB + ' MB).');
      const file = klasor.createFile(Utilities.newBlob(bytes, mime, id + ' – ' + temiz_(f.name).slice(0, 120)));
      return { name: temiz_(f.name), type: mime, url: file.getUrl(), id: file.getId(), size: bytes.length };
    });
    const now = new Date().toISOString();
    const row = {
      id: id, at: now, region: d.region, name: d.name, surname: d.surname, email: d.email, phone: d.phone,
      orgType: d.orgType, org: d.org, title: d.title, author: d.author, pub: d.pub, age: d.age, isbn: d.isbn,
      wantQ: d.wantQ ? 'Evet' : 'Hayır', note: d.note, files: JSON.stringify(kayit),
      status: 'Bekliyor', feedback: '', decidedAt: '', mailedAt: '', lang: d.lang === 'en' ? 'en' : 'tr'
    };
    const sh = sayfa_(); baslik_(sh, SUTUNLAR);
    sh.appendRow(ALAN.map(k => hucre_(row[k])));
    try { alindiMaili_(row); } catch (err) { console.error(err); }
    return { id: id };
  } finally { lock.releaseLock(); }
}

function checkStatus(id, email) {
  const r = bul_(temiz_(id).toUpperCase());
  if (!r || String(r.obj.email).trim().toLowerCase() !== temiz_(email).toLowerCase()) {
    throw new Error('Bu talep numarası ve e-posta ile eşleşen bir talep bulunamadı.');
  }
  const o = r.obj;
  return { id: o.id, at: o.at, title: o.title, author: o.author, status: o.status || 'Bekliyor',
    feedback: o.status === 'Bekliyor' ? '' : o.feedback, decidedAt: o.decidedAt };
}

function submitApplication(d) {
  d = d || {};
  const zorunlu = { name: 'Ad', surname: 'Soyad', email: 'E-posta', phone: 'Telefon', region: 'Bölge',
    days: 'Müsait günler', times: 'Müsait saatler', hours: 'Haftalık süre', role: 'Rol', background: 'Geçmiş / deneyim',
    usage: 'Kitap Okuyorum kullanımı', skill: 'Sisteme hakimiyet', meetings: 'Düzenli istişareler' };
  for (const k in zorunlu) if (!temiz_(d[k])) throw new Error(zorunlu[k] + ' alanı boş olamaz.');
  if (!/^\S+@\S+\.\S+$/.test(temiz_(d.email))) throw new Error('E-posta adresi geçerli değil.');
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const row = Object.assign({}, d, { id: yeniId_('BA'), at: new Date().toISOString(), status: 'Yeni', feedback: '', decidedAt: '', mailedAt: '', lang: d.lang === 'en' ? 'en' : 'tr' });
    const sh = basvuruSayfasi_(); baslik_(sh, B_SUTUN);
    sh.appendRow(B_ALAN.map(k => hucre_(temiz_(row[k]))));
    try {
      if (en_(row)) mail_(row.email, 'Application received (' + row.id + ')',
        'Hello ' + row.name + ' ' + row.surname + ',\n\n' +
        'Thank you so much for applying to join the ' + UYG.ad + ' team.\n' +
        'Your application number: ' + row.id + '\n\nWe will review your application and get back to you from this address.\n\n' + imza_(row));
      else mail_(row.email, 'Başvurunuz alındı (' + row.id + ')',
        'Merhaba ' + row.name + ' ' + row.surname + ',\n\n' +
        UYG.ad + ' ekibine katılmak için yaptığınız başvuruyu aldık, ilginiz için çok teşekkür ederiz.\n' +
        'Başvuru numaranız: ' + row.id + '\n\nBaşvurunuzu inceleyip size bu adresten dönüş yapacağız.\n\n' + imza_(row));
    } catch (err) { console.error(err); }
    return { id: row.id };
  } finally { lock.releaseLock(); }
}

/* ================= Yönetici ================= */
function adminLogin(user, pass) {
  const c = CacheService.getScriptCache();
  const kilit = 'fail_' + temiz_(user).toLowerCase();
  const n = Number(c.get(kilit) || 0);
  if (n >= 5) throw new Error('Çok fazla hatalı deneme. 15 dakika sonra tekrar deneyin.');
  const ok = temiz_(user) === prop_('ADMIN_USER') && String(pass || '') === prop_('ADMIN_PASS');
  if (!ok) { c.put(kilit, String(n + 1), 900); Utilities.sleep(800); throw new Error('Kullanıcı adı veya şifre hatalı.'); }
  c.remove(kilit);
  const token = Utilities.getUuid();
  c.put('tok_' + token, '1', 21600);
  return { token: token };
}
function adminLogout(token) { CacheService.getScriptCache().remove('tok_' + token); return true; }

function adminList(token) {
  yetki_(token);
  const sh = sayfa_();
  const n = sh.getLastRow() - 1;
  if (n < 1) return [];
  return sh.getRange(2, 1, n, ALAN.length).getDisplayValues()
    .map(nesne_).filter(o => o.id).reverse();
}

function adminDecide(token, id, status, feedback, mail) {
  yetki_(token);
  if (DURUMLAR.indexOf(status) < 0) throw new Error('Geçersiz durum.');
  feedback = temiz_(feedback);
  if (status === 'Reddedildi' && feedback.length < 10) throw new Error('Ret için kısa bir sebep yazın.');
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const r = bul_(id);
    if (!r) throw new Error('Talep bulunamadı.');
    if (!feedback) feedback = (en_(r.obj) ? SABLON_EN : SABLON)[status] || '';
    const sh = sayfa_();
    const now = new Date().toISOString();
    const set = (k, v) => sh.getRange(r.row, ALAN.indexOf(k) + 1).setValue(hucre_(v));
    set('status', status); set('feedback', feedback); set('decidedAt', now);
    const o = Object.assign({}, r.obj, { status: status, feedback: feedback, decidedAt: now });
    if (mail) { kararMaili_(o); o.mailedAt = now; set('mailedAt', now); }
    return o;
  } finally { lock.releaseLock(); }
}

function adminListApps(token) {
  yetki_(token);
  const sh = basvuruSayfasi_();
  const n = sh.getLastRow() - 1;
  if (n < 1) return [];
  return sh.getRange(2, 1, n, B_ALAN.length).getDisplayValues()
    .map(r => nesne_(r, B_ALAN)).filter(o => o.id).reverse();
}

function adminDecideApp(token, id, status, feedback, mail) {
  yetki_(token);
  if (B_DURUM.indexOf(status) < 0) throw new Error('Geçersiz durum.');
  feedback = temiz_(feedback);
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = basvuruSayfasi_();
    const r = bul_(id, sh, B_ALAN);
    if (!r) throw new Error('Başvuru bulunamadı.');
    if (!feedback) feedback = (en_(r.obj) ? B_SABLON_EN : B_SABLON)[status] || '';
    const now = new Date().toISOString();
    const set = (k, v) => sh.getRange(r.row, B_ALAN.indexOf(k) + 1).setValue(hucre_(v));
    set('status', status); set('feedback', feedback); set('decidedAt', now);
    const o = Object.assign({}, r.obj, { status: status, feedback: feedback, decidedAt: now });
    if (mail) {
      if (en_(o)) mail_(o.email, 'About your application – ' + UYG.ad, 'Hello ' + o.name + ' ' + o.surname + ',\n\n' + feedback + '\n\n' + imza_(o));
      else mail_(o.email, 'Başvurunuz hakkında – ' + UYG.ad, 'Merhaba ' + o.name + ' ' + o.surname + ',\n\n' + feedback + '\n\n' + imza_(o));
      o.mailedAt = now; set('mailedAt', now);
    }
    return o;
  } finally { lock.releaseLock(); }
}

/* ================= E-postalar ================= */
function alindiMaili_(o) {
  if (en_(o)) return mail_(o.email, 'Request received (' + o.id + '): ' + o.title,
    'Hello ' + o.name + ' ' + o.surname + ',\n\n' +
    'We have received your request for "' + o.title + '".\nYour request number: ' + o.id + '\n\n' +
    'We will get back to you from this address after reviewing it. You can also check the status in the app with your request number and email.\n\n' + imza_(o));
  const govde = 'Merhaba ' + o.name + ' ' + o.surname + ',\n\n' +
    '"' + o.title + '" kitabı için gönderdiğiniz talebi aldık.\n' +
    'Talep numaranız: ' + o.id + '\n\n' +
    'İnceledikten sonra size bu adresten dönüş yapacağız. Talep numaranız ve e-postanızla durumu uygulamadan da sorgulayabilirsiniz.\n\n' + imza_(o);
  mail_(o.email, 'Talebiniz alındı (' + o.id + '): ' + o.title, govde);
}
function kararMaili_(o) {
  if (en_(o)) return mail_(o.email, 'Your book request: ' + o.title + ' – ' + (DURUM_EN[o.status] || o.status),
    'Hello ' + o.name + ' ' + o.surname + ',\n\n' +
    'The status of your request for "' + o.title + '" (' + o.id + ') is: ' + (DURUM_EN[o.status] || o.status) + '.\n\n' +
    o.feedback + '\n\n' + imza_(o));
  const govde = 'Merhaba ' + o.name + ' ' + o.surname + ',\n\n' +
    '"' + o.title + '" kitabı için gönderdiğiniz talebin (' + o.id + ') durumu: ' + o.status + '.\n\n' +
    o.feedback + '\n\n' + imza_(o);
  mail_(o.email, 'Kitap talebiniz: ' + o.title + ' – ' + o.status, govde);
}
function imza_(o) {
  if (en_(o)) return 'If you have any questions, just reply to this email or write to ' + UYG.iletisim + '.\n\n' +
    'The ' + UYG.ad + ' team\n' + UYG.iletisim;
  return 'Sorularınız için bu e-postayı yanıtlayabilir ya da ' + UYG.iletisim + ' adresine yazabilirsiniz.\n\n' +
    UYG.ad + ' ekibi\n' + UYG.iletisim;
}
function mail_(to, konu, govde) {
  MailApp.sendEmail({ to: to, subject: konu, body: govde, name: UYG.ad, replyTo: UYG.iletisim });
}

/* ================= Yardımcılar ================= */
function prop_(k) {
  const v = PropertiesService.getScriptProperties().getProperty(k);
  if (!v) throw new Error('Kurulum tamamlanmamış: önce "kurulum" fonksiyonunu çalıştırın.');
  return v;
}
function sayfa_() { return SpreadsheetApp.openById(prop_('SHEET_ID')).getSheetByName('Talepler'); }
function yetki_(token) {
  if (!token || !CacheService.getScriptCache().get('tok_' + token)) throw new Error('OTURUM_BITTI');
}
function temiz_(v) { return String(v == null ? '' : v).trim().slice(0, 2000); }
function hucre_(v) { const s = String(v == null ? '' : v); return /^[=+\-@]/.test(s) ? "'" + s : s; }
function nesne_(r, alan) {
  alan = alan || ALAN;
  const o = {};
  alan.forEach((k, i) => o[k] = r[i]);
  if (alan === ALAN) { try { o.files = JSON.parse(o.files || '[]'); } catch (e) { o.files = []; } }
  return o;
}
function bul_(id, sh, alan) {
  if (!id) return null;
  sh = sh || sayfa_(); alan = alan || ALAN;
  const n = sh.getLastRow() - 1;
  if (n < 1) return null;
  const ids = sh.getRange(2, 1, n, 1).getDisplayValues();
  for (let i = 0; i < ids.length; i++) {
    if (ids[i][0] === id) return { row: i + 2, obj: nesne_(sh.getRange(i + 2, 1, 1, alan.length).getDisplayValues()[0], alan) };
  }
  return null;
}
function yeniId_(on) {
  const t = Utilities.formatDate(new Date(), 'GMT', 'yyMMdd');
  const harf = 'ABCDEFGHJKLMNPRSTUVYZ23456789';
  let s = '';
  for (let i = 0; i < 4; i++) s += harf[Math.floor(Math.random() * harf.length)];
  return (on || 'KT') + '-' + t + '-' + s;
}
function baslik_(sh, sutunlar) {
  if (sh.getLastColumn() < sutunlar.length) {
    sh.getRange(1, 1, 1, sutunlar.length).setValues([sutunlar]).setFontWeight('bold');
  }
}
function basvuruSayfasi_() {
  const ss = SpreadsheetApp.openById(prop_('SHEET_ID'));
  let sh = ss.getSheetByName('Başvurular');
  if (!sh) {
    sh = ss.insertSheet('Başvurular');
    sh.getRange(1, 1, 1, B_SUTUN.length).setValues([B_SUTUN])
      .setFontWeight('bold').setBackground('#6c4ef2').setFontColor('#ffffff');
    sh.setFrozenRows(1);
    sh.getRange(1, 1, sh.getMaxRows(), B_SUTUN.length).setNumberFormat('@');
  }
  return sh;
}
