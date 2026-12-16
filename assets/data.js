/* =========================================================
   網站設定與酒品資料
   ---------------------------------------------------------
   ※ 目前的廠商與酒款都是「範例資料」，之後換成真實資料。
   ※ 照片：把檔案放進 images/products/，檔名對應下面的 image 欄位
     （例如 p01.jpg）。沒有照片時會自動顯示酒瓶示意圖。
   ※ 廠商 Logo：放進 images/vendors/（例如 v1.png）。
   ========================================================= */

window.EXPO_CONFIG = {
  brand: "小酒商聯盟",
  title: "羊年新春線上酒展",
  serviceHours: "週一至週五 09:00–21:00",
  // Google 後台網址（Apps Script 部署後貼在這裡）。留空 = 示範模式，不會真的送出。
  appsScriptUrl: "https://script.google.com/macros/s/AKfycbxDACBfaq_7eNyPP5jredopEnv9Js3yZwZD3WM2fLXHvTLTSl4ndz0eTLA_MYemwLfr/exec",
  // LINE 官方帳號 ID（@ 開頭）。送出詢價單後的「用 LINE 傳送」按鈕和頁尾的加好友連結會用到
  lineId: "@710gggwt",
  // 活動期間（顯示在首頁和詢價單；留空就不顯示）
  period: "2027/1/4（一）～ 2/20（六・元宵）",
  // 年節出貨公告（目前不顯示；之後要顯示再填日期，並把 showShipping 改成 true）
  showShipping: false,
  shipping: {
    inquiryDeadline: "1/22（五）",   // 年前詢價截止
    lastShip: "1/26（二）",          // 年前最後出貨
    resume: "2/11（四）"             // 年後恢復出貨
  }
};

window.EXPO_VENDORS = [
  {
    id: "v1",
    name: "鳳林國際有限公司",
    nameEn: "Fonlin International Co., Ltd.",
    logo: "images/vendors/v1.jpg",
    // 主推酒款：卡片上方會顯示這款酒的照片（填酒款 id，留空就用插畫）
    featured: "f01",
    // 廠商頁上方的活動公告（可以放多則）
    promos: [],
    featuredLabel: "Pisco Portón 波頓皮斯可",
    intro: "秘魯烈酒專門代理，引進 Pisco Portón、La Caravedo 皮斯可與 London to Lima 琴酒，把南美風味帶進台灣。"
  },
  {
    id: "v2",
    name: "布法羅洋行有限公司",
    nameEn: "BFLO & Co., Ltd.",
    logo: "images/vendors/v2.jpg",
    intro: "2014 年成立，代理澳洲 Four Pillars 四柱琴酒等世界各地的優質烈酒與飲品，長期供應餐廳、飯店與酒吧。"
  },
  {
    id: "v3",
    name: "英勃特有限公司",
    nameEn: "Importer Co., Ltd.",
    logo: "images/vendors/v3.jpg",
    intro: "2012 年成立的專業酒類代理商，引進 Hayman's 海曼琴酒、Planteray 普雷森蘭姆酒、Giffard 吉法香甜酒等國際品牌，推動台灣調酒文化。"
  },
  {
    id: "v4",
    name: "台樹股份有限公司",
    nameEn: "TAIRUS Corporation",
    logo: "images/vendors/v4.jpg",
    intro: "台樹股份有限公司創立於 1993 年，深耕俄羅斯進口貿易，專營優質伏特加及特色食品，致力於將俄羅斯經典酒品與飲食文化引進台灣。"
  }
];

window.EXPO_PRODUCTS = [
  // ── 鳳林國際（資料來源：LINE 詢價頁）──
  { id: "f01", vendor: "v1", name: "波頓皮斯可・義大利葡萄（綠）", nameEn: "Pisco Portón Italia", type: "皮斯可", origin: "秘魯", volume: "750ml", abv: "43%", price: 1480, expoPrice: 1280, gift: { group: "porton", qty: 2, item: "羊駝頭鑰匙圈", label: "任選 2 瓶送羊駝頭鑰匙圈", image: "images/ornaments/llama-head.png", cutout: "images/ornaments/llama-cut.png" }, image: "images/products/porton.jpg",
    desc: "Mosto Verde 半發酵皮斯可，以尚未完全發酵的葡萄汁蒸餾，香氣飽滿、口感圓潤。適合常溫純飲，或搭配氣泡做成長飲。", notes: ["葡萄柚", "柑橘", "白花"], flavor: "Italia 品種花香明亮，帶葡萄柚、柑橘與白花香氣。" },
  { id: "f02", vendor: "v1", name: "波頓皮斯可・特濃情葡萄（橘）", nameEn: "Pisco Portón Torontel", type: "皮斯可", origin: "秘魯", volume: "750ml", abv: "43%", price: 1480, expoPrice: 1280, gift: { group: "porton", qty: 2, item: "羊駝頭鑰匙圈", label: "任選 2 瓶送羊駝頭鑰匙圈", image: "images/ornaments/llama-head.png", cutout: "images/ornaments/llama-cut.png" }, image: "images/products/porton.jpg",
    desc: "Mosto Verde 半發酵皮斯可，以尚未完全發酵的葡萄汁蒸餾，香氣飽滿、口感圓潤。純飲或氣泡長飲都能展現它的香氣。", notes: ["熱帶水果", "花香", "圓潤"], flavor: "Torontel 是香氣最濃郁的品種之一，熱帶水果與花香奔放。" },
  { id: "f03", vendor: "v1", name: "波頓皮斯可・綜合葡萄（銀）", nameEn: "Pisco Portón Acholado", type: "皮斯可", origin: "秘魯", volume: "750ml", abv: "43%", price: 1480, expoPrice: 1280, gift: { group: "porton", qty: 2, item: "羊駝頭鑰匙圈", label: "任選 2 瓶送羊駝頭鑰匙圈", image: "images/ornaments/llama-head.png", cutout: "images/ornaments/llama-cut.png" }, image: "images/products/porton.jpg",
    desc: "Mosto Verde 半發酵皮斯可，以尚未完全發酵的葡萄汁蒸餾，香氣飽滿、口感圓潤。Acholado 多品種混釀，純飲、Pisco Sour 或 Capitán 等經典調酒都很適合。", notes: ["花果香", "圓潤", "平衡"], flavor: "兼具結構與花果香氣，口感圓潤平衡。" },
  { id: "f04", vendor: "v1", name: "加勒維多皮斯可・特濃情葡萄（黃）", nameEn: "Pisco La Caravedo Torontel", type: "皮斯可", origin: "秘魯", volume: "750ml", abv: "41%", price: 880, expoPrice: 780, deal: { group: "caravedo", qty: 2, price: 1500, label: "任選 2 瓶 NT$1,500" }, image: "images/products/caravedo-torontel.jpg",
    desc: "Puro 全發酵皮斯可，以完全發酵的葡萄汁蒸餾，香氣明亮奔放。香氣在氣泡中最能展現，適合 Chilcano 等長飲調酒。", notes: ["熱帶水果", "花香"], flavor: "Torontel 品種熱帶水果與花香濃郁。" },
  { id: "f05", vendor: "v1", name: "加勒維多皮斯可・酷班妲葡萄（紅）", nameEn: "Pisco La Caravedo Quebranta", type: "皮斯可", origin: "秘魯", volume: "750ml", abv: "41%", price: 880, expoPrice: 780, deal: { group: "caravedo", qty: 2, price: 1500, label: "任選 2 瓶 NT$1,500" }, image: "images/products/caravedo-quebranta.jpg",
    desc: "Puro 全發酵皮斯可，以完全發酵的葡萄汁蒸餾，香氣明亮奔放。Quebranta 是秘魯最具代表性的品種，撐得住 Pisco Sour 這類酸甜調酒。", notes: ["青香蕉", "堅果", "泥土"], flavor: "結構紮實，帶青香蕉、堅果與泥土調性。" },
  { id: "f07", vendor: "v1", name: "亞馬遜琴酒", nameEn: "Amazonian Gin", type: "琴酒", origin: "秘魯", volume: "700ml", abv: "41%", price: 1180, expoPrice: 1080, tagline: "（酒廠關閉・最後庫存）", image: "images/products/fonlin-amazonian.jpg",
    desc: "秘魯製作，加入卡姆果、燈籠果、印加果等亞馬遜水果以及堅果。", notes: ["卡姆果", "燈籠果", "印加果"], flavor: "熱帶果香明亮。" },
  { id: "f08", vendor: "v1", name: "印加人琴酒", nameEn: "GIN'CA Peruvian Gin", type: "琴酒", origin: "秘魯", volume: "700ml", abv: "40%", price: 1080, expoPrice: 980, tagline: "（酒廠關閉・最後庫存）", image: "images/products/fonlin-ginca.jpg",
    desc: "結合秘魯三種氣候的植物，這是秘魯第一瓶精緻琴酒。", notes: ["安地斯草本", "柑橘", "甘蔗"], flavor: "安地斯的草本、沿海的柑橘、熱帶雨林的甘蔗。" },
  { id: "f09", vendor: "v1", name: "秘魯村丘族苦精", nameEn: "Amargo Chuncho Bitters", type: "苦精", origin: "秘魯", volume: "75ml", abv: "40%", price: 480, expoPrice: 420, image: "images/products/fonlin-chuncho.jpg",
    desc: "秘魯經典苦精，Pisco Sour 的傳統必備材料。", notes: ["八角", "肉桂"], flavor: "聞起來甜甜的，味道卻有八角與肉桂香。" },

  // ── 南緯葡萄酒窖 ──
  { id: "p06", vendor: "v2", name: "安地斯 卡本內蘇維濃 2021", nameEn: "Andes Cabernet Sauvignon 2021", type: "紅酒", origin: "智利 麥坡谷", volume: "750ml", abv: "14%", price: 1280, expoPrice: 990, image: "images/products/p06.jpg",
    desc: "黑醋栗與雪松香氣，單寧細緻，搭配紅燒肉、烤肉都很合適。", notes: ["黑醋栗", "雪松", "可可"] },
  { id: "p07", vendor: "v2", name: "門多薩 馬爾貝克 2022", nameEn: "Mendoza Malbec 2022", type: "紅酒", origin: "阿根廷 門多薩", volume: "750ml", abv: "13.5%", price: 1080, expoPrice: 850, image: "images/products/p07.jpg",
    desc: "李子與紫羅蘭香氣，口感圓潤飽滿，是聚餐時大家都會喜歡的紅酒。", notes: ["李子", "紫羅蘭"] },
  { id: "p08", vendor: "v2", name: "海角 白梢楠 2023", nameEn: "Cape Chenin Blanc 2023", type: "白酒", origin: "南非 斯泰倫博斯", volume: "750ml", abv: "13%", price: 980, expoPrice: 760, image: "images/products/p08.jpg",
    desc: "鳳梨與蜂蜜香氣，酸度清爽，搭配海鮮與白肉料理。", notes: ["鳳梨", "蜂蜜", "柑橘"] },
  { id: "p09", vendor: "v2", name: "巴羅莎 希哈 2020", nameEn: "Barossa Shiraz 2020", type: "紅酒", origin: "澳洲 巴羅莎谷", volume: "750ml", abv: "14.5%", price: 1680, expoPrice: 1350, image: "images/products/p09.jpg",
    desc: "濃郁的黑莓與黑胡椒香，酒體厚實，適合搭配燉煮與燒烤。", notes: ["黑莓", "黑胡椒", "香草"] },
  { id: "p10", vendor: "v2", name: "南十字 氣泡酒", nameEn: "Southern Cross Brut", type: "氣泡酒", origin: "澳洲 塔斯馬尼亞", volume: "750ml", abv: "12%", price: 1380, expoPrice: 1080, image: "images/products/p10.jpg",
    desc: "細緻氣泡、青蘋果與烤麵包香氣，除夕舉杯的好選擇。", notes: ["青蘋果", "烤麵包"] },

  // ── 北海岸烈酒 ──
  { id: "p11", vendor: "v3", name: "高地 12年 單一麥芽威士忌", nameEn: "Highland 12 Year Single Malt", type: "威士忌", origin: "蘇格蘭 高地", volume: "700ml", abv: "40%", price: 2280, expoPrice: 1880, image: "images/products/p11.jpg",
    desc: "蜂蜜、香草與淡淡橡木香，口感平順，送禮自飲兩相宜。", notes: ["蜂蜜", "香草", "橡木"] },
  { id: "p12", vendor: "v3", name: "島嶼 泥煤威士忌", nameEn: "Island Peated Whisky", type: "威士忌", origin: "蘇格蘭 艾雷島", volume: "700ml", abv: "46%", price: 2680, expoPrice: 2200, image: "images/products/p12.jpg",
    desc: "明顯的煙燻泥煤味，帶海鹽與柑橘，喜歡重口味的朋友不能錯過。", notes: ["泥煤", "海鹽", "柑橘"] },
  { id: "p13", vendor: "v3", name: "海霧 倫敦琴酒", nameEn: "Sea Mist London Dry Gin", type: "琴酒", origin: "英國 倫敦", volume: "700ml", abv: "43%", price: 1380, expoPrice: 1080, image: "images/products/p13.jpg",
    desc: "杜松子為主，帶柑橘與香料，做琴通寧清爽又好喝。", notes: ["杜松子", "檸檬皮", "芫荽籽"] },
  { id: "p14", vendor: "v3", name: "加勒比 陳年蘭姆酒", nameEn: "Caribbean Aged Rum", type: "蘭姆酒", origin: "巴貝多", volume: "700ml", abv: "40%", price: 1580, expoPrice: 1280, image: "images/products/p14.jpg",
    desc: "焦糖、香蕉與香料氣息，可純飲，也適合調製經典調酒。", notes: ["焦糖", "香蕉", "肉桂"] },
  { id: "p15", vendor: "v3", name: "金門 高粱 58度", nameEn: "Kinmen Kaoliang 58%", type: "高粱酒", origin: "台灣 金門", volume: "600ml", abv: "58%", price: 780, expoPrice: 650, image: "images/products/p15.jpg",
    desc: "香氣純正、入喉暢快，過年團圓桌上的經典。", notes: ["高粱", "穀物"] },

  // ── 台樹股份有限公司（2026/12/10 廠商上架表）──
  { id: "t01", vendor: "v4", name: "洋可夫經典伏特加", nameEn: "Yankov Classic Vodka", type: "伏特加", origin: "俄羅斯", volume: "700ml", abv: "40%", price: 1200, expoPrice: 1100, fit: "contain", image: "images/products/tairus-yankov-classic.jpg",
    desc: "承襲俄羅斯十八世紀經典製酒配方，嚴選優質原料，結合傳統蒸餾與過濾工藝，融入雲杉及百里香的細緻氣息。酒體晶瑩透澈，入口純淨柔順，呈現俄羅斯伏特加的經典風格。", notes: ["純淨柔順", "草本清香", "清冽"] },
  { id: "t02", vendor: "v4", name: "緋紅凱薩琳伏特加", nameEn: "Yankov Caesar's Ruby", type: "伏特加", origin: "俄羅斯", volume: "700ml", abv: "40%", price: 1980, expoPrice: 1800, fit: "contain", image: "images/products/tairus-yankov-caesars-ruby.jpg",
    desc: "融合俄羅斯伏特加工藝與台灣特色茶文化，嚴選台東紅烏龍茶，以重焙茶葉直接浸泡於伏特加中，經反覆測試與靜置熟成，呈現迷人的琥珀色澤、濃郁焙茶香氣及細緻悠長的尾韻，展現台俄文化交融的獨特風味。", notes: ["紅烏龍茶香", "焙火香氣", "醇厚回甘"] },
  { id: "t03", vendor: "v4", name: "老莫斯科伏特加", nameEn: "Staraya Moskva Vodka", type: "伏特加", origin: "俄羅斯", volume: "500ml", abv: "40%", price: 1000, expoPrice: 900, fit: "contain", image: "images/products/tairus-staraya-moskva.jpg",
    desc: "以俄羅斯傳統伏特加文化為核心，呈現經典而純粹的烈酒風格。酒體清澈，口感俐落，展現不加過多修飾的伏特加特色，適合冰凍純飲、搭配俄式料理。", notes: ["經典純淨", "俐落", "醇厚"] },
  { id: "t04", vendor: "v4", name: "冬季之路伏特加", nameEn: "Winter Road Vodka", type: "伏特加", origin: "俄羅斯", volume: "500ml", abv: "40%", price: 1000, expoPrice: 900, fit: "contain", image: "images/products/tairus-winter-road.jpg",
    desc: "以俄羅斯北國冬季意象為靈感，展現傳統伏特加清澈純粹的特色。酒款風格簡潔，適合冰鎮後細細品味，感受俄羅斯獨特的飲酒文化，亦可搭配各式餐點或運用於調酒創作。", notes: ["清冽", "純粹", "清爽"] },
  { id: "t05", vendor: "v4", name: "多戈祿基伏特加", nameEn: "Yuri Dolgoruki Vodka", type: "伏特加", origin: "俄羅斯", volume: "750ml", abv: "40%", price: 3800, expoPrice: 3500, fit: "contain", image: "images/products/tairus-yuri-dolgoruki.jpg",
    desc: "多戈祿基伏特加為紀念 1997 年莫斯科建城 850 週年而推出，以莫斯科奠基者尤里・多戈祿基大公命名。融合俄羅斯傳統製酒工藝與典雅瓶身設計，承載深厚的歷史文化底蘊，兼具品飲、紀念與收藏價值。", notes: ["純淨", "細緻", "醇厚"] }
];
