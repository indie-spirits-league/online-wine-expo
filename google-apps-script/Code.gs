/**
 * 小酒商聯盟｜羊年新春線上酒展 — 詢價單後台
 * ------------------------------------------------------------
 * 放在 Google 試算表的「擴充功能 → Apps Script」裡。
 * 客人在網站送出詢價單後：
 *   1. 寫入「詢價單」分頁（一張單一列）
 *   2. 寫入「詢價明細」分頁（一款酒一列，方便統計）
 *   3. 寄 Email 通知你
 */

// 收通知信的信箱，多個用逗號分隔。留空 = 寄給部署這支程式的帳號
var NOTIFY_EMAIL = '';
var ORDER_SHEET = '詢價單';
var ITEM_SHEET = '詢價明細';

var ORDER_HEADERS = ['單號', '時間', '處理狀態', '姓名', '電話', 'LINE 名稱', '收件地址', '品項摘要', '總件數', '組合優惠', '酒展價小計', '其他需求', '負責人', '內部備註'];
var ITEM_HEADERS = ['單號', '時間', '廠商', '品名', '英文品名', '數量', '原價', '酒展價', '小計'];

/** 第一次使用：手動執行一次，建立分頁與標題列 */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  prepSheet_(ss, ORDER_SHEET, ORDER_HEADERS);
  prepSheet_(ss, ITEM_SHEET, ITEM_HEADERS);
  // 「處理狀態」下拉選單
  var rule = SpreadsheetApp.newDataValidation()
    .requireValueInList(['待處理', '已聯繫', '待匯款', '已付款', '已出貨'], true).build();
  ss.getSheetByName(ORDER_SHEET).getRange('C2:C').setDataValidation(rule);
}

function prepSheet_(ss, name, headers) {
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, headers.length).setValues([headers])
      .setFontWeight('bold').setBackground('#F3ECE1');
    sh.setFrozenRows(1);
  }
  return sh;
}

function doGet() {
  return json_({ ok: true, msg: '詢價單後台運作中' });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    var d = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    // 防機器人：隱藏欄位有值就當作已收到，但不處理
    if (d.website) return json_({ ok: true, id: '-' });

    var name = clean_(d.name, 40);
    var phone = clean_(d.phone, 20);
    if (!name || !phone || d.adult !== true) return json_({ ok: false, error: '缺少必填資料' });

    var items = (Array.isArray(d.items) ? d.items : []).slice(0, 60).map(function (it) {
      var qty = Math.max(1, Math.min(99, parseInt(it.qty, 10) || 1));
      var expo = Math.max(0, Number(it.expoPrice) || 0);
      return {
        vendor: clean_(it.vendor, 40), name: clean_(it.name, 80), nameEn: clean_(it.nameEn, 80),
        qty: qty, price: Math.max(0, Number(it.price) || 0), expoPrice: expo, sub: qty * expo
      };
    });
    if (!items.length) return json_({ ok: false, error: '詢價單沒有酒款' });

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var orders = prepSheet_(ss, ORDER_SHEET, ORDER_HEADERS);
    var detail = prepSheet_(ss, ITEM_SHEET, ITEM_HEADERS);

    var now = new Date();
    // 網站會先產生單號（例如 CNY0115-K7Q），LINE 訊息裡也是這個單號；格式不對才自己編號
    var ref = String(d.ref || '');
    var id = /^CNY\d{4}-[A-Z0-9]{3}$/.test(ref) ? ref : 'CNY' + ('000' + orders.getLastRow()).slice(-4);
    var total = items.reduce(function (s, it) { return s + it.sub; }, 0);
    var gross = total;
    var discount = Math.max(0, Math.min(gross, Math.round(Number(d.discount) || 0)));
    total = gross - discount;
    var count = items.reduce(function (s, it) { return s + it.qty; }, 0);
    var summary = items.map(function (it) { return it.name + ' ×' + it.qty; }).join('\n');

    var row = {
      address: clean_(d.address, 120),
      line: clean_(d.line, 40), note: (clean_(d.gifts, 120) ? '【贈品】' + clean_(d.gifts, 120) + '\n' : '') + clean_(d.note, 500)
    };

    orders.appendRow([id, now, '待處理', name, "'" + phone, row.line, row.address, summary, count, discount, total, row.note, '', '']);
    detail.getRange(detail.getLastRow() + 1, 1, items.length, ITEM_HEADERS.length).setValues(items.map(function (it) {
      return [id, now, it.vendor, it.name, it.nameEn, it.qty, it.price, it.expoPrice, it.sub];
    }));

    notify_(id, now, name, phone, row, items, count, total, ss.getUrl(), discount);
    return json_({ ok: true, id: id });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: '系統忙碌，請稍後再試' });
  } finally {
    try { lock.releaseLock(); } catch (e2) {}
  }
}

function notify_(id, now, name, phone, row, items, count, total, sheetUrl, discount) {
  var to = NOTIFY_EMAIL || Session.getEffectiveUser().getEmail();
  if (!to) return;
  var money = function (n) { return 'NT$' + Number(n).toLocaleString('en-US'); };
  var rows = items.map(function (it) {
    return '<tr><td style="padding:6px 8px;border-bottom:1px solid #eee">' + h_(it.vendor) + '</td>' +
      '<td style="padding:6px 8px;border-bottom:1px solid #eee">' + h_(it.name) + '</td>' +
      '<td style="padding:6px 8px;border-bottom:1px solid #eee;text-align:center">' + it.qty + '</td>' +
      '<td style="padding:6px 8px;border-bottom:1px solid #eee;text-align:right">' + money(it.sub) + '</td></tr>';
  }).join('');
  var html =
    '<div style="font-family:sans-serif;font-size:14px;color:#2A211E">' +
    '<h2 style="color:#A8322D;margin:0 0 12px">新詢價單 ' + id + '</h2>' +
    '<p style="margin:0 0 4px">時間：' + Utilities.formatDate(now, 'Asia/Taipei', 'yyyy/MM/dd HH:mm') + '</p>' +
    '<p style="margin:0 0 4px">姓名：' + h_(name) + '　電話：' + h_(phone) + '</p>' +
    '<p style="margin:0 0 4px">LINE：' + h_(row.line || '—') + '</p>' +
    '<p style="margin:0 0 4px">地址：' + h_(row.address || '—') + '</p>' +
    '<p style="margin:0 0 12px">其他需求：' + h_(row.note || '—') + '</p>' +
    '<table style="border-collapse:collapse;width:100%;max-width:560px"><tr style="background:#F3ECE1">' +
    '<th style="padding:6px 8px;text-align:left">廠商</th><th style="padding:6px 8px;text-align:left">品名</th><th style="padding:6px 8px">數量</th><th style="padding:6px 8px;text-align:right">酒展價小計</th></tr>' +
    rows + '</table>' +
    (discount ? '<p style="margin:12px 0 0">組合優惠：−' + money(discount) + '</p>' : '') +
    '<p style="margin:12px 0"><b>共 ' + count + ' 件，酒展價小計 ' + money(total) + '</b></p>' +
    '<p><a href="' + sheetUrl + '">打開詢價單試算表</a></p></div>';
  MailApp.sendEmail({ to: to, subject: '【線上酒展】新詢價單 ' + id + '｜' + name, htmlBody: html, name: '小酒商聯盟 線上酒展' });
}

/** 清理文字：去空白、限制長度、避免被試算表當成公式 */
function clean_(v, max) {
  var s = String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}
function h_(s) {
  return String(s).replace(/^'/, '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
}
function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
