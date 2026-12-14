/* 假期不空城 — site script (all pages) */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page;

/* =========================================================
   i18n — Chinese text lives in the HTML; English here.
   ========================================================= */
let LANG = "zh";
try { const nl = (navigator.language || "").toLowerCase(); LANG = localStorage.getItem("lang") || (nl.startsWith("zh") ? "zh" : nl.startsWith("ja") ? "ja" : "en"); } catch {}
if (!["zh", "en", "ja"].includes(LANG)) LANG = "zh";

const EN = {
  "hero.t1": "No Empty", "hero.t2": "Town", "hero.sub": "NCCU Food Street Holiday Revival Plan",
  "hero.lead": "Shorter semesters mean longer holidays, and the streets around NCCU go quiet. We bring people back two ways: zoo visitors spin a coupon, and students staying on campus find someone to eat with.",
  "hero.cta1": "🎡 Spin a Coupon", "hero.cta2": "🔔 Find Meal Buddies",
  "hero.s1": "min by bus, Zoo to NCCU", "hero.s2": "local shops around NCCU", "hero.s3": "group-size deal modes",
  "road.zoo": "🦁 Taipei Zoo", "road.nccu": "NCCU Eats 🍜",
  "wheel.h": "Spin a Coupon", "wheel.note": "Came from the zoo QR code? Tell us how many of you there are.",
  "mode.solo.btn": "🧍 Solo", "mode.duo.btn": "👫 Pair", "mode.group.btn": "👨‍👩‍👧‍👦 Group",
  "wheel.spin": "SPIN for a deal", "wheel.terms": "Deals are worth about 10%, up to 15%, mostly as bigger portions or free extras. Each shop issues a limited number per day, and you redeem by showing the QR code. Final offers are subject to each shop's in-store terms.",
  "coupon.redeem": "Show to redeem", "coupon.map": "🚌 Getting there", "coupon.again": "Spin again", "coupon.stamp": "REDEEMED",
  "coupon.transit": "<b>Taipei Zoo to NCCU</b>: leave MRT Taipei Zoo station by Exit 1, cross the street, and take bus 236區, 237, 282 or 棕3 (Brown 3) from the shelter on the right. About 10 minutes to the NCCU (政大) stop, right by the food street. About 30 minutes round trip.", "coupon.parking": "<b>Driving?</b> Parking on the NCCU campus (Dah Hsian Library lot) is free for the first hour. Street parking is scarce, so the bus is easier.",
  "next.bell.k": "Holiday buddies", "next.bell": "Meal Bell", "next.shops.k": "Around NCCU", "next.shops": "Shops", "next.about.k": "Who we are", "next.about": "About Us",
  "why.k": "Why we do this", "why.h": "Why we're doing this",
  "why.lead": "Semesters went from 18 weeks to 16. Holidays start earlier and last longer. For students that's freedom; for the shops on Zhinan Road it's weeks of empty tables.",
  "why.c1h": "A new calendar", "why.c1p": "Universities moved to 16-week semesters, so students leave earlier and breaks keep getting longer.",
  "why.c2h": "One kind of customer", "why.c2p": "Business around NCCU depends heavily on students. When the long breaks start, the crowds disappear and the whole street goes quiet.",
  "why.c3h": "Shops are struggling", "why.c3p": "The shops we interviewed lose about 36% of their revenue on average over the holidays, worst at dinner, and some risk closing.",
  "why.q": "“We didn't want to just wait for the semester.”", "why.qs": "Instead of waiting for crowds to return, we bring them in.",
  "why.t1tag": "Bring people in", "why.t1h": "Taipei Zoo × NCCU<br>Spin-a-Coupon", "why.t1p": "The zoo is ten minutes away by bus, but food options inside are limited. Visitors spin a deal sized to their group and come to NCCU for a proper meal.", "why.t1btn": "Try the wheel",
  "why.t2tag": "Keep people here", "why.t2h": "Meal Bell<br>Holiday Buddies", "why.t2p": "Students and international students who stay on campus often skip going out because they have no one to eat with. We match you by time, budget, taste and group size, so two or more of you can share family-style dishes.", "why.t2btn": "Find a buddy",
  "why.goal": "Smoother holiday crowds, good for everyone", "why.g1h": "Shops", "why.g1p": "Steady customers during the holidays, and new faces beyond students.", "why.g2h": "Diners", "why.g2p": "Visitors eat well for less; students don't have to eat alone.", "why.g3h": "Community", "why.g3p": "Connecting tourism and campus life keeps the neighborhood lively all year.",
  "bell.k": "Holiday Meal Buddies", "bell.h": "Meal Bell", "bell.lead": "Staying on campus, studying abroad, or craving dishes that are hard to order alone? Ring the bell and we'll fill the table.",
  "bell.nick": "Nickname", "bell.nickph": "What should we call you?", "bell.contact": "Contact", "bell.contactph": "LINE ID or email",
  "bell.date": "Date", "bell.who": "I am", "bell.who1": "NCCU student", "bell.who2": "International student", "bell.who3": "Local resident", "bell.who4": "Other",
  "bell.time": "Time", "bell.t1": "Lunch 12:00", "bell.t2": "Tea 15:00", "bell.t3": "Dinner 18:30", "bell.budget": "Budget / person",
  "bell.pref": "Food preference", "bell.p0": "Anything", "bell.p1": "Chinese", "bell.p2": "Western", "bell.p3": "International", "bell.p4": "Vegetarian",
  "bell.ppl": "Group size", "bell.consent": "I agree that No Empty Town may collect the information above under Taiwan's Personal Data Protection Act, only for matching and notifying me, and delete it after the event.",
  "bell.submit": "Ring the bell", "bell.empty": "Fill in your preferences and ring the bell.<br>We'll match you by time, budget and taste.",
  "bell.rulesh": "Safety first", "bell.r1h": "Meet in public", "bell.r1p": "First meetups always happen at partner shops or other public venues.", "bell.r2h": "Flexible cancellation", "bell.r2p": "Cancel free up to 3 hours before. We remind everyone the day before and fill no-shows from a waitlist; if a group doesn't fill, we let you know.", "bell.r3h": "Your data, kept minimal", "bell.r3p": "We only ask for what matching needs and delete it after the event. Questions or reports? Reach us via the About page.",
  "shops.k": "Partner Shops", "shops.h": "Shops around NCCU", "shops.lead": "From Zhinan Rd to Wanshou Rd and Xinguang Rd: flavors students have loved for years. Tap a shop to see deals for every group size.", "shops.note": "Final offers are subject to each shop's in-store terms.",
  "f.all": "All", "f.cn": "Chinese", "f.west": "Western", "f.brunch": "Brunch / Sweets", "f.intl": "International",
  "why.vh": "We asked first", "why.vlead": "Before building anything, we interviewed 5 visitors at Taipei Zoo and talked with 5 shops around NCCU.",
  "why.v1tag": "Zoo visitors", "why.v1h": "Deals get people interested. Getting there is the hurdle.",
  "why.v1a": "would come to NCCU for a meal (3 of 5), all because of the deal, and they prefer straight discounts.", "why.v1bn": "3.4/5", "why.v1b": "average willingness to make the trip.",
  "why.v1c": "mentioned transport, time or parking. The round trip has to be worth the deal.",
  "why.v2tag": "Local shops", "why.v2h": "The holiday slump is real, and they're ready to try",
  "why.v2an": "~36%", "why.v2a": "average holiday revenue drop, worst at dinner. 4 shops said yes to partnering.",
  "why.v2bn": "~10%", "why.v2b": "deal size shops can accept, up to 15%. Shops prefer bigger portions, while visitors prefer discounts.",
  "why.v2cn": "8 tables", "why.v2c": "is all the group seating 5 shops have between them, so matches have to fit.",
  "why.vnote": "Small samples. Figures are stated intentions and estimates, used only to refine our plan.",
  "why.fh": "What we changed after listening",
  "why.f1k": "Visitors want to know how to get there", "why.f1": "Coupons now show the bus route and round-trip time",
  "why.f2k": "Visitors asked about parking", "why.f2": "A Getting Here page with bus routes, parking and Google Maps",
  "why.f3k": "A deal has to be worth the trip", "why.f3": "Deals sit around 10%, up to 15%, and we're testing discounts against bigger portions",
  "why.f4k": "Saying yes isn't the same as showing up", "why.f4": "We start with a small pilot and verify every visit by QR code",
  "team.h": "A seven-person project team", "team.lead": "A flat structure: one project lead coordinates four groups directly. We meet weekly and track redemption, visit and group-fill rates.",
  "team.lead1": "Project lead", "team.lead1s": "Planning and coordination",
  "team.g1": "Tech ×2", "team.g1s": "Wheel, matching and redemption system", "team.g2": "Shop partnerships ×1", "team.g2s": "Working with shops on deals",
  "team.g3": "Zoo outreach ×1", "team.g3s": "Promotion at the zoo and in Muzha", "team.g4": "Community ×2", "team.g4s": "Social media and support",
  "join.tag": "For shops", "join.h": "Become a partner shop", "join.p": "Bring in customers over the holidays. You choose the deal and the minimum spend, and can limit it to weekday off-peak hours so regulars aren't affected. Redemption is a single QR scan that skips the till, and coupons are capped by how many extra guests you can serve each day.",
  "join.btn": "Talk to us about partnering", "join.s1n": "~$204", "join.s1": "average spend per guest", "join.s2n": "~$94", "join.s2": "extra income per visiting guest", "join.s3": "platform fee, the rest stays with the shop",
  "join.note": "Projected figures. Real results will come from a small pilot.",
  "why.eh": "A conservative estimate: how many people?", "why.elead": "Based on Taipei Zoo's visitor numbers in normal years, assuming only 1% of visitors scan for a coupon, 15% of them actually come, and groups average 2.5 people:",
  "why.e1k": "Winter break", "why.e1": "~2,220 people", "why.e2k": "Summer break", "why.e2": "~1,901 people",
  "why.e3k": "Per year", "why.e3": "~4,121 guests", "why.e3s": "At about NT$204 per person, roughly NT$750,000 in sales for the area",
  "why.enote": "Average spend is estimated from the menus of 11 different restaurants around NCCU, about NT$85–330 per person. These are projections, to be corrected with pilot data.",
  "why.mh": "How we'll know it works", "why.mlead": "No guessing. The pilot sets a baseline from redemption records, then we review weekly with green, yellow and red lights:",
  "why.m1h": "Redemption rate", "why.m1p": "Of the people who got a coupon, how many came to eat.",
  "why.m2h": "Visit conversion", "why.m2p": "Of the people who spun the wheel, how many walked into a shop.",
  "why.m3h": "Group fill and turnout", "why.m3p": "Of the Meal Bell tables, how many filled up and showed up.",
  "why.m4h": "Capacity use", "why.m4p": "How much of each shop's spare capacity gets used. If it's too full, we bring in more shops.",
  "why.m5h": "Shop retention", "why.m5p": "Whether shops want to keep going next season.",
  "why.m6h": "Satisfaction and return visits", "why.m6p": "Whether diners come back within 30 days.",
  "why.lg": "Green", "why.lgp": "On target: keep going and note what worked", "why.ly": "Yellow", "why.lyp": "Improvement plan by next week", "why.lr": "Red", "why.lrp": "Correct course: scale down, pivot or scale up",
  "join.s4n": "~NT$387k", "join.s4": "extra profit per year across partner shops",
  "an.k": "Data Analysis", "an.h": "Data Analysis", "an.lead": "A few charts on the holiday slump around NCCU.",
  "an.s1": "How big is the problem", "an.c1": "Holiday revenue drop", "an.c1s": "5 shops around NCCU", "an.c1n": "The dashed line marks the ~36% average. Evenings drop the most.",
  "an.h1": "average holiday revenue drop", "an.h2": "shops clearly willing to partner",
  "an.s2": "What visitors think", "an.c2": "Would visitors come?", "an.c2s": "1 = no way, 5 = definitely", "an.c2n": "Deals get people interested; getting there is the hurdle.",
  "an.c3": "A gap in what each side wants", "an.g1": "willing visitors prefer a straight discount", "an.g2": "shops prefer bigger portions or free extras", "an.g3": "Extras usually cost a shop less than a price cut, but may attract fewer people. The pilot will compare real redemption rates for both before choosing.",
  "an.s3": "From the zoo to the table (winter break)", "an.s3n": "Conservative assumptions; people drop off at every step.",
  "an.f1": "zoo visits in winter break", "an.f2": "scan for a coupon", "an.f3": "groups actually visit", "an.f4": "guests",
  "an.fn": "Summer break, with 507,000 visits, gives about 1,901 more, so about 4,121 guests a year. Visit numbers are Taipei Zoo's averages for normal years, excluding the pandemic.",
  "an.s4": "Where a guest's NT$204 goes", "an.c4s": "Average spend estimated from the menus of 11 different restaurants around NCCU", "an.c4n": "The shop collects NT$183.6 after the 10% deal; ingredients are about 35%; the platform takes only 10% of what the shop collects. Each guest earns the shop about NT$94.",
  "an.s5": "Over a year", "an.k1": "extra sales for the area", "an.k1v": "~NT$757k", "an.k2": "extra profit for partner shops", "an.k2v": "~NT$387k", "an.k3": "platform net profit", "an.k3v": "~NT$74k",
  "an.k4": "platform cost", "an.k4v": "~NT$2,000", "an.k4s": "just QR posters and table stands", "an.k5": "break-even", "an.k5v": "~109 guests", "an.k5s": "2,000 ÷ NT$18.4 fee per guest", "an.k6": "website and system", "an.k6v": "NT$0", "an.k6s": "free cloud tier, volunteer team",
  "an.kn": "The bar to start is low. The real risk is foot traffic, which is why we start with a small pilot.",
  "an.s6": "Try your own numbers", "an.s6n": "Different assumptions, different results. Drag the sliders:", "an.sl1": "Coupon scan rate", "an.sl2": "Visit rate", "an.sl3": "People per group",
  "an.o1": "guests per year", "an.o2": "area sales", "an.o3": "extra shop profit", "an.o4": "platform net profit",
  "an.s7": "How much can shops handle?", "an.t0": "Shop", "an.t1": "Extra per day", "an.t2": "Group tables", "an.t3": "Preferred mode",
  "an.r1": "Brown Sugar Grass Jelly Ice", "an.r1a": "10 groups", "an.r1c": "Pair", "an.r2": "Little Apartment Café", "an.r2a": "10 groups", "an.r2c": "Solo, pair",
  "an.r3": "NCCU Tea Pavilion", "an.r3a": "30 cups (takeaway)", "an.r3c": "Pair, group", "an.r4": "Xiaoshangpin Hot Pot", "an.r4a": "5 tables a night", "an.r4c": "Group",
  "an.r5": "Mr. Light Meals", "an.r5a": "8 groups", "an.r5c": "Solo", "an.r6": "Total", "an.r6a": "~33 groups + 30 cups",
  "an.capn": "So the system caps coupons per shop by capacity. With only 8 group tables, Meal Bell matching is limited by seating.",
  "an.s8": "SWOT", "an.sw1": "Strengths", "an.sw1p": "We know campus needs, can build digital tools, and run at very low cost.",
  "an.sw2": "Weaknesses", "an.sw2p": "The platform isn't known yet, and shops have limited resources and seating.",
  "an.sw3": "Opportunities", "an.sw3p": "The zoo brings steady crowds with limited food inside; most shops don't prepare before the holidays.",
  "an.sw4": "Threats", "an.sw4p": "Travel time, competition from areas near other MRT stations, and deals squeezing shop margins.",
  "an.src": "Interview figures and projections; real results will come from the pilot.",
  "about.k": "About Us", "about.h": "About Us", "about.lead": "We're a small team from <b>National Chengchi University</b>.",
  "about.p1": "We're students who have eaten more meals on Zhinan Road than we can count. When the 16-week calendar arrived, we watched familiar shops go quiet one by one over the long breaks, and decided to do something about it.",
  "about.p2": "The idea is simple: get zoo visitors to ride ten more minutes for a meal at NCCU, and make sure students staying on campus don't eat alone. When the street comes alive again, so does our everyday life.",
  "about.tag1": "Cross-area partnerships", "about.tag2": "Digital matching", "about.tag3": "Group-size deals", "about.tag4": "Good for everyone", "about.why": "Why we're doing this",
  "contact.tag": "Contact", "contact.h": "Partnerships, press, or any ideas", "contact.person": "Contact person", "contact.name": "Hsiao Chih-Hung (蕭志紘)", "contact.phone": "Phone", "contact.loc": "Based at", "contact.locv": "NCCU, Wenshan District, Taipei", "contact.call": "📞 Call now", "contact.copy": "Copy number",
  "admin.h": "Meal Bell Dashboard", "admin.key": "Admin key", "admin.enter": "Enter", "admin.refresh": "Refresh", "admin.csv": "Export CSV", "admin.logout": "Log out",
  "admin.byTime": "By time slot", "admin.byPref": "Food preference", "admin.byPpl": "Group size", "admin.byWho": "Who signed up", "admin.list": "Sign-ups", "admin.c.time": "Submitted", "admin.coupons": "Coupons by shop",
  "an.k0": "guests",
  "an.k0v": "~4,121",
  "coupon.more": "Full directions and map",
  "ac.k": "Getting Here",
  "ac.h": "Getting here",
  "ac.lead": "From Taipei Zoo to the NCCU food street: about 10 minutes by bus.",
  "ac.b1": "🚌 Bus from the zoo",
  "ac.b2": "🚗 Driving directions",
  "ac.b3": "🅿️ Parking nearby",
  "ac.t1": "Bus",
  "ac.h1": "From MRT Taipei Zoo to the NCCU stop",
  "ac.s1": "Take the MRT Wenhu (Brown) Line to Taipei Zoo station",
  "ac.s2": "Leave by Exit 1, cross the street, and go to the bus shelter on the right",
  "ac.s3": "Take any of these routes and get off at the NCCU (政大) stop",
  "ac.r1": "South Ring Line (南環幹線)",
  "ac.n1": "The NCCU stop is at the main gate. The food street is right across, along Zhinan Rd Sec. 2 and Wanshou Rd.",
  "ac.t2": "Driving",
  "ac.h2": "Parking",
  "ac.p1": "NCCU campus parking (Dah Hsian Library lot)",
  "ac.p2": "Free for the first hour",
  "ac.p3": "After 1 hour, rates as posted on site",
  "ac.p4": "About 40 car spaces, height limit 2.35 m",
  "ac.n2": "Parking around the food street is scarce, especially on weekends, so the bus is easier. Rates as posted on site.",
  "ac.src": "Compiled from NCCU's transport guide and parking rules. Routes and rates can change; check Google Maps or the Taipei bus app before you go.",
  "f.veg": "Vegetarian",
};
const JA = {
  "hero.t1": "假期", "hero.t2": "不空城", "hero.sub": "政大商圏・長期休暇の集客活性化プロジェクト",
  "hero.lead": "学期が短くなり、長期休暇が長くなった。学生がいなくなると、政大の商店街は一気に静かになります。私たちは二つの方法で人を呼び戻します。動物園の来園者にはルーレットでクーポンを、キャンパスに残る学生には一緒に食べる仲間を。",
  "hero.cta1": "🎡 クーポンを回す", "hero.cta2": "🔔 ごはん仲間を探す",
  "hero.s1": "分：動物園から政大までバスで", "hero.s2": "政大周辺の店舗", "hero.s3": "人数別の特典モード",
  "road.zoo": "🦁 台北市立動物園", "road.nccu": "政大グルメ 🍜",
  "wheel.h": "クーポンルーレット", "wheel.note": "動物園のQRコードから来た方は、まず人数を教えてください。",
  "mode.solo.btn": "🧍 おひとり", "mode.duo.btn": "👫 ふたり", "mode.group.btn": "👨‍👩‍👧‍👦 グループ",
  "wheel.spin": "SPIN・特典を引く", "wheel.terms": "特典は約1割、最大1.5割。主に増量やサービス品です。各店1日の発行数に上限があり、QRコードを見せるだけで利用できます。最終的な内容は各店の店頭表示に準じます。",
  "coupon.redeem": "提示して使う", "coupon.map": "🚌 アクセス", "coupon.again": "もう一度回す", "coupon.stamp": "使用済み",
  "coupon.transit": "<b>動物園から政大へ</b>：MRT動物園駅1番出口を出て道路を渡り、右手のバス停から236區・237・282・棕3などに乗車。約10分で「政大」バス停、降りてすぐ商店街です。往復約30分。", "coupon.parking": "<b>車でお越しの方へ</b>：政大学内の駐車場（達賢図書館）は1時間以内無料です。周辺は駐車スペースが少ないのでバスがおすすめです。",
  "next.bell.k": "休暇のごはん仲間", "next.bell": "ときめきベル", "next.shops.k": "政大商店街", "next.shops": "提携店舗", "next.about.k": "私たちについて", "next.about": "チーム紹介",
  "why.k": "Why we do this", "why.h": "なぜこれをやるのか",
  "why.lead": "1学期が18週から16週になり、休暇は早く始まり長く続くようになりました。学生にとっては自由な時間でも、指南路のお店にとっては何週間も空席が続く期間です。",
  "why.c1h": "学期制度の変化", "why.c1p": "大学が1学期16週制になり、学生は早く帰省し、長期休暇は年々長くなっています。",
  "why.c2h": "客層が偏っている", "why.c2p": "政大周辺の商売は学生に大きく依存しています。長期休暇に入ると人通りが消え、街全体が静かになります。",
  "why.c3h": "お店は苦しんでいる", "why.c3p": "取材したお店では、休暇中の売上が平均約36%減少。特に夕食時が落ち込み、閉店のリスクを抱える店もあります。",
  "why.q": "「新学期をただ待つだけにはしたくない。」", "why.qs": "人が戻るのを待つより、自分たちで連れてくる。",
  "why.t1tag": "外から呼び込む", "why.t1h": "動物園 × 政大商店街<br>クーポンルーレット", "why.t1p": "動物園から政大まではバスで10分。でも園内の食事の選択肢は限られています。人数に合わせた特典を引いて、政大でしっかりごはんを。", "why.t1btn": "回してみる",
  "why.t2tag": "地元に残す", "why.t2h": "ときめきベル<br>休暇のごはん仲間", "why.t2p": "キャンパスに残る学生や留学生は、一緒に食べる人がいないと外食を諦めがちです。時間・予算・好み・人数でマッチングし、2人以上で大皿料理をシェアできます。", "why.t2btn": "仲間を探す",
  "why.goal": "休暇中の人の波をならし、三方よしに", "why.g1h": "お店", "why.g1p": "休暇中も安定した客足と、学生以外の新しいお客さん。", "why.g2h": "お客さん", "why.g2p": "来園者はお得に食事でき、学生はひとりで食べなくて済む。", "why.g3h": "地域", "why.g3p": "観光とキャンパスの暮らしをつなぎ、一年中にぎわう街に。",
  "bell.k": "Holiday Meal Buddies", "bell.h": "ときめきベル", "bell.lead": "キャンパスに残る人、留学生、ひとりでは頼めない大皿料理が食べたい人。条件を入れてベルを鳴らせば、テーブルを一緒に囲む仲間を探します。",
  "bell.nick": "ニックネーム", "bell.nickph": "呼び名を教えてください", "bell.contact": "連絡先", "bell.contactph": "LINE ID またはメール",
  "bell.date": "日付", "bell.who": "あなたは", "bell.who1": "政大の学生", "bell.who2": "留学生・交換留学生", "bell.who3": "近隣の住民", "bell.who4": "その他",
  "bell.time": "時間帯", "bell.t1": "ランチ 12:00", "bell.t2": "ティー 15:00", "bell.t3": "ディナー 18:30", "bell.budget": "予算／1人",
  "bell.pref": "食の好み", "bell.p0": "なんでも", "bell.p1": "中華", "bell.p2": "洋食", "bell.p3": "エスニック", "bell.p4": "ベジタリアン",
  "bell.ppl": "希望人数", "bell.consent": "台湾の個人情報保護法に基づき、假期不空城が上記の情報をマッチングと連絡のためだけに収集し、イベント終了後に削除することに同意します。",
  "bell.submit": "ベルを鳴らす", "bell.empty": "条件を入れてベルを鳴らしてください。<br>時間・予算・好みでごはん仲間をマッチングします。",
  "bell.rulesh": "安心のルール", "bell.r1h": "初対面は公共の場で", "bell.r1p": "初めて会うときは、必ず提携店などの公共の場所で。", "bell.r2h": "柔軟なキャンセル", "bell.r2p": "食事の3時間前まで無料でキャンセル可能。前日にリマインドし、当日も確認。欠席者が出たらキャンセル待ちから補充し、成立しない場合はお知らせします。", "bell.r3h": "個人情報は最小限に", "bell.r3p": "マッチングに必要な情報だけをいただき、イベント終了後に削除します。質問や通報はチーム紹介ページからご連絡ください。",
  "shops.k": "Partner Shops", "shops.h": "政大周辺のお店", "shops.lead": "指南路から萬壽路、新光路まで。学生に長年愛されてきた味です。お店をタップすると人数別の特典が見られます。", "shops.note": "特典内容は各店の店頭表示に準じます。",
  "f.all": "すべて", "f.cn": "中華", "f.west": "洋食", "f.brunch": "ブランチ／スイーツ", "f.intl": "エスニック",
  "why.vh": "まず、聞いてみました", "why.vlead": "作る前に、動物園で来園者5人に、政大商店街のお店5軒に話を聞きました。",
  "why.v1tag": "動物園の来園者", "why.v1h": "特典は動機、アクセスはハードル",
  "why.v1a": "が政大で食事したいと回答（5人中3人）。理由はすべて特典で、値引きを好みます。", "why.v1bn": "3.4点", "why.v1b": "行きたい度の平均（5点満点）。",
  "why.v1c": "全員が交通・時間・駐車のいずれかに触れました。往復の時間に見合う特典が必要です。",
  "why.v2tag": "商店街のお店", "why.v2h": "空洞化は事実。そして一緒に試す意欲がある",
  "why.v2an": "約36%", "why.v2a": "休暇中の売上の平均減少幅。夕食時が最も落ち込み、4軒が協力したいと明言。",
  "why.v2bn": "約10%", "why.v2b": "お店が受け入れられる特典の幅（最大15%）。お店は増量を、来園者は値引きを好むというズレがあります。",
  "why.v2cn": "8卓", "why.v2c": "5軒の大人数テーブルを合わせても8卓だけ。マッチングはぴったり合わせる必要があります。",
  "why.vnote": "サンプルは少数です。数字は口頭での意向と推定で、計画の修正にのみ使っています。",
  "why.fh": "話を聞いて、変えた4つのこと",
  "why.f1k": "来園者は「どう行くか」を知りたい", "why.f1": "クーポンにバスのルートと往復時間を表示",
  "why.f2k": "来園者が駐車について質問", "why.f2": "アクセスページにバス路線・駐車場・Googleマップを掲載",
  "why.f3k": "特典は移動時間に見合うべき", "why.f3": "特典は約1割、最大1.5割。値引きと増量のどちらが響くかを比較",
  "why.f4k": "「行きたい」は「行った」ではない", "why.f4": "まず小規模で試し、QRコードで来店を検証",
  "team.h": "7人のプロジェクトチーム", "team.lead": "フラットな体制で、リーダーが4つの班を直接まとめます。毎週ミーティングを行い、利用率・来店率・成立率を確認します。",
  "team.lead1": "プロジェクトリーダー", "team.lead1s": "全体の統括と調整",
  "team.g1": "技術開発班 ×2", "team.g1s": "ルーレット・マッチング・利用システム", "team.g2": "店舗連携班 ×1", "team.g2s": "お店との特典交渉",
  "team.g3": "動物園広報班 ×1", "team.g3s": "動物園と木柵エリアでの宣伝", "team.g4": "コミュニティ運営班 ×2", "team.g4s": "SNS運営とサポート",
  "join.tag": "お店の方へ", "join.h": "提携店になる", "join.p": "休暇中もお客さんが来るように。特典も最低利用額もお店が決められ、平日の空いている時間だけに限定して常連さんに影響しないようにもできます。利用はQRコードを読むだけでレジを通さず、発行数は1日に追加で受け入れられる組数で自動的に制限されます。",
  "join.btn": "提携について相談する", "join.s1n": "約 NT$204", "join.s1": "平均客単価", "join.s2n": "約 NT$94", "join.s2": "来店1人あたりの追加利益", "join.s3": "プラットフォーム手数料、残りはすべてお店へ",
  "join.note": "試算の数字です。実際の効果は小規模な試行で確認します。",
  "why.eh": "控えめに見積もると、何人来る？", "why.elead": "台北市立動物園の通常年の入園者数をもとに、クーポンを受け取るのは1%だけ、そのうち実際に来店するのは15%、1組平均2.5人と仮定すると：",
  "why.e1k": "冬休み", "why.e1": "約2,220人", "why.e2k": "夏休み", "why.e2": "約1,901人",
  "why.e3k": "年間", "why.e3": "約4,121人のお客さん", "why.e3s": "客単価約NT$204で、商店街に約75万元の売上",
  "why.enote": "客単価は政大周辺のタイプの異なる11店のメニューから推定（1人約NT$85〜330）。あくまで試算で、試行データで修正します。",
  "why.mh": "本当に効果があるか、どう確かめるか", "why.mlead": "感覚には頼りません。試行期間に利用記録から基準を作り、その後は毎週、信号の色で確認します：",
  "why.m1h": "利用率", "why.m1p": "クーポンを受け取った人のうち、実際に食べに来た人の割合。",
  "why.m2h": "来店転換率", "why.m2p": "ルーレットを回した人のうち、お店まで来た人の割合。",
  "why.m3h": "成立率と出席率", "why.m3p": "ときめきベルのテーブルが、どれだけ揃い、全員来たか。",
  "why.m4h": "キャパシティ使用率", "why.m4p": "各店の追加受け入れ枠がどれだけ使われたか。いっぱいなら新しいお店を招いて分散します。",
  "why.m5h": "継続参加率", "why.m5p": "お店が次のシーズンも続けたいかどうか。",
  "why.m6h": "満足度とリピート", "why.m6p": "食べた人が30日以内にまた来るかどうか。",
  "why.lg": "青信号", "why.lgp": "目標達成：継続し、うまくいった方法を記録", "why.ly": "黄信号", "why.lyp": "翌週までに改善案", "why.lr": "赤信号", "why.lrp": "修正開始：縮小・転換・拡大",
  "join.s4n": "約38.7万元", "join.s4": "提携店全体で1年間に増える利益",
  "an.k": "Data Analysis", "an.h": "データ分析", "an.lead": "数枚のグラフで、休暇中の商店街を。",
  "an.s1": "問題の大きさ", "an.c1": "休暇中の売上減少", "an.c1s": "政大周辺の5店", "an.c1n": "点線は平均の約36%。夕方の落ち込みが最も大きい。",
  "an.h1": "休暇中の売上の平均減少", "an.h2": "協力を明言したお店",
  "an.s2": "来園者の本音", "an.c2": "来園者は来てくれる？", "an.c2s": "1は行かない、5はぜひ行く", "an.c2n": "特典は動機、アクセスはハードル。",
  "an.c3": "特典の好みのズレ", "an.g1": "行きたい来園者は「値引き」派", "an.g2": "お店は「増量・サービス品」派", "an.g3": "サービス品は値引きよりお店の負担が小さいことが多い一方、集客力は弱いかもしれません。試行で両方の利用率を比べてから決めます。",
  "an.s3": "動物園から食卓まで（冬休み）", "an.s3n": "控えめな仮定。各段階で人は減っていきます。",
  "an.f1": "冬休みの入園者数", "an.f2": "クーポンを受け取る", "an.f3": "組が実際に来店", "an.f4": "人のお客さん",
  "an.fn": "夏休み（入園者507,000人）も同様に計算すると約1,901人、年間で約4,121人。入園者数は台北市立動物園の通常年の平均で、コロナ禍の年は除外。",
  "an.s4": "お客さん1人のNT$204の行き先", "an.c4s": "客単価は政大周辺のタイプの異なる11店のメニューから推定", "an.c4n": "お店の実収入はNT$183.6（1割の特典を差し引き後）。食材は約35%、プラットフォームは実収入の10%だけ。1人あたりお店の利益は約NT$94増えます。",
  "an.s5": "1年で見ると", "an.k1": "商店街の売上増", "an.k1v": "約75.7万元", "an.k2": "提携店の利益増", "an.k2v": "約38.7万元", "an.k3": "プラットフォームの純利益", "an.k3v": "約7.4万元",
  "an.k4": "プラットフォームのコスト", "an.k4v": "約2,000元", "an.k4s": "QRポスターと卓上スタンドのみ", "an.k5": "損益分岐点", "an.k5v": "約109人", "an.k5s": "2,000 ÷ 1人あたり手数料NT$18.4", "an.k6": "サイトとシステム", "an.k6v": "0元", "an.k6s": "無料クラウド、チームは無償参加",
  "an.kn": "始めるハードルは低く、本当のリスクは客足。だからまず小規模で試します。",
  "an.s6": "自分で動かしてみる", "an.s6n": "仮定が変われば結果も変わります。スライダーを動かしてみてください：", "an.sl1": "クーポン受取率", "an.sl2": "来店率", "an.sl3": "1組の人数",
  "an.o1": "年間のお客さん", "an.o2": "商店街の売上", "an.o3": "お店の利益増", "an.o4": "プラットフォーム純利益",
  "an.s7": "お店はどれだけ受け入れられる？", "an.t0": "店舗", "an.t1": "1日の追加枠", "an.t2": "大人数卓", "an.t3": "好むモード",
  "an.r1": "黑糖仙草剉冰", "an.r1a": "10組", "an.r1c": "ふたり", "an.r2": "小公寓咖啡廳", "an.r2a": "10組", "an.r2c": "おひとり・ふたり",
  "an.r3": "政大茶亭", "an.r3a": "30杯（テイクアウト）", "an.r3c": "ふたり・グループ", "an.r4": "小尚品", "an.r4a": "毎晩5卓", "an.r4c": "グループ",
  "an.r5": "輕食先生", "an.r5a": "8組", "an.r5c": "おひとり", "an.r6": "合計", "an.r6a": "約33組＋30杯",
  "an.capn": "そのためシステムは各店の受け入れ枠に応じてクーポンを自動で制限します。大人数卓は8卓だけで、ときめきベルのマッチングのボトルネックです。",
  "an.s8": "SWOT", "an.sw1": "強み", "an.sw1p": "キャンパスのニーズを知っていて、デジタル開発ができ、コストが非常に低い。",
  "an.sw2": "弱み", "an.sw2p": "プラットフォームの知名度がまだなく、お店のリソースと席数も限られる。",
  "an.sw3": "機会", "an.sw3p": "動物園には安定した人出があり、園内の食事は限られる。多くのお店は休暇前の準備をしていない。",
  "an.sw4": "脅威", "an.sw4p": "移動時間、他のMRT駅周辺の商店街との競争、特典による利益の圧迫。",
  "an.src": "取材と試算の数字です。実際は試行結果で確認します。",
  "about.k": "About Us", "about.h": "チーム紹介", "about.lead": "私たちは<b>国立政治大学</b>の小さなチームです。",
  "about.p1": "指南路で数えきれないほどごはんを食べてきた学生たちです。16週制が始まってから、なじみのお店が長期休暇のたびに静かになっていくのを見て、何かしようと決めました。",
  "about.p2": "やりたいことはシンプルです。動物園の来園者にあと10分足を延ばして政大で食事してもらうこと、そしてキャンパスに残る学生がひとりで食べなくて済むこと。街がにぎわえば、私たちの日常も戻ってきます。",
  "about.tag1": "エリアを越えた連携", "about.tag2": "デジタルマッチング", "about.tag3": "人数別の特典", "about.tag4": "三方よし", "about.why": "なぜこれをやるのか",
  "contact.tag": "お問い合わせ", "contact.h": "店舗提携・取材・アイデアなど", "contact.person": "担当者", "contact.name": "蕭志紘", "contact.phone": "電話", "contact.loc": "拠点", "contact.locv": "国立政治大学・台北市文山区", "contact.call": "📞 電話をかける", "contact.copy": "番号をコピー",
  "admin.h": "ときめきベル管理画面", "admin.key": "管理キー", "admin.enter": "入る", "admin.refresh": "更新", "admin.csv": "CSVを書き出す", "admin.logout": "ログアウト",
  "admin.byTime": "時間帯別", "admin.byPref": "食の好み", "admin.byPpl": "希望人数", "admin.byWho": "申込者の属性", "admin.list": "申込一覧", "admin.c.time": "送信日時", "admin.coupons": "店舗別クーポン",
  "an.k0": "来店するお客さん",
  "an.k0v": "約4,121人",
  "coupon.more": "詳しいアクセスと地図",
  "ac.k": "Access",
  "ac.h": "アクセス",
  "ac.lead": "動物園から政大の商店街まで、バスで約10分。",
  "ac.b1": "🚌 動物園からバスで",
  "ac.b2": "🚗 車でのルート",
  "ac.b3": "🅿️ 近くの駐車場",
  "ac.t1": "バス",
  "ac.h1": "MRT動物園駅から政大バス停へ",
  "ac.s1": "MRT文湖線（ブラウンライン）で「動物園駅」へ",
  "ac.s2": "1番出口を出て道路を渡り、右手のバス停へ",
  "ac.s3": "下記のいずれかの路線に乗り、「政大」で下車",
  "ac.r1": "南環幹線",
  "ac.n1": "政大バス停は正門前。商店街は向かいの指南路二段・萬壽路あたりで、降りてすぐです。",
  "ac.t2": "車",
  "ac.h2": "駐車場",
  "ac.p1": "政大学内の駐車場（達賢図書館駐車場）",
  "ac.p2": "1時間以内は無料",
  "ac.p3": "1時間を超えると現地の表示どおりに課金",
  "ac.p4": "普通車約40台、高さ制限2.35m",
  "ac.n2": "商店街周辺は駐車スペースが少なく、休日は特に見つけにくいのでバスがおすすめです。料金は現地の表示に準じます。",
  "ac.src": "国立政治大学の交通案内と駐車場規定をもとに作成。路線や料金は変わることがあります。お出かけ前にGoogleマップや「台北等公車」アプリでご確認ください。",
  "f.veg": "ベジタリアン",
};
const JS = {
  zh: {
    "minL": "最低消費", "price": "客單價約", "aud.family": "動物園家庭遊客", "aud.student": "留校學生日常用餐", "aud.bell": "心動鈴多人合菜", "f.veg": "素食",
    "nav.home": "轉盤優惠", "nav.why": "為什麼做這個", "nav.analysis": "數據分析", "nav.bell": "心動鈴", "nav.shops": "合作店家", "nav.access": "交通資訊", "nav.about": "關於我們", "nav.cta": "立即轉一轉", "nav.menu": "選單",
    "foot.tag": "讓政大商圈的假期也熱鬧。", "foot.links": "頁面", "foot.contact": "聯繫", "foot.copy": "© 2026 假期不空城・國立政治大學",
    "mode.solo": "一人模式", "mode.duo": "二人模式", "mode.group": "多人模式",
    "mode.solo.d": "獨自用餐：個人套餐優惠、主餐加購、飲品或配菜升級。", "mode.duo.d": "朋友、情侶、兩位家人：雙人套餐、分享小菜、雙人加購優惠。", "mode.group.d": "三人以上朋友或家庭：多人分享餐、滿額贈品、指定合菜組合。",
    "min.solo": "最低消費 $150", "min.duo": "最低消費 $300", "min.group": "最低消費 $500", "ppl.solo": "限 1 人", "ppl.duo": "限 2 人同行", "ppl.group": "3 人以上",
    "r.hours": "平日 11:00–17:00 適用", "r.nostack": "不可與其他優惠併用", "r.exp": "領取後 7 日內有效", "r.limit": "每日限量，出示 QR Code 核銷",
    "spinning": "轉動中…", "hours": "營業", "talked": "已訪談・有意願合作", "an.p1": "優惠讓利", "an.p2": "食材成本", "an.p3": "平台抽成", "an.p4": "店家利潤", "an.avg": "平均", "an.ppl": "人", "an.score": "分", "cur.spin": "轉！", "cur.view": "看優惠", "cur.go": "前往", "redeemed": "核銷成功！祝用餐愉快 🙌", "redeemDone": "✓ 已核銷",
    "deals": "各人數優惠", "goWheel": "去轉盤試手氣",
    "need.nick": "請填寫暱稱", "need.contact": "請填寫聯絡方式", "need.date": "請選擇用餐日期", "need.consent": "請勾選個資同意", "min2": "最少 2 人成團", "max8": "單團上限 8 人",
    "bell.ok": "叮！已收到你的心動鈴", "bell.okp": "我們正在幫你湊桌，成團後會透過 {c} 通知你時間與店家。", "bell.sum": "你的條件", "bell.sug": "符合口味的店家", "bell.more": "看所有店家", "bell.again": "再按一次", "bell.fail": "送出失敗，請稍後再試或直接聯繫我們。", "bell.sending": "叮鈴鈴…送出中",
    "copied": "已複製電話 0905-116-999",
    "a.total": "心動鈴報名", "a.people": "預計總人數", "a.avgBudget": "平均預算", "a.coupons": "優惠券領取", "a.redeem": "核銷率", "a.updated": "更新於", "a.bad": "金鑰錯誤", "a.err": "讀取失敗", "a.empty": "目前還沒有資料",
    "t.lunch": "午餐", "t.tea": "下午茶", "t.dinner": "晚餐", "p.any": "都可以", "p.chinese": "中式", "p.western": "西式", "p.intl": "異國", "p.veg": "素食",
    "w.student": "政大學生", "w.intl": "外籍／交換生", "w.local": "附近居民", "w.other": "其他", "persons": "人",
  },
  en: {
    "minL": "Min. spend", "price": "Avg. spend ~", "aud.family": "Zoo families", "aud.student": "Everyday student meals", "aud.bell": "Meal Bell groups", "f.veg": "Vegetarian",
    "nav.home": "Spin", "nav.why": "Why", "nav.analysis": "Analysis", "nav.bell": "Meal Bell", "nav.shops": "Shops", "nav.access": "Getting here", "nav.about": "About", "nav.cta": "Spin now", "nav.menu": "Menu",
    "foot.tag": "Keeping NCCU's food street lively, even on holidays.", "foot.links": "Pages", "foot.contact": "Contact", "foot.copy": "© 2026 No Empty Town · National Chengchi University",
    "mode.solo": "Solo", "mode.duo": "Pair", "mode.group": "Group",
    "mode.solo.d": "Dining alone: set-meal deals, add-ons, drink or side upgrades.", "mode.duo.d": "Friends, couples, two family members: combo meals, shared sides, add-on deals for two.", "mode.group.d": "Three or more: sharing platters, spend-and-get gifts, family-style combos.",
    "min.solo": "Min. spend $150", "min.duo": "Min. spend $300", "min.group": "Min. spend $500", "ppl.solo": "1 person", "ppl.duo": "2 people", "ppl.group": "3+ people",
    "r.hours": "Weekdays 11:00–17:00", "r.nostack": "Can't combine with other offers", "r.exp": "Valid 7 days", "r.limit": "Limited per day · redeem with QR code",
    "spinning": "Spinning…", "hours": "Open", "talked": "Interviewed · open to partnering", "an.p1": "Deal discount", "an.p2": "Ingredients", "an.p3": "Platform fee", "an.p4": "Shop profit", "an.avg": "Average", "an.ppl": "people", "an.score": "pts", "cur.spin": "Spin!", "cur.view": "Deals", "cur.go": "Go", "redeemed": "Redeemed! Enjoy your meal 🙌", "redeemDone": "✓ Redeemed",
    "deals": "Deals by group size", "goWheel": "Try the wheel",
    "need.nick": "Please enter a nickname", "need.contact": "Please enter your contact", "need.date": "Please pick a date", "need.consent": "Please agree to the data notice", "min2": "Groups need at least 2", "max8": "Max 8 per group",
    "bell.ok": "Ding! Your bell has been rung", "bell.okp": "We're putting your table together and will contact you via {c} with the time and place once the group is set.", "bell.sum": "Your request", "bell.sug": "Shops that fit your taste", "bell.more": "See all shops", "bell.again": "Ring again", "bell.fail": "Couldn't send. Please try again later or contact us directly.", "bell.sending": "Ringing…",
    "copied": "Copied 0905-116-999",
    "a.total": "Sign-ups", "a.people": "Total diners wanted", "a.avgBudget": "Avg. budget", "a.coupons": "Coupons issued", "a.redeem": "Redemption rate", "a.updated": "Updated", "a.bad": "Wrong key", "a.err": "Couldn't load data", "a.empty": "No data yet",
    "t.lunch": "Lunch", "t.tea": "Tea", "t.dinner": "Dinner", "p.any": "Anything", "p.chinese": "Chinese", "p.western": "Western", "p.intl": "International", "p.veg": "Vegetarian",
    "w.student": "NCCU student", "w.intl": "International", "w.local": "Local", "w.other": "Other", "persons": "ppl",
  },
  ja: {
    "minL": "最低利用額", "price": "客単価 約", "aud.family": "動物園のファミリー", "aud.student": "学生の日常ごはん", "aud.bell": "ときめきベルの大皿", "f.veg": "ベジタリアン",
    "nav.home": "ルーレット", "nav.why": "なぜやるのか", "nav.analysis": "データ分析", "nav.bell": "ときめきベル", "nav.shops": "提携店舗", "nav.access": "アクセス", "nav.about": "チーム紹介", "nav.cta": "今すぐ回す", "nav.menu": "メニュー",
    "foot.tag": "政大の商店街を、休暇中もにぎやかに。", "foot.links": "ページ", "foot.contact": "連絡先", "foot.copy": "© 2026 假期不空城・国立政治大学",
    "mode.solo": "おひとりモード", "mode.duo": "ふたりモード", "mode.group": "グループモード",
    "mode.solo.d": "ひとりごはん：セットの特典、メインの追加、ドリンクやサイドのアップグレード。", "mode.duo.d": "友達・カップル・家族2人：ペアセット、シェアする小皿、ふたり向けの追加特典。", "mode.group.d": "3人以上の友達や家族：シェア料理、一定額以上のプレゼント、指定の大皿セット。",
    "min.solo": "最低利用額 $150", "min.duo": "最低利用額 $300", "min.group": "最低利用額 $500", "ppl.solo": "1名", "ppl.duo": "2名でご来店", "ppl.group": "3名以上",
    "r.hours": "平日 11:00–17:00", "r.nostack": "他の特典との併用不可", "r.exp": "受け取りから7日間有効", "r.limit": "1日数量限定・QRコードを提示",
    "spinning": "回転中…", "hours": "営業", "talked": "取材済み・協力に前向き", "an.p1": "特典の値引き分", "an.p2": "食材コスト", "an.p3": "プラットフォーム手数料", "an.p4": "お店の利益", "an.avg": "平均", "an.ppl": "人", "an.score": "点", "cur.spin": "回す！", "cur.view": "特典", "cur.go": "行く", "redeemed": "利用しました！ごゆっくりどうぞ 🙌", "redeemDone": "✓ 使用済み",
    "deals": "人数別の特典", "goWheel": "ルーレットで運試し",
    "need.nick": "ニックネームを入力してください", "need.contact": "連絡先を入力してください", "need.date": "日付を選んでください", "need.consent": "個人情報の取り扱いに同意してください", "min2": "2人から成立します", "max8": "1グループ最大8人",
    "bell.ok": "チリン！ベルを受け付けました", "bell.okp": "いまテーブルを集めています。成立したら {c} に日時とお店をお知らせします。", "bell.sum": "あなたの条件", "bell.sug": "好みに合うお店", "bell.more": "すべてのお店を見る", "bell.again": "もう一度鳴らす", "bell.fail": "送信できませんでした。時間をおいて再度お試しいただくか、直接ご連絡ください。", "bell.sending": "チリンチリン…送信中",
    "copied": "0905-116-999 をコピーしました",
    "a.total": "ベルの申込", "a.people": "希望人数の合計", "a.avgBudget": "平均予算", "a.coupons": "クーポン発行", "a.redeem": "利用率", "a.updated": "更新", "a.bad": "キーが違います", "a.err": "読み込みに失敗しました", "a.empty": "まだデータがありません",
    "t.lunch": "ランチ", "t.tea": "ティー", "t.dinner": "ディナー", "p.any": "なんでも", "p.chinese": "中華", "p.western": "洋食", "p.intl": "エスニック", "p.veg": "ベジタリアン",
    "w.student": "政大の学生", "w.intl": "留学生", "w.local": "近隣の住民", "w.other": "その他", "persons": "人",
  },
};
const t = (k) => JS[LANG][k] ?? JS.zh[k] ?? k;

/* =========================================================
   Shops — real shops around NCCU
   ========================================================= */
const SHOPS = [
  { id: "shangxin", zh: "尚欣早午餐", en: "Shang Xin Brunch", cat: "早午餐", kind: ["早午餐", "Brunch"], aud: "family", price: 96, icon: "🥪", color: "#FFD6A5", addr: ["政大商圈", "Near NCCU"], hours: ["依店家公告", "See in-store"],
    deals: { solo: ["早午餐套餐 飲品升級大杯", "Free large drink with a brunch set"], duo: ["雙人套餐 加送薯餅", "Free hash brown with a set for two"], group: ["4 人以上 送兒童鬆餅一份", "Free kids' pancake for 4+"] } },
  { id: "hkbbq", zh: "港式燒臘", en: "Hong Kong BBQ", cat: "中式", kind: ["燒臘", "Cantonese roast"], aud: "student", price: 105, icon: "🍖", color: "#F4A261", addr: ["政大商圈", "Near NCCU"], hours: ["依店家公告", "See in-store"],
    deals: { solo: ["燒臘飯 加飯不加價", "Extra rice free with a roast rice plate"], duo: ["兩份便當 送例湯兩碗", "Two free soups with two meals"], group: ["3 人以上 叉燒加量", "Extra char siu for 3+"] } },
  { id: "burger", zh: "美式漢堡店", en: "American Burgers", cat: "西式", kind: ["漢堡", "Burgers"], aud: "family", price: 280, icon: "🍔", color: "#E76F51", addr: ["政大商圈", "Near NCCU"], hours: ["依店家公告", "See in-store"],
    deals: { solo: ["主餐加購薯條 半價", "Half-price fries with a main"], duo: ["點兩份堡 送分享薯條", "Free sharing fries with two burgers"], group: ["4 人以上送洋蔥圈拼盤", "Free onion ring platter for 4+"] } },
  { id: "lazypasta", zh: "Lazy Pasta", en: "Lazy Pasta", cat: "西式", kind: ["義大利麵", "Pasta"], aud: "family", price: 330, icon: "🍝", color: "#F6C453", addr: ["政大商圈", "Near NCCU"], hours: ["依店家公告", "See in-store"],
    deals: { solo: ["義大利麵 加點濃湯免費", "Free soup with a pasta"], duo: ["雙人分享 送提拉米蘇", "Free tiramisu for two"], group: ["4 人以上 送薯條拼盤", "Free fries platter for 4+"] } },
  { id: "curryudon", zh: "日式咖哩烏龍店", en: "Japanese Curry Udon", cat: "異國", kind: ["咖哩烏龍", "Curry udon"], aud: "family", price: 230, icon: "🍛", color: "#E9C46A", addr: ["政大商圈", "Near NCCU"], hours: ["依店家公告", "See in-store"],
    deals: { solo: ["咖哩烏龍 加麵不加價", "Extra udon at no charge"], duo: ["兩碗 送炸物小拼盤", "Free small fried plate with two bowls"], group: ["3 碗以上 每碗加送溫泉蛋", "Free onsen egg on every bowl for 3+"] } },
  { id: "mrlight", zh: "Mr Light 輕食先生", en: "Mr. Light Meals", cat: "西式", kind: ["健康餐盒", "Healthy boxes"], aud: "student", price: 180, icon: "🥗", color: "#95D5B2", addr: ["政大商圈", "Near NCCU"], hours: ["依店家公告", "See in-store"], talked: true,
    deals: { solo: ["單人套餐 9 折", "10% off a set meal"], duo: ["兩份套餐 9 折", "10% off two set meals"], group: ["3 份以上套餐 9 折", "10% off 3+ set meals"] } },
  { id: "shiding", zh: "食鼎鵝肉", en: "Shiding Goose", cat: "中式", kind: ["鵝肉", "Goose"], aud: "student", price: 130, icon: "🍗", color: "#D8C3A5", addr: ["政大商圈", "Near NCCU"], hours: ["依店家公告", "See in-store"],
    deals: { solo: ["鵝肉飯 加購燙青菜半價", "Half-price greens with goose rice"], duo: ["兩人 送滷味小菜", "Free braised side for two"], group: ["切盤滿 $500 鵝肉加量", "Extra goose on platters over $500"] } },
  { id: "xiaoshang", zh: "小尚品火鍋", en: "Xiaoshangpin Hot Pot", cat: "中式", kind: ["火鍋", "Hot pot"], aud: "bell", price: 320, icon: "🍲", color: "#F28482", addr: ["政大商圈", "Near NCCU"], hours: ["依店家公告", "See in-store"], talked: true,
    deals: { solo: ["晚餐時段 白飯／麵加量", "Extra rice or noodles at dinner"], duo: ["雙人鍋 加送蔬菜盤", "Free veggie plate with a pot for two"], group: ["4 人以上 送一盤肉", "Free plate of meat for 4+"] } },
  { id: "sichuan", zh: "四川飯館", en: "Sichuan Kitchen", cat: "中式", kind: ["川菜", "Sichuan"], aud: "bell", price: 250, icon: "🌶️", color: "#FF8C82", addr: ["政大商圈", "Near NCCU"], hours: ["依店家公告", "See in-store"],
    deals: { solo: ["單人套餐 白飯續碗免費", "Free rice refill with a set meal"], duo: ["雙人合菜 送涼拌小菜", "Free cold appetizer for two"], group: ["4 人以上 合菜 9 折", "10% off family-style dishes for 4+"] } },
  { id: "suhuanzhen", zh: "素還真", en: "Su Huan Zhen Vegetarian", cat: "素食", kind: ["素食", "Vegetarian"], aud: "student", price: 85, icon: "🥬", color: "#B5E48C", addr: ["政大商圈", "Near NCCU"], hours: ["依店家公告", "See in-store"],
    deals: { solo: ["素食便當 加送湯品", "Free soup with a veggie bento"], duo: ["兩份便當 送豆漿兩杯", "Two free soy milks with two bentos"], group: ["5 份以上 9 折", "10% off 5+ meals"] } },
  { id: "bangkok", zh: "小曼谷泰式", en: "Little Bangkok Thai", cat: "異國", kind: ["泰式", "Thai"], aud: "bell", price: 240, icon: "🍤", color: "#A8DADC", addr: ["政大商圈", "Near NCCU"], hours: ["依店家公告", "See in-store"],
    deals: { solo: ["打拋豬飯 送泰式奶茶", "Free Thai tea with basil pork rice"], duo: ["雙人套餐 送泰式奶茶一杯", "Free Thai tea with a set for two"], group: ["合菜 3 道以上送月亮蝦餅", "Free shrimp cake with 3+ dishes"] } },
];
const JA_TXT = {
  "早午餐套餐 飲品升級大杯": "ブランチセットのドリンクをLサイズに",
  "雙人套餐 加送薯餅": "ふたりセットにハッシュポテトをプレゼント",
  "4 人以上 送兒童鬆餅一份": "4人以上でキッズパンケーキをプレゼント",
  "燒臘飯 加飯不加價": "焼臘ご飯の大盛り無料",
  "兩份便當 送例湯兩碗": "お弁当2つでスープ2杯をプレゼント",
  "3 人以上 叉燒加量": "3人以上でチャーシュー増量",
  "義大利麵 加點濃湯免費": "パスタにスープ無料",
  "雙人分享 送提拉米蘇": "ふたりでティラミスをプレゼント",
  "4 人以上 送薯條拼盤": "4人以上でポテト盛り合わせをプレゼント",
  "咖哩烏龍 加麵不加價": "カレーうどんの麺大盛り無料",
  "兩碗 送炸物小拼盤": "2杯で揚げ物の小皿をプレゼント",
  "3 碗以上 每碗加送溫泉蛋": "3杯以上で全杯に温泉卵をプレゼント",
  "鵝肉飯 加購燙青菜半價": "鵝肉飯に青菜のおひたしを半額で",
  "兩人 送滷味小菜": "ふたりで煮込みの小皿をプレゼント",
  "切盤滿 $500 鵝肉加量": "$500以上の盛り合わせでガチョウ肉増量",
  "單人套餐 白飯續碗免費": "セットのご飯おかわり無料",
  "雙人合菜 送涼拌小菜": "ふたりの大皿料理に冷菜をプレゼント",
  "4 人以上 合菜 9 折": "4人以上で大皿料理10%オフ",
  "素食便當 加送湯品": "ベジ弁当にスープ付き",
  "兩份便當 送豆漿兩杯": "お弁当2つで豆乳2杯をプレゼント",
  "5 份以上 9 折": "5食以上で10%オフ",
  "早午餐": "ブランチ",
  "燒臘": "香港式ロースト",
  "漢堡": "バーガー",
  "義大利麵": "パスタ",
  "咖哩烏龍": "カレーうどん",
  "健康餐盒": "ヘルシーボックス",
  "鵝肉": "ガチョウ料理",
  "火鍋": "火鍋（鍋料理）",
  "川菜": "四川料理",
  "素食": "ベジタリアン",
  "泰式": "タイ料理",
  "政大商圈・指南路二段": "政大商店街・指南路二段", "政大校門口前": "政大正門前", "政大周邊・萬壽路": "政大周辺・萬壽路", "政大側門斜對面": "政大通用門の斜め向かい",
  "新光路一段 13 號": "新光路一段13号", "萬壽路 12 號": "萬壽路12号", "政大公車站旁": "政大バス停そば", "指南路二段 106 號": "指南路二段106号",
  "政大商圈": "政大商店街", "指南路二段": "指南路二段", "依店家公告": "店頭表示に準ずる", "政大商圈・外帶": "政大商店街・テイクアウト",
  "鹹鬆餅加點飲品 免費升級大杯": "おかずワッフル＋ドリンクでLサイズに無料アップ", "雙人鬆餅分享組 9 折": "ふたりのワッフルシェアセット10%オフ", "滿 $600 送招牌甜鬆餅": "$600以上で看板スイーツワッフルをプレゼント",
  "主餐加購薯條 半價": "メインと一緒にポテト半額", "點兩份堡 送分享薯條": "バーガー2つでシェアポテトをプレゼント", "4 人以上送洋蔥圈拼盤": "4人以上でオニオンリング盛り合わせをプレゼント",
  "早午餐飲品升級大杯": "ブランチのドリンクをLサイズに", "雙人早午餐套餐 85 折": "ふたりのブランチセット15%オフ", "分享盤 滿 $800 折 $100": "シェアプレート$800以上で$100引き",
  "炒飯／蓋飯 加蛋免費": "チャーハン／丼に卵を無料追加", "兩份主餐送燙青菜": "メイン2品で青菜のおひたしをプレゼント", "合菜點糖醋魚 折 $50": "大皿の甘酢魚が$50引き",
  "炒麵疙瘩 送例湯": "炒め麺疙瘩にスープ付き", "雙人小菜拼盤 9 折": "ふたりの小皿盛り合わせ10%オフ", "3 人以上 滿 $500 送小菜": "3人以上・$500以上で小皿をプレゼント",
  "排骨飯 加購滷蛋 $5": "排骨飯に煮卵を$5で追加", "雙人便當 折 $20": "お弁当2つで$20引き", "5 個以上便當 95 折": "お弁当5つ以上で5%オフ",
  "意麵 加大不加價": "意麺を大盛り無料", "兩碗麵送一盤滷味": "麺2杯で煮込みの小皿をプレゼント", "多人滷味拼盤 85 折": "グループの煮込み盛り合わせ15%オフ",
  "下午茶套餐 飲品免費升級": "アフタヌーンセットのドリンクを無料アップグレード", "雙人下午茶 9 折": "ふたりのアフタヌーンティー10%オフ", "分享餐 滿 $1200 送甜點": "シェア料理$1200以上でデザートをプレゼント",
  "打拋豬飯 送泰式奶茶": "ガパオライスにタイミルクティー付き", "雙人套餐 送泰式奶茶一杯": "ふたりセットでタイミルクティー1杯をプレゼント", "合菜 3 道以上送月亮蝦餅": "大皿3品以上でエビのすり身揚げをプレゼント",
  "石鍋拌飯 送小菜": "石焼ビビンバに小皿付き", "部隊鍋雙人份 9 折": "プデチゲふたり前10%オフ", "4 人以上部隊鍋加料免費": "4人以上でプデチゲの具材追加無料",
  "超值套餐 升級中薯": "バリューセットのポテトをMサイズに", "雙人分享盒 折 $30": "ふたりのシェアボックス$30引き", "分享餐 加贈雞塊": "シェアメニューにナゲットをプレゼント",
  "鍋貼 10 顆送豆漿": "焼き餃子10個で豆乳をプレゼント", "雙人水餃組 折 $20": "ふたりの水餃子セット$20引き", "滿 $500 送酸辣湯": "$500以上でサンラータンをプレゼント",
  "剉冰配料 加量不加價": "かき氷のトッピング増量無料", "兩碗剉冰 各加一份配料": "かき氷2杯にトッピングを1つずつ追加", "3 碗以上 每碗加料免費": "3杯以上で全杯トッピング追加無料",
  "平日離峰 飲品 9 折": "平日の空いている時間はドリンク10%オフ", "第二杯 8 折": "2杯目20%オフ", "4 人以上整單 85 折（平日離峰）": "4人以上でお会計15%オフ（平日の空いている時間）",
  "每杯折 $5": "1杯ごとに$5引き", "買 2 杯送加料": "2杯でトッピングをプレゼント", "買 4 杯送加料": "4杯でトッピングをプレゼント",
  "晚餐時段 白飯／麵加量": "夕食時はごはん／麺の大盛り無料", "雙人鍋 加送蔬菜盤": "ふたり鍋に野菜盛りをプレゼント", "4 人以上 送一盤肉": "4人以上でお肉1皿をプレゼント",
  "單人套餐 9 折": "おひとりセット10%オフ", "兩份套餐 9 折": "セット2つで10%オフ", "3 份以上套餐 9 折": "セット3つ以上で10%オフ",
};
const JA_NAME = { hkbbq: "香港式ロースト", burger: "アメリカンバーガー", curryudon: "和風カレーうどん", sichuan: "四川料理店", bangkok: "小曼谷（タイ料理）" };
const CAT_JA = { 中式: "中華", 西式: "洋食", 早午餐: "ブランチ", 異國: "エスニック", 素食: "ベジタリアン" };
const L = (pair) => (LANG === "en" ? pair[1] : LANG === "ja" ? JA_TXT[pair[0]] ?? pair[1] : pair[0]);
const nm = (s) => (LANG === "en" ? s.en : LANG === "ja" ? JA_NAME[s.id] ?? s.zh : s.zh);
const CAT_EN = { 中式: "Chinese", 西式: "Western", 早午餐: "Brunch", 異國: "International", 素食: "Vegetarian" };
const catL = (c) => (LANG === "en" ? CAT_EN[c] : LANG === "ja" ? CAT_JA[c] : c);
const minFor = (s, m) => Math.ceil((s.price * { solo: 1, duo: 2, group: 4 }[m] * 0.9) / 10) * 10;
const minTxt = (s, m) => `${t("minL")} $${minFor(s, m)}`;
const hrs = (s) => (Array.isArray(s.hours) ? L(s.hours) : s.hours);
const talkedTag = (s) => (s.talked ? `<span class="talked">${t("talked")}</span>` : "");
const iconHTML = (s) => (s.img ? `<img src="${s.img}" alt="" loading="lazy">` : s.icon);
const findShop = (id) => SHOPS.find((s) => s.id === id);
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* =========================================================
   Layout: header + footer
   ========================================================= */
function renderChrome() {
  const links = [["index.html#wheel", "nav.home", "home"], ["why.html", "nav.why", "why"], ["analysis.html", "nav.analysis", "analysis"], ["bell.html", "nav.bell", "bell"], ["shops.html", "nav.shops", "shops"], ["access.html", "nav.access", "access"], ["about.html", "nav.about", "about"]];
  $("#hdr").innerHTML = `
  <header class="nav" id="nav">
    <a href="index.html" class="brand"><span class="dots"><i></i><i></i></span><span class="bt">${LANG === "en" ? "No Empty Town" : "假期不空城"}</span></a>
    <nav class="links" id="links">${links.map(([h, k, p]) => `<a href="${h}" class="${PAGE === p ? "on" : ""}">${t(k)}</a>`).join("")}</nav>
    <div class="lang" id="langBtn" role="group" aria-label="Language">${[["zh", "中"], ["en", "EN"], ["ja", "日"]].map(([l, x]) => `<button type="button" data-l="${l}" class="${LANG === l ? "on" : ""}" aria-pressed="${LANG === l}">${x}</button>`).join("")}</div>
    <a class="btn btn-ink btn-sm nav-cta" href="index.html#wheel">${t("nav.cta")}</a>
    <button class="burger" id="burger" aria-label="${t("nav.menu")}"><span></span><span></span></button>
  </header>`;
  $("#ftr").innerHTML = `
  <footer class="foot">
    <div class="foot-grid">
      <div><a href="index.html" class="brand big"><span class="dots"><i></i><i></i></span>${LANG === "en" ? "No Empty Town" : "假期不空城"}</a><p class="foot-tag">${t("foot.tag")}</p></div>
      <div><small>${t("foot.links")}</small>${links.map(([h, k]) => `<a href="${h}">${t(k)}</a>`).join("")}</div>
      <div><small>${t("foot.contact")}</small><span>${LANG === "en" ? "Hsiao Chih-Hung" : "蕭志紘"}</span><a href="tel:0905116999">0905-116-999</a></div>
    </div>
    <p class="foot-copy">${t("foot.copy")}</p>
  </footer>`;
  $("#burger").onclick = () => { $("#links").classList.toggle("open"); $("#burger").classList.toggle("x"); };
  $$("#langBtn [data-l]").forEach((b) => (b.onclick = () => b.dataset.l !== LANG && setLang(b.dataset.l)));
}

function applyStatic() {
  document.documentElement.lang = LANG === "en" ? "en" : LANG === "ja" ? "ja" : "zh-Hant";
  const DICT = LANG === "en" ? EN : LANG === "ja" ? JA : null;
  $$("[data-i18n],[data-i18n-html]").forEach((el) => {
    const k = el.dataset.i18n || el.dataset.i18nHtml;
    if (el.dataset.zh === undefined) el.dataset.zh = el.innerHTML;
    el.innerHTML = DICT && DICT[k] ? DICT[k] : el.dataset.zh;
  });
  $$("[data-i18n-ph]").forEach((el) => {
    if (el.dataset.zhph === undefined) el.dataset.zhph = el.placeholder;
    el.placeholder = DICT ? DICT[el.dataset.i18nPh] || el.dataset.zhph : el.dataset.zhph;
  });
}
const langHooks = [];
function setLang(l) {
  LANG = l; try { localStorage.setItem("lang", l); } catch {}
  document.body.classList.add("lang-swap");
  setTimeout(() => { renderChrome(); applyStatic(); langHooks.forEach((f) => f()); document.body.classList.remove("lang-swap"); }, 180);
}

/* =========================================================
   Shared interactions
   ========================================================= */
let toastT;
function toast(msg) {
  const el = $("#toast"); el.textContent = msg; el.classList.add("on");
  clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("on"), 2600);
}
document.addEventListener("pointerdown", (e) => {
  const b = e.target.closest(".btn,.chip,.seg-btn,.step,.pick,.wheel-hub,.lang,.next");
  if (!b) return;
  const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height), s = document.createElement("span");
  s.className = "ripple";
  Object.assign(s.style, { width: d + "px", height: d + "px", left: e.clientX - r.left - d / 2 + "px", top: e.clientY - r.top - d / 2 + "px" });
  if (getComputedStyle(b).position === "static") b.style.position = "relative";
  b.style.overflow = "hidden"; b.appendChild(s); setTimeout(() => s.remove(), 650);
});
document.addEventListener("click", (e) => {
  const g = e.target.closest("[data-go]");
  if (g) { $(g.dataset.go)?.scrollIntoView({ behavior: "smooth" }); }
  if (e.target.closest("#links a")) { $("#links").classList.remove("open"); $("#burger").classList.remove("x"); }
});
let lastY = 0;
addEventListener("scroll", () => {
  const y = scrollY, nav = $("#nav"); if (!nav) return;
  nav.classList.toggle("scrolled", y > 20);
  nav.classList.toggle("hide", y > lastY && y > 400 && !$("#links").classList.contains("open"));
  lastY = y;
}, { passive: true });
const rev = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in"); rev.unobserve(e.target);
  $$("[data-count]", e.target).forEach(countUp);
}), { threshold: 0.1 });
function countUp(el) {
  const end = +el.dataset.count, t0 = performance.now();
  const f = (now) => { const p = Math.min(1, (now - t0) / 1400); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f); };
  requestAnimationFrame(f);
}
addEventListener("pointermove", (e) => {
  document.documentElement.style.setProperty("--ex", (e.clientX / innerWidth - 0.5) * 8 + "px");
  document.documentElement.style.setProperty("--ey", (e.clientY / innerHeight - 0.5) * 8 + "px");
}, { passive: true });
function confetti(origin) {
  const colors = ["#111", "#FFE45C", "#E76F51", "#90BE6D", "#A8DADC"];
  const r = origin.getBoundingClientRect();
  for (let i = 0; i < 60; i++) {
    const p = document.createElement("i"); p.className = "confetti"; p.style.background = colors[i % 5];
    p.style.left = r.left + r.width / 2 + "px"; p.style.top = r.top + r.height / 2 + "px";
    document.body.appendChild(p);
    const a = Math.random() * Math.PI * 2, d = 120 + Math.random() * 260;
    p.animate([{ transform: "translate(0,0)", opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d + 200}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }],
      { duration: 1200 + Math.random() * 600, easing: "cubic-bezier(.2,.8,.3,1)" }).onfinish = () => p.remove();
  }
}
const track = (data) => fetch("api/track", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data) });

/* =========================================================
   Home: wheel + coupon
   ========================================================= */
function initHome() {
  const mq = $("#marquee");
  const fillMq = () => { const row = SHOPS.map((s) => `<span>${nm(s)}</span><span>●</span>`).join(""); mq.innerHTML = row + row; };
  fillMq(); langHooks.push(fillMq);

  let mode = "solo", rot = 0, spinning = false, pool = [], current = null, code = "";
  const svg = $("#wheelSvg"), PAL = ["#111", "#FFF4A3", "#2b2b2b", "#FFE45C"];
  function buildWheel() {
    const seed = { solo: 1, duo: 2, group: 3 }[mode];
    pool = SHOPS.slice().sort((a, b) => ((a.id.charCodeAt(0) * seed) % 7) - ((b.id.charCodeAt(0) * seed) % 7) || a.id.localeCompare(b.id)).slice(0, 8);
    const n = pool.length, a = (2 * Math.PI) / n, R = 100;
    let h = "";
    pool.forEach((s, i) => {
      const a0 = i * a - Math.PI / 2 - a / 2, a1 = a0 + a, mid = a0 + a / 2, deg = (mid * 180) / Math.PI;
      const tx = 60 * Math.cos(mid), ty = 60 * Math.sin(mid), ix = 88 * Math.cos(mid), iy = 88 * Math.sin(mid);
      const label = (LANG === "en" ? s.en.replace(/ \(NCCU\)| NCCU/, "").split(" ").slice(0, 2).join(" ") : s.zh.split(" ")[0]).slice(0, LANG === "en" ? 12 : 6);
      h += `<path d="M0 0 L${R * Math.cos(a0)} ${R * Math.sin(a0)} A${R} ${R} 0 0 1 ${R * Math.cos(a1)} ${R * Math.sin(a1)} Z" fill="${PAL[i % 4]}" stroke="#111"/>`;
      h += `<text x="${tx}" y="${ty}" fill="${i % 2 ? "#111" : "#FFF4A3"}" font-size="${LANG === "en" ? 7 : 8.5}" font-weight="900" text-anchor="middle" dominant-baseline="middle" transform="rotate(${deg + 90} ${tx} ${ty})">${esc(label)}</text>`;
      h += s.img ? `<image href="${s.img}" x="${ix - 6}" y="${iy - 6}" width="12" height="12" transform="rotate(${deg + 90} ${ix} ${iy})"/>`
                 : `<text x="${ix}" y="${iy}" font-size="10" text-anchor="middle" dominant-baseline="middle" transform="rotate(${deg + 90} ${ix} ${iy})">${s.icon}</text>`;
    });
    h += `<circle r="${R}" fill="none" stroke="#111" stroke-width="4"/>`;
    for (let i = 0; i < n; i++) { const q = i * a - Math.PI / 2 - a / 2; h += `<circle cx="${96 * Math.cos(q)}" cy="${96 * Math.sin(q)}" r="2.2" fill="#FFF4A3" stroke="#111" stroke-width=".8"/>`; }
    svg.innerHTML = h;
    $("#modeDesc").textContent = t(`mode.${mode}.d`);
  }
  $$(".seg-btn").forEach((b, i) => b.addEventListener("click", () => {
    if (spinning) return;
    mode = b.dataset.mode;
    $$(".seg-btn").forEach((x) => x.classList.toggle("active", x === b));
    $(".seg-pill").style.transform = `translateX(${i * 100}%)`;
    svg.style.transition = "transform .6s cubic-bezier(.34,1.56,.64,1)"; rot += 45; svg.style.transform = `rotate(${rot}deg)`;
    setTimeout(() => { svg.style.transition = ""; buildWheel(); }, 300);
  }));
  function spin() {
    if (spinning) return;
    spinning = true; $(".wheel-stage").classList.add("spinning"); $("#spinBtn").textContent = t("spinning");
    const n = pool.length, idx = Math.floor(Math.random() * n), seg = 360 / n;
    rot = rot - (rot % 360) + 360 * 6 + (360 - idx * seg) + (Math.random() - 0.5) * seg * 0.6;
    svg.style.transform = `rotate(${rot}deg)`;
    let k = 0; const tk = setInterval(() => { const p = $(".pointer"); p.classList.remove("tick"); void p.offsetWidth; p.classList.add("tick"); if (++k > 26) clearInterval(tk); }, 160);
    setTimeout(() => {
      spinning = false; $(".wheel-stage").classList.remove("spinning"); applyStatic();
      current = pool[idx]; code = "NCCU-" + Math.random().toString(36).slice(2, 7).toUpperCase();
      showCoupon(true); confetti($(".wheel-stage"));
      track({ type: "coupon_issue", shop: current.id, mode, code }).catch(() => {});
    }, 4700);
  }
  function showCoupon(fresh) {
    if (!current) return;
    const s = current, c = $("#coupon");
    $("#cIcon").innerHTML = iconHTML(s); $("#cIcon").style.background = s.color;
    $("#cMode").textContent = t("mode." + mode); $("#cShop").textContent = nm(s);
    $("#cAddr").textContent = `${L(s.kind)}・${t("price")} $${s.price}`;
    $("#cOffer").textContent = L(s.deals[mode]);
    $("#cRules").innerHTML = [minTxt(s, mode), t("ppl." + mode), t("r.hours"), t("r.nostack"), t("r.exp"), t("r.limit")].map((r) => `<li>${r}</li>`).join("");
    $("#cCode").textContent = code;
    if (!fresh) return;
    $("#qr").innerHTML = Array.from({ length: 169 }, (_, i) => {
      const x = i % 13, y = (i / 13) | 0, f = (x < 3 && y < 3) || (x > 9 && y < 3) || (x < 3 && y > 9);
      return `<i class="${f || Math.random() > 0.5 ? "" : "o"}"></i>`;
    }).join("");
    $("#stamp").classList.remove("on"); $("#transit").hidden = true; $("#redeemBtn").disabled = false;
    c.hidden = false; c.style.animation = "none"; void c.offsetWidth; c.style.animation = "";
    setTimeout(() => c.scrollIntoView({ behavior: "smooth", block: "center" }), 200);
  }
  $("#spinBtn").addEventListener("click", spin);
  $("#hubBtn").addEventListener("click", spin);
  $("#redeemBtn").addEventListener("click", (e) => {
    $("#stamp").classList.add("on"); e.currentTarget.textContent = t("redeemDone"); e.currentTarget.disabled = true;
    toast(t("redeemed")); track({ type: "coupon_redeem", shop: current.id, mode, code }).catch(() => {});
  });
  $("#mapBtn").addEventListener("click", () => { $("#transit").hidden = !$("#transit").hidden; });
  $("#againBtn").addEventListener("click", () => { $("#wheel").scrollIntoView({ behavior: "smooth" }); setTimeout(spin, 600); });
  langHooks.push(() => { buildWheel(); showCoupon(false); if ($("#redeemBtn").disabled) $("#redeemBtn").textContent = t("redeemDone"); });
  buildWheel();
}

/* =========================================================
   Shops page
   ========================================================= */
function initShops() {
  let f = "all";
  const render = () => {
    $("#shopGrid").innerHTML = SHOPS.filter((s) => f === "all" || s.cat === f).map((s, i) => `
      <button class="shop" style="animation-delay:${i * 0.05}s" data-id="${s.id}">
        <div class="shop-head"><div class="shop-icon" style="background:${s.color}">${iconHTML(s)}</div>
        <div><h4>${esc(nm(s))}</h4><p class="meta">${L(s.addr)}</p></div></div>
        <span class="cat">${L(s.kind)}</span><span class="aud aud-${s.aud}">${t("aud." + s.aud)}</span>${talkedTag(s)}
        <p class="meta">${t("price")} $${s.price}</p>
        <div class="deal">${L(s.deals.solo)}</div>
      </button>`).join("");
  };
  $("#filter").addEventListener("click", (e) => {
    const c = e.target.closest(".chip"); if (!c) return;
    f = c.dataset.f; $$("#filter .chip").forEach((x) => x.classList.toggle("active", x === c)); render();
  });
  const dlg = $("#shopModal");
  $("#shopGrid").addEventListener("click", (e) => {
    const card = e.target.closest(".shop"); if (!card) return;
    const s = findShop(card.dataset.id);
    $("#modalBody").innerHTML = `
      <div class="shop-head"><div class="shop-icon" style="background:${s.color}">${iconHTML(s)}</div><div><h3>${esc(nm(s))}</h3><p class="meta">${L(s.kind)}・${t("price")} $${s.price}</p>${talkedTag(s)}</div></div>
      <p class="modal-k">${t("deals")}</p>
      ${["solo", "duo", "group"].map((m) => `<div class="modal-deal"><span class="tag">${t("mode." + m)}</span><b>${L(s.deals[m])}</b><small>${minTxt(s, m)}</small></div>`).join("")}
      <a class="btn btn-ink" href="index.html#wheel" style="margin-top:18px;width:100%">${t("goWheel")}</a>`;
    dlg.showModal();
  });
  $("#modalX").onclick = () => dlg.close();
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  langHooks.push(render); render();
}

/* =========================================================
   Bell page — real sign-ups stored on the server
   ========================================================= */
function initBell() {
  const d = new Date(); d.setDate(d.getDate() + 1);
  $("#bDate").value = d.toISOString().slice(0, 10); $("#bDate").min = new Date().toISOString().slice(0, 10);
  $$(".chips").forEach((g) => g.addEventListener("click", (e) => {
    const c = e.target.closest(".chip"); if (!c) return;
    if (g.classList.contains("multi")) {
      const all = g.firstElementChild;
      if (c === all) $$(".chip", g).forEach((x) => x.classList.toggle("active", x === all));
      else { c.classList.toggle("active"); all.classList.toggle("active", !$$(".chip.active", g).filter((x) => x !== all).length); if (c.classList.contains("active")) all.classList.remove("active"); }
    } else $$(".chip", g).forEach((x) => x.classList.toggle("active", x === c));
  }));
  const budget = $("#budget");
  const upd = () => { $("#budgetVal").textContent = "$" + budget.value; budget.style.setProperty("--p", ((budget.value - 100) / 500) * 100 + "%"); };
  budget.addEventListener("input", upd); upd();
  let ppl = 2;
  $$(".step").forEach((b) => b.addEventListener("click", () => {
    const n = ppl + +b.dataset.d;
    if (n < 2) return toast(t("min2")); if (n > 8) return toast(t("max8"));
    ppl = n; const el = $("#ppl"); el.textContent = ppl; el.classList.add("bump"); setTimeout(() => el.classList.remove("bump"), 200);
  }));
  const shake = (el) => { el.focus?.(); (el.closest("label") || el).animate([{ transform: "translateX(0)" }, { transform: "translateX(-8px)" }, { transform: "translateX(8px)" }, { transform: "translateX(0)" }], { duration: 300 }); };

  $("#bellForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const nick = $("#bNick").value.trim(), contact = $("#bContact").value.trim(), date = $("#bDate").value;
    if (!nick) { shake($("#bNick")); return toast(t("need.nick")); }
    if (!contact) { shake($("#bContact")); return toast(t("need.contact")); }
    if (!date) { shake($("#bDate")); return toast(t("need.date")); }
    if (!$("#bConsent").checked) { shake($(".consent")); return toast(t("need.consent")); }
    const time = $(".chips[data-name=time] .chip.active").dataset.v;
    const pref = $$(".chips[data-name=pref] .chip.active").map((c) => c.dataset.v);
    const data = { type: "bell", nick, contact, date, who: $("#bWho").value, time, budget: +budget.value, pref, ppl, lang: LANG };
    const btn = $("#ringBtn"), out = $("#bellResult");
    btn.classList.add("ringing"); btn.disabled = true;
    out.innerHTML = `<div class="empty"><div class="big-bell ring">🔔</div><p>${t("bell.sending")}</p></div>`;
    try {
      const [res] = await Promise.all([track(data), new Promise((r) => setTimeout(r, 1200))]);
      if (!res.ok) throw new Error(res.status);
    } catch {
      btn.classList.remove("ringing"); btn.disabled = false;
      out.innerHTML = `<div class="empty"><div class="big-bell">🔕</div><p>${t("bell.fail")}</p></div>`;
      return toast(t("bell.fail"));
    }
    btn.classList.remove("ringing"); btn.disabled = false;
    const catOf = { chinese: "中式", western: "西式", intl: "異國", veg: "素食" };
    let fit = SHOPS.filter((s) => pref.includes("any") || pref.some((p) => catOf[p] === s.cat));
    if (!fit.length) fit = SHOPS;
    fit = fit.slice().sort(() => Math.random() - 0.5).slice(0, 4);
    const mode = ppl >= 3 ? "group" : "duo";
    const render = () => {
      out.innerHTML = `<div class="match">
        <span class="tag" style="align-self:flex-start">🔔 ${ppl} ${t("persons")}</span>
        <h3>${t("bell.ok")}</h3>
        <p>${t("bell.okp").replace("{c}", `<b>${esc(contact)}</b>`)}</p>
        <div class="summary"><small>${t("bell.sum")}</small>
          <span>${date.replace(/-/g, "/")}・${t("t." + time)}</span><span>$${budget.value} / ${LANG === "en" ? "person" : "人"}</span><span>${pref.map((p) => t("p." + p)).join("、")}</span></div>
        <p class="modal-k">${t("bell.sug")}</p>
        <div class="pick-shops">${fit.map((s) => `<a class="pick" href="shops.html"><span class="shop-icon" style="background:${s.color}">${iconHTML(s)}</span><span>${esc(nm(s))}<br><small class="muted">${L(s.deals[mode])}</small></span></a>`).join("")}</div>
        <div class="coupon-actions"><a class="btn btn-ink" href="shops.html">${t("bell.more")}</a><button type="button" class="btn btn-ghost" id="againBell">${t("bell.again")}</button></div>
      </div>`;
      $("#againBell").onclick = () => $("#bellForm").scrollIntoView({ behavior: "smooth" });
    };
    render(); langHooks.push(() => { if ($(".match", out)) render(); });
    confetti(out); out.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

/* =========================================================
   About page
   ========================================================= */
function initAbout() {
  $("#copyBtn").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText("0905116999"); toast(t("copied")); } catch { toast("0905-116-999"); }
  });
}

/* =========================================================
   Admin dashboard
   ========================================================= */
function initAdmin() {
  let key = ""; try { key = sessionStorage.getItem("adminKey") || ""; } catch {}
  let data = null;
  async function load() {
    try {
      const r = await fetch("api/admin", { headers: { "x-admin-key": key } });
      if (r.status === 401) { toast(t("a.bad")); logout(); return; }
      if (!r.ok) throw 0;
      data = await r.json();
      try { sessionStorage.setItem("adminKey", key); } catch {}
      $("#loginForm").hidden = true; $("#dash").hidden = false; render();
    } catch { toast(t("a.err")); }
  }
  function logout() { key = ""; try { sessionStorage.removeItem("adminKey"); } catch {} $("#loginForm").hidden = false; $("#dash").hidden = true; }
  const count = (arr, f) => arr.reduce((m, x) => { [].concat(f(x)).forEach((k) => (m[k] = (m[k] || 0) + 1)); return m; }, {});
  function bars(el, obj, label) {
    const entries = Object.entries(obj).sort((a, b) => b[1] - a[1]), max = Math.max(1, ...entries.map((e) => e[1]));
    el.innerHTML = entries.length ? entries.map(([k, v]) => `<div class="bar"><span>${esc(label(k))}</span><i style="--w:${(v / max) * 100}%"></i><b>${v}</b></div>`).join("") : `<p class="muted">${t("a.empty")}</p>`;
  }
  function render() {
    if (!data) return;
    const bells = data.bell || [], issued = data.coupon_issue || [], redeemed = data.coupon_redeem || [];
    const people = bells.reduce((s, b) => s + (+b.ppl || 0), 0);
    const avg = bells.length ? Math.round(bells.reduce((s, b) => s + (+b.budget || 0), 0) / bells.length) : 0;
    const rate = issued.length ? Math.round((redeemed.length / issued.length) * 100) : 0;
    $("#kpis").innerHTML = [[t("a.total"), bells.length], [t("a.people"), people], [t("a.avgBudget"), "$" + avg], [t("a.coupons"), issued.length], [t("a.redeem"), rate + "%"]]
      .map(([k, v]) => `<div class="kpi"><small>${k}</small><b>${v}</b></div>`).join("");
    bars($("#barTime"), count(bells, (b) => b.time), (k) => t("t." + k));
    bars($("#barPref"), count(bells, (b) => b.pref || []), (k) => t("p." + k));
    bars($("#barPpl"), count(bells, (b) => b.ppl), (k) => k + " " + t("persons"));
    bars($("#barWho"), count(bells, (b) => b.who), (k) => t("w." + k));
    bars($("#barShop"), count(issued, (c) => c.shop), (k) => (findShop(k) ? nm(findShop(k)) : k));
    $("#bellTable tbody").innerHTML = bells.length ? bells.sort((a, b) => b.ts - a.ts).map((b) => `<tr>
      <td>${new Date(b.ts).toLocaleString()}</td><td>${esc(b.nick)}</td><td>${esc(b.contact)}</td><td>${t("w." + b.who)}</td><td>${esc(b.date)}</td>
      <td>${t("t." + b.time)}</td><td>$${esc(b.budget)}</td><td>${(b.pref || []).map((p) => t("p." + p)).join("、")}</td><td>${esc(b.ppl)}</td></tr>`).join("")
      : `<tr><td colspan="9" class="muted">${t("a.empty")}</td></tr>`;
    $("#dashUpdated").textContent = `${t("a.updated")} ${new Date().toLocaleTimeString()}`;
  }
  $("#loginForm").addEventListener("submit", (e) => { e.preventDefault(); key = $("#adminKey").value.trim(); if (key) load(); });
  $("#refreshBtn").addEventListener("click", load);
  $("#logoutBtn").addEventListener("click", logout);
  $("#csvBtn").addEventListener("click", () => {
    const rows = [["submitted", "nickname", "contact", "who", "date", "time", "budget", "pref", "people"]]
      .concat((data?.bell || []).map((b) => [new Date(b.ts).toISOString(), b.nick, b.contact, b.who, b.date, b.time, b.budget, (b.pref || []).join("|"), b.ppl]));
    const csv = "﻿" + rows.map((r) => r.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = "meal-bell.csv"; a.click();
  });
  langHooks.push(render);
  if (key) load();
}

/* =========================================================
   Boot
   ========================================================= */
renderChrome(); applyStatic();
$$(".reveal").forEach((el) => rev.observe(el));

/* =========================================================
   Analysis page — charts from interviews and projections
   ========================================================= */
function initAnalysis() {
  const tip = $("#vizTip");
  const showTip = (e) => {
    const el = e.target.closest("[data-tip]");
    if (!el) { tip.classList.remove("on"); return; }
    tip.innerHTML = el.dataset.tip; tip.classList.add("on");
    const r = tip.getBoundingClientRect();
    tip.style.left = Math.min(innerWidth - r.width - 8, Math.max(8, e.clientX - r.width / 2)) + "px";
    tip.style.top = (e.clientY - r.height - 14) + "px";
  };
  document.addEventListener("mousemove", showTip);
  document.addEventListener("touchstart", (e) => showTip(e.touches[0] ? { target: e.target, clientX: e.touches[0].clientX, clientY: e.touches[0].clientY } : e), { passive: true });

  const DROP = [["黑糖仙草剉冰", "Grass Jelly Ice", 40], ["小公寓咖啡廳", "Apartment Café", 30], ["政大茶亭", "Tea Pavilion", 40], ["小尚品", "Xiaoshangpin", 40], ["輕食先生", "Mr. Light Meals", 30]];
  const WILL = [1, 0, 1, 2, 1];
  const SPLIT = [["an.p1", 20.4, "#C58300"], ["an.p2", 71.4, "#3E6FB0"], ["an.p3", 18.4, "#CE4F3A"], ["an.p4", 93.8, "#3C9A74"]];
  const MAXP = 50;
  const render = () => {
    $("#vizDrop").innerHTML = DROP.map(([zh, en, v]) => {
      const name = LANG === "en" ? en : zh;
      return `<div class="hb" data-tip="<b>${name}</b><br>${v}%"><span class="hb-l">${name}</span><span class="hb-t"><i style="--w:${(v / MAXP) * 100}%"></i></span><span class="hb-v">${v}%</span></div>`;
    }).join("") + `<div class="hb-avg" style="--x:${(36 / MAXP) * 100}%"><span>${t("an.avg")} 36%</span></div>`;
    const mx = Math.max(...WILL);
    $("#vizWill").innerHTML = WILL.map((n, i) => `<div class="vb" data-tip="${i + 1} ${t("an.score")}: <b>${n}</b> ${t("an.ppl")}"><span class="vb-v">${n}</span><span class="vb-t"><i style="--h:${n ? (n / mx) * 100 : 0}%"></i></span><span class="vb-l">${i + 1}</span></div>`).join("");
    const tot = SPLIT.reduce((a, s) => a + s[1], 0);
    $("#vizSplit").innerHTML = SPLIT.map(([k, v, c]) => {
      const pct = (v / tot) * 100;
      return `<i style="--w:${pct}%;background:${c}" data-tip="<b>${t(k)}</b><br>NT$${v} · ${Math.round(pct)}%">${pct > 12 ? `<span>NT$${v}</span>` : ""}</i>`;
    }).join("");
    $("#vizSplitLegend").innerHTML = SPLIT.map(([k, v, c]) => `<li><i style="background:${c}"></i>${t(k)} <b>NT$${v}</b></li>`).join("");
    calc();
  };
  const money = (n) => (LANG === "en" ? "NT$" + Math.round(n).toLocaleString("en-US") : n >= 10000 ? "約 " + (n / 10000).toFixed(1) + (LANG === "ja" ? " 万元" : " 萬") : "約 " + Math.round(n).toLocaleString("zh-TW") + " 元");
  const calc = () => {
    const sc = +$("#sScan").value, vi = +$("#sVisit").value, g = +$("#sGroup").value;
    $("#vScan").textContent = sc.toFixed(1) + "%"; $("#vVisit").textContent = vi + "%"; $("#vGroup").textContent = g.toFixed(1);
    const guests = (592000 + 507000) * (sc / 100) * (vi / 100) * g;
    const rev = guests * 204 * 0.9, fee = rev * 0.1, profit = rev - guests * 204 * 0.35 - fee, net = fee - 2000;
    $("#oGuests").textContent = Math.round(guests).toLocaleString() + (LANG === "en" ? "" : " 人");
    $("#oRev").textContent = money(rev); $("#oProfit").textContent = money(profit); $("#oNet").textContent = money(net);
  };
  ["#sScan", "#sVisit", "#sGroup"].forEach((id) => $(id).addEventListener("input", calc));
  langHooks.push(render); render();
}

function initAccess() {
  const setMap = () => { const f = $("#gmap"); if (f) f.src = f.src.replace(/hl=[a-zA-Z-]+/, "hl=" + (LANG === "en" ? "en" : LANG === "ja" ? "ja" : "zh-TW")); };
  langHooks.push(setMap); setMap();
}

({ home: initHome, shops: initShops, bell: initBell, about: initAbout, admin: initAdmin, analysis: initAnalysis, access: initAccess })[PAGE]?.();

/* =========================================================
   Custom cursor (mouse / trackpad only)
   ========================================================= */
(function cursor() {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const root = document.documentElement, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dot = document.createElement("div"), ring = document.createElement("div"), lab = document.createElement("span");
  dot.className = "cur-dot"; ring.className = "cur-ring"; ring.appendChild(lab);
  document.body.append(dot, ring); root.classList.add("has-cursor");
  let x = -100, y = -100, rx = -100, ry = -100;
  const HOVER = "a,button,.chip,.shop,.seg-btn,label,summary,select,[data-go],.next,.pick,input[type=checkbox],input[type=range]";
  const LABEL = [[".wheel-stage", "cur.spin"], [".shop", "cur.view"], [".next", "cur.go"]];
  addEventListener("mousemove", (e) => {
    x = e.clientX; y = e.clientY; root.classList.add("cur-on");
    const el = e.target instanceof Element ? e.target : null;
    const textish = el && el.closest("input[type=text],input[type=password],input[type=date],textarea");
    root.classList.toggle("cur-text", !!textish);
    root.classList.toggle("cur-dark", !!(el && el.closest(".sec-ink,.foot,.card.dark,.calc-total,.kicker")));
    const lb = el && LABEL.find(([sel]) => el.closest(sel));
    root.classList.toggle("cur-label", !!lb);
    if (lb) lab.textContent = t(lb[1]);
    root.classList.toggle("cur-hover", !lb && !!(el && el.closest(HOVER)));
  }, { passive: true });
  document.addEventListener("mouseleave", () => root.classList.remove("cur-on"));
  addEventListener("mousedown", (e) => {
    root.classList.add("cur-down");
    if (calm) return;
    const cols = ["#111", "#FFD86B", "#FF9F80", "#9ED36A"];
    for (let i = 0; i < 8; i++) {
      const s = document.createElement("i"), a = (i / 8) * Math.PI * 2, d = 26 + Math.random() * 18;
      s.className = "cur-spark"; s.style.left = e.clientX + "px"; s.style.top = e.clientY + "px"; s.style.background = cols[i % 4];
      s.style.setProperty("--dx", Math.cos(a) * d + "px"); s.style.setProperty("--dy", Math.sin(a) * d + "px");
      document.body.appendChild(s); setTimeout(() => s.remove(), 650);
    }
  });
  addEventListener("mouseup", () => root.classList.remove("cur-down"));
  (function loop() {
    rx += (x - rx) * (calm ? 1 : 0.18); ry += (y - ry) * (calm ? 1 : 0.18);
    dot.style.transform = `translate3d(${x}px,${y}px,0)`;
    ring.style.translate = `${rx}px ${ry}px`;
    requestAnimationFrame(loop);
  })();
})();

/* =========================================================
   Background reacts to the pointer: glow, lit dots, parallax
   ========================================================= */
(function pointerBackground() {
  const root = document.documentElement;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fx = document.createElement("div"); fx.className = "bg-fx"; fx.setAttribute("aria-hidden", "true");
  fx.innerHTML = '<i class="bg-glow"></i><i class="bg-dots"></i>';
  document.body.prepend(fx);
  let tx = innerWidth / 2, ty = innerHeight * 0.35, cx = tx, cy = ty, active = false;
  const move = (px, py) => { tx = px; ty = py; if (!active) { active = true; root.classList.add("fx-on"); } };
  addEventListener("pointermove", (e) => move(e.clientX, e.clientY), { passive: true });
  addEventListener("touchmove", (e) => e.touches[0] && move(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  document.addEventListener("mouseleave", () => { active = false; root.classList.remove("fx-on"); });
  (function loop() {
    const k = calm ? 1 : 0.09;
    cx += (tx - cx) * k; cy += (ty - cy) * k;
    root.style.setProperty("--mx", cx.toFixed(1) + "px");
    root.style.setProperty("--my", cy.toFixed(1) + "px");
    root.style.setProperty("--px", ((cx / innerWidth - 0.5) * 2).toFixed(3));
    root.style.setProperty("--py", ((cy / innerHeight - 0.5) * 2).toFixed(3));
    requestAnimationFrame(loop);
  })();
})();
