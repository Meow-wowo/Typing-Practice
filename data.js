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
          { text: "asdf", hint: "左手基準列" }, { text: "jkl;", hint: "右手基準列" },
          { text: "fall", hint: "秋天／掉落" }, { text: "dad", hint: "爸爸" },
          { text: "sad", hint: "難過" }, { text: "ask", hint: "詢問" },
          { text: "glad", hint: "高興" }, { text: "flask", hint: "燒瓶" },
          { text: "salad", hint: "沙拉" }, { text: "flag", hint: "旗幟" },
          { text: "desk", hint: "書桌" }, { text: "hand", hint: "手" },
          { text: "land", hint: "陸地" }, { text: "sand", hint: "沙子" }
        ]
      },
      {
        id: "en_words", title: "動物與生活單字", icon: "apple",
        desc: "國小必學的動物、水果與日常單字。", tag: "初階・單字",
        items: [
          { text: "cat", hint: "貓咪" }, { text: "dog", hint: "小狗" },
          { text: "rabbit", hint: "兔子" }, { text: "bear", hint: "小熊" },
          { text: "fox", hint: "狐狸" }, { text: "tiger", hint: "老虎" },
          { text: "panda", hint: "熊貓" }, { text: "duck", hint: "鴨子" },
          { text: "frog", hint: "青蛙" }, { text: "fish", hint: "小魚" },
          { text: "apple", hint: "蘋果" }, { text: "banana", hint: "香蕉" },
          { text: "orange", hint: "橘子" }, { text: "mango", hint: "芒果" },
          { text: "grape", hint: "葡萄" }, { text: "lemon", hint: "檸檬" },
          { text: "school", hint: "學校" }, { text: "book", hint: "書本" },
          { text: "pencil", hint: "鉛筆" }, { text: "friend", hint: "朋友" },
          { text: "happy", hint: "快樂" }, { text: "smile", hint: "微笑" },
          { text: "sunny", hint: "晴朗" }, { text: "cloud", hint: "白雲" }
        ]
      },
      {
        id: "en_sentences", title: "實用短句練習", icon: "scroll",
        desc: "練習空白鍵、大小寫與標點。", tag: "中階・句子",
        items: [
          { text: "I love cats.", hint: "我喜歡貓咪。" },
          { text: "Good morning!", hint: "早安！" },
          { text: "How are you?", hint: "你好嗎？" },
          { text: "Have a nice day.", hint: "祝你有美好的一天。" },
          { text: "Let us play together.", hint: "我們一起玩吧。" },
          { text: "The sun is bright.", hint: "陽光好明亮。" },
          { text: "I like to read books.", hint: "我喜歡看書。" },
          { text: "Thank you very much.", hint: "非常謝謝你。" },
          { text: "See you tomorrow!", hint: "明天見！" },
          { text: "You can do it!", hint: "你可以做到的！" }
        ]
      },
      {
        id: "en_proverbs", title: "趣味英文俗諺", icon: "scroll",
        desc: "邊練打字邊學生活智慧！", tag: "進階・俗諺",
        items: [
          { text: "Time flies.", hint: "光陰似箭。" },
          { text: "Better late than never.", hint: "遲到總比不到好。" },
          { text: "Practice makes perfect.", hint: "熟能生巧。" },
          { text: "Honesty is the best policy.", hint: "誠實為上策。" },
          { text: "No pain, no gain.", hint: "一分耕耘，一分收穫。" },
          { text: "Every dog has its day.", hint: "人人都有出頭天。" },
          { text: "Easier said than done.", hint: "說起來容易做起來難。" },
          { text: "Actions speak louder than words.", hint: "事實勝於雄辯。" }
        ]
      }
    ],
    gamePool: [
      "cat","dog","fox","owl","fish","bear","frog","duck","lion","wolf","deer","bird",
      "apple","mango","lemon","grape","peach","melon","berry","happy","smile","sunny",
      "star","cloud","river","ocean","green","magic","music","pizza","candy","bread"
    ]
  },
  zh: {
    levels: [
      {
        id: "zh_keys", title: "注音鍵位基礎", icon: "kb",
        desc: "完整 37 個注音鍵位練習，輸入後按 Enter！", tag: "初階・注音鍵位",
        isKeyDrill: true,
        items: [
          { text: "ㄅ", key: "1", hint: "數字 1" }, { text: "ㄆ", key: "q", hint: "Q" },
          { text: "ㄇ", key: "a", hint: "A" }, { text: "ㄈ", key: "z", hint: "Z" },
          { text: "ㄉ", key: "2", hint: "數字 2" }, { text: "ㄊ", key: "w", hint: "W" },
          { text: "ㄋ", key: "s", hint: "S" }, { text: "ㄌ", key: "x", hint: "X" },
          { text: "ㄍ", key: "e", hint: "E" }, { text: "ㄎ", key: "d", hint: "D" },
          { text: "ㄏ", key: "c", hint: "C" }, { text: "ㄐ", key: "r", hint: "R" },
          { text: "ㄑ", key: "f", hint: "F" }, { text: "ㄒ", key: "v", hint: "V" },
          { text: "ㄓ", key: "5", hint: "數字 5" }, { text: "ㄔ", key: "t", hint: "T" },
          { text: "ㄕ", key: "g", hint: "G" }, { text: "ㄖ", key: "b", hint: "B" },
          { text: "ㄗ", key: "y", hint: "Y" }, { text: "ㄘ", key: "h", hint: "H" },
          { text: "ㄙ", key: "n", hint: "N" }, { text: "ㄧ", key: "u", hint: "U" },
          { text: "ㄨ", key: "j", hint: "J" }, { text: "ㄩ", key: "m", hint: "M" },
          { text: "ㄚ", key: "8", hint: "數字 8" }, { text: "ㄛ", key: "i", hint: "I" },
          { text: "ㄜ", key: "k", hint: "K" }, { text: "ㄝ", key: ",", hint: "逗點鍵 ," },
          { text: "ㄞ", key: "9", hint: "數字 9" }, { text: "ㄠ", key: "l", hint: "L" },
          { text: "ㄡ", key: ".", hint: "句點鍵 ." }, { text: "ㄢ", key: "0", hint: "數字 0" },
          { text: "ㄣ", key: "p", hint: "P" }, { text: "ㄤ", key: ";", hint: "分號鍵 ;" }
        ]
      },
      {
        id: "zh_words", title: "常用生活詞語", icon: "apple",
        desc: "選字完成後按 Enter 送出！", tag: "初階・單詞",
        items: [
          { text: "快樂", hint: "開心、喜悅" }, { text: "朋友", hint: "一起玩的好夥伴" },
          { text: "學校", hint: "上課學習的地方" }, { text: "彩虹", hint: "雨後天空的七色彩帶" },
          { text: "小貓", hint: "喵喵叫的可愛動物" }, { text: "加油", hint: "鼓勵別人努力" },
          { text: "微笑", hint: "輕輕地笑" }, { text: "星星", hint: "晚上閃閃發光" },
          { text: "太陽", hint: "白天帶來陽光" }, { text: "白雲", hint: "天上飄來飄去" },
          { text: "蝴蝶", hint: "在花叢飛舞" }, { text: "兔子", hint: "長耳朵愛跳跳" },
          { text: "森林", hint: "有很多大樹" }, { text: "蘋果", hint: "紅紅脆脆的水果" },
          { text: "西瓜", hint: "夏天涼涼的水果" }, { text: "海洋", hint: "藍藍大片的海水" }
        ]
      },
      {
        id: "zh_idioms", title: "趣味成語挑戰", icon: "scroll",
        desc: "邊練中文打字邊認識成語！", tag: "中階・成語",
        items: [
          { text: "畫蛇添足", hint: "多此一舉，反而弄巧成拙" },
          { text: "守株待兔", hint: "不努力只等好運降臨" },
          { text: "一舉兩得", hint: "做一件事同時得到兩種好處" },
          { text: "井底之蛙", hint: "見識短淺的人" },
          { text: "對牛彈琴", hint: "對聽不懂的人說道理" },
          { text: "水落石出", hint: "事情的真相終於明白" },
          { text: "亡羊補牢", hint: "發現錯誤立刻補救還來得及" },
          { text: "掩耳盜鈴", hint: "自己騙自己" },
          { text: "狐假虎威", hint: "借著別人的威勢嚇唬人" },
          { text: "半途而廢", hint: "做事情做到一半就放棄" },
          { text: "一心一意", hint: "專心致志" },
          { text: "馬馬虎虎", hint: "做事不認真、隨便" },
          { text: "七手八腳", hint: "形容人多手雜、忙亂" },
          { text: "五顏六色", hint: "顏色非常豐富" },
          { text: "大顯身手", hint: "充分展現自己的本領" },
          { text: "津津有味", hint: "吃得或看得非常開心" }
        ]
      },
      {
        id: "zh_proverbs", title: "俗諺與短句", icon: "scroll",
        desc: "有趣又實用的台灣與中文俗諺。", tag: "進階・俗諺",
        items: [
          { text: "早起的鳥兒有蟲吃", hint: "勤勞的人能先得到機會" },
          { text: "一分耕耘一分收穫", hint: "付出多少努力就有多少成果" },
          { text: "天下無難事只怕有心人", hint: "只要用心就能克服困難" },
          { text: "失敗為成功之母", hint: "從錯誤中學習就會成功" },
          { text: "吃得苦中苦方為人上人", hint: "經歷努力才能成長" },
          { text: "千里之行始於足下", hint: "再遠的目標也要從第一步開始" },
          { text: "今天天氣真好！", hint: "適合出去玩" },
          { text: "小貓咪最喜歡吃魚。", hint: "喵喵喵～" },
          { text: "我們都是打字小達人。", hint: "繼續保持喔！" }
        ]
      }
    ],
    gamePool: [
      "小貓","小魚","蘋果","西瓜","彩虹","星星","快樂","微笑","太陽","白雲",
      "蝴蝶","兔子","森林","魔法","加油","書本","鉛筆","汽水","蛋糕","麵包",
      "熊貓","青蛙","大海","沙灘","星星","月亮","微風","花朵","音樂","夢想"
    ]
  }
};
