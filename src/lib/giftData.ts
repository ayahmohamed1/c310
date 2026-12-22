// ============================================================
// 🎁 GIFT DATA — EDIT HERE to add or change customer content
// ============================================================
// Each key is the URL slug: /gift/aya → id = "aya"
// ============================================================

export interface GiftData {
  name: string;           // Shown in the intro "Make a wish, [name]!"
  senderName?: string;    // Signature at the bottom of the letter (e.g., "Aya ✨")
  envelopeImage: string;  // Path inside /public — the envelope image
  birthdayImage: string;  // Path inside /public — the main birthday card image
  message: string;        // The birthday message (supports \n for line breaks)
  musicUrl?: string;      // Optional: URL to a background music mp3
  accentColor?: string;   // Optional: custom accent color (default: #38bdf8)
}

// ============================================================
// CUSTOMER DATA
// ============================================================
const giftData: Record<string, GiftData> = {

  // ----------------------------------------------------------
  // CUSTOMER: Aya
  // Link: yourdomain.com/gift/aya
  // ----------------------------------------------------------
  aya: {
    name: "yassin",                                     // اسم مستلم الهدية
    senderName: "your love",                                   // التوقيع في آخر الرسالة (اختياري)
    envelopeImage: "/images/envelope-aya.png",           // صورة الظرف
    birthdayImage: "/images/birthday-aya.png",           // صورة الهدية النهائية
    accentColor: "#38bdf8",                              // اللون الأزرق الفاتح المتوافق مع التصميم الجديد
    musicUrl: "",                                        // رابط الموسيقى هنا
    message: `HAPPY BIRTHDAY TO MY BABYYY 🫶🏻🫶🏻I hope life is extra good to you this year because you genuinely deserve all the best things. I just want you to know how much I appreciate having you in my life. I appreciate the little things you do, your effort, your love, and just the person you are. I admire the way you carry yourself, your mindset, and the kind of man you’re growing into. I’m literally so proud of you, and I hope you never forget how much potential you have and how capable you are of achieving anything you set your mind to. I’ll always be rooting for you, hyping you up, celebrating your wins, and having your back even when things get tough. You deserve a year full of good surprises, big wins, peace of mind, and everything you’ve been wishing for. I’m genuinely grateful for you, and I hope I make you feel even a little as appreciated as you make me feel. Love youuu, enjoy your day my mannn!! ❤️`,
  },

};

export default giftData;
