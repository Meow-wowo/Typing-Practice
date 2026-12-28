// ★ 請將你的 Google Apps Script 網頁應用程式網址貼在下方引號內
const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbzYL3uFiygnHSKMOJu9elbiTt689wfxQ3GnHmyoDqm2aqmx7PZfsStA4jwj05ieKTus/exec";

const QUESTION_BANK = {
  en: {
    levels: [
      {
        id: "en_home",
        title: "基準鍵位練習",
        emoji: "⌨️",
        desc: "熟悉食指 F、J 定位鍵與基本英文字母。",
        tag: "初階・指法",
        items: [
          { text: "asdf", hint: "左手四根手指" },
          { text: "jkl;", hint: "右手四根手指" },
          { text: "fall", hint: "秋天／掉落" },
          { text: "dad", hint: "爸爸" },
          { text: "sad", hint: "難過" },
          { text: "ask", hint: "詢問" },
          { text: "flask", hint: "燒瓶" },
          { text: "salad", hint: "沙拉" }
        ]
      },
      {
        id: "en_words",
        title: "可愛動物與水果單字",
        emoji: "🍎",
        desc: "國小必學的生活英文單字。",
        tag: "初階・單字",
        items: [
          { text: "cat", hint: "貓咪" },
          { text: "dog", hint: "小狗" },
          { text: "rabbit", hint: "兔子" },
          { text: "bear", hint: "小熊" },
          { text: "apple", hint: "蘋果" },
          { text: "banana", hint: "香蕉" },
          { text: "happy", hint: "快樂" },
          { text: "school", hint: "學校" }
        ]
      },
      {
        id: "en_sentences",
        title: "實用短句練習",
        emoji: "💬",
        desc: "練習空白鍵與大小寫、句點輸入。",
        tag: "中階・句子",
        items: [
          { text: "I love cats.", hint: "我喜歡貓咪。" },
          { text: "Good morning!", hint: "早安！" },
          { text: "The sun is bright.", hint: "陽光好明亮。" },
          { text: "Have a nice day.", hint: "祝你有美好的一天。" },
          { text: "Let us play together.", hint: "我們一起玩吧。" }
        ]
      },
      {
        id: "en_proverbs",
        title: "趣味英文俗諺",
        emoji: "🦉",
        desc: "邊練打字邊學有趣的生活智慧！",
        tag: "進階・俗諺",
        items: [
          { text: "Time flies.", hint: "光陰似箭。" },
          { text: "Better late than never.", hint: "遲到總比不到好。" },
          { text: "Practice makes perfect.", hint: "熟能生巧。" },
          { text: "Honesty is the best policy.", hint: "誠實為上策。" }
        ]
      }
    ],
    gamePool: [
      "cat", "dog", "fox", "owl", "fish", "bear", "frog", "duck",
      "apple", "mango", "lemon", "grape", "happy", "smile", "star", "cloud"
    ]
  },
  zh: {
    levels: [
      {
        id: "zh_words",
        title: "常用生活詞語",
        emoji: "🌼",
        desc: "練習日常最常見的雙字詞。",
        tag: "初階・單詞",
        items: [
          { text: "快樂", hint: "開心、喜悅" },
          { text: "朋友", hint: "一起玩的好夥伴" },
          { text: "學校", hint: "上課學習的地方" },
          { text: "彩虹", hint: "雨後天空的七色彩帶" },
          { text: "星星", hint: "晚上閃閃發光" },
          { text: "小貓", hint: "喵喵叫的可愛動物" },
          { text: "加油", hint: "鼓勵別人努力" },
          { text: "微笑", hint: "輕輕地笑" }
        ]
      },
      {
        id: "zh_idioms",
        title: "趣味成語挑戰",
        emoji: "📜",
        desc: "邊練中文打字邊認識成語故事！",
        tag: "中階・成語",
        items: [
          { text: "畫蛇添足", hint: "多此一舉，反而弄巧成拙" },
          { text: "守株待兔", hint: "不努力只等好運降臨" },
          { text: "一舉兩得", hint: "做一件事同時得到兩種好處" },
          { text: "井底之蛙", hint: "見識短淺的人" },
          { text: "對牛彈琴", hint: "對聽不懂的人說道理" },
          { text: "水落石出", hint: "事情的真相終於明白" }
        ]
      },
      {
        id: "zh_proverbs",
        title: "俗諺與諺語",
        emoji: "🦊",
        desc: "有趣又實用的台灣與中文俗諺。",
        tag: "進階・俗諺",
        items: [
          { text: "早起的鳥兒有蟲吃", hint: "勤勞的人能先得到機會" },
          { text: "天下無難事只怕有心人", hint: "只要用心就能克服困難" },
          { text: "吃得苦中苦方為人上人", hint: "經歷努力才能成長" },
          { text: "一分耕耘一分收穫", hint: "付出多少努力就有多少成果" }
        ]
      },
      {
        id: "zh_sentences",
        title: "可愛短句練習",
        emoji: "🌈",
        desc: "練習完整句子與標點符號。",
        tag: "進階・句子",
        items: [
          { text: "今天天氣真好！", hint: "適合去操場玩" },
          { text: "小貓咪最喜歡吃魚。", hint: "喵喵喵～" },
          { text: "我們都是打字小達人。", hint: "繼續保持喔！" },
          { text: "每天練習一點點，進步一大步。", hint: "加油！" }
        ]
      }
    ],
    gamePool: [
      "小貓", "小魚", "蘋果", "西瓜", "彩虹", "星星", "快樂", "微笑",
      "太陽", "白雲", "蝴蝶", "兔子", "森林", "寶藏", "魔法", "加油"
    ]
  }
};

// 英文虛擬鍵盤指法配置
const KB_ROWS = [
  ["q","w","e","r","t","y","u","i","o","p"],
  ["a","s","d","f","g","h","j","k","l",";"],
  ["z","x","c","v","b","n","m",",","."],
  [" "]
];
const FINGER_MAP = {
  q:"f-pinky", a:"f-pinky", z:"f-pinky", p:"f-pinky", ";":"f-pinky",
  w:"f-ring", s:"f-ring", x:"f-ring", o:"f-ring", l:"f-ring", ".":"f-ring",
  e:"f-mid", d:"f-mid", c:"f-mid", i:"f-mid", k:"f-mid", ",":"f-mid",
  r:"f-index", f:"f-index", v:"f-index", t:"f-index", g:"f-index", b:"f-index",
  y:"f-index", h:"f-index", n:"f-index", u:"f-index", j:"f-index", m:"f-index",
  " ":"f-thumb"
};