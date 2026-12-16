/* Advertising choice for Google AdSense. The library loads only after Allow. */
(function () {
  var KEY = "sp-ads";
  var CLIENT = "ca-pub-8721719872183277";
  var SRC = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + CLIENT;

  var COPY = {
    en: {
      text: "This site uses Google AdSense. Google and other advertising vendors use cookies to serve ads, to limit how often an ad is shown, to measure them, and, if you allow it, to personalize ads from visits to this site and other sites. Refusing leaves the pages usable and keeps those advertising cookies off.",
      allow: "Allow ads",
      deny: "Refuse",
      privacy: "Privacy",
      settings: "Google Ads Settings",
      change: "Ad choices"
    },
    pt: {
      text: "Este site usa o Google AdSense. O Google e outros fornecedores de anúncios usam cookies para exibir anúncios, limitar a frequência, medi-los e, se você permitir, personalizar anúncios com base em visitas a este site e a outros. Recusar mantém as páginas utilizáveis e esses cookies de publicidade desligados.",
      allow: "Permitir anúncios",
      deny: "Recusar",
      privacy: "Privacidade",
      settings: "Configurações de anúncios do Google",
      change: "Opções de anúncios"
    },
    es: {
      text: "Este sitio usa Google AdSense. Google y otros proveedores de anuncios usan cookies para mostrar anuncios, limitar la frecuencia, medirlos y, si lo permites, personalizarlos según visitas a este sitio y a otros. Rechazar deja las páginas usables y esos cookies publicitarios apagados.",
      allow: "Permitir anuncios",
      deny: "Rechazar",
      privacy: "Privacidad",
      settings: "Configuración de anuncios de Google",
      change: "Opciones de anuncios"
    },
    fr: {
      text: "Ce site utilise Google AdSense. Google et d’autres régies utilisent des cookies pour diffuser des annonces, limiter leur fréquence, les mesurer et, si vous l’acceptez, les personnaliser selon les visites sur ce site et d’autres. Refuser laisse les pages utilisables et ces cookies publicitaires éteints.",
      allow: "Autoriser les annonces",
      deny: "Refuser",
      privacy: "Confidentialité",
      settings: "Paramètres des annonces Google",
      change: "Choix des annonces"
    },
    de: {
      text: "Diese Website nutzt Google AdSense. Google und andere Werbeanbieter verwenden Cookies, um Anzeigen auszuliefern, ihre Häufigkeit zu begrenzen, sie zu messen und, wenn Sie zustimmen, anhand von Besuchen auf dieser und anderen Websites zu personalisieren. Ablehnen lässt die Seiten nutzbar und diese Werbe-Cookies aus.",
      allow: "Anzeigen erlauben",
      deny: "Ablehnen",
      privacy: "Datenschutz",
      settings: "Google-Anzeigeneinstellungen",
      change: "Anzeigenauswahl"
    },
    it: {
      text: "Questo sito usa Google AdSense. Google e altri fornitori usano cookie per mostrare annunci, limitarne la frequenza, misurarli e, se acconsenti, personalizzarli in base alle visite su questo sito e su altri. Rifiutare lascia le pagine usabili e quei cookie pubblicitari spenti.",
      allow: "Consenti gli annunci",
      deny: "Rifiuta",
      privacy: "Privacy",
      settings: "Impostazioni annunci Google",
      change: "Scelte annunci"
    },
    nl: {
      text: "Deze site gebruikt Google AdSense. Google en andere advertentiepartijen gebruiken cookies om advertenties te tonen, de frequentie te beperken, ze te meten en, als je dat toestaat, te personaliseren op basis van bezoeken aan deze en andere sites. Weigeren laat de pagina’s bruikbaar en die advertentiecookies uit.",
      allow: "Advertenties toestaan",
      deny: "Weigeren",
      privacy: "Privacy",
      settings: "Google-advertentie-instellingen",
      change: "Advertentiekeuze"
    },
    pl: {
      text: "Ta strona używa Google AdSense. Google i inni dostawcy reklam używają plików cookie, aby wyświetlać reklamy, ograniczać ich częstość, mierzyć je i, jeśli się zgodzisz, personalizować na podstawie wizyt na tej i innych stronach. Odmowa zostawia strony użyteczne i wyłącza te reklamowe cookie.",
      allow: "Zezwól na reklamy",
      deny: "Odmów",
      privacy: "Prywatność",
      settings: "Ustawienia reklam Google",
      change: "Wybór reklam"
    },
    ru: {
      text: "Сайт использует Google AdSense. Google и другие рекламные сервисы применяют cookie, чтобы показывать объявления, ограничивать частоту, измерять их и, если вы разрешите, подбирать их по посещениям этого и других сайтов. Отказ оставляет страницы рабочими и не включает эти рекламные cookie.",
      allow: "Разрешить рекламу",
      deny: "Отклонить",
      privacy: "Конфиденциальность",
      settings: "Настройки рекламы Google",
      change: "Выбор рекламы"
    },
    uk: {
      text: "Сайт використовує Google AdSense. Google та інші рекламні сервіси застосовують cookie, щоб показувати оголошення, обмежувати частоту, вимірювати їх і, якщо ви дозволите, добирати їх за відвідуваннями цього й інших сайтів. Відмова лишає сторінки робочими і не вмикає ці рекламні cookie.",
      allow: "Дозволити рекламу",
      deny: "Відхилити",
      privacy: "Конфіденційність",
      settings: "Налаштування реклами Google",
      change: "Вибір реклами"
    },
    tr: {
      text: "Bu site Google AdSense kullanır. Google ve diğer reklam sağlayıcıları, reklam göstermek, sıklığı sınırlamak, ölçmek ve izin verirseniz bu site ve diğer sitelerdeki ziyaretlere göre kişiselleştirmek için çerez kullanır. Reddetmek sayfaları kullanılabilir bırakır ve bu reklam çerezlerini kapalı tutar.",
      allow: "Reklamlara izin ver",
      deny: "Reddet",
      privacy: "Gizlilik",
      settings: "Google reklam ayarları",
      change: "Reklam seçimi"
    },
    ar: {
      text: "يستخدم هذا الموقع Google AdSense. تستخدم Google وجهات إعلانية أخرى ملفات تعريف الارتباط لعرض الإعلانات والحد من تكرارها وقياسها، وإذا سمحت، لتخصيصها حسب زياراتك لهذا الموقع ومواقع أخرى. الرفض يبقي الصفحات قابلة للاستخدام ويبقي ملفات تعريف ارتباط الإعلانات مطفأة.",
      allow: "السماح بالإعلانات",
      deny: "رفض",
      privacy: "الخصوصية",
      settings: "إعدادات إعلانات Google",
      change: "خيارات الإعلانات"
    },
    hi: {
      text: "यह साइट Google AdSense इस्तेमाल करती है। Google और अन्य विज्ञापन विक्रेता कुकीज़ से विज्ञापन दिखाते हैं, उनकी आवृत्ति सीमित करते हैं, उन्हें मापते हैं, और अनुमति पर इस साइट और दूसरी साइटों की विज़िट से उन्हें वैयक्तिक बनाते हैं। मना करने पर पेज चलते रहते हैं और ये विज्ञापन कुकीज़ बंद रहती हैं।",
      allow: "विज्ञापनों की अनुमति दें",
      deny: "मना करें",
      privacy: "गोपनीयता",
      settings: "Google विज्ञापन सेटिंग",
      change: "विज्ञापन विकल्प"
    },
    id: {
      text: "Situs ini memakai Google AdSense. Google dan vendor iklan lain memakai cookie untuk menayangkan iklan, membatasi frekuensi, mengukurnya, dan, jika Anda mengizinkan, mempersonalisasikannya dari kunjungan ke situs ini dan situs lain. Menolak membuat halaman tetap bisa dipakai dan cookie iklan itu tetap mati.",
      allow: "Izinkan iklan",
      deny: "Tolak",
      privacy: "Privasi",
      settings: "Setelan iklan Google",
      change: "Pilihan iklan"
    },
    th: {
      text: "ไซต์นี้ใช้ Google AdSense. Google และผู้ให้บริการโฆษณารายอื่นใช้คุกกี้เพื่อแสดงโฆษณา จำกัดความถี่ วัดผล และหากคุณอนุญาต จะปรับโฆษณาตามการเข้าชมไซต์นี้และไซต์อื่น การปฏิเสธยังให้เปิดหน้าได้ และคุกกี้โฆษณาเหล่านั้นจะไม่ทำงาน",
      allow: "อนุญาตโฆษณา",
      deny: "ปฏิเสธ",
      privacy: "ความเป็นส่วนตัว",
      settings: "การตั้งค่าโฆษณา Google",
      change: "ตัวเลือกโฆษณา"
    },
    vi: {
      text: "Trang này dùng Google AdSense. Google và các bên quảng cáo khác dùng cookie để hiển thị quảng cáo, giới hạn tần suất, đo lường, và nếu bạn cho phép thì cá nhân hóa theo lượt truy cập trang này và trang khác. Từ chối vẫn để các trang dùng được và không bật các cookie quảng cáo đó.",
      allow: "Cho phép quảng cáo",
      deny: "Từ chối",
      privacy: "Quyền riêng tư",
      settings: "Cài đặt quảng cáo Google",
      change: "Lựa chọn quảng cáo"
    },
    ja: {
      text: "このサイトは Google AdSense を使います。Google と他の広告事業者が、広告の配信、表示回数の上限、測定、そして許可した場合にはこのサイトや他のサイトへの訪問に基づく広告のカスタマイズのために Cookie を使います。拒否してもページは使え、それらの広告 Cookie は入りません。",
      allow: "広告を許可",
      deny: "拒否",
      privacy: "プライバシー",
      settings: "Google 広告の設定",
      change: "広告の選択"
    },
    ko: {
      text: "이 사이트는 Google AdSense를 사용합니다. Google과 다른 광고 업체는 광고를 제공하고, 빈도를 제한하고, 측정하고, 허용하면 이 사이트와 다른 사이트 방문을 바탕으로 맞춤 광고를 내기 위해 쿠키를 사용합니다. 거절해도 페이지는 쓸 수 있고 그 광고 쿠키는 켜지지 않습니다.",
      allow: "광고 허용",
      deny: "거부",
      privacy: "개인정보",
      settings: "Google 광고 설정",
      change: "광고 선택"
    },
    "zh-hans": {
      text: "本站使用 Google AdSense。Google 和其他广告供应商使用 Cookie 来投放广告、限制展示次数、衡量效果，并在你允许时根据对本站和其他网站的访问来个性化广告。拒绝后页面仍可使用，这些广告 Cookie 不会启用。",
      allow: "允许广告",
      deny: "拒绝",
      privacy: "隐私",
      settings: "Google 广告设置",
      change: "广告选择"
    },
    "zh-hant": {
      text: "本站使用 Google AdSense。Google 和其他廣告供應商使用 Cookie 來放送廣告、限制顯示次數、衡量效果，並在你允許時依照對本站和其他網站的造訪來個人化廣告。拒絕後頁面仍可使用，這些廣告 Cookie 不會啟用。",
      allow: "允許廣告",
      deny: "拒絕",
      privacy: "隱私",
      settings: "Google 廣告設定",
      change: "廣告選擇"
    }
  };

  function pack() {
    var lang = (document.documentElement.lang || "en").toLowerCase();
    if (lang.indexOf("zh-hant") === 0 || lang === "zh-tw" || lang === "zh-hk") return COPY["zh-hant"];
    if (lang.indexOf("zh") === 0) return COPY["zh-hans"];
    if (lang.indexOf("pt") === 0) return COPY.pt;
    if (lang.indexOf("es") === 0) return COPY.es;
    var two = lang.slice(0, 2);
    return COPY[two] || COPY.en;
  }

  function choice() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function save(value) {
    try { localStorage.setItem(KEY, value); } catch (e) {}
  }

  function loadAds() {
    if (window.__spAdsLoaded) return;
    window.__spAdsLoaded = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = SRC;
    s.crossOrigin = "anonymous";
    s.onload = function () {
      document.querySelectorAll("ins.adsbygoogle").forEach(function (el) {
        if (el.getAttribute("data-sp-pushed")) return;
        el.setAttribute("data-sp-pushed", "1");
        try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (err) {}
      });
    };
    document.head.appendChild(s);
  }

  function hideSlots() {
    document.querySelectorAll(".adslot").forEach(function (el) { el.hidden = true; });
  }

  function showSlots() {
    document.querySelectorAll(".adslot").forEach(function (el) { el.hidden = false; });
  }

  function removeSlots() {
    document.querySelectorAll(".adslot").forEach(function (el) { el.remove(); });
  }

  function closeBanner() {
    var bar = document.getElementById("sp-consent");
    if (bar) bar.remove();
  }

  function showChange() {
    if (document.getElementById("sp-ads-pref")) return;
    var c = pack();
    var b = document.createElement("button");
    b.id = "sp-ads-pref";
    b.type = "button";
    b.textContent = c.change;
    b.addEventListener("click", function () {
      try { localStorage.removeItem(KEY); } catch (e) {}
      location.reload();
    });
    document.body.appendChild(b);
  }

  function showBanner() {
    if (document.getElementById("sp-consent")) return;
    var c = pack();
    var bar = document.createElement("div");
    bar.id = "sp-consent";
    bar.setAttribute("role", "dialog");
    bar.setAttribute("aria-label", c.change);
    var p = document.createElement("p");
    p.textContent = c.text;
    var actions = document.createElement("div");
    actions.className = "sp-actions";
    var allow = document.createElement("button");
    allow.type = "button";
    allow.className = "pri";
    allow.textContent = c.allow;
    allow.addEventListener("click", function () {
      save("allow");
      closeBanner();
      showSlots();
      loadAds();
      showChange();
    });
    var deny = document.createElement("button");
    deny.type = "button";
    deny.textContent = c.deny;
    deny.addEventListener("click", function () {
      save("deny");
      removeSlots();
      closeBanner();
      showChange();
    });
    var privacy = document.createElement("a");
    privacy.href = "/privacy.html";
    privacy.textContent = c.privacy;
    var settings = document.createElement("a");
    settings.href = "https://adssettings.google.com";
    settings.target = "_blank";
    settings.rel = "noopener";
    settings.textContent = c.settings;
    actions.appendChild(allow);
    actions.appendChild(deny);
    actions.appendChild(privacy);
    actions.appendChild(settings);
    bar.appendChild(p);
    bar.appendChild(actions);
    document.body.appendChild(bar);
  }

  var current = choice();
  if (current === "allow") {
    loadAds();
    showChange();
  } else if (current === "deny") {
    removeSlots();
    showChange();
  } else {
    hideSlots();
    showBanner();
  }
})();
