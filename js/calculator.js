// ============================================================
// CONFIG: Reza-r WhatsApp number ekhane bosan (country code shoho,
// shudhu digit, jemon "8801XXXXXXXXX"). Khali thakle button
// Facebook Messenger-e niye jabe.
// ============================================================
const REZA_WHATSAPP = "8801821736998";
const MESSENGER_URL = "https://m.me/businessgrowthwithreza";

(function () {
  var budgetRange = document.getElementById("budgetRange");
  var budgetInput = document.getElementById("budgetInput");
  var businessType = document.getElementById("businessType");
  var objective = document.getElementById("objective");
  var days = document.getElementById("days");
  var area = document.getElementById("area");
  var vatToggle = document.getElementById("vatToggle");
  if (!budgetRange) return;

  // Conservative Bangladesh ranges (BDT). CPM = cost per 1,000 people reached.
  var CPM = {
    messages: [80, 180],
    sales: [120, 260],
    leads: [100, 220],
    growth: [40, 100]
  };
  // Cost per result (message / order / lead / follower), BDT.
  var CPR = {
    messages: [15, 60],
    sales: [80, 300],
    leads: [60, 200],
    growth: [5, 25]
  };
  var AREA_FACTOR = { local: 0.85, division: 1, national: 1.15 };
  var TYPE_FACTOR = {
    ecommerce: 1, localservice: 0.95, restaurant: 0.9,
    education: 1.05, realestate: 3, other: 1
  };

  var CREATIVE = {
    ecommerce: {
      title: "Product-in-use short video + offer static",
      points: [
        "পণ্য ব্যবহারের ১৫–৩০ সেকেন্ডের ভিডিও — সমস্যা → সমাধান → দাম ও অর্ডার বাটন",
        "অফারসহ static ছবি দিয়ে retargeting — যারা দেখেছে কিন্তু কেনেনি",
        "Copy angle: ক্যাশ অন ডেলিভারি, সারাদেশে ডেলিভারি, সীমিত স্টক"
      ]
    },
    localservice: {
      title: "Before/after + review + call button",
      points: [
        "কাজের আগে-পরের ছবি/ভিডিও — ফলাফল চোখে দেখা যায় এমন",
        "কাস্টমার review ও এলাকার নামসহ copy — কাছের মানুষের বিশ্বাস বাড়ে",
        "Copy angle: আজই কল করুন, ফ্রি পরিদর্শন/কোটেশন, দ্রুত সার্ভিস"
      ]
    },
    restaurant: {
      title: "Food close-up video + menu offer",
      points: [
        "খাবারের close-up ভিডিও — ধোঁয়া ওঠা, সিজলিং সাউন্ড, প্রথম ৩ সেকেন্ডেই আকর্ষণ",
        "মেনু অফার static — সেট মেনু/ডিসকাউন্ট, দামসহ",
        "Copy angle: আজকের অফার, হোম ডেলিভারি, পরিবার নিয়ে আসুন"
      ]
    },
    education: {
      title: "Teacher talking-head + result proof",
      points: [
        "শিক্ষকের মুখে সরাসরি কথা — কী শিখবেন, কার জন্য, কত দিনে",
        "শিক্ষার্থীর result/সার্টিফিকেট/সফলতার প্রমাণ",
        "Copy angle: ফ্রি ডেমো ক্লাস, ভর্তি চলছে, সীমিত সিট"
      ]
    },
    realestate: {
      title: "Property walkthrough video + location proof",
      points: [
        "ফ্ল্যাট/প্লটের walkthrough ভিডিও — লোকেশন, সাইজ, দাম স্পষ্ট করে",
        "মানচিত্র ও আশেপাশের সুবিধা (স্কুল, বাজার, রাস্তা) দেখানো static",
        "Copy angle: সরাসরি মালিক, কাগজপত্র পরিষ্কার, আজই দেখে যান"
      ]
    },
    other: {
      title: "Problem → solution video + offer static",
      points: [
        "কাস্টমারের সমস্যা দিয়ে শুরু, আপনার সমাধান দেখানো ছোট ভিডিও",
        "অফার ও যোগাযোগসহ পরিষ্কার static ছবি",
        "Copy angle: কেন আপনিই সেরা, দাম ও সুবিধা এক লাইনে"
      ]
    }
  };

  var LABELS = {
    business: {
      ecommerce: "ই-কমার্স / অনলাইন শপ", localservice: "লোকাল সার্ভিস",
      restaurant: "রেস্টুরেন্ট / খাবার", education: "শিক্ষা / কোচিং",
      realestate: "রিয়েল এস্টেট", other: "অন্যান্য ব্যবসা"
    },
    objective: {
      messages: "মেসেজ পাওয়া", sales: "বিক্রি / অর্ডার",
      leads: "কল / লিড", growth: "পেজ গ্রোথ"
    },
    area: {
      local: "নিজের উপজেলা / জেলা", division: "বিভাগ",
      national: "সারা বাংলাদেশ"
    },
    result: {
      messages: "মেসেজ", sales: "অর্ডার", leads: "লিড / কল", growth: "নতুন ফলোয়ার"
    }
  };

  function fmt(n) {
    return Math.round(n).toLocaleString("en-IN");
  }
  function rangeText(lo, hi) {
    return fmt(lo) + " – " + fmt(hi);
  }

  function calculate() {
    var budget = Math.min(200000, Math.max(3000, Number(budgetInput.value) || 3000));
    var type = businessType.value;
    var obj = objective.value;
    var d = Number(days.value);
    var ar = area.value;
    var vatOn = vatToggle.checked;

    var vat = vatOn ? budget * 0.15 : 0;
    var total = budget + vat;
    var daily = budget / d;

    var factor = AREA_FACTOR[ar] * TYPE_FACTOR[type];
    var cpmLo = CPM[obj][0] * factor, cpmHi = CPM[obj][1] * factor;
    // Reach: impressions adjusted for repeat views (frequency ~1.4)
    var reachLo = budget / cpmHi * 1000 / 1.4;
    var reachHi = budget / cpmLo * 1000 / 1.4;

    var cprLo = CPR[obj][0] * factor, cprHi = CPR[obj][1] * factor;
    var resLo = budget / cprHi, resHi = budget / cprLo;

    document.getElementById("outBudget").textContent = "৳" + fmt(budget);
    document.getElementById("outVat").textContent = vatOn ? "৳" + fmt(vat) : "৳0 (VAT ধরা হয়নি)";
    document.getElementById("outTotal").textContent = "৳" + fmt(total);
    document.getElementById("outDaily").textContent = "৳" + fmt(daily) + " / দিন (" + d + " দিন)";
    document.getElementById("outReach").textContent = rangeText(reachLo, reachHi) + " জন";
    document.getElementById("outResultLabel").textContent =
      "আনুমানিক " + LABELS.result[obj] + " আসতে পারে";
    document.getElementById("outResult").textContent = rangeText(resLo, resHi) + "টি";
    document.getElementById("outCpr").textContent =
      "প্রতি " + LABELS.result[obj] + " খরচ আনুমানিক ৳" + rangeText(cprLo, cprHi);

    var creative = CREATIVE[type];
    document.getElementById("creativeTitle").textContent = creative.title;
    document.getElementById("creativeList").innerHTML =
      creative.points.map(function (p) { return "<li>" + p + "</li>"; }).join("");

    var summary =
      "আসসালামু আলাইকুম, আমি Ads Budget Calculator থেকে হিসাব করে মেসেজ দিচ্ছি।\n" +
      "ব্যবসার ধরন: " + LABELS.business[type] + "\n" +
      "লক্ষ্য: " + LABELS.objective[obj] + "\n" +
      "এলাকা: " + LABELS.area[ar] + "\n" +
      "মেয়াদ: " + d + " দিন\n" +
      "বিজ্ঞাপন বাজেট: ৳" + fmt(budget) + "\n" +
      "VAT (15%): " + (vatOn ? "৳" + fmt(vat) : "ধরা হয়নি") + "\n" +
      "মোট খরচ: ৳" + fmt(total) + "\n" +
      "আনুমানিক Reach: " + rangeText(reachLo, reachHi) + " জন\n" +
      "আনুমানিক " + LABELS.result[obj] + ": " + rangeText(resLo, resHi) + "টি\n" +
      "সাজেস্ট করা Creative: " + creative.title + "\n" +
      "এই বাজেটে ক্যাম্পেইন শুরু করতে চাই। বিস্তারিত জানাবেন প্লিজ।";

    var btn = document.getElementById("sendBtn");
    var copyBtn = document.getElementById("copyBtn");
    if (REZA_WHATSAPP) {
      btn.href = "https://wa.me/" + REZA_WHATSAPP + "?text=" + encodeURIComponent(summary);
      btn.textContent = "WhatsApp-এ বাজেটসহ মেসেজ পাঠান";
      copyBtn.style.display = "none";
    } else {
      btn.href = MESSENGER_URL;
      btn.textContent = "Messenger-এ বাজেটসহ মেসেজ পাঠান";
      copyBtn.style.display = "";
      copyBtn.onclick = function () {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(summary).then(function () {
            copyBtn.textContent = "কপি হয়েছে ✓ Messenger-এ পেস্ট করুন";
          });
        }
      };
    }
    return { budget: budget, vat: vat, total: total, reachLo: reachLo, reachHi: reachHi, resLo: resLo, resHi: resHi, summary: summary };
  }

  budgetRange.addEventListener("input", function () {
    budgetInput.value = budgetRange.value;
    calculate();
  });
  budgetInput.addEventListener("input", function () {
    var v = Number(budgetInput.value) || 3000;
    budgetRange.value = Math.min(200000, Math.max(3000, v));
    calculate();
  });
  [businessType, objective, days, area, vatToggle].forEach(function (el) {
    el.addEventListener("change", calculate);
  });

  calculate();
  // Exposed for local verification tests only.
  window.__calcTest = calculate;
})();
