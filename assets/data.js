/* =========================================================
   網站設定與酒品資料
   ---------------------------------------------------------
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
  // 運費：每家酒商各自出貨、分開計算。同一家滿 freeShippingOver 免運，未滿收 shippingFee
  // （個別酒商門檻不同時，在下面該酒商的資料裡另外寫 freeShippingOver）
  shippingFee: 150,
  freeShippingOver: 3000,
  // 活動期間（顯示在首頁和詢價單；留空就不顯示）
  period: "2027/1/4（一）～ 2/20（六・元宵）",
  // 年節出貨公告（不想顯示就把 showShipping 改成 false）
  showShipping: true,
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
    freeShippingOver: 2000,
    // 主推酒款：卡片上方會顯示這款酒的照片（填酒款 id，留空就用插畫）
    featured: "",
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
    intro: "成立於 2014 年，專注於代理進口全球高品質烈酒、利口酒、苦精、無酒精烈酒及氣泡飲品。深耕台灣飯店、餐酒館與專業酒吧通路，並積極舉辦大師講堂與調酒賽事，致力推廣精緻品飲與調酒文化。"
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
  { id: "f01", vendor: "v1", name: "波頓皮斯可・義大利葡萄（綠）", nameEn: "Pisco Portón Italia", type: "皮斯可", origin: "秘魯", volume: "750ml", abv: "43%", price: 1480, expoPrice: 1280, gift: { group: "porton", qty: 2, item: "羊駝頭鑰匙圈", label: "任選 2 瓶送羊駝頭鑰匙圈", image: "images/ornaments/llama-head.png", cutout: "images/ornaments/llama-cut.png" }, fit: "contain", image: "images/products/porton-italia.jpg",
    desc: "Mosto Verde 半發酵皮斯可，以尚未完全發酵的葡萄汁蒸餾，香氣飽滿、口感圓潤。適合常溫純飲，或搭配氣泡做成長飲。", notes: ["葡萄柚", "柑橘", "白花"], flavor: "Italia 品種花香明亮，帶葡萄柚、柑橘與白花香氣。" },
  { id: "f02", vendor: "v1", name: "波頓皮斯可・特濃情葡萄（橘）", nameEn: "Pisco Portón Torontel", type: "皮斯可", origin: "秘魯", volume: "750ml", abv: "43%", price: 1480, expoPrice: 1280, gift: { group: "porton", qty: 2, item: "羊駝頭鑰匙圈", label: "任選 2 瓶送羊駝頭鑰匙圈", image: "images/ornaments/llama-head.png", cutout: "images/ornaments/llama-cut.png" }, fit: "contain", image: "images/products/porton-torontel.jpg",
    desc: "Mosto Verde 半發酵皮斯可，以尚未完全發酵的葡萄汁蒸餾，香氣飽滿、口感圓潤。純飲或氣泡長飲都能展現它的香氣。", notes: ["熱帶水果", "花香", "圓潤"], flavor: "Torontel 是香氣最濃郁的品種之一，熱帶水果與花香奔放。" },
  { id: "f03", vendor: "v1", name: "波頓皮斯可・綜合葡萄（銀）", nameEn: "Pisco Portón Acholado", type: "皮斯可", origin: "秘魯", volume: "750ml", abv: "43%", price: 1480, expoPrice: 1280, gift: { group: "porton", qty: 2, item: "羊駝頭鑰匙圈", label: "任選 2 瓶送羊駝頭鑰匙圈", image: "images/ornaments/llama-head.png", cutout: "images/ornaments/llama-cut.png" }, fit: "contain", image: "images/products/porton-acholado.jpg",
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

  // ── 布法羅洋行有限公司（2026/12/15 廠商上架表）──
  { id: "b01", vendor: "v2", name: "黃金之城蘭姆酒・21年", nameEn: "El Dorado 21y Old Demerara Rum", type: "蘭姆酒", origin: "蓋亞那", volume: "750ml", abv: "40%", price: 5880, expoPrice: 5280, image: "images/products/bflo-eldorado-21.jpg",
    desc: "產自南美洲蓋亞那，由知名 DDL 酒廠調和至少陳年 21 年的橡木桶原酒而成。酒體融合三座古董蒸餾器工藝，散發濃郁摩卡咖啡、太妃糖、黑巧克力與熱帶果乾香氣，口感飽滿絲滑、尾韻悠長溫暖，適合純飲或搭配雪茄品鑑。", notes: ["摩卡咖啡", "黑巧克力", "深邃橡木"] },
  { id: "b02", vendor: "v2", name: "黃金之城蘭姆酒・15年", nameEn: "El Dorado 15y Old Demerara Rum", type: "蘭姆酒", origin: "蓋亞那", volume: "750ml", abv: "40%", price: 2380, expoPrice: 2140, image: "images/products/bflo-eldorado-15.jpg",
    desc: "產自蓋亞那 DDL 酒廠，調和至少波本桶陳年 15 年的古董蒸餾器原酒。散發黑咖啡、糖漬橙皮、太妃糖與暖香料氣息，口感厚實柔順，展現熱帶果乾與黑巧克力甜韻，純飲或調製經典調酒皆宜。", notes: ["黑咖啡", "太妃糖", "熱帶果乾"] },
  { id: "b03", vendor: "v2", name: "黃金之城蘭姆酒・12年", nameEn: "El Dorado 12y Old Demerara Rum", type: "蘭姆酒", origin: "蓋亞那", volume: "750ml", abv: "40%", price: 1580, expoPrice: 1420, image: "images/products/bflo-eldorado-12.jpg",
    desc: "源自蓋亞那知名酒廠，運用傳統木製與金屬連續式蒸餾器釀造並經木桶熟陳 12 年。擁有濃郁熱帶水果、蜂蜜、黑糖與太妃糖香氣，口感飽滿圓潤且尾韻優雅乾爽，是純飲佐餐與調酒的經典之選。", notes: ["蜂蜜", "黑糖", "熱帶熟果"] },
  { id: "b04", vendor: "v2", name: "安格式蘭姆酒・1787 15年", nameEn: "Angostura 1787 15Y Super Premium Rum", type: "蘭姆酒", origin: "千里達及托巴哥", volume: "700ml", abv: "40%", price: 3280, expoPrice: 2950, image: "images/products/bflo-angostura-1787.jpg",
    desc: "為紀念千里達首座糖廠建立而釀，精選於重度烘烤美國橡木桶陳年至少 15 年的原酒調和。散發迷人蜂蜜與香草芬芳，入口平衡優雅，揉合黑巧克力、暖香料與深邃木質調，尾韻綿長醇厚。", notes: ["黑巧克力", "暖香料", "醇厚橡木"] },
  { id: "b05", vendor: "v2", name: "安格式蘭姆酒・1824 12年", nameEn: "Angostura 1824 12Y Premium Rum", type: "蘭姆酒", origin: "千里達及托巴哥", volume: "700ml", abv: "40%", price: 2580, expoPrice: 2320, image: "images/products/bflo-angostura-1824.jpg",
    desc: "紀念品牌創立兩百週年的頂級力作，精選陳年 12 年以上波本桶原酒手工二次調和過桶。香氣融合焦糖布丁、可樂糖與糖漬李子果香，口感滑順並帶薄荷與辛香料層次，適合純飲或搭配雪茄品鑑。", notes: ["焦糖布丁", "糖漬李子", "薄荷辛香"] },
  { id: "b06", vendor: "v2", name: "安格式蘭姆酒・1919 特級", nameEn: "Angostura 1919 Premium Gold Rum", type: "蘭姆酒", origin: "千里達及托巴哥", volume: "700ml", abv: "40%", price: 1580, expoPrice: 1420, image: "images/products/bflo-angostura-1919.jpg",
    desc: "調和多種陳年 5 至 14 年的千里達蘭姆酒，復刻歷史大火中倖存的傳奇風味。充滿香草、卡士達醬、烤堅果與蜂蜜甜香，伴隨溫潤橡木與成熟香蕉氣息，酒體絲滑柔順，深受甜點與調酒愛好者青睞。", notes: ["卡士達香草", "烤堅果", "蜂蜜"] },
  { id: "b07", vendor: "v2", name: "米亨塔龍舌蘭・Reposado", nameEn: "Mijenta Tequila Reposado", type: "龍舌蘭", origin: "墨西哥", volume: "700ml", abv: "40%", price: 2880, expoPrice: 2580, image: "images/products/bflo-mijenta-reposado.jpg",
    desc: "選用墨西哥哈利斯科高地 100% 藍色龍舌蘭，於美國白橡木、法國橡木與相思木桶熟成 6 至 8 個月。堅持無添加工藝，散發烘焙龍舌蘭、香草、蜂蜜與柑橘花香，口感圓潤飽滿且尾韻悠長。", notes: ["烘焙龍舌蘭", "野花蜂蜜", "香草"] },
  { id: "b08", vendor: "v2", name: "米亨塔龍舌蘭・Cristalino Reposado", nameEn: "Mijenta Tequila Cristalino Reposado", type: "龍舌蘭", origin: "墨西哥", volume: "700ml", abv: "40%", price: 4380, expoPrice: 3940, image: "images/products/bflo-mijenta-cristalino.jpg",
    desc: "以高地優質藍色龍舌蘭釀造並經橡木桶陳年，再透過精密活性碳過濾工藝呈現晶瑩剔透酒液。完美結合新鮮龍舌蘭的柑橘清香與桶陳帶來的香草、椰子、焦糖甜韻，口感純淨細膩。", notes: ["清新柑橘", "烤椰子", "香草"] },
  { id: "b09", vendor: "v2", name: "波門崎純麥調和威士忌", nameEn: "Hatozaki Pure Malt Whisky", type: "威士忌", origin: "日本", volume: "700ml", abv: "46%", price: 1680, expoPrice: 1500, image: "images/products/bflo-hatozaki.jpg",
    desc: "波門崎純麥威士忌由日本兵庫縣明石酒造小批量打造，調和 5 至 6 年熟成的 100% 純麥威士忌，並經過波本桶、雪莉桶與日本水楢桶熟成。無泥煤味，散發濃郁麥芽與果乾甜香，伴隨細緻煙燻與蜂蜜尾韻。", notes: ["雪莉果乾", "麥芽蜂蜜", "水楢木香"] },
  { id: "b10", vendor: "v2", name: "創界威士忌", nameEn: "Otherside Subcontinental Whiskey", type: "威士忌", origin: "印度", volume: "700ml", abv: "41.8%", price: 1300, expoPrice: 1150, image: "images/products/bflo-otherside.jpg",
    desc: "來自印度果阿精釀酒廠的調和威士忌，採用索雷拉系統於炙燒波本桶中歷經熱帶季風氣候熟成。融合溫和煙燻、野花蜂蜜、蘋果派與烤栗子香氣，酒體滑順且具獨特南亞風土層次。", notes: ["肉桂蘋果派", "烤栗子", "溫和煙燻"] },
  { id: "b11", vendor: "v2", name: "史坦霍普・美國裸麥威士忌", nameEn: "Stanhope Kentucky Straight Rye Whiskey", type: "威士忌", origin: "美國 肯塔基州", volume: "750ml", abv: "45.2%", price: 2420, expoPrice: 2180, image: "images/products/bflo-stanhope-rye.jpg",
    desc: "源自美國肯塔基州，採用高達 95% 裸麥與 5% 發芽大麥配方，於重度炙燒全新美國白橡木桶熟成。散發新鮮裸麥麵包、黑胡椒、肉桂與薄荷草本氣息，伴隨焦糖與黑巧克力微苦甜韻，口感辛香有勁。", notes: ["黑胡椒", "薄荷草本", "焦糖"] },
  { id: "b12", vendor: "v2", name: "史坦霍普・美國波本威士忌", nameEn: "Stanhope Kentucky Straight Bourbon Whiskey", type: "威士忌", origin: "美國 肯塔基州", volume: "750ml", abv: "44.8%", price: 2380, expoPrice: 2140, image: "images/products/bflo-stanhope-bourbon.jpg",
    desc: "美國肯塔基州純正波本威士忌，以 70% 玉米搭配 21% 裸麥及 9% 大麥釀製，經重炙燒全新白橡木桶熟陳。富含焦糖鳳梨、楓糖蜂蜜、烘烤堅果與煙燻橡木香氣，酒體飽滿經典。", notes: ["焦糖鳳梨", "楓糖堅果", "煙燻橡木"] },
  { id: "b13", vendor: "v2", name: "威列特單一波本桶威士忌", nameEn: "Willett Pot Still Reserve Bourbon Whiskey", type: "威士忌", origin: "美國 肯塔基州", volume: "750ml", abv: "47%", price: 2280, expoPrice: 2050, image: "images/products/bflo-willett-pot-still.jpg",
    desc: "以壺式蒸餾器造型的酒瓶聞名，酒精度 47%。風味輕盈柔順，散發蜂蜜、香草、焦糖與清新柑橘皮香氣，尾韻帶有淡淡草本與香料氣息。", notes: ["蜂蜜香草", "清新柑橘", "柔順草本"] },
  { id: "b14", vendor: "v2", name: "諾亞工坊波本威士忌", nameEn: "Noah's Mill Small Batch Bourbon Whiskey", type: "威士忌", origin: "美國 肯塔基州", volume: "750ml", abv: "57.15%", price: 2680, expoPrice: 2400, image: "images/products/bflo-noahs-mill.jpg",
    desc: "酒精度高達 57.15% 的近原酒強度波本。酒體厚實深邃，散發濃郁的烤曲奇、牛奶糖、香草、核桃堅果與烘烤橡木氣息；入口勁道十足卻不失優雅滑順，尾韻悠長，適合喜愛高酒精度與豐富層次的老饕。", notes: ["濃郁牛奶糖", "烘烤核桃", "厚實橡木"] },

  // ── 英勃特有限公司（2026/12/18 廠商上架表，共 17 款）──
  { id: "i01", vendor: "v3", name: "Lolea 蘿莉亞花香氣泡酒", nameEn: "Lolea Floral Spritz", type: "氣泡酒", origin: "西班牙", volume: "750ml", abv: "8%", price: 750, expoPrice: 650, image: "images/products/imp-lolea-floral.jpg",
    desc: "以 Charmat 自然二次發酵工法釀製，細緻氣泡來自葡萄天然果糖，無額外添加糖分。血橙的鮮活果香與橙花柔美花香融為一體，搭配西班牙粉紅葡萄酒清雅的酸度，口感輕盈圓潤，是地中海生活風格的最佳詮釋。", notes: ["血橙", "橙花", "西班牙粉紅葡萄酒"] },
  { id: "i02", vendor: "v3", name: "Lolea 蘿莉亞柑橘氣泡酒", nameEn: "Lolea Citrus Spritz", type: "氣泡酒", origin: "西班牙", volume: "750ml", abv: "8%", price: 750, expoPrice: 650, image: "images/products/imp-lolea-citrus.jpg",
    desc: "以 Charmat 自然二次發酵工法釀製，細緻氣泡完全來自葡萄天然果糖，無額外添加糖分。清爽的柑橘酸度搭配佛手柑的芳香與羅勒的草本韻味，融合西班牙白葡萄酒的清脆底蘊，口感輕盈活潑，是夏日地中海的清新詮釋。", notes: ["佛手柑", "羅勒", "西班牙白葡萄酒"] },
  { id: "i03", vendor: "v3", name: "Indri 印德里三桶單一麥芽威士忌", nameEn: "Indri Trini Single Indian Malt Whisky", type: "威士忌", origin: "印度", volume: "700ml", abv: "46%", price: 1300, expoPrice: 1150, image: "images/products/imp-indri-trini.jpg",
    desc: "100% 印度六稜大麥，以波本桶、紅酒桶和 PX 雪莉桶三桶勾兌，非冷凝過濾、自然酒色。聞香有葡萄乾、杏桃果乾、奶油與些許木質香氣；口感帶柑橘、葡萄乾、香辛料和香草，平衡有層次；尾韻是橡木與柔美單寧。", notes: ["柑橘", "果香", "橡木"] },
  { id: "i04", vendor: "v3", name: "Indri 印德里 DRU 波本桶單一麥芽威士忌原酒", nameEn: "Indri DRU Single Indian Malt Whisky", type: "威士忌", origin: "印度", volume: "700ml", abv: "57.2%", price: 1800, expoPrice: 1600, image: "images/products/imp-indri-dru.jpg",
    desc: "100% 印度六稜大麥，精選波本桶原酒，非冷凝過濾、自然酒色。聞香有香草、柑橘、巧克力、蜂蜜與溫和的香辛料；口感是甜美柔順的水果甜香、香草、巧克力和橡木；尾韻帶綜合水果、橡木及葡萄乾。", notes: ["柑橘", "香草", "巧克力"] },
  { id: "i05", vendor: "v3", name: "布魯克 7 年美國波本威士忌", nameEn: "Ezra Brooks 7 yrs Straight Bourbon", type: "威士忌", origin: "美國", volume: "750ml", abv: "58.5%", price: 1400, expoPrice: 1200, image: "images/products/imp-ezra-brooks-7.jpg",
    desc: "獨特的 Mash Bill（78% 玉米、10% 裸麥、12% 麥芽），前段是甜美的奶油焦糖香氣，後段展現裸麥的辛香料氣息。採酸麥芽漿（Sour Mash）製程，以全新炙烤美國白橡木桶熟陳 7 年，原桶強度裝瓶，裝瓶前經炭過濾，口感滑順柔美。", notes: ["香草", "堅果", "焦糖布丁"] },
  { id: "i06", vendor: "v3", name: "普雷森 Spain 2012/2024 單桶蘭姆酒「紅中」", nameEn: "Planteray Single Cask Rum – Spain 2012/2024", type: "蘭姆酒", origin: "西班牙", volume: "700ml", abv: "42.6%", price: 2400, expoPrice: 2100, image: "images/products/imp-planteray-spain.jpg",
    desc: "聞香是香草與煙燻氣息，佐以木質與辛香料、太妃糖、肉桂和肉荳蔻等複雜香氣；口感有濃郁的奶油糖果和菸草風味；尾韻是悠長爽口的煙燻糖蜜和飽滿的咖啡香氣。", notes: ["香草", "太妃糖", "糖蜜"] },
  { id: "i07", vendor: "v3", name: "普雷森 Fiji 2004/2024 單桶蘭姆酒「青發」", nameEn: "Planteray Single Cask Rum – Fiji Islands 2004/2024", type: "蘭姆酒", origin: "斐濟", volume: "700ml", abv: "48.5%", price: 3000, expoPrice: 2600, image: "images/products/imp-planteray-fiji.jpg",
    desc: "香氣是豐富深沉的梅子與李子，多層次的焦糖甜香增添高雅甘美；口感溫暖柔滑，梅子、香蕉、柑橘和椰子交織著香草與木質辛香料；尾韻綿延著可可、烤堅果和杏桃甜香。", notes: ["梅子", "柑橘", "巧克力"] },
  { id: "i08", vendor: "v3", name: "普雷森 Barbados 2018/2024 單桶蘭姆酒「白皮」", nameEn: "Planteray Single Cask Rum – Barbados 2018/2024", type: "蘭姆酒", origin: "巴貝多", volume: "700ml", abv: "50.6%", price: 1700, expoPrice: 1500, image: "images/products/imp-planteray-barbados.jpg",
    desc: "香氣是優雅的果香與礦物感，橡木、杏仁、焦糖與肉桂層層堆疊；口感先是熱帶水果，接著皮革、菸草與辛香料，層次複雜；尾韻悠長，帶奶油糖、雪松木和百里香蜜。", notes: ["果香", "焦糖", "雪松木"] },
  { id: "i09", vendor: "v3", name: "普雷森鳳梨蘭姆酒", nameEn: "Planteray Stiggins' Fancy Pineapple", type: "蘭姆酒", origin: "法國", volume: "700ml", abv: "40%", price: 1200, expoPrice: 1000, image: "images/products/imp-planteray-pineapple.jpg",
    desc: "選用留尼旺島 Victoria 種鳳梨，果皮及果心浸泡於普雷森三星蘭姆酒後以夏朗德壺式蒸餾器蒸餾；果肉則浸泡於普雷森黑蘭姆酒三個月。兩者勾兌後再入橡木桶熟陳三個月，造就這款令人驚艷的鳳梨蘭姆酒。", notes: ["鳳梨", "香草", "巧克力"] },
  { id: "i10", vendor: "v3", name: "普雷森 20 週年典藏 XO 巴貝多蘭姆酒", nameEn: "Planteray 20th Anni. XO Barbados Rum", type: "蘭姆酒", origin: "巴貝多", volume: "700ml", abv: "40%", price: 2300, expoPrice: 2000, image: "images/products/imp-planteray-xo20.jpg",
    desc: "在巴貝多以波本桶熟陳 12 至 20 年的珍稀原酒，再換至干邑白蘭地小桶，於法國干邑區酒窖熟陳 1～2 年，由干邑調酒大師精心勾兌，完美呈現普雷森特有的雙熟陳（Double Aging）。香氣飽滿豐富、口感柔美滑順，打破你對蘭姆酒的印象。", notes: ["熟果", "焦糖", "雪松木"] },
  { id: "i11", vendor: "v3", name: "道恩韓國燒酒・經典原味", nameEn: "DAON Korean Soju - Original", type: "燒酒", origin: "韓國", volume: "360ml", abv: "16.5%", price: 130, expoPrice: 100, image: "images/products/imp-daon-original.jpg",
    desc: "以高純度穀類蒸餾酒與純米蒸餾酒勾兌，創造甜美清爽口感，適合搭配各式料理。", notes: ["米香", "青蘋果"] },
  { id: "i12", vendor: "v3", name: "道恩韓國燒酒・水蜜桃", nameEn: "DAON Korean Soju - Peach", type: "燒酒", origin: "韓國", volume: "360ml", abv: "12%", price: 160, expoPrice: 120, image: "images/products/imp-daon-peach.jpg",
    desc: "添加天然水蜜桃濃縮果汁，淡雅的成熟水蜜桃甜香，柔滑順口。", notes: ["水蜜桃", "綿滑", "果甜"] },
  { id: "i13", vendor: "v3", name: "道恩韓國燒酒・青蘋果", nameEn: "DAON Korean Soju - Green Apple", type: "燒酒", origin: "韓國", volume: "360ml", abv: "12%", price: 160, expoPrice: 120, image: "images/products/imp-daon-apple.jpg",
    desc: "添加天然青蘋果濃縮果汁，充滿青蘋果的酸甜香氣，輕鬆迷人。", notes: ["蘋果甜", "綿滑", "果香"] },
  { id: "i14", vendor: "v3", name: "道恩韓國燒酒・葡萄", nameEn: "DAON Korean Soju - Grape", type: "燒酒", origin: "韓國", volume: "360ml", abv: "12%", price: 160, expoPrice: 120, image: "images/products/imp-daon-grape.jpg",
    desc: "添加天然葡萄濃縮果汁，討喜的葡萄香甜，可口柔和。", notes: ["綠葡萄", "綿滑", "果甜"] },
  { id: "i15", vendor: "v3", name: "道恩韓國燒酒・荔枝", nameEn: "DAON Korean Soju - Lychee", type: "燒酒", origin: "韓國", volume: "360ml", abv: "12%", price: 160, expoPrice: 120, image: "images/products/imp-daon-lychee.jpg",
    desc: "添加天然荔枝濃縮果汁，荔枝獨特的香甜滋味，令人一杯接一杯。", notes: ["玉荷包", "綿滑", "果香"] },
  { id: "i16", vendor: "v3", name: "道恩韓國燒酒・奇異果", nameEn: "DAON Korean Soju - Kiwi", type: "燒酒", origin: "韓國", volume: "360ml", abv: "12%", price: 160, expoPrice: 120, image: "images/products/imp-daon-kiwi.jpg",
    desc: "添加天然奇異果濃縮果汁，甜美酸香，一喝上癮。", notes: ["奇異果", "綿滑", "清甜"] },
  { id: "i17", vendor: "v3", name: "道恩韓國燒酒・優格", nameEn: "DAON Korean Soju - Yogurt", type: "燒酒", origin: "韓國", volume: "360ml", abv: "12%", price: 160, expoPrice: 120, image: "images/products/imp-daon-yogurt.jpg",
    desc: "混合優格元素，迷人的乳酸滋味，最受歡迎的優格燒酒。", notes: ["養樂多", "清新", "綿滑"] },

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
