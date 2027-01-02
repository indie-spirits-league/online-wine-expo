/* 小酒商聯盟｜羊年新春線上酒展 — 網站功能 */
(function () {
  "use strict";

  var C = window.EXPO_CONFIG || {};
  var VENDORS = window.EXPO_VENDORS || [];
  var PRODUCTS = window.EXPO_PRODUCTS || [];
  var vendorById = {}, productById = {};
  VENDORS.forEach(function (v) { vendorById[v.id] = v; });
  PRODUCTS.forEach(function (p) { productById[p.id] = p; });

  // ---------- 小工具 ----------
  function $(s, el) { return (el || document).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
  function money(n) { return "NT$" + Number(n || 0).toLocaleString("en-US"); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  // 沒有照片時的酒瓶示意圖
  function placeholder(kind) {
    var wide = /啤酒|禮盒|6入|12入/.test(kind || "");
    var bottle = wide
      ? '<rect x="62" y="70" width="76" height="118" rx="10" fill="#E7DDCF"/><rect x="76" y="56" width="48" height="16" rx="4" fill="#E7DDCF"/><rect x="74" y="110" width="52" height="36" rx="3" fill="#FAF6EF"/>'
      : '<path d="M88 36h24v40c0 10 18 18 18 38v86a6 6 0 0 1-6 6H76a6 6 0 0 1-6-6v-86c0-20 18-28 18-38z" fill="#E7DDCF"/><rect x="86" y="26" width="28" height="12" rx="3" fill="#D8C9B4"/><rect x="76" y="132" width="48" height="40" rx="3" fill="#FAF6EF"/>';
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 250"><rect width="200" height="250" fill="#F3ECE1"/>' + bottle + "</svg>";
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  function productImg(p, alt) {
    var ph = placeholder(p.type + " " + p.name);
    var src = p.image || ph;
    var cls = /\.png$/i.test(src) ? ' class="cutout"' : (p.fit === "contain" ? ' class="whole"' : "");
    return '<img' + cls + ' src="' + esc(src) + '" data-ph="' + ph + '" alt="' + esc(alt || p.name) + '" loading="lazy" onerror="this.onerror=null;this.src=this.dataset.ph">';
  }
  function vendorLogo(v) {
    var initial = esc((v.name || "").charAt(0));
    if (!v.logo) return '<div class="vendor-logo">' + initial + "</div>";
    return '<div class="vendor-logo"><img src="' + esc(v.logo) + '" alt="" decoding="async" onerror="this.parentNode.textContent=\'' + initial + '\'"></div>';
  }
  function priceHtml(p, noDeal, noGift) {
    var old = p.price && p.price > p.expoPrice ? '<span class="price-old">' + money(p.price) + "</span>" : "";
    var deal = (p.deal && !noDeal) ? '<span class="price-deal">' + esc(p.deal.label) + "</span>" : "";
    if (p.gift && !noDeal && !noGift) deal += '<span class="gift-wrap"><span class="price-deal price-gift">' + esc(p.gift.label) + "</span>" +
      (p.gift.image ? '<img class="gift-img" src="' + esc(p.gift.image) + '" alt="' + esc(p.gift.item) + '" title="' + esc(p.gift.item) + '">' : "") + "</span>";
    var tag = old ? '<span class="price-tag">展場價</span>' : "";
    return old + '<span class="price-new">' + money(p.expoPrice) + "</span>" + tag + deal;
  }

  // ---------- 詢價單資料 ----------
  var cart = store.get("expo-cart", {});
  Object.keys(cart).forEach(function (id) { if (!productById[id] || !(cart[id] > 0)) delete cart[id]; });

  function saveCart() { store.set("expo-cart", cart); updateBadges(true); }
  function cartIds() { return Object.keys(cart).filter(function (id) { return productById[id]; }); }
  // 免運門檻：酒商有自己的就用自己的，沒有就用共同設定
  function freeOverOf(v) { return v.freeShippingOver || C.freeShippingOver || 0; }
  // 例：「鳳林國際滿 NT$2,000 免運，其他酒商滿 NT$3,000 免運，未滿運費各 NT$150」
  function shipRuleText() {
    var own = VENDORS.filter(function (v) { return v.freeShippingOver && v.freeShippingOver !== C.freeShippingOver; });
    return own.map(function (v) { return esc(v.name.replace(/(股份)?有限公司$/, "")) + "滿 " + money(v.freeShippingOver) + " 免運，"; }).join("") +
      (own.length ? "其他酒商" : "同一家") + "滿 " + money(C.freeShippingOver) + " 免運，未滿運費各 " + money(C.shippingFee);
  }
  function cartTotals() {
    var kinds = 0, bottles = 0, gross = 0, groups = {};
    cartIds().forEach(function (id) {
      var p = productById[id], q = cart[id];
      kinds++; bottles += q; gross += q * p.expoPrice;
      if (p.deal) {
        var g = groups[p.deal.group] || (groups[p.deal.group] = { deal: p.deal, qty: 0, unit: p.expoPrice, vendor: p.vendor });
        g.qty += q;
      }
    });
    // 組合價：同一組的酒任選，每湊滿 deal.qty 瓶就用組合價計算
    var discount = 0;
    Object.keys(groups).forEach(function (k) {
      var g = groups[k], sets = Math.floor(g.qty / g.deal.qty);
      discount += sets * (g.deal.qty * g.unit - g.deal.price);
    });
    var giftGroups = {}, gifts = [];
    cartIds().forEach(function (id) {
      var p = productById[id];
      if (!p.gift) return;
      var gg = giftGroups[p.gift.group] || (giftGroups[p.gift.group] = { gift: p.gift, qty: 0 });
      gg.qty += cart[id];
    });
    Object.keys(giftGroups).forEach(function (k) {
      var gg = giftGroups[k], n = Math.floor(gg.qty / gg.gift.qty);
      if (n > 0) gifts.push({ item: gg.gift.item, count: n });
    });
    // 運費：各家酒商分開出貨，用「扣掉組合優惠後的小計」判斷是否免運
    var fee = C.shippingFee || 0, shipping = 0, vendors = [];
    VENDORS.forEach(function (v) {
      var ids = cartIds().filter(function (id) { return productById[id].vendor === v.id; });
      if (!ids.length) return;
      var sum = ids.reduce(function (s, id) { return s + cart[id] * productById[id].expoPrice; }, 0);
      var off = 0;
      Object.keys(groups).forEach(function (k) {
        var g = groups[k];
        if (g.vendor === v.id) off += Math.floor(g.qty / g.deal.qty) * (g.deal.qty * g.unit - g.deal.price);
      });
      sum -= off;
      var freeOver = freeOverOf(v), ship = sum >= freeOver ? 0 : fee;
      shipping += ship;
      vendors.push({ id: v.id, name: v.name.replace(/(股份)?有限公司$/, ""), ids: ids, sum: sum, off: off, freeOver: freeOver, ship: ship, lack: ship ? freeOver - sum : 0 });
    });
    var sumAll = gross - discount;
    // 已湊滿瓶數的優惠／贈品組別（詢價單標示「已符合條件」用）
    var met = {};
    Object.keys(groups).forEach(function (k) { if (groups[k].qty >= groups[k].deal.qty) met[k] = true; });
    Object.keys(giftGroups).forEach(function (k) { if (giftGroups[k].qty >= giftGroups[k].gift.qty) met[k] = true; });
    return { met: met, kinds: kinds, bottles: bottles, gross: gross, discount: discount, sum: sumAll, gifts: gifts, vendors: vendors, shipping: shipping, grand: sumAll + shipping };
  }
  function updateBadges(bump) {
    var n = cartTotals().kinds;
    $$("[data-cart-count]").forEach(function (b) {
      b.textContent = n;
      b.hidden = n === 0;
      if (bump && n) { b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); }
    });
  }

  // ---------- 提示 ----------
  var toastTimer;
  function toast(msg) {
    var t = $("[data-toast]");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2000);
  }

  // ---------- 彈出視窗 ----------
  var lastFocus = null;
  function openOverlay(name) {
    var o = $('[data-overlay="' + name + '"]');
    if (!o.hidden) return o;
    lastFocus = document.activeElement;
    o.hidden = false;
    document.body.classList.add("locked");
    var focusable = $("[data-close], button", o);
    if (focusable) setTimeout(function () { focusable.focus({ preventScroll: true }); }, 30);
    return o;
  }
  function closeOverlay(name) {
    var o = $('[data-overlay="' + name + '"]');
    if (!o || o.hidden) return;
    o.hidden = true;
    if (!$$(".overlay").some(function (x) { return !x.hidden; })) document.body.classList.remove("locked");
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  $$(".overlay").forEach(function (o) {
    o.addEventListener("click", function (e) {
      var name = o.getAttribute("data-overlay");
      if (name === "age") return;
      if (e.target === o || e.target.closest("[data-close]")) closeOverlay(name);
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (!$('[data-overlay="product"]').hidden) closeOverlay("product");
    else if (!$('[data-overlay="cart"]').hidden) closeOverlay("cart");
  });

  // ---------- 首頁：廠商列表 ----------
  function vcTop(v, motifs) {
    var fp = v.featured && productById[v.featured];
    if (!fp || !fp.image) return '<div class="vc-top">' + motifs + vendorLogo(v) + "</div>";
    var label = v.featuredLabel || fp.name;
    return '<div class="vc-top has-feature">' +
      '<img class="vc-feature" src="' + esc(fp.image) + '" alt="' + esc(label) + '" loading="lazy">' +
      '<span class="vc-frame" aria-hidden="true">' +
        ['tl', 'tr', 'bl', 'br'].map(function (c) { return '<svg class="vf-c vf-' + c + '" viewBox="0 0 120 120"><use href="#hero-corner"/></svg>'; }).join('') +
      '</span>' +
      '<img class="vc-orn vc-orn-cloud" src="images/ornaments/cloud.png" alt="" aria-hidden="true">' +
      '<img class="vc-orn vc-orn-plum" src="images/ornaments/plum.png" alt="" aria-hidden="true">' +
      '<img class="vc-orn vc-orn-spark" src="images/ornaments/sparkle.png" alt="" aria-hidden="true">' +
      vendorLogo(v) + "</div>";
  }
  function shipNoticeHtml(where) {
    var period = !C.period ? "" :
      '<div class="ship-notice ship-' + where + ' is-period"><span class="sn-tag">活動期間</span><p><span class="sn-l"><b>' + esc(C.period) + "</b></span></p></div>";
    var sh = C.shipping || {};
    if (!C.showShipping || !sh.inquiryDeadline) return period;
    var main = "年前到貨：請於 <b>" + esc(sh.inquiryDeadline) + "</b> 前送出詢價，<b>" + esc(sh.lastShip) + "</b> 前出貨";
    var after = sh.resume ? "之後的詢價將於 <b>" + esc(sh.resume) + "</b> 起陸續出貨" : "";
    return period + '<div class="ship-notice is-dates ship-' + where + '"><span class="sn-tag">年節出貨</span><p><span class="sn-l">' + main + '。</span>' +
      (after ? '<span class="sn-l">' + after + "。</span>" : "") + "</p></div>";
  }
  function renderHeroVendors() {
    var box = $("[data-hero-vendors]");
    if (!box) return;
    box.innerHTML = VENDORS.map(function (v) {
      return '<a class="hv-item" href="#/v/' + esc(v.id) + '" title="' + esc(v.name) + '">' + vendorLogo(v) +
        '<span class="hv-name">' + esc(v.name.replace(/(股份)?有限公司$/, "")) + "</span></a>";
    }).join("");
  }
  function renderVendors() {
    var VC_MOTIFS = [["m3", "m6"], ["m7", "m4"], ["m1", "m2"], ["m9", "m6"]];
    $("[data-vendor-grid]").innerHTML = VENDORS.map(function (v, i) {
      var mm = VC_MOTIFS[i % VC_MOTIFS.length];
      var motifs = '<svg class="vc-m vc-m1" viewBox="0 0 100 100" aria-hidden="true"><use href="#' + mm[0] + '"/></svg>' +
        '<svg class="vc-m vc-m2" viewBox="0 0 100 100" aria-hidden="true"><use href="#' + mm[1] + '"/></svg>';
      var count = PRODUCTS.filter(function (p) { return p.vendor === v.id; }).length;
      return '<a class="vendor-card" href="#/v/' + esc(v.id) + '">' +
        vcTop(v, motifs) + '<div class="vc-body">' +
        "<h3>" + esc(v.name) + "</h3>" +
        '<p class="vendor-en">' + esc(v.nameEn) + "</p>" +
        '<span class="vh-rule vc-rule" aria-hidden="true"><i></i><b></b><i></i></span>' +
        '<p class="vendor-intro">' + esc(v.intro) + "</p>" +
        '<div class="vendor-more"><span>' + count + " 款酒品</span><span>查看酒款 →</span></div>" +
        "</div></a>";
    }).join("");
  }

  // ---------- 廠商頁：酒品列表 ----------
  function fromAll() { return /[?&]from=all/.test(location.hash); }
  function splitName(n) {
    var i = n.indexOf("・");
    return i > 0 ? [n.slice(0, i), n.slice(i + 1)] : [n, ""];
  }
  function fitOneLine(scope) {
    ["h3.fit1", ".p-variant.fit1"].forEach(function (sel) {
      var els = $$(sel, scope), best = Infinity;
      els.forEach(function (el) { el.style.fontSize = ""; });
      els.forEach(function (el) {
        var size = parseFloat(getComputedStyle(el).fontSize);
        while (el.scrollWidth > el.clientWidth + 1 && size > 11) { size -= 0.5; el.style.fontSize = size + "px"; }
        best = Math.min(best, size);
      });
      if (isFinite(best)) els.forEach(function (el) { el.style.fontSize = best + "px"; });
    });
  }
  window.addEventListener("resize", function () { fitOneLine(document); });
  function productCardHtml(p) {
        var inCart = cart[p.id] ? '<span class="in-cart-dot">已加入 ' + cart[p.id] + "</span>" : "";
        return '<button class="product-card" type="button" data-product="' + esc(p.id) + '">' +
          '<div class="product-img">' + productImg(p) + '<span class="product-tag">' + esc(p.type) + "</span>" + inCart +
            ((p.deal || p.tagline || p.gift) ? '<span class="pi-badges">' +
              (p.tagline ? '<span class="pi-note">' + esc(p.tagline.replace(/^（|）$/g, "")) + "</span>" : "") +
              (p.deal ? '<span class="pi-deal">' + esc(p.deal.label) + "</span>" : "") +
              (p.gift ? '<span class="pi-deal pi-gift">' + esc(p.gift.label) + "</span>" : "") + "</span>" : "") +
          "</div>" +
          '<div class="product-info"><h3 class="fit1">' + esc(splitName(p.name)[0]) + "</h3>" +
          '<p class="p-variant fit1">' + (splitName(p.name)[1] ? esc(splitName(p.name)[1]) : "&nbsp;") + "</p>" +
          '<p class="product-en">' + esc(p.nameEn) + "</p>" +
          '<div class="price-row">' + priceHtml(p, true) + "</div></div>" +
          "</button>";
  }
  var onAll = false;
  function renderAll() {
    $("[data-all-sub]").textContent = "共 " + VENDORS.length + " 家酒商・" + PRODUCTS.length + " 款酒品，點選酒款看完整介紹";
    $("[data-all-list]").innerHTML = VENDORS.map(function (v) {
      var list = PRODUCTS.filter(function (p) { return p.vendor === v.id; });
      return '<div class="all-group">' +
        '<a class="all-vendor" href="#/v/' + esc(v.id) + '">' + vendorLogo(v) +
          '<span class="av-text"><span class="av-name">' + esc(v.name) + '</span><span class="av-count">' + list.length + " 款酒品</span></span>" +
          '<span class="av-more">查看酒商 →</span></a>' +
        (list.length ? '<div class="product-grid">' + list.map(productCardHtml).join("") + "</div>"
          : '<p class="all-empty">酒款即將上架，敬請期待。</p>') +
        "</div>";
    }).join("");
  }
  function renderVendor(id) {
    var v = vendorById[id];
    var list = PRODUCTS.filter(function (p) { return p.vendor === id; });
    $("[data-vendor-head]").innerHTML = vendorLogo(v) +
      '<div class="vh-text"><h1>' + esc(v.name) + '</h1><p class="vendor-en">' + esc(v.nameEn) + "</p>" +
      '<span class="vh-rule" aria-hidden="true"><i></i><b></b><i></i></span>' +
      '<p class="vh-intro">' + esc(v.intro) + "</p>" +
      '<p class="vh-ship"><b>滿 ' + money(freeOverOf(v)) + " 免運</b><span>（未滿運費 " + money(C.shippingFee) + "）</span></p>" + "</div>";

    var promoBox = $("[data-vendor-promos]");
    if (promoBox) promoBox.innerHTML = (v.promos || []).map(function (t) {
      return '<div class="vendor-promo"><img class="vp-orn" src="images/ornaments/medallion.png" alt=""><span class="vp-tag">好禮</span><p>' + esc(t) + "</p></div>";
    }).join("");
    var grid = $("[data-product-grid]");
    var detail = currentProduct && productById[currentProduct] && productById[currentProduct].vendor === id;
    grid.className = detail ? "product-detail" : "product-grid";
    if (!list.length) {
      grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--muted)">酒款即將上架，敬請期待。</p>';
    } else if (!detail) {
      grid.innerHTML = list.map(productCardHtml).join("");
    } else {
      selected[id] = currentProduct;
      var thumbs = list.map(function (p) {
        var on = p.id === selected[id] ? " is-on" : "";
        var inCart = cart[p.id] ? '<span class="sc-dot">' + cart[p.id] + "</span>" : "";
        return '<button class="sc-thumb' + on + '" type="button" data-sc="' + esc(p.id) + '" aria-label="' + esc(p.name) + '">' +
          '<span class="sc-timg">' + productImg(p, "") + inCart + "</span>" +
          '<span class="sc-tname' + (splitName(p.name)[1] ? "" : " is-long") + '"><span class="st-b">' + esc(splitName(p.name)[0]) + "</span>" + (splitName(p.name)[1] ? '<span class="st-v">' + esc(splitName(p.name)[1]) + "</span>" : "") + "</span>" +
          '<span class="sc-tprice">' + (p.price && p.price > p.expoPrice ? '<s class="st-old">' + money(p.price) + "</s>" : "") + "<span>" + money(p.expoPrice) + "</span></span>" +
          "</button>";
      }).join("");
      grid.innerHTML = (fromAll() ? '<a class="sc-back" href="#/all">← 返回所有酒款</a>' : '<a class="sc-back" href="#/v/' + esc(id) + '">← 返回所有酒款</a>') +
        '<div class="showcase"><div class="sc-main" data-sc-main></div>' +
        '<div class="sc-strip"><p class="sc-count">共 ' + list.length + ' 款・點選切換</p><div class="sc-thumbs">' + thumbs + "</div></div></div>";
      buildProduct(productById[selected[id]], $("[data-sc-main]"), true);
    }

    // 頁面最下方：其他參展酒商的 logo，點了直接進該廠商頁
    var others = VENDORS.filter(function (o) { return o !== v; });
    $("[data-vendor-nav]").innerHTML = others.length
      ? '<p class="vn-title">其他參展酒商</p><div class="vn-list">' + others.map(function (o) {
          return '<a class="vn-item" href="#/v/' + esc(o.id) + '">' + vendorLogo(o) +
            '<span class="vn-name">' + esc(o.name.replace(/(股份)?有限公司$/, "")) + "</span></a>";
        }).join("") + "</div>"
      : "";
  }

  document.addEventListener("click", function (e) {
    var card = e.target.closest("[data-product]");
    if (card) {
      var pp = productById[card.getAttribute("data-product")];
      if (pp) go("#/v/" + pp.vendor + "/p/" + pp.id + (onAll ? "?from=all" : ""));
    }
  });

  var selected = {};
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-sc]");
    if (!t || !currentVendor) return;
    selected[currentVendor] = t.getAttribute("data-sc");
    currentProduct = selected[currentVendor];
    if (history.replaceState) history.replaceState(null, "", "#/v/" + currentVendor + "/p/" + currentProduct + (fromAll() ? "?from=all" : ""));
    if (typeof navStack !== "undefined") navStack[navStack.length - 1] = normHash(location.hash);
    $$(".sc-thumb").forEach(function (b) { b.classList.toggle("is-on", b === t); });
    var main = $("[data-sc-main]");
    buildProduct(productById[selected[currentVendor]], main, true);
    main.classList.remove("sc-swap"); void main.offsetWidth; main.classList.add("sc-swap");
    if (window.innerWidth < 768) {
      var y = main.getBoundingClientRect().top + window.pageYOffset - 80;
      if (main.getBoundingClientRect().top < 60) window.scrollTo({ top: y, behavior: "smooth" });
    }
  });

  // ---------- 酒品介紹 pop up ----------
  function buildProduct(p, body, inline) {
    var v = vendorById[p.vendor] || {};
    var qty = 1;
    var specs = [["類型", p.type], ["產地", p.origin], ["容量", p.volume], ["酒精濃度", p.abv]]
      .filter(function (s) { return s[1]; })
      .map(function (s) { return "<div><dt>" + s[0] + "</dt><dd>" + esc(s[1]) + "</dd></div>"; }).join("");
    var notes = (p.notes || []).map(function (n) { return "<span>" + esc(n) + "</span>"; }).join("");

    body.innerHTML = '<div class="pm' + (inline ? " pm-inline" : "") + '">' +
      '<div class="pm-media">' + productImg(p) +
      "</div>" +
      '<div class="pm-body' + (p.gift ? " has-gift" : "") + '">' +
        '<div class="pm-toprow"><p class="pm-vendor">' + esc(v.name) + "</p>" +
        (p.gift ? '<div class="pm-giftrow">' +
          (p.gift.badge || p.gift.image ? '<span class="gr-circle"><img class="gr-img" src="' + esc(p.gift.badge || p.gift.image) + '" alt="' + esc(p.gift.item) + '"></span>' : "") +
          '<p class="gr-text"><span class="gr-title"><span class="gt-a">任選 ' + p.gift.qty + ' 瓶送</span><span class="gt-b">' + esc(p.gift.item) + '</span></span><span class="gr-sub">波頓皮斯可三款可混搭，每 ' + p.gift.qty + " 瓶送 1 個</span></p></div>" : "") +
        "</div>" +
        '<h3 class="pm-name"><span class="pn-brand">' + esc(splitName(p.name)[0]) + "</span>" +
          (splitName(p.name)[1] ? '<span class="pn-variant">' + esc(splitName(p.name)[1]) + "</span>" : "") + "</h3>" +
        (p.tagline ? '<p class="p-tagline">' + esc(p.tagline.replace(/^（|）$/g, "")) + "</p>" : "") +
        '<p class="pm-en">' + esc(p.nameEn) + "</p>" +
        (specs ? '<dl class="specs">' + specs + "</dl>" : "") +
        (p.desc ? '<p class="pm-desc">' + esc(p.desc) + "</p>" : "") +
        ((notes || p.flavor) ? '<div class="flavor"><p class="flavor-title">風味</p>' + (p.flavor ? '<p class="flavor-text">' + esc(p.flavor) + "</p>" : "") + (notes ? '<div class="notes">' + notes + "</div>" : "") + "</div>" : "") +
        '<div class="pm-buy"><div class="pm-price">' + priceHtml(p, false, true) + "</div>" +
        '<div class="pm-actions">' +
          '<div class="stepper"><button type="button" data-q="-1" aria-label="減少" disabled>−</button><output>1</output><button type="button" data-q="1" aria-label="增加">+</button></div>' +
          '<button class="btn btn-primary" type="button" data-add>加入詢價單</button>' +
        "</div>" +
        (cart[p.id] ? '<p class="pm-hint">詢價單裡已有 ' + cart[p.id] + " 件，加入後會再增加。</p>" : "") +
      "</div></div></div>";

    var out = $("output", body), minus = $('[data-q="-1"]', body);
    $$("[data-q]", body).forEach(function (b) {
      b.addEventListener("click", function () {
        qty = Math.min(99, Math.max(1, qty + Number(b.getAttribute("data-q"))));
        out.textContent = qty;
        minus.disabled = qty <= 1;
      });
    });
    $("[data-add]", body).addEventListener("click", function () {
      cart[p.id] = Math.min(99, (cart[p.id] || 0) + qty);
      saveCart();
      if (!inline) closeOverlay("product");
      if (currentVendor) { renderVendor(currentVendor); fitOneLine($("#view-vendor")); }
      if (onAll) { renderAll(); fitOneLine($("#view-all")); }
      toast("已加入詢價單：" + p.name + " × " + qty);
    });
  }

  function openProduct(id) {
    var p = productById[id];
    if (!p) return;
    buildProduct(p, $("[data-product-body]"), false);
    var o = openOverlay("product");
    $(".sheet", o).scrollTop = 0;
  }

  // ---------- 詢價單 pop up ----------
  var form = { name: "", phone: "", address: "", note: "", adult: false };
  var sending = false;

  function openCart() { renderCart(); openOverlay("cart"); }
  $$("[data-open-cart]").forEach(function (b) { b.addEventListener("click", openCart); });

  function renderCart() {
    var body = $("[data-cart-body]"), foot = $("[data-cart-foot]");
    var ids = cartIds();
    if (!ids.length) {
      body.innerHTML = '<div class="cart-empty"><p>詢價單還是空的<br>先去挑選喜歡的酒款吧</p>' +
        '<button class="btn btn-ghost" type="button" data-go-shop>逛逛參展酒商</button></div>';
      foot.hidden = true;
      $("[data-go-shop]", body).addEventListener("click", function () {
        closeOverlay("cart");
        if (currentVendor) location.hash = "#/"; else scrollToVendors();
      });
      return;
    }
    foot.hidden = false;
    var t = cartTotals();
    var itemHtml = function (id) {
      var p = productById[id];
      return '<li class="cart-item" data-id="' + esc(id) + '">' + productImg(p, "") +
        "<div>" +
          '<div class="ci-top"><div><div class="ci-name">' + esc(p.name) + "</div></div>" +
          '<button class="ci-remove" type="button" data-remove aria-label="移除 ' + esc(p.name) + '">移除</button></div>' +
          '<div class="ci-bottom"><div class="stepper sm"><button type="button" data-cq="-1" aria-label="' + (cart[id] <= 1 ? "移除 " + esc(p.name) : "減少") + '">−</button><output>' + cart[id] + '</output><button type="button" data-cq="1" aria-label="增加">+</button></div>' +
          '<div class="ci-price">' + priceHtml(p) +
            ((p.deal && t.met[p.deal.group]) || (p.gift && t.met[p.gift.group]) ? '<span class="ci-met">✓ 已符合條件</span>' : "") + "</div></div>" +
        "</div></li>";
    };
    var groupsHtml = t.vendors.map(function (g) {
      return '<section class="cart-group"><h4 class="cg-name">' + esc(g.name) + '<span class="cg-rule">滿 ' + money(g.freeOver) + " 免運</span></h4>" +
        '<ul class="cart-items">' + g.ids.map(itemHtml).join("") + "</ul>" +
        (g.off ? '<div class="cart-discount"><span>組合優惠（加勒維多任選 2 瓶 NT$1,500）</span><span>−' + money(g.off) + "</span></div>" : "") +
        '<div class="cg-foot"><span>小計 ' + money(g.sum) + '</span><span class="cg-ship' + (g.ship ? "" : " is-free") + '">' + (g.ship ? "運費 " + money(g.ship) : "免運費") + "</span></div>" +
        (g.lack ? '<p class="cg-lack">這家再選 ' + money(g.lack) + " 就免運費</p>" : "") + "</section>";
    }).join("");

    body.innerHTML =
      '<p class="cart-label">選擇的酒款與數量</p>' +
      '<p class="cart-shiprule"><b>各家運費分開計算</b>' + shipRuleText() + "</p>" +
      groupsHtml +
      t.gifts.map(function (g) { return '<div class="cart-gift"><span>🎁 贈品：' + esc(g.item) + "</span><span>× " + g.count + "</span></div>"; }).join("") +
      '<div class="cart-subtotal"><span>共 ' + t.kinds + " 款 · " + t.bottles + ' 件</span><span>酒展價小計 <strong>' + money(t.sum) + "</strong></span></div>" +
      '<div class="cart-subtotal cart-ship"><span>運費</span><span>' + (t.shipping ? money(t.shipping) : "免運費") + "</span></div>" +
      '<div class="cart-subtotal cart-grand"><span>合計</span><strong>' + money(t.grand) + "</strong></div>" +
      '<p class="cart-note">實際金額以專人回覆的報價為準。</p>' +
      shipNoticeHtml("cart") +
      '<p class="cart-label">聯絡資料</p>' +
      '<form class="form-card" novalidate data-form>' +
        '<div class="field" data-f="name"><label for="f-name">姓名 <span class="req">*</span></label><input id="f-name" name="name" type="text" autocomplete="name" maxlength="40" value="' + esc(form.name) + '"><p class="field-err">請填寫姓名</p></div>' +
        '<div class="field" data-f="phone"><label for="f-phone">聯絡電話 <span class="req">*</span></label><input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" value="' + esc(form.phone) + '"><p class="field-err">請填寫正確的電話號碼</p></div>' +
        '<div class="field" data-f="address"><label for="f-address">收件地址 <span class="req">*</span></label><input id="f-address" name="address" type="text" autocomplete="street-address" maxlength="120" value="' + esc(form.address) + '"><p class="field-err">請填寫收件地址</p></div>' +
        '<div class="field"><label for="f-note">其他需求或問題</label><textarea id="f-note" name="note" maxlength="380">' + esc(form.note) + "</textarea></div>" +
        '<div class="field"><label class="check" data-f="adult"><input type="checkbox" name="adult"' + (form.adult ? " checked" : "") + '>我已年滿 18 歲 <span class="req">*</span></label></div>' +
        '<div class="hp" aria-hidden="true"><label>網站<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>' +
        '<p class="form-error" data-form-error hidden></p>' +
      "</form>" +
      '<p class="form-privacy">送出即表示同意小酒商聯盟蒐集您填寫的姓名、電話、地址，並提供給您選購的酒商，僅用於詢價聯繫、收款與出貨。如需查詢、更正或刪除，請透過 LINE 與我們聯繫。</p>' +
      '<p class="form-legal">未滿十八歲請勿飲酒</p>';

    foot.innerHTML = '<div class="sum">共 ' + t.kinds + " 款 · " + (t.shipping ? "含運" : "免運") + "<strong>" + money(t.grand) + "</strong></div>" +
      '<button class="btn btn-primary" type="button" data-submit' + (sending ? " disabled" : "") + ">" + (sending ? "送出中…" : (C.lineId ? LINE_ICON + "送出並用 LINE 傳送" : "送出詢價")) + "</button>";

    // 數量與移除
    $$(".cart-item", body).forEach(function (li) {
      var id = li.getAttribute("data-id");
      var remove = function () {
        delete cart[id];
        saveCart(); keepScroll(renderCart);
        if (currentVendor) { renderVendor(currentVendor); fitOneLine($("#view-vendor")); }
        if (onAll) { renderAll(); fitOneLine($("#view-all")); }
      };
      $$("[data-cq]", li).forEach(function (b) {
        b.addEventListener("click", function () {
          // 數量是 1 時再按「−」＝移除這款酒
          if (b.getAttribute("data-cq") === "-1" && cart[id] <= 1) { remove(); return; }
          cart[id] = Math.min(99, Math.max(1, cart[id] + Number(b.getAttribute("data-cq"))));
          saveCart(); keepScroll(renderCart);
        });
      });
      $("[data-remove]", li).addEventListener("click", remove);
    });

    // 表單內容即時保存
    var f = $("[data-form]", body);
    f.addEventListener("input", function () { readForm(f); });
    f.addEventListener("change", function () { readForm(f); });
    f.addEventListener("submit", function (e) { e.preventDefault(); submit(); });
    $("[data-submit]", foot).addEventListener("click", submit);
  }

  function keepScroll(fn) {
    var s = $("[data-cart-body]"), top = s.scrollTop;
    fn();
    s.scrollTop = top;
  }

  function readForm(f) {
    ["name", "phone", "address", "note"].forEach(function (k) { form[k] = f.elements[k].value; });
    form.adult = f.elements.adult.checked;
    ["name", "phone", "address", "adult"].forEach(function (k) {
      var el = f.querySelector('[data-f="' + k + '"]');
      if (el && el.classList.contains("invalid") && valid(k)) el.classList.remove("invalid");
    });
  }

  function valid(k) {
    if (k === "name") return form.name.trim().length > 0;
    if (k === "phone") return /^[0-9+()\-#\s]{8,20}$/.test(form.phone.trim()) && form.phone.replace(/\D/g, "").length >= 8;
    if (k === "address") return form.address.trim().length > 0;
    if (k === "adult") return form.adult;
    return true;
  }

  function submit() {
    if (sending) return;
    var f = $("[data-form]");
    if (!f) return;
    readForm(f);
    var bad = ["name", "phone", "address", "adult"].filter(function (k) { return !valid(k); });
    bad.forEach(function (k) { f.querySelector('[data-f="' + k + '"]').classList.add("invalid"); });
    var err = $("[data-form-error]");
    if (bad.length) {
      err.textContent = bad.indexOf("adult") > -1 && bad.length === 1 ? "請勾選「我已年滿 18 歲」。" : "請完成標示 * 的必填欄位。";
      err.hidden = false;
      var first = f.querySelector('[data-f="' + bad[0] + '"] input');
      if (first) first.focus();
      return;
    }
    err.hidden = true;

    var t = cartTotals();
    var payload = {
      website: f.elements.website.value,
      name: form.name.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      // 運費寫在「其他需求」最前面，試算表和通知信都看得到
      note: "【運費】" + t.vendors.map(function (g) { return g.name + " " + (g.ship ? money(g.ship) : "免運"); }).join("、") + "｜含運合計 " + money(t.grand) + (form.note.trim() ? "\n" + form.note.trim() : ""),
      adult: form.adult,
      items: cartIds().map(function (id) {
        var p = productById[id];
        return { id: id, vendor: (vendorById[p.vendor] || {}).name || "", name: p.name, nameEn: p.nameEn, qty: cart[id], price: p.price, expoPrice: p.expoPrice };
      }),
      total: t.sum,
      discount: t.discount,
      shipping: t.shipping,
      grand: t.grand,
      gifts: t.gifts.map(function (g) { return g.item + ' ×' + g.count; }).join('、'),
      page: location.href,
      ua: navigator.userAgent
    };

    if (C.lineId) {
      // 有 LINE 官方帳號：在這次點擊裡直接打開 LINE（內容已填好），資料在背景送進後台
      var ref = makeRef();
      payload.ref = ref;
      var lineUrl = lineMsgUrl(inquiryLineText(ref, payload));
      send(payload, true).catch(function () {});
      cart = {};
      saveCart();
      form.note = "";
      var mobile = isMobileDevice();
      showDone(ref, !C.appsScriptUrl, payload, mobile ? "auto" : "qr");
      if (currentVendor) { renderVendor(currentVendor); fitOneLine($("#view-vendor")); }
      if (onAll) { renderAll(); fitOneLine($("#view-all")); }
      if (mobile) location.href = lineUrl;
      return;
    }

    sending = true;
    keepScroll(renderCart);

    send(payload).then(function (res) {
      sending = false;
      cart = {};
      saveCart();
      form.note = "";
      showDone(res.id, res.demo, payload);
      if (currentVendor) { renderVendor(currentVendor); fitOneLine($("#view-vendor")); }
      if (onAll) { renderAll(); fitOneLine($("#view-all")); }
    }).catch(function () {
      sending = false;
      keepScroll(renderCart);
      var e2 = $("[data-form-error]");
      e2.textContent = "送出失敗，可能是網路不穩。請稍後再試一次，或直接透過 LINE 與我們聯繫。";
      e2.hidden = false;
    });
  }

  // 網站自己產生詢價單號（LINE 訊息要先帶單號），例如 CNY0115-K7Q
  function makeRef() {
    // 用台灣時間的日期（不管客人電腦設在哪個時區）
    var d = new Date(Date.now() + 8 * 3600 * 1000), abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", r = "";
    for (var i = 0; i < 3; i++) r += abc.charAt(Math.floor(Math.random() * abc.length));
    return "CNY" + ("0" + (d.getUTCMonth() + 1)).slice(-2) + ("0" + d.getUTCDate()).slice(-2) + "-" + r;
  }
  // 手機在同一頁打開 LINE（直接跳到 LINE App）。電腦上 LINE 的傳訊連結打不開，改顯示 QR code 讓客人用手機掃
  function isMobileDevice() {
    return /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) ||
      (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent)); // iPad 桌面模式
  }
  function qrSvg(text) {
    if (!window.qrcode) return "";
    try {
      var q = window.qrcode(0, "L");
      q.addData(text);
      q.make();
      return q.createSvgTag({ cellSize: 4, margin: 4, scalable: true });
    } catch (e) { return ""; }
  }
  function send(payload, background) {
    if (background && C.appsScriptUrl) {
      return fetch(C.appsScriptUrl, {
        method: "POST", mode: "no-cors", keepalive: true,
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });
    }
    if (!C.appsScriptUrl) {
      // 示範模式：尚未連接 Google 後台
      return new Promise(function (resolve) {
        setTimeout(function () { resolve({ ok: true, id: "DEMO-" + Date.now().toString().slice(-4), demo: true }); }, 700);
      });
    }
    return fetch(C.appsScriptUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" }, // 用 text/plain 避免跨網域問題
      body: JSON.stringify(payload)
    }).then(function (r) { return r.json(); }).then(function (res) {
      if (!res || !res.ok) throw new Error((res && res.error) || "failed");
      return res;
    });
  }

  // LINE 官方帳號連結：加好友、開啟對話並預先填好文字
  function lineAddUrl() { return C.lineId ? "https://line.me/R/ti/p/" + encodeURIComponent(C.lineId) : ""; }
  function lineMsgUrl(text) { return C.lineId ? "https://line.me/R/oaMessage/" + encodeURIComponent(C.lineId) + "/?" + encodeURIComponent(text) : ""; }
  var LINE_ICON = '<svg class="line-ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3C6.5 3 2 6.6 2 11c0 3.9 3.5 7.2 8.3 7.9.3.1.8.2.9.5.1.3.1.7 0 1l-.1.9c0 .3-.2 1 .9.6 1.1-.5 5.9-3.5 8-6C21.4 14.3 22 12.7 22 11c0-4.4-4.5-8-10-8z"/></svg>';
  // LINE 訊息用的短品名：手機聊天泡泡一行約 14 個字，太長會一直換行
  // 例：「加勒維多皮斯可・特濃情葡萄（黃）」→「加勒維多 特濃情（黃）」
  function lineShortName(it) {
    var p = productById[it.id] || {}, parts = splitName(it.name);
    if (!parts[1]) return it.name;
    var brand = p.type ? parts[0].replace(p.type, "") : parts[0];
    return (brand || parts[0]) + " " + parts[1].replace("葡萄", "");
  }
  function inquiryLineText(id, payload) {
    var lines = ["【線上酒展詢價】", "單號 " + id];
    if (payload) {
      if (payload.name) lines.push("姓名 " + payload.name);
      lines.push("－－－－－－");
      payload.items.forEach(function (it) { lines.push(lineShortName(it) + " ×" + it.qty); });
      if (payload.gifts) lines.push("贈品 " + payload.gifts.replace(/ ×/g, "×"));
      lines.push("－－－－－－");
      lines.push("小計 " + money(payload.total));
      lines.push("運費 " + (payload.shipping ? money(payload.shipping) : "免運"));
      lines.push("合計 " + money(payload.grand));
      lines.push("－－－－－－", "※確認後將會提供匯款帳號");
    }
    return lines.join("\n");
  }
  function showDone(id, demo, payload, lineMode) {
    $("[data-cart-foot]").hidden = true;
    var body = $("[data-cart-body]");
    var lineUrl = lineMsgUrl(inquiryLineText(id, payload));
    body.innerHTML = '<div class="done">' +
      '<div class="done-icon"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></div>' +
      "<h3>詢價單已送出</h3>" +
      "<p>謝謝您！我們會在客服時間</p><p>（" + esc(C.serviceHours) + "）</p><p>以電話或 LINE 與您聯繫報價。</p>" +
      '<div class="done-id">詢價單號 ' + esc(id) + "</div>" +
      (lineUrl && lineMode === "qr" && qrSvg(lineUrl)
        ? '<div class="done-line dl-qr"><p class="dl-tip">最後一步：用手機掃描 QR code</p><p class="dl-tip">LINE 會打開並填好詢價內容，按「傳送」就完成</p>' +
          '<div class="dl-qrbox">' + qrSvg(lineUrl) + "</div></div>"
        : lineUrl ? (lineMode === "auto"
          ? '<div class="done-line"><p class="dl-tip">請在 LINE 按「傳送」完成詢價</p><p class="dl-tip">沒有自動打開 LINE？請按下方按鈕</p>'
          : '<div class="done-line"><p class="dl-tip">想更快收到報價？</p><p class="dl-tip">用 LINE 把詢價單傳給我們，按「傳送」就好</p>') +
          '<a class="btn btn-line" href="' + esc(lineUrl) + '" rel="noopener">' + LINE_ICON + (lineMode === "auto" ? "打開 LINE 傳送詢價單" : "用 LINE 傳送詢價單") + "</a></div>" : "") +
      '<div><button class="btn ' + (lineUrl ? "btn-ghost" : "btn-primary") + '" type="button" data-close>完成</button></div>' +
      (demo ? '<p class="done-demo">（目前為示範模式，尚未連接 Google 後台，資料沒有真的送出）</p>' : "") +
      "</div>";
    body.scrollTop = 0;
  }

  // ---------- 頁面切換 ----------
  var currentVendor = null;
  function scrollToVendors() {
    var el = $("#vendors");
    var y = el.getBoundingClientRect().top + window.pageYOffset - 72;
    window.scrollTo({ top: y, behavior: "smooth" });
  }
  var scrollBtn = $("[data-scroll-vendors]");
  if (scrollBtn) scrollBtn.addEventListener("click", scrollToVendors);

  var currentProduct = null, allScrollY = null, lastHash = location.hash;
  function route() {
    if (document.body.getAttribute("data-veil") === "1") document.body.removeAttribute("data-veil");
    else document.body.classList.remove("veil-enter");
    var m = location.hash.match(/^#\/v\/([\w-]+)(?:\/p\/([\w-]+))?/);
    var home = $("#view-home"), vendor = $("#view-vendor"), all = $("#view-all");
    closeOverlay("product");
    var wasAll = onAll;
    if (wasAll) allScrollY = window.pageYOffset;
    onAll = /^#\/all/.test(location.hash);
    all.hidden = !onAll;
    if (onAll) {
      currentVendor = null; currentProduct = null;
      home.hidden = true; vendor.hidden = true;
      renderAll();
      fitOneLine(all);
      setTimeout(reveal, 0);
      document.title = "所有酒款｜" + C.brand + " " + C.title;
      if (!wasAll) {
        var backFromWine = allScrollY != null && /[?&]from=all/.test(lastHash);
        var y = backFromWine ? allScrollY : 0;
        setTimeout(function () { window.scrollTo(0, y); }, 0);
      }
      lastHash = location.hash;
      return;
    }
    if (m && vendorById[m[1]]) {
      var from = currentVendor, fromProduct = currentProduct;
      currentVendor = m[1];
      currentProduct = (m[2] && productById[m[2]] && productById[m[2]].vendor === m[1]) ? m[2] : null;
      renderVendor(currentVendor);
      if (from !== currentVendor) { $$(".rv", $("#view-vendor")).forEach(function (el) { el.classList.toggle("rv", false); el.classList.toggle("is-in", false); }); }
      setTimeout(reveal, 0);
      home.hidden = true; vendor.hidden = false;
      fitOneLine($("#view-vendor"));
      var pName = currentProduct ? productById[currentProduct].name + "｜" : "";
      document.title = pName + vendorById[currentVendor].name + "｜" + C.brand + " " + C.title;
      if (currentProduct) {
        setTimeout(function () {
          var gd = $("[data-product-grid]");
          window.scrollTo(0, Math.max(0, gd.getBoundingClientRect().top + window.pageYOffset - 76));
        }, 0);
      } else if (from !== currentVendor) {
        window.scrollTo(0, 0);
      } else {
        var g = $("[data-product-grid]");
        var top = g.getBoundingClientRect().top + window.pageYOffset - 84;
        if (currentProduct || fromProduct) window.scrollTo(0, Math.max(0, top));
      }
    } else {
      var wasVendor = !!currentVendor;
      currentVendor = null; currentProduct = null;
      home.hidden = false; vendor.hidden = true;
      document.title = C.brand + "｜" + C.title;
      // 從廠商頁或所有酒款頁回到首頁：直接回到最上方
      if (wasVendor || wasAll) { window.scrollTo(0, 0); setTimeout(function () { window.scrollTo(0, 0); }, 0); }
    }
  }
  // ---------- 站內返回：目標是上一頁時，用瀏覽器的「上一頁」，不再新增一筆紀錄 ----------
  function normHash(h) { h = h || ""; return (h === "" || h === "#" || h === "#/") ? "#/" : h; }
  var navStack = [normHash(location.hash)];
  window.addEventListener("hashchange", function () {
    var h = normHash(location.hash);
    if (navStack.length > 1 && navStack[navStack.length - 2] === h) navStack.pop();
    else if (navStack[navStack.length - 1] !== h) navStack.push(h);
  });
  function isBackTo(href) { return navStack.length > 1 && navStack[navStack.length - 2] === normHash(href); }
  function go(href) { if (isBackTo(href)) history.back(); else location.hash = href; }
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var href = a.getAttribute("href");
    if (!isBackTo(href)) return;
    if (veilEligible(href)) return; // 廠商連結交給過場動畫處理（動畫後再返回）
    e.preventDefault();
    history.back();
  }, true);
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.addEventListener("hashchange", route);
  window.addEventListener("hashchange", function () { lastHash = location.hash; });

  // ---------- 浮動「回上一頁」：往下滑後出現 ----------
  function backTarget() {
    var m = location.hash.match(/^#\/v\/([\w-]+)(\/p\/)?/);
    if (m && m[2]) return fromAll() ? { href: "#/all", label: "返回所有酒款" } : { href: "#/v/" + m[1], label: "返回所有酒款" };
    if (m || /^#\/all/.test(location.hash)) return { href: "#/", label: "返回參展酒商" };
    return null;
  }
  var fb = $("[data-float-back]");
  function updateFloatBack() {
    if (!fb) return;
    var t = backTarget();
    var show = !!t && window.pageYOffset > 260;
    if (t) $("[data-float-back-label]").textContent = t.label;
    if (show) { fb.hidden = false; requestAnimationFrame(function () { fb.classList.add("is-on"); }); }
    else { fb.classList.remove("is-on"); fb.hidden = true; }
  }
  if (fb) {
    fb.addEventListener("click", function () {
      var t = backTarget();
      if (t) go(t.href);
    });
    window.addEventListener("scroll", updateFloatBack, { passive: true });
    window.addEventListener("hashchange", function () { setTimeout(updateFloatBack, 50); });
    updateFloatBack();
  }

  // ---------- 年齡確認 ----------
  function ageGate() {
    if (store.get("expo-age-ok", false)) return;
    openOverlay("age");
    $("[data-age-yes]").addEventListener("click", function () {
      store.set("expo-age-ok", true);
      var o = $('[data-overlay="age"]');
      var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (calm || !o) { closeOverlay("age"); return; }
      // 過場：確認卡片淡出放大 → 背景慢慢退去 → 主視覺依序浮現
      o.classList.add("age-leaving");
      document.body.classList.add("intro-play");
      setTimeout(function () { closeOverlay("age"); o.classList.remove("age-leaving"); }, 1300);
      // 動畫結束後關掉主視覺的進場動畫，避免原本的淡入又播一次
      setTimeout(function () { document.body.classList.add("intro-done"); document.body.classList.remove("intro-play"); }, 2900);
    });
    $("[data-age-no]").addEventListener("click", function () { $("[data-age-msg]").hidden = false; });
  }

  // ---------- 下滑動畫 ----------
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealSeen = {};
  var revealIO = (!reduceMotion && "IntersectionObserver" in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      revealSeen[e.target.getAttribute("data-rk")] = 1;
      revealIO.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.12 }) : null;
  var REVEAL_SEL = ".section-head, .vendor-card, .product-card, .product-row, .showcase, .vendor-nav, .footer .wrap > *";
  function reveal() {
    if (!revealIO) return;
    $$(REVEAL_SEL).forEach(function (el) {
      if (el.classList.contains("rv")) return;
      var idx = Array.prototype.indexOf.call(el.parentNode.children, el);
      var key = el.getAttribute("href") || el.getAttribute("data-product") ||
        (el.className + "|" + idx + "|" + (currentVendor || ""));
      el.setAttribute("data-rk", key);
      el.classList.add("rv");
      el.style.setProperty("--rd", (idx % 4) * 90 + "ms");
      if (revealSeen[key]) { el.classList.add("is-in"); return; }
      revealIO.observe(el);
    });
  }
  // 主視覺紋樣：捲動時輕微視差
  var motifLayer = $(".motif-deco");
  if (motifLayer && !reduceMotion) {
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = Math.min(window.pageYOffset, 900);
        motifLayer.style.transform = "translateY(" + (y * 0.18).toFixed(1) + "px)";
        ticking = false;
      });
    }, { passive: true });
  }

  // 主推酒照片：手機上捲到卡片中間時淡入（電腦用滑鼠移上去）
  function watchFeatures() {
    var touch = window.matchMedia && window.matchMedia("(hover: none)").matches;
    if (!touch || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target.classList.toggle("show-feature", e.isIntersecting); });
    }, { rootMargin: "-30% 0px -30% 0px", threshold: 0 });
    $$(".vendor-card").forEach(function (c) { if ($(".has-feature", c)) io.observe(c); });
  }

  // ---------- 啟動 ----------
  $$("[data-service-hours]").forEach(function (el) { el.textContent = C.serviceHours || ""; });
  $$("[data-line-add]").forEach(function (el) {
    if (!C.lineId) { el.hidden = true; return; }
    var a = el.querySelector("a"); a.href = lineAddUrl();
    var idEl = el.querySelector("[data-line-id]"); if (idEl) idEl.textContent = C.lineId;
  });
  renderVendors();
  renderHeroVendors();
  var hs = $("[data-ship-hero]"); if (hs) hs.innerHTML = shipNoticeHtml("hero");
  updateBadges(false);
  route();
  reveal();
  // ---------- 點進廠商的過場：logo 從點擊處滑到中央 → 再滑到廠商頁 logo 位置 ----------
  var veil = document.createElement("div");
  veil.className = "vveil";
  veil.hidden = true;
  veil.setAttribute("aria-hidden", "true");
  document.body.appendChild(veil);
  var veilBusy = false;
  VENDORS.forEach(function (v) {
    if (!v.logo) return;
    var im = new Image();
    im.src = v.logo;
    if (im.decode) im.decode().catch(function () {});
  });
  function veilEligible(href) {
    var m = (href || "").match(/^#\/v\/([\w-]+)$/);
    if (!m || !vendorById[m[1]] || m[1] === currentVendor) return null;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
    return m[1];
  }
  // 過場用的 logo 以向量圖繪製：圓形、金邊、裁切都畫在圖裡，iPhone 移動中也一定是圓的
  // 版面：viewBox 132（圓本體直徑 120，外圈金色光暈 4，留邊 2）
  var VEIL_R = 120 / 132;
  function veilLogoSvg(v) {
    var gold = (getComputedStyle(document.documentElement).getPropertyValue("--gold") || "#C9A04E").trim() || "#C9A04E";
    var cid = "vvc" + Date.now();
    var inner = v.logo
      ? '<image href="' + esc(v.logo) + '" x="23.19" y="23.19" width="85.63" height="85.63" preserveAspectRatio="xMidYMid meet" clip-path="url(#' + cid + ')"/>'
      : '<text x="66" y="78" text-anchor="middle" font-size="36" font-weight="900" fill="#9A2522">' + esc((v.name || "").charAt(0)) + "</text>";
    return '<div class="vveil-logo"><svg viewBox="0 0 132 132" aria-hidden="true">' +
      '<defs><clipPath id="' + cid + '"><circle cx="66" cy="66" r="58"/></clipPath></defs>' +
      '<circle class="vl-ring" cx="66" cy="66" r="62" fill="none" stroke="rgba(226,184,102,.55)" stroke-width="4"/>' +
      '<circle cx="66" cy="66" r="59" fill="#fff" stroke="' + gold + '" stroke-width="2"/>' + inner + "</svg></div>";
  }
  function centerShift(fromRect, toRect) {
    return {
      x: (fromRect.left + fromRect.width / 2) - (toRect.left + toRect.width / 2),
      y: (fromRect.top + fromRect.height / 2) - (toRect.top + toRect.height / 2),
      s: fromRect.width / toRect.width
    };
  }
  // 事先算出「廠商頁 logo 會出現在哪裡」（回到頁面頂端時的畫面座標），讓 logo 一次就飛到正確位置
  function estimateVendorLogo(id) {
    var view = $("#view-vendor"), app = $("#app");
    var wasHidden = view.hidden;
    if (wasHidden) {
      renderVendor(id);
      document.body.classList.add("veil-measure");
      view.style.visibility = "hidden";
      view.hidden = false;
    }
    var lg = $(".vendor-hero-inner .vendor-logo"), vr = view.getBoundingClientRect(), lr = lg.getBoundingClientRect();
    var est = {
      x: (app.getBoundingClientRect().left) + (lr.left - vr.left) + lr.width / 2,
      y: (app.getBoundingClientRect().top + window.pageYOffset) + (lr.top - vr.top) + lr.height / 2,
      w: lr.width
    };
    if (wasHidden) {
      view.hidden = true;
      view.style.visibility = "";
      document.body.classList.remove("veil-measure");
    }
    return est;
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#/v/"]');
    if (!a || e.defaultPrevented || veilBusy || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var href = a.getAttribute("href");
    var id = veilEligible(href);
    if (!id) return;
    e.preventDefault();
    var v = vendorById[id];
    var goingBack = isBackTo(href);
    veilBusy = true;

    var src = a.querySelector(".vendor-logo");
    var srcRect = src && src.getBoundingClientRect();
    var hasSrc = !!(srcRect && srcRect.width && srcRect.bottom > 0 && srcRect.top < window.innerHeight);
    var est = estimateVendorLogo(id);

    veil.innerHTML = veilLogoSvg(v);
    veil.classList.remove("is-in", "is-fly");
    veil.hidden = false;
    var logo = $(".vveil .vveil-logo");
    var wf = est.w / VEIL_R;                       // 飛行中 logo 的固定尺寸（圓本體＝廠商頁 logo）
    logo.style.width = logo.style.height = wf + "px";
    var start = hasSrc
      ? { x: srcRect.left + srcRect.width / 2, y: srcRect.top + srcRect.height / 2, d: srcRect.width, o: 1 }
      : { x: est.x, y: est.y, d: est.w * .7, o: 0 };
    function place(x, y, d, o) {
      logo.style.transform = "translate3d(" + (x - wf / 2).toFixed(2) + "px," + (y - wf / 2).toFixed(2) + "px,0) scale(" + (d / est.w).toFixed(4) + ")";
      logo.style.opacity = o.toFixed(3);
    }
    place(start.x, start.y, start.d, start.o);
    if (hasSrc) {
      src.style.opacity = "0";
      var rp = document.createElement("div");
      rp.className = "vveil-ripple";
      rp.style.left = start.x + "px";
      rp.style.top = start.y + "px";
      rp.style.width = rp.style.height = srcRect.width + "px";
      rp.innerHTML = '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="none" stroke="#F6DA9C" stroke-width="3"/></svg>';
      veil.appendChild(rp);
    }
    requestAnimationFrame(function () { veil.classList.add("is-in"); });

    // 在點擊當下就寫入瀏覽紀錄（手機瀏覽器會略過延遲才加入的紀錄，導致返回鍵失靈）
    if (!goingBack && history.pushState) history.pushState(null, "", href);

    var to = null, ROUTE_AT = 380, DUR = 1050, t0 = performance.now();
    function routed() {
      to = $(".vendor-hero-inner .vendor-logo");
      if (to) to.style.opacity = "0";
      logo.classList.add("is-landing");
      veil.classList.add("is-fly");
    }
    setTimeout(function () {
      if (src) src.style.opacity = "";
      document.body.classList.add("veil-enter");
      document.body.setAttribute("data-veil", "1");
      if (goingBack) {
        window.addEventListener("hashchange", function once() {
          window.removeEventListener("hashchange", once);
          routed();
        });
        history.back();
      } else {
        if (history.pushState) window.dispatchEvent(new HashChangeEvent("hashchange"));
        else location.hash = href;
        routed();
      }
    }, ROUTE_AT);

    // 一段式飛行：從點擊處直接飛到廠商頁 logo 的位置；換頁後改用實際位置（每一格重新量）
    function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
    function step(now) {
      var t = Math.min(1, (now - t0) / DUR), e = ease(t);
      var tx = est.x, ty = est.y, td = est.w;
      if (to && to.isConnected) {
        var tr = to.getBoundingClientRect();
        tx = tr.left + tr.width / 2; ty = tr.top + tr.height / 2; td = tr.width;
      }
      var op = start.o + (1 - start.o) * Math.min(1, t * 3);
      place(start.x + (tx - start.x) * e, start.y + (ty - start.y) * e, start.d + (td - start.d) * e, op);
      if (t < 1) requestAnimationFrame(step);
      else finish();
    }
    requestAnimationFrame(step);
    function finish() {
      if (!to) routed();
      if (to) to.style.opacity = "";
      veil.hidden = true;
      veil.classList.remove("is-in", "is-fly");
      veil.innerHTML = "";
      veilBusy = false;
    }
  });

  ageGate();
})();
