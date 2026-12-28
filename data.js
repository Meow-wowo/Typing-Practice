const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbzYL3uFiygnHSKMOJu9elbiTt689wfxQ3GnHmyoDqm2aqmx7PZfsStA4jwj05ieKTus/exec";

// 可愛動物 SVG 插圖庫（免外部圖片、免 Emoji）
const ANIMAL_SVGS = {
  cat: `<svg viewBox="0 0 80 80"><circle cx="40" cy="44" r="28" fill="#ffb066"/><polygon points="18,28 24,8 36,22" fill="#ffb066"/><polygon points="62,28 56,8 44,22" fill="#ffb066"/><polygon points="22,25 25,13 33,22" fill="#ffd6d6"/><polygon points="58,25 55,13 47,22" fill="#ffd6d6"/><rect x="33" y="18" width="4" height="10" rx="2" fill="#e67e22"/><rect x="43" y="18" width="4" height="10" rx="2" fill="#e67e22"/><circle cx="30" cy="44" r="3.8" fill="#3c342e"/><circle cx="50" cy="44" r="3.8" fill="#3c342e"/><circle cx="22" cy="50" r="5" fill="#ff9eb5" opacity="0.7"/><circle cx="58" cy="50" r="5" fill="#ff9eb5" opacity="0.7"/><polygon points="40,48 36,53 44,53" fill="#ff7675"/><path d="M35,56 Q40,61 45,56" stroke="#3c342e" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`,
  rabbit: `<svg viewBox="0 0 80 80"><ellipse cx="29" cy="22" rx="8" ry="18" fill="#fff" stroke="#e2d4c8" stroke-width="2"/><ellipse cx="51" cy="22" rx="8" ry="18" fill="#fff" stroke="#e2d4c8" stroke-width="2"/><ellipse cx="29" cy="22" rx="4" ry="11" fill="#ffc4d6"/><ellipse cx="51" cy="22" rx="4" ry="11" fill="#ffc4d6"/><circle cx="40" cy="48" r="24" fill="#fff" stroke="#e2d4c8" stroke-width="2"/><circle cx="32" cy="47" r="3.5" fill="#3c342e"/><circle cx="48" cy="47" r="3.5" fill="#3c342e"/><circle cx="24" cy="53" r="4.5" fill="#ffb3c6"/><circle cx="56" cy="53" r="4.5" fill="#ffb3c6"/><circle cx="40" cy="52" r="3" fill="#ff8fab"/><path d="M36,57 Q40,61 44,57" stroke="#3c342e" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`,
  fox: `<svg viewBox="0 0 80 80"><polygon points="16,32 22,8 38,24" fill="#f37a3a"/><polygon points="64,32 58,8 42,24" fill="#f37a3a"/><polygon points="21,28 24,14 33,24" fill="#fff"/><polygon points="59,28 56,14 47,24" fill="#fff"/><circle cx="40" cy="45" r="26" fill="#f37a3a"/><path d="M16,47 Q28,44 40,66 Q52,44 64,47 Q62,70 40,70 Q18,70 16,47 Z" fill="#fff"/><circle cx="30" cy="44" r="3.5" fill="#3c342e"/><circle cx="50" cy="44" r="3.5" fill="#3c342e"/><circle cx="40" cy="55" r="4" fill="#3c342e"/></svg>`,
  bear: `<svg viewBox="0 0 80 80"><circle cx="20" cy="24" r="10" fill="#a87654"/><circle cx="60" cy="24" r="10" fill="#a87654"/><circle cx="20" cy="24" r="5" fill="#d9b394"/><circle cx="60" cy="24" r="5" fill="#d9b394"/><circle cx="40" cy="45" r="27" fill="#a87654"/><ellipse cx="40" cy="53" rx="12" ry="9" fill="#f3dcc7"/><circle cx="30" cy="42" r="3.6" fill="#3c342e"/><circle cx="50" cy="42" r="3.6" fill="#3c342e"/><circle cx="40" cy="49" r="3.8" fill="#3c342e"/><path d="M36,55 Q40,59 44,55" stroke="#3c342e" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`,
  owl: `<svg viewBox="0 0 80 80"><circle cx="40" cy="44" r="26" fill="#7c68a6"/><polygon points="22,22 18,10 34,18" fill="#7c68a6"/><polygon points="58,22 62,10 46,18" fill="#7c68a6"/><circle cx="30" cy="41" r="11" fill="#fff"/><circle cx="50" cy="41" r="11" fill="#fff"/><circle cx="30" cy="41" r="5" fill="#3c342e"/><circle cx="50" cy="41" r="5" fill="#3c342e"/><polygon points="40,46 34,54 46,54" fill="#ffb84d"/></svg>`,
  dog: `<svg viewBox="0 0 80 80"><ellipse cx="16" cy="42" rx="9" ry="16" transform="rotate(-12 16 42)" fill="#d6a066"/><ellipse cx="64" cy="42" rx="9" ry="16" transform="rotate(12 64 42)" fill="#d6a066"/><circle cx="40" cy="44" r="26" fill="#f3d29e"/><circle cx="30" cy="42" r="3.8" fill="#3c342e"/><circle cx="50" cy="42" r="3.8" fill="#3c342e"/><ellipse cx="40" cy="54" rx="10" ry="7" fill="#fff6e6"/><circle cx="40" cy="50" r="3.8" fill="#3c342e"/><path d="M36,56 Q40,61 44,56" stroke="#3c342e" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`
};

const ICON_SVGS = {
  kb: `<svg viewBox="0 0 80 60"><rect x="6" y="10" width="68" height="40" rx="10" fill="#d6eaff" stroke="#55aef0" stroke-width="3"/><rect x="14" y="18" width="10" height="8" rx="3" fill="#fff"/><rect x="28" y="18" width="10" height="8" rx="3" fill="#fff"/><rect x="42" y="18" width="10" height="8" rx="3" fill="#fff"/><rect x="56" y="18" width="10" height="8" rx="3" fill="#fff"/><rect x="20" y="34" width="40" height="8" rx="4" fill="#ff8a5b"/></svg>`,
  apple: `<svg viewBox="0 0 80 60"><path d="M40,14 Q45,5 52,8" stroke="#6c4d35" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="47" cy="12" rx="7" ry="4" fill="#4fb89b"/><circle cx="34" cy="34" r="16" fill="#ff6b6b"/><circle cx="46" cy="34" r="16" fill="#ff6b6b"/><ellipse cx="30" cy="28" rx="4" ry="7" fill="#ff9e9e" opacity="0.6"/></svg>`,
  bubble: `<svg viewBox="0 0 80 60"><circle cx="28" cy="34" r="18" fill="#c7eaff" stroke="#55aef0" stroke-width="3"/><circle cx="52" cy="24" r="13" fill="#ffd9e8" stroke="#f284b6" stroke-width="3"/><circle cx="56" cy="44" r="9" fill="#d8f7e6" stroke="#4fb89b" stroke-width="2.5"/></svg>`,
  catfish: `<svg viewBox="0 0 90 60"><circle cx="28" cy="32" r="18" fill="#ffb066"/><polygon points="14,22 18,8 28,18" fill="#ffb066"/><polygon points="42,22 38,8 28,18" fill="#ffb066"/><circle cx="23" cy="31" r="2.6" fill="#3c342e"/><circle cx="33" cy="31" r="2.6" fill="#3c342e"/><ellipse cx="64" cy="32" rx="14" ry="9" fill="#55aef0"/><polygon points="76,32 86,24 86,40" fill="#55aef0"/><circle cx="57" cy="30" r="2" fill="#fff"/></svg>`,
  scroll: `<svg viewBox="0 0 80 60"><rect x="14" y="12" width="52" height="36" rx="8" fill="#fff1cc" stroke="#e5a93c" stroke-width="3"/><line x1="24" y1="24" x2="56" y2="24" stroke="#c98b24" stroke-width="3" stroke-linecap="round"/><line x1="24" y1="34" x2="48" y2="34" stroke="#c98b24" stroke-width="3" stroke-linecap="round"/></svg>`,
  star: `<svg viewBox="0 0 24 24" width="42" height="42"><path fill="#f59e0b" stroke="#d97706" stroke-width="1" d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14 2 9.27l7.1-1.01z"/></svg>`
};

// 大千式注音＋英文鍵盤對照
const ZHUYIN_MAP = {
  q:"ㄆ", w:"ㄊ", e:"ㄍ", r:"ㄐ", t:"ㄔ", y:"ㄗ", u:"ㄧ", i:"ㄛ", o:"ㄝ", p:"ㄣ",
  a:"ㄇ", s:"ㄋ", d:"ㄎ", f:"ㄑ", g:"ㄕ", h:"ㄘ", j:"ㄨ", k:"ㄜ", l:"ㄠ", ";":"ㄤ",
  z:"ㄈ", x:"ㄌ", c:"ㄏ", v:"ㄒ", b:"ㄖ", n:"ㄙ", m:"ㄩ", ",":"ㄝ", ".":"ㄡ", "/":"ㄥ",
  "1":"ㄅ", "2":"ㄉ", "3":"ˇ", "4":"ˋ", "5":"ㄓ", "6":"ˊ", "7":"˙", "8":"ㄚ", "9":"ㄞ", "0":"ㄢ"
};
const KB_ROWS = [
  ["1","2","3","4","5","6","7","8","9","0"],
  ["q","w","e","r","t","y","u","i","o","p"],
  ["a","s","d","f","g","h","j","k","l",";"],
  ["z","x","c","v","b","n","m",",","."],
  [" "]
];
const FINGER_MAP = {
  "1":"f-pinky", q:"f-pinky", a:"f-pinky", z:"f-pinky", "0":"f-pinky", p:"f-pinky", ";":"f-pinky",
  "2":"f-ring", w:"f-ring", s:"f-ring", x:"f-ring", "9":"f-ring", o:"f-ring", l:"f-ring", ".":"f-ring",
  "3":"f-mid", e:"f-mid", d:"f-mid", c:"f-mid", "8":"f-mid", i:"f-mid", k:"f-mid", ",":"f-mid",
  "4":"f-index", "5":"f-index", r:"f-index", f:"f-index", v:"f-index", t:"f-index", g:"f-index", b:"f-index",
  "6":"f-index", "7":"f-index", y:"f-index", h:"f-index", n:"f-index", u:"f-index", j:"f-index", m:"f-index",
  " ":"f-thumb"
};

const QUESTION_BANK = {
  en: {
    levels: [
      {
        id: "en_home", title: "基準鍵位練習", icon: "kb",
        desc: "熟悉食指 F、J 定位鍵與基本英文字母。", tag: "初階・指法",
        items: [
          { text: "asdf", hint: "左手四根手指" }, { text: "jkl;", hint: "右手四根手指" },
          { text: "fall", hint: "秋天／掉落" }, { text: "dad", hint: "爸爸" },
          { text: "ask", hint: "詢問" }, { text: "salad", hint: "沙拉" }
        ]
      },
      {
        id: "en_words", title: "動物與水果單字", icon: "apple",
        desc: "國小必學的生活英文單字。", tag: "初階・單字",
        items: [
          { text: "cat", hint: "貓咪" }, { text: "dog", hint: "小狗" },
          { text: "rabbit", hint: "兔子" }, { text: "bear", hint: "小熊" },
          { text: "apple", hint: "蘋果" }, { text: "happy", hint: "快樂" }
        ]
      },
      {
        id: "en_sentences", title: "實用短句練習", icon: "scroll",
        desc: "練習空白鍵、大小寫與標點。", tag: "中階・句子",
        items: [
          { text: "I love cats.", hint: "我喜歡貓咪。" },
          { text: "Good morning!", hint: "早安！" },
          { text: "Have a nice day.", hint: "祝你有美好的一天。" },
          { text: "Let us play together.", hint: "我們一起玩吧。" }
        ]
      },
      {
        id: "en_proverbs", title: "趣味英文俗諺", icon: "scroll",
        desc: "邊練打字邊學生活智慧！", tag: "進階・俗諺",
        items: [
          { text: "Time flies.", hint: "光陰似箭。" },
          { text: "Better late than never.", hint: "遲到總比不到好。" },
          { text: "Practice makes perfect.", hint: "熟能生巧。" }
        ]
      }
    ],
    gamePool: ["cat","dog","fox","owl","fish","bear","frog","duck","apple","mango","lemon","grape","happy","smile","star","cloud"]
  },
  zh: {
    levels: [
      {
        id: "zh_keys", title: "注音鍵位基礎", icon: "kb",
        desc: "練習聲母與韻母位置，輸入注音符號按 Enter！", tag: "初階・注音鍵位",
        isKeyDrill: true,
        items: [
          { text: "ㄅ", key: "1", hint: "數字鍵 1（左手小指）" },
          { text: "ㄆ", key: "q", hint: "英文鍵 Q（左手小指）" },
          { text: "ㄇ", key: "a", hint: "英文鍵 A（左手小指）" },
          { text: "ㄈ", key: "z", hint: "英文鍵 Z（左手小指）" },
          { text: "ㄉ", key: "2", hint: "數字鍵 2（左手無名指）" },
          { text: "ㄊ", key: "w", hint: "英文鍵 W（左手無名指）" },
          { text: "ㄋ", key: "s", hint: "英文鍵 S（左手無名指）" },
          { text: "ㄌ", key: "x", hint: "英文鍵 X（左手無名指）" },
          { text: "ㄧ", key: "u", hint: "英文鍵 U（右手食指）" },
          { text: "ㄨ", key: "j", hint: "英文鍵 J（右手食指）" },
          { text: "ㄩ", key: "m", hint: "英文鍵 M（右手食指）" }
        ]
      },
      {
        id: "zh_words", title: "常用生活詞語", icon: "apple",
        desc: "選字完成後按 Enter 送出！", tag: "初階・單詞",
        items: [
          { text: "快樂", hint: "開心、喜悅" }, { text: "朋友", hint: "一起玩的好夥伴" },
          { text: "學校", hint: "上課學習的地方" }, { text: "彩虹", hint: "雨後天空的七色彩帶" },
          { text: "小貓", hint: "喵喵叫的可愛動物" }, { text: "加油", hint: "鼓勵別人努力" }
        ]
      },
      {
        id: "zh_idioms", title: "趣味成語挑戰", icon: "scroll",
        desc: "邊練中文打字邊認識成語！", tag: "中階・成語",
        items: [
          { text: "畫蛇添足", hint: "多此一舉，反而弄巧成拙" },
          { text: "守株待兔", hint: "不努力只等好運降臨" },
          { text: "一舉兩得", hint: "做一件事同時得到兩種好處" },
          { text: "井底之蛙", hint: "見識短淺的人" }
        ]
      },
      {
        id: "zh_proverbs", title: "俗諺與短句", icon: "scroll",
        desc: "有趣又實用的台灣與中文俗諺。", tag: "進階・俗諺",
        items: [
          { text: "早起的鳥兒有蟲吃", hint: "勤勞的人能先得到機會" },
          { text: "一分耕耘一分收穫", hint: "付出多少努力就有多少成果" },
          { text: "小貓咪最喜歡吃魚。", hint: "喵喵喵～" }
        ]
      }
    ],
    gamePool: ["小貓","小魚","蘋果","西瓜","彩虹","星星","快樂","微笑","太陽","白雲","蝴蝶","兔子","森林","魔法","加油"]
  }
};