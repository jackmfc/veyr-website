/* Veyr Group — language switching.
   English is the source of truth: it is read out of the page on load,
   so a copy change in index.html never needs mirroring here. Only the
   translations live in this file. */
(function () {
  var DICT = { zh: {"nav.about": "关于我们", "nav.services": "服务项目", "nav.approach": "工作方式", "nav.contact": "联系我们", "nav.cta": "开始咨询", "nav.top": "返回顶部", "hero.eyebrow": "VEYR Group / 住宅 · 商业 · 修缮", "hero.h1": "修缮。复原。<br>向前建造。", "hero.label": "焕新建筑，重建信心。", "strip.1": "住宅建筑", "strip.2": "商业工程", "strip.3": "修缮与维修", "about.eyebrow": "关于我们", "about.h2": "从建筑问题到<br>修复的清晰路径。", "about.p1": "VEYR Group 专注于住宅与商业建筑、修缮工程及物业维修，协助自住业主、业主委员会与物业经理推进物业的下一步。", "about.p2": "从家居翻新、计划内升级，到渗水与损毁复原，起点都是了解您的物业以及您希望达成的目标。明确的维修范围、务实的分阶段施工与清晰的沟通，让建筑及其使用者始终处于工作的核心。", "svc.h2": "建造。改善。修复。", "sec.eyebrow": "服务对象", "sec.h2": "物业需求，务实方案。", "sec.residential": "住宅", "sec.cta": "咨询您的住宅项目", "sec.1.h": "商业业主与管理者。", "sec.1.p": "为办公场所与营业物业提供维修、保养与升级。", "sec.2.h": "业主委员会与共有物业。", "sec.2.p": "为共有建筑、公共区域及受管物业提供修缮工程。", "sec.3.h": "自住业主与住宅投资者。", "sec.3.p": "无论是家居翻新、加建，还是修缮维修与损毁复原，都从为您的物业量身制定的清晰范围开始。", "sec.note": "建筑图片仅作示意，并非 Veyr Group 已完成的项目。", "proc.h2": "从最初的疑虑到最后的细节。", "proc.1": "评估", "proc.2": "规划", "proc.3": "施工", "proc.1.h": "了解物业。", "proc.1.p": "从可见的损坏、现有报告、项目目标以及建筑的使用方式入手，确定哪些需要进一步检测，以及何处需要专业意见。", "proc.2.h": "确定范围。", "proc.2.p": "列明拟进行的工程、进场要求与施工顺序。对于有人居住的物业，会考虑如何围绕住户、租户与日常运作分阶段施工。", "proc.3.h": "交付清晰的成果。", "proc.3.p": "按既定范围完成工程，过程中保持进度沟通，注意与相邻饰面的衔接，并清晰交接已完成的工作。", "contact.eyebrow": "您的下一个项目", "contact.h2": "让您的物业<br>重回<br>正轨。", "contact.p": "正在筹划住宅或商业物业的工程？用一份简单的项目说明概述您的翻新、建造或维修需求，开始沟通。", "s.rem.h": "建筑修缮维修", "s.rem.p": "针对建筑缺陷与老化部位的维修，范围依据现场状况及相关顾问建议确定。", "s.rem.d": "混凝土与砌体维修 · 建筑外壳 · 缺陷整改", "s.wat.h": "渗水与防水", "s.wat.p": "处理渗漏及受影响的建筑构件，维修范围同时考虑进水源头与由此造成的损坏。", "s.wat.d": "阳台与湿区 · 密封胶与接缝 · 受潮饰面", "s.dam.h": "损毁维修与复原", "s.dam.p": "水浸、风暴、火灾或撞击损毁后的建筑复原。可商讨自费项目或已获批的保险维修范围。", "s.dam.d": "内墙饰面 · 木工与饰面 · 建筑复原", "s.str.h": "共有物业与物业保养", "s.str.p": "为业主委员会与物业经理提供计划性维修与保养工程，充分考虑进场安排、公共区域与有人居住的建筑。", "s.str.d": "公共物业 · 预防性维修 · 计划内升级", "s.res.h": "住宅建造与翻新", "s.res.p": "住宅建筑工程，涵盖翻新、改建、维修与复原。欢迎商讨改善现有住宅或打造新住宅空间的计划。", "s.res.d": "家居翻新 · 加建与改建 · 住宅维修", "s.com.h": "商业建造与翻新", "s.com.p": "协助现有物业服务于下一个用途的建筑工程与升级，从室内翻新到更大规模的商业项目。", "s.com.d": "商业装修 · 翻新改造 · 建筑升级", "opt.other": "其他", "f.name": "您的姓名", "f.email": "电子邮箱", "f.type": "项目类型", "f.loc": "项目地点", "f.details": "请介绍您的项目", "ph.loc": "城区或地区", "ph.details": "描述您的项目或维修需求、物业类型及期望时间…", "form.submit": "生成项目说明", "form.note": "下载一份项目说明副本。本网站不会发送或保存任何内容。待联系方式添加后，可直接咨询。", "status.sent": "您的项目说明已下载，可随时发送给 Veyr Group。", "doc.title": "VEYR Group — 住宅、商业与修缮建筑", "hero.copy": "住宅与商业建筑，兼具修缮专长。以审慎的方式改善住宅、修复受损空间、守护物业。", "hero.cta": "浏览我们的服务", "footer.tagline": "修缮。复原。向前建造。"}, hi: {"nav.about": "हमारे बारे में", "nav.services": "हमारी सेवाएँ", "nav.approach": "हमारा तरीका", "nav.contact": "संपर्क करें", "nav.cta": "बातचीत शुरू करें", "nav.top": "ऊपर जाएँ", "hero.eyebrow": "VEYR Group / आवासीय · वाणिज्यिक · मरम्मत", "hero.h1": "मरम्मत। पुनर्स्थापना।<br>आगे निर्माण।", "hero.label": "इमारतों का नवीनीकरण। भरोसे की बहाली।", "strip.1": "आवासीय निर्माण", "strip.2": "वाणिज्यिक निर्माण", "strip.3": "मरम्मत एवं रिपेयर", "about.eyebrow": "हमारे बारे में", "about.h2": "इमारत की समस्या से<br>मरम्मत तक एक स्पष्ट रास्ता।", "about.p1": "VEYR Group का काम आवासीय और वाणिज्यिक निर्माण, मरम्मत कार्य और प्रॉपर्टी रिपेयर पर केंद्रित है — गृहस्वामियों, ओनर्स कॉर्पोरेशन और प्रॉपर्टी मैनेजरों को उनकी प्रॉपर्टी के लिए अगला कदम उठाने में मदद करना।", "about.p2": "घर के नवीनीकरण और नियोजित सुधार से लेकर पानी के रिसाव और क्षति की बहाली तक, शुरुआत आपकी प्रॉपर्टी को समझने और यह जानने से होती है कि आप क्या हासिल करना चाहते हैं। स्पष्ट मरम्मत दायरा, व्यावहारिक चरणबद्ध काम और साफ़ संवाद इमारत और उसमें रहने वालों को काम के केंद्र में रखते हैं।", "svc.h2": "निर्माण। सुधार। बहाली।", "sec.eyebrow": "हम किनके साथ काम करते हैं", "sec.h2": "प्रॉपर्टी की ज़रूरतें। व्यावहारिक समाधान।", "sec.residential": "आवासीय", "sec.cta": "अपने घर के प्रोजेक्ट पर बात करें", "sec.1.h": "वाणिज्यिक मालिक और प्रबंधक।", "sec.1.p": "कार्यस्थलों और व्यावसायिक परिसरों के लिए मरम्मत, रखरखाव और सुधार।", "sec.2.h": "स्ट्रेटा और ओनर्स कॉर्पोरेशन।", "sec.2.p": "साझा इमारतों, सामान्य क्षेत्रों और प्रबंधित प्रॉपर्टी के लिए मरम्मत कार्य।", "sec.3.h": "गृहस्वामी और आवासीय निवेशक।", "sec.3.p": "घर के नवीनीकरण या विस्तार से लेकर मरम्मत और क्षति की बहाली तक, अपनी प्रॉपर्टी के अनुरूप स्पष्ट दायरे से शुरुआत करें।", "sec.note": "वास्तुशिल्प चित्र केवल उदाहरण हैं और Veyr Group की पूरी हुई परियोजनाओं को नहीं दर्शाते।", "proc.h2": "पहली चिंता से आख़िरी बारीकी तक।", "proc.1": "समीक्षा", "proc.2": "योजना", "proc.3": "मरम्मत", "proc.1.h": "प्रॉपर्टी को समझें।", "proc.1.p": "दिखाई देने वाली क्षति, उपलब्ध रिपोर्ट, प्रोजेक्ट के लक्ष्य और इमारत के उपयोग के तरीके से शुरुआत करें। पहचानें कि किसकी आगे जाँच ज़रूरी है और कहाँ विशेषज्ञ सलाह चाहिए।", "proc.2.h": "दायरा तय करें।", "proc.2.p": "प्रस्तावित काम, पहुँच की ज़रूरतें और क्रम तय करें। जिन प्रॉपर्टी में लोग रह रहे हों, वहाँ निवासियों, किरायेदारों और रोज़मर्रा के कामकाज के हिसाब से मरम्मत को चरणों में बाँटें।", "proc.3.h": "साफ़ फ़िनिश के साथ पूरा करें।", "proc.3.p": "तय दायरे को पूरा करें, प्रगति की जानकारी देते रहें, जुड़ी हुई फ़िनिश का ध्यान रखें और पूरा हुआ काम स्पष्ट रूप से सौंपें।", "contact.eyebrow": "आपका अगला प्रोजेक्ट", "contact.h2": "आपकी प्रॉपर्टी को<br>फिर से<br>पटरी पर लाएँ।", "contact.p": "अपने घर या व्यावसायिक प्रॉपर्टी पर काम की योजना बना रहे हैं? अपने नवीनीकरण, निर्माण या मरम्मत की ज़रूरतें एक सरल ब्रीफ़ में बताकर बातचीत शुरू करें।", "s.rem.h": "इमारत की मरम्मत", "s.rem.p": "इमारत की ख़राबियों और जर्जर हिस्सों की मरम्मत, जिसका दायरा साइट की स्थिति और संबंधित सलाहकारों की सिफ़ारिशों पर आधारित होता है।", "s.rem.d": "कंक्रीट और चिनाई मरम्मत · इमारत का ढाँचा · ख़राबी सुधार", "s.wat.h": "पानी का रिसाव और वॉटरप्रूफ़िंग", "s.wat.p": "रिसाव और प्रभावित हिस्सों का समाधान, जिसमें मरम्मत का दायरा पानी के स्रोत और हुई क्षति दोनों को ध्यान में रखता है।", "s.wat.d": "बालकनी और गीले क्षेत्र · सीलेंट और जोड़ · पानी से ख़राब फ़िनिश", "s.dam.h": "क्षति मरम्मत और बहाली", "s.dam.p": "पानी, तूफ़ान, आग या टक्कर से हुई क्षति के बाद इमारत की बहाली। निजी तौर पर वित्तपोषित प्रोजेक्ट या स्वीकृत बीमा मरम्मत दायरे पर बात करें।", "s.dam.d": "भीतरी लाइनिंग · बढ़ईगीरी और फ़िनिश · इमारत की बहाली", "s.str.h": "स्ट्रेटा और प्रॉपर्टी रखरखाव", "s.str.p": "ओनर्स कॉर्पोरेशन और प्रॉपर्टी मैनेजरों के लिए नियोजित मरम्मत और रखरखाव, जिसमें पहुँच, साझा क्षेत्र और रहवास वाली इमारतों का ध्यान रखा जाता है।", "s.str.d": "सामान्य संपत्ति · निवारक मरम्मत · नियोजित सुधार", "s.res.h": "आवासीय निर्माण और नवीनीकरण", "s.res.p": "घरों के लिए निर्माण कार्य — नवीनीकरण और फेरबदल से लेकर मरम्मत और बहाली तक। मौजूदा घर को बेहतर बनाने या नई आवासीय जगह बनाने की अपनी योजना पर बात करें।", "s.res.d": "घर का नवीनीकरण · विस्तार और फेरबदल · आवासीय मरम्मत", "s.com.h": "वाणिज्यिक निर्माण और नवीनीकरण", "s.com.p": "ऐसे निर्माण कार्य और सुधार जो मौजूदा परिसर को उसके अगले उपयोग के लिए तैयार करें — भीतरी नवीनीकरण से लेकर बड़े वाणिज्यिक प्रोजेक्ट तक।", "s.com.d": "वाणिज्यिक फ़िटआउट · नवीनीकरण · इमारत सुधार", "opt.other": "कुछ और", "f.name": "आपका नाम", "f.email": "ईमेल पता", "f.type": "प्रोजेक्ट का प्रकार", "f.loc": "प्रोजेक्ट का स्थान", "f.details": "अपने प्रोजेक्ट के बारे में बताएँ", "ph.loc": "उपनगर या क्षेत्र", "ph.details": "अपने प्रोजेक्ट या मरम्मत की ज़रूरत, प्रॉपर्टी का प्रकार और पसंदीदा समय बताएँ…", "form.submit": "अपना प्रोजेक्ट ब्रीफ़ बनाएँ", "form.note": "अपने ब्रीफ़ की एक प्रति डाउनलोड करें। इस वेबसाइट पर कुछ भी भेजा या संग्रहीत नहीं होता। संपर्क विवरण जुड़ने के बाद सीधी पूछताछ उपलब्ध होगी।", "status.sent": "आपका प्रोजेक्ट ब्रीफ़ डाउनलोड हो गया है। इसे Veyr Group के साथ साझा करने के लिए तैयार रखें।", "doc.title": "VEYR Group — आवासीय, वाणिज्यिक और मरम्मत निर्माण", "hero.copy": "आवासीय और वाणिज्यिक निर्माण, मरम्मत की विशेषज्ञता के साथ। घरों को बेहतर बनाने, क्षतिग्रस्त जगहों की बहाली और प्रॉपर्टी की सुरक्षा के लिए एक सुविचारित तरीका।", "hero.cta": "हमारी सेवाएँ देखें", "footer.tagline": "मरम्मत। पुनर्स्थापना। आगे निर्माण।"} };
  var EN = {}, ENPH = {}, LANGS = ['en', 'zh', 'hi'], KEY = 'veyr-lang';

  function nodes() { return document.querySelectorAll('[data-i18n]'); }
  function phNodes() { return document.querySelectorAll('[data-i18n-ph]'); }

  function snapshot() {
    nodes().forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (!(k in EN)) EN[k] = el.innerHTML;
    });
    phNodes().forEach(function (el) {
      var k = el.getAttribute('data-i18n-ph');
      if (!(k in ENPH)) ENPH[k] = el.getAttribute('placeholder');
    });
  }

  function apply(lang) {
    var d = DICT[lang] || null;
    nodes().forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      var v = d && d[k] !== undefined ? d[k] : EN[k];
      if (v !== undefined && el.innerHTML !== v) el.innerHTML = v;
    });
    phNodes().forEach(function (el) {
      var k = el.getAttribute('data-i18n-ph');
      var v = d && d[k] !== undefined ? d[k] : ENPH[k];
      if (v !== undefined) el.setAttribute('placeholder', v);
    });
    document.documentElement.setAttribute('lang', lang);
    if (d && d['doc.title']) document.title = d['doc.title'];
    else if (EN['doc.title'] === undefined && window.__veyrTitle) document.title = window.__veyrTitle;
    document.querySelectorAll('.lang-switch button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  /* Used by the brief download so its confirmation matches the page. */
  window.veyrT = function (key) {
    var lang = document.documentElement.getAttribute('lang') || 'en';
    var d = DICT[lang];
    return d && d[key] !== undefined ? d[key] : null;
  };

  function start() {
    window.__veyrTitle = document.title;
    snapshot();
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    if (!saved) {
      /* Offer the browser's own language, but never guess past these three. */
      var nav = (navigator.language || 'en').toLowerCase();
      if (nav.indexOf('zh') === 0) saved = 'zh';
      else if (nav.indexOf('hi') === 0) saved = 'hi';
    }
    if (LANGS.indexOf(saved) === -1) saved = 'en';
    document.querySelectorAll('.lang-switch button').forEach(function (b) {
      b.addEventListener('click', function () { apply(b.dataset.lang); });
    });
    apply(saved);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
