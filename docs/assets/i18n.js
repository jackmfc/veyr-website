/* Veyr Group — language switching.
   English is the source of truth: it is read out of the page on load,
   so a copy change in index.html never needs mirroring here. Only the
   translations live in this file. */
(function () {
  var DICT = { zh: {"nav.about": "关于我们", "nav.services": "服务项目", "nav.approach": "工作方式", "nav.contact": "联系我们", "nav.cta": "开始咨询", "nav.top": "返回顶部", "hero.eyebrow": "VEYR Group / 住宅 · 商业 · 修缮", "hero.h1": "建筑出了问题，<br>我们把它修好。", "hero.label": "焕新建筑，重建信心。", "strip.1": "住宅建筑", "strip.2": "商业工程", "strip.3": "修缮与维修", "about.eyebrow": "关于我们", "about.h2": "我们是谁，<br>以及我们如何工作。", "about.p1": "VEYR Group 专注于住宅与商业建筑、修缮工程及物业维修，协助自住业主、业主委员会与物业经理推进物业的下一步。", "about.p2": "从家居翻新、计划内升级，到渗水与损毁复原，起点都是了解您的物业以及您希望达成的目标。明确的维修范围、务实的分阶段施工与清晰的沟通，让建筑及其使用者始终处于工作的核心。", "svc.h2": "我们做什么。", "sec.eyebrow": "服务对象", "sec.h2": "自住业主、共有物业<br>与商业客户。", "sec.residential": "住宅", "sec.cta": "咨询您的住宅项目", "sec.1.h": "商业业主与管理者。", "sec.1.p": "为办公场所与营业物业提供维修、保养与升级。", "sec.2.h": "业主委员会与共有物业。", "sec.2.p": "为共有建筑、公共区域及受管物业提供修缮工程。", "sec.3.h": "自住业主与住宅投资者。", "sec.3.p": "无论是家居翻新、加建，还是修缮维修与损毁复原，都从为您的物业量身制定的清晰范围开始。", "sec.note": "建筑图片仅作示意，并非 Veyr Group 已完成的项目。", "proc.h2": "一个项目如何推进。", "proc.1": "评估", "proc.2": "规划", "proc.3": "施工", "proc.1.h": "了解物业。", "proc.1.p": "从可见的损坏、现有报告、项目目标以及建筑的使用方式入手，确定哪些需要进一步检测，以及何处需要专业意见。", "proc.2.h": "确定范围。", "proc.2.p": "列明拟进行的工程、进场要求与施工顺序。对于有人居住的物业，会考虑如何围绕住户、租户与日常运作分阶段施工。", "proc.3.h": "交付清晰的成果。", "proc.3.p": "按既定范围完成工程，过程中保持进度沟通，注意与相邻饰面的衔接，并清晰交接已完成的工作。", "contact.eyebrow": "您的下一个项目", "contact.h2": "让您的物业<br>重回<br>正轨。", "contact.p": "正在筹划住宅或商业物业的工程？用一份简单的项目说明概述您的翻新、建造或维修需求，开始沟通。", "s.rem.h": "建筑修缮维修", "s.rem.p": "针对建筑缺陷与老化部位的维修，范围依据现场状况及相关顾问建议确定。", "s.rem.d": "混凝土与砌体维修 · 建筑外壳 · 缺陷整改", "s.wat.h": "渗水与防水", "s.wat.p": "处理渗漏及受影响的建筑构件，维修范围同时考虑进水源头与由此造成的损坏。", "s.wat.d": "阳台与湿区 · 密封胶与接缝 · 受潮饰面", "s.dam.h": "损毁维修与复原", "s.dam.p": "水浸、风暴、火灾或撞击损毁后的建筑复原。可商讨自费项目或已获批的保险维修范围。", "s.dam.d": "内墙饰面 · 木工与饰面 · 建筑复原", "s.str.h": "共有物业与物业保养", "s.str.p": "为业主委员会与物业经理提供计划性维修与保养工程，充分考虑进场安排、公共区域与有人居住的建筑。", "s.str.d": "公共物业 · 预防性维修 · 计划内升级", "s.res.h": "住宅建造与翻新", "s.res.p": "住宅建筑工程，涵盖翻新、改建、维修与复原。欢迎商讨改善现有住宅或打造新住宅空间的计划。", "s.res.d": "家居翻新 · 加建与改建 · 住宅维修", "s.com.h": "商业建造与翻新", "s.com.p": "协助现有物业服务于下一个用途的建筑工程与升级，从室内翻新到更大规模的商业项目。", "s.com.d": "商业装修 · 翻新改造 · 建筑升级", "opt.other": "其他", "f.name": "您的姓名", "f.email": "电子邮箱", "f.type": "项目类型", "f.loc": "项目地点", "f.details": "请介绍您的项目", "ph.loc": "城区或地区", "ph.details": "描述您的项目或维修需求、物业类型及期望时间…", "form.submit": "生成项目说明", "form.note": "下载一份项目说明副本。本网站不会发送或保存任何内容。待联系方式添加后，可直接咨询。", "status.sent": "您的项目说明已下载，可随时发送给 Veyr Group。", "doc.title": "VEYR Group — 住宅、商业与修缮建筑", "hero.copy": "位于 Carrum Downs 的建筑公司，服务墨尔本东南区——为自住业主、业主委员会与物业经理提供维修、翻新与修缮工程。", "hero.cta": "浏览我们的服务", "footer.tagline": "建筑、维修与修缮工程。", "contact.addr.label": "地址"} };
  var EN = {}, ENPH = {}, LANGS = ['en', 'zh'], KEY = 'veyr-lang';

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
      /* Offer the browser's own language, but never guess past these two. */
      var nav = (navigator.language || 'en').toLowerCase();
      if (nav.indexOf('zh') === 0) saved = 'zh';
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
