// Progressive Typing Lessons for Kids: English, Thai (แป้นเหย้า -> ระดับสูง), and Mixed (English + ไทย)
(function () {
  const TRACKS = {
    en: {
      id: 'en',
      title: 'English Lessons',
      subtitle: 'Small letters → Capital letters → Mix!',
      badge: 'ABC',
      units: [
        {
          id: 'en-1',
          unitNum: 1,
          title: 'Home Bumps',
          subtitleTh: 'เริ่มต้นแป้นเหย้า (4 ปุ่ม)',
          description: 'Index & middle fingers on f, d, j, k (small letters)',
          keysBadge: 'f  d  j  k',
          icon: '🐣',
          theme: 'mint',
          goalWords: 12,
          fallSpeed: 28,      // px per second (ultra gentle!)
          spawnInterval: 2800, // ms between spawns
          maxActive: 2,
          words: [
            'f', 'j', 'd', 'k',
            'fd', 'jk', 'df', 'kj',
            'ff', 'jj', 'dd', 'kk',
            'fjk', 'dfk', 'jdk', 'kfd'
          ]
        },
        {
          id: 'en-2',
          unitNum: 2,
          title: 'Full Home Row',
          subtitleTh: 'แป้นเหย้ามาตรฐาน 8 นิ้ว',
          description: 'Standard finger positions: a, s, d, f, j, k, l, ;',
          keysBadge: 'a s d f  j k l ;',
          icon: '🐥',
          theme: 'butter',
          goalWords: 15,
          fallSpeed: 32,
          spawnInterval: 2600,
          maxActive: 2,
          words: [
            'a', 's', 'd', 'f', 'j', 'k', 'l', ';',
            'as', 'ad', 'all', 'add',
            'sad', 'dad', 'lad', 'ask',
            'fall', 'lass', 'salad', 'flask', 'jk;', 'asdf'
          ]
        },
        {
          id: 'en-3',
          unitNum: 3,
          title: 'Little Reach',
          subtitleTh: 'ก้าวเล็กๆ สู่ g, h, e, i',
          description: 'Home row + reaching to g, h, e, i',
          keysBadge: '+ g  h  e  i',
          icon: '🐸',
          theme: 'sky',
          goalWords: 16,
          fallSpeed: 36,
          spawnInterval: 2450,
          maxActive: 3,
          words: [
            'hi', 'he', 'she', 'see', 'sea',
            'egg', 'leg', 'kid', 'lid', 'dig',
            'fig', 'fish', 'dish', 'hill', 'hide',
            'side', 'like', 'lake', 'leaf', 'life',
            'desk', 'idea', 'kiss', 'flag', 'glad'
          ]
        },
        {
          id: 'en-4',
          unitNum: 4,
          title: 'Sunny Top Row',
          subtitleTh: 'พิชิตแถวบน (ตัวพิมพ์เล็ก)',
          description: 'Home row + full top row q w e r t y u i o p',
          keysBadge: 'q w e r t y u i o p',
          icon: '🦋',
          theme: 'lavender',
          goalWords: 18,
          fallSpeed: 40,
          spawnInterval: 2300,
          maxActive: 3,
          words: [
            'dog', 'pet', 'toy', 'star', 'tree',
            'frog', 'flower', 'apple', 'pear', 'water',
            'sky', 'kite', 'puppy', 'turtle', 'sweet',
            'party', 'story', 'fruit', 'quiet', 'power',
            'tower', 'pilot', 'yellow', 'purple'
          ]
        },
        {
          id: 'en-5',
          unitNum: 5,
          title: 'All Small Letters',
          subtitleTh: 'ครบทุกตัวพิมพ์เล็ก a–z',
          description: 'Adding bottom row z, x, c, v, b, n, m!',
          keysBadge: 'a – z (small)',
          icon: '🐼',
          theme: 'peach',
          goalWords: 20,
          fallSpeed: 44,
          spawnInterval: 2150,
          maxActive: 3,
          words: [
            'cat', 'bunny', 'bird', 'panda', 'zebra',
            'monkey', 'duck', 'candy', 'cake', 'cookie',
            'lemon', 'mango', 'melon', 'cloud', 'moon',
            'magic', 'music', 'smile', 'happy', 'jump',
            'dance', 'beach', 'ocean', 'rainbow'
          ]
        },
        {
          id: 'en-6',
          unitNum: 6,
          title: 'Hello Capitals!',
          subtitleTh: 'เริ่มฝึกตัวพิมพ์ใหญ่ (Shift)',
          description: 'Capital & small letters both matter! Hold Shift!',
          keysBadge: '⇧ Shift + A S D F J K L',
          icon: '👑',
          theme: 'pink',
          goalWords: 20,
          fallSpeed: 42,
          spawnInterval: 2300,
          maxActive: 3,
          words: [
            'Aa', 'Ss', 'Dd', 'Ff', 'Jj', 'Kk', 'Ll',
            'Dad', 'Sam', 'Ada', 'Ask', 'Fall',
            'Lake', 'Fish', 'Kids', 'Star', 'Frog',
            'Dog', 'Cat', 'Sun', 'Sky', 'Joy', 'Leo', 'Mia'
          ]
        },
        {
          id: 'en-7',
          unitNum: 7,
          title: 'Capital Explorer',
          subtitleTh: 'ตัวพิมพ์ใหญ่ + ตัวพิมพ์เล็ก A–Z',
          description: 'Animal friends, days, and names — watch capitals!',
          keysBadge: 'A–Z & a–z',
          icon: '🦄',
          theme: 'lavender',
          goalWords: 22,
          fallSpeed: 47,
          spawnInterval: 2100,
          maxActive: 4,
          words: [
            'Apple', 'Banana', 'Cookie', 'Dolphin', 'Elephant',
            'Flower', 'Giraffe', 'Happy', 'Island', 'Jungle',
            'Koala', 'Lemon', 'Monday', 'Sunday', 'Friday',
            'Panda', 'Queen', 'Rabbit', 'Tiger', 'Unicorn',
            'Whale', 'Zebra', 'friend', 'garden', 'planet', 'rocket'
          ]
        },
        {
          id: 'en-8',
          unitNum: 8,
          title: 'English Super Star',
          subtitleTh: 'คำศัพท์ยาวและตัวพิมพ์ใหญ่ผสม',
          description: 'Tricky capitals, CamelCase words & punctuation!',
          keysBadge: 'Super A–Z + , . ;',
          icon: '🚀',
          theme: 'sky',
          goalWords: 24,
          fallSpeed: 52,
          spawnInterval: 1950,
          maxActive: 4,
          words: [
            'Rainbow', 'Sunshine', 'Butterfly', 'Dinosaur', 'Astronaut',
            'Chocolate', 'IceCream', 'Starlight', 'Blueberry', 'Pineapple',
            'Adventure', 'Treasure', 'Kindness', 'Laughter', 'Playtime',
            'GoodJob', 'SuperStar', 'CupCake', 'Hello;', 'Wow,', 'Yes.'
          ]
        },
        {
          id: 'en-9',
          unitNum: 9,
          title: 'Mix: Eng + ไทย 1',
          subtitleTh: 'ด่านผสม อังกฤษ + ไทย (เริ่มต้น)',
          description: 'Switch between English & Thai in the same lesson!',
          keysBadge: 'ENG + ไทย Mix',
          isMixed: true,
          icon: '🌈',
          theme: 'rainbow',
          goalWords: 22,
          fallSpeed: 40,
          spawnInterval: 2450,
          maxActive: 3,
          words: [
            'cat', 'dog', 'star', 'fish', 'cake', 'Milk', 'Sun', 'Bird', 'dad', 'ask',
            'กา', 'ดา', 'ดาว', 'สาว', 'หมา', 'แมว', 'ปลา', 'นก', 'ม้า', 'รัก'
          ]
        },
        {
          id: 'en-10',
          unitNum: 10,
          title: 'Master Mix: Eng + ไทย',
          subtitleTh: 'ด่านแชมเปี้ยน อังกฤษ + ไทย',
          description: 'Capitals & small English mixed with full Thai words!',
          keysBadge: 'Master ENG + ไทย',
          isMixed: true,
          icon: '🏆',
          theme: 'rainbow',
          goalWords: 26,
          fallSpeed: 48,
          spawnInterval: 2200,
          maxActive: 4,
          words: [
            'Rainbow', 'Panda', 'Rabbit', 'Cookie', 'Rocket', 'Flower',
            'Music', 'Happy', 'Dragon', 'School', 'garden', 'planet',
            'สวัสดี', 'ความสุข', 'ดอกไม้', 'สายรุ้ง', 'กระต่าย', 'ลูกแมว',
            'ผีเสื้อ', 'ขนมเค้ก', 'ท้องฟ้า', 'ยิ้มแย้ม', 'ของขวัญ', 'เก่งมาก'
          ]
        }
      ]
    },

    th: {
      id: 'th',
      title: 'บทเรียนภาษาไทย (Thai)',
      subtitle: 'เริ่มจากแป้นเหย้า ฟ ห ก ด ่ า ส ว สู่ระดับแชมป์!',
      badge: 'กขค',
      units: [
        {
          id: 'th-1',
          unitNum: 1,
          title: 'ก้าวแรกแป้นเหย้า',
          subtitleTh: 'Home Row Starter (7 Keys)',
          description: 'วางนิ้วบนแป้นเหย้า ฟ ห ก ด า ส ว พิมพ์คำสั้นๆ ง่ายๆ',
          keysBadge: 'ฟ ห ก ด  า ส ว',
          icon: '🐣',
          theme: 'mint',
          goalWords: 12,
          fallSpeed: 26,
          spawnInterval: 2900,
          maxActive: 2,
          words: [
            'ก', 'ด', 'ห', 'ฟ', 'า', 'ส', 'ว',
            'กา', 'ดา', 'หา', 'สา', 'วา', 'ฟา',
            'กาก', 'ดาด', 'สาว'
          ]
        },
        {
          id: 'th-2',
          unitNum: 2,
          title: 'แป้นเหย้าครบ 8 นิ้ว',
          subtitleTh: 'Full Home Row: ฟ ห ก ด ่ า ส ว',
          description: 'ครบตำแหน่งนิ้วมาตรฐาน ฟ ห ก ด ่ า ส ว',
          keysBadge: 'ฟ ห ก ด ่ า ส ว',
          icon: '🐥',
          theme: 'butter',
          goalWords: 15,
          fallSpeed: 30,
          spawnInterval: 2700,
          maxActive: 2,
          words: [
            'ก่า', 'ด่า', 'ห่า', 'ว่า', 'ส่า', 'ฟ่า',
            'ดาว', 'สาว', 'กาว', 'หาว',
            'วาด', 'สาด', 'กาด', 'ดาด',
            'กว่า', 'หว่า'
          ]
        },
        {
          id: 'th-3',
          unitNum: 3,
          title: 'ขยายแป้นเหย้า',
          subtitleTh: 'เพิ่มปุ่ม เ ้ ง',
          description: 'เอื้อมนิ้วชี้และนิ้วก้อยไปที่ เ ้ และ ง',
          keysBadge: '+ เ  ้  ง',
          icon: '🐸',
          theme: 'sky',
          goalWords: 16,
          fallSpeed: 34,
          spawnInterval: 2550,
          maxActive: 3,
          words: [
            'เงา', 'เสา', 'เกา', 'เดา', 'เหา', 'เหงา',
            'กาง', 'หาง', 'วาง', 'สาง',
            'ก้าง', 'ห้าง', 'ว่าง', 'ด่าง',
            'สว่าง', 'เก่ง', 'เก้ง', 'เด้ง'
          ]
        },
        {
          id: 'th-4',
          unitNum: 4,
          title: 'ตะลุยแถวบน',
          subtitleTh: 'เพิ่ม ไ ำ พ ะ ั ี ร น ย บ ล',
          description: 'ฝึกผสมคำน่ารักๆ จากแป้นเหย้าและแป้นแถวบน',
          keysBadge: 'ไ ำ พ ะ ั ี ร น ย บ ล',
          icon: '🦋',
          theme: 'lavender',
          goalWords: 18,
          fallSpeed: 37,
          spawnInterval: 2400,
          maxActive: 3,
          words: [
            'รัก', 'วัน', 'ดี', 'สี', 'พี่',
            'นา', 'ยา', 'ลา', 'ยาย', 'บาน',
            'บ้าน', 'ร้าน', 'กัน', 'ฟัน',
            'ไก่', 'ได้', 'ไว', 'ไฟ',
            'ดำ', 'ยำ', 'รำ', 'กะลา', 'เวลา', 'สบาย'
          ]
        },
        {
          id: 'th-5',
          unitNum: 5,
          title: 'สนุกกับแถวล่าง',
          subtitleTh: 'เพิ่ม ผ ป แ อ ิ ื ท ม ใ ฝ',
          description: 'พิมพ์ชื่อสัตว์และธรรมชาติด้วยแป้นแถวล่าง',
          keysBadge: 'ผ ป แ อ ิ ื ท ม ใ ฝ',
          icon: '🐱',
          theme: 'peach',
          goalWords: 20,
          fallSpeed: 40,
          spawnInterval: 2300,
          maxActive: 3,
          words: [
            'แมว', 'หมา', 'ปลา', 'นก', 'ม้า', 'ลิง',
            'กิน', 'บิน', 'หิน', 'ยิ้ม',
            'แม่', 'พ่อ', 'มือ', 'ลืม',
            'ใบ', 'ใส', 'ใน', 'ใบไม้',
            'ผีเสื้อ', 'ทะเล', 'มะม่วง', 'มะนาว'
          ]
        },
        {
          id: 'th-6',
          unitNum: 6,
          title: 'พิชิตแถวบนสุด',
          subtitleTh: 'เพิ่ม ภ ถ ุ ึ ค ต จ ข ช',
          description: 'เติมพยัญชนะและสระแถวตัวเลขด้านบนให้ครบ!',
          keysBadge: 'ภ ถ ุ ึ ค ต จ ข ช',
          icon: '🐘',
          theme: 'pink',
          goalWords: 20,
          fallSpeed: 42,
          spawnInterval: 2250,
          maxActive: 3,
          words: [
            'ใจ', 'ช้าง', 'เต่า', 'กระต่าย', 'ไข่',
            'ขนม', 'ดอกไม้', 'ความสุข', 'ถุง', 'ตากลม',
            'สวัสดี', 'คิดถึง', 'จริงใจ', 'ทุ่งนา', 'กุ้ง',
            'ช้อน', 'แตงกวา', 'ขนมเค้ก', 'ท้องฟ้า'
          ]
        },
        {
          id: 'th-7',
          unitNum: 7,
          title: 'รู้จักปุ่ม Shift ไทย',
          subtitleTh: 'ฝึกกด Shift: โ ู ็ ๊ ๋ ์ ณ ญ ฉ ฮ',
          description: 'ใช้ปุ่ม Shift พิมพ์สระโอ สระอู วรรณยุกต์ และตัวอักษรพิเศษ',
          keysBadge: '⇧ Shift + โ ู ็ ๊ ๋ ์',
          icon: '👑',
          theme: 'lavender',
          goalWords: 22,
          fallSpeed: 44,
          spawnInterval: 2200,
          maxActive: 3,
          words: [
            'โลก', 'โต', 'แตงโม', 'ปู', 'หมู', 'หนู', 'งู',
            'ลูกแมว', 'สายรุ้ง', 'เด็กดี', 'เป็ด', 'เห็ด',
            'ตุ๊กตา', 'กระเป๋า', 'พระจันทร์', 'คุณครู',
            'ของขวัญ', 'โซ่', 'นกฮูก', 'ฉลาม'
          ]
        },
        {
          id: 'th-8',
          unitNum: 8,
          title: 'ยอดนักพิมพ์ไทย',
          subtitleTh: 'คำศัพท์ไทยระดับสูงครบทุกแป้น',
          description: 'ท้าทายคำศัพท์สนุกๆ ที่หลากหลายและยาวขึ้น!',
          keysBadge: 'ครบทุกแป้นภาษาไทย',
          icon: '🚀',
          theme: 'sky',
          goalWords: 24,
          fallSpeed: 47,
          spawnInterval: 2100,
          maxActive: 4,
          words: [
            'โรงเรียน', 'ธรรมชาติ', 'ไอศกรีม', 'ไดโนเสาร์', 'จักรยาน',
            'สวนสัตว์', 'เมฆขาว', 'ฤดูร้อน', 'ภาษาไทย', 'ระฆัง',
            'กีฬา', 'ปลาวาฬ', 'ของเล่น', 'เพื่อนรัก', 'ความฝัน',
            'พยายาม', 'เก่งมากๆ', 'ยิ้มแย้ม', 'ดวงดาว'
          ]
        },
        {
          id: 'th-9',
          unitNum: 9,
          title: 'ผสม ไทย + Eng 1',
          subtitleTh: 'สลับแป้น ไทย + อังกฤษ เบื้องต้น',
          description: 'ฝึกเปลี่ยนภาษาพิมพ์ทั้งคำไทยและคำอังกฤษในบทเดียว!',
          keysBadge: 'ไทย + ENG Mix',
          isMixed: true,
          icon: '🌈',
          theme: 'rainbow',
          goalWords: 22,
          fallSpeed: 40,
          spawnInterval: 2450,
          maxActive: 3,
          words: [
            'กา', 'ดาว', 'สาว', 'หมา', 'แมว', 'ปลา', 'นก', 'ม้า', 'รัก', 'ดี',
            'cat', 'dog', 'star', 'fish', 'cake', 'Milk', 'Sun', 'Bird', 'dad', 'ask'
          ]
        },
        {
          id: 'th-10',
          unitNum: 10,
          title: 'แชมป์ผสม ไทย + Eng',
          subtitleTh: 'ด่านสูงสุด ไทย + English (ตัวเล็ก/ใหญ่)',
          description: 'ผสมคำไทยและอังกฤษ (ตัวพิมพ์เล็ก-ใหญ่มีผล!) ในบทเดียว',
          keysBadge: 'Master ไทย + ENG',
          isMixed: true,
          icon: '🏆',
          theme: 'rainbow',
          goalWords: 26,
          fallSpeed: 47,
          spawnInterval: 2200,
          maxActive: 4,
          words: [
            'สวัสดี', 'ความสุข', 'ดอกไม้', 'สายรุ้ง', 'กระต่าย', 'ลูกแมว',
            'ผีเสื้อ', 'ขนมเค้ก', 'ท้องฟ้า', 'ยิ้มแย้ม', 'ของขวัญ', 'โรงเรียน',
            'Rainbow', 'Panda', 'Rabbit', 'Cookie', 'Rocket', 'Flower',
            'Music', 'Happy', 'Dragon', 'School', 'garden', 'planet'
          ]
        }
      ]
    },

    mix: {
      id: 'mix',
      title: 'Mix: English + ไทย',
      subtitle: 'Practice switching English & Thai in the same lesson!',
      badge: 'EN+ไทย',
      units: [
        {
          id: 'mix-1',
          unitNum: 1,
          title: 'Home Row Twins',
          subtitleTh: 'คู่หูแป้นเหย้า Eng + ไทย',
          description: 'Home row a s d f j k l ; mixed with ฟ ห ก ด ่ า ส ว!',
          keysBadge: 'asdf jkl; + ฟหกด ่าสว',
          isMixed: true,
          icon: '🌱',
          theme: 'mint',
          goalWords: 16,
          fallSpeed: 32,
          spawnInterval: 2700,
          maxActive: 2,
          words: [
            'dad', 'sad', 'ask', 'all', 'fall', 'lad', 'salad',
            'กา', 'ดา', 'หา', 'ดาว', 'สาว', 'วาด', 'ก่า', 'ว่า'
          ]
        },
        {
          id: 'mix-2',
          unitNum: 2,
          title: 'Cute Pets Mix',
          subtitleTh: 'คำศัพท์สัตว์น่ารัก Eng + ไทย',
          description: 'Small English words + easy Thai animal words',
          keysBadge: 'Small a–z + คำไทยง่ายๆ',
          isMixed: true,
          icon: '🐶',
          theme: 'butter',
          goalWords: 18,
          fallSpeed: 36,
          spawnInterval: 2550,
          maxActive: 3,
          words: [
            'cat', 'dog', 'fish', 'bird', 'frog', 'duck', 'panda', 'bunny',
            'แมว', 'หมา', 'ปลา', 'นก', 'ม้า', 'ลิง', 'ไก่', 'ดาว'
          ]
        },
        {
          id: 'mix-3',
          unitNum: 3,
          title: 'Yummy & Nature',
          subtitleTh: 'ผลไม้ ขนม และธรรมชาติ',
          description: 'Sweet treats and nature in both English and Thai!',
          keysBadge: 'Words EN + ไทย',
          isMixed: true,
          icon: '🍰',
          theme: 'peach',
          goalWords: 20,
          fallSpeed: 40,
          spawnInterval: 2400,
          maxActive: 3,
          words: [
            'apple', 'cake', 'cookie', 'lemon', 'mango', 'flower', 'tree', 'cloud', 'water',
            'ขนม', 'มะม่วง', 'มะนาว', 'ทะเล', 'ใบไม้', 'ดอกไม้', 'ท้องฟ้า', 'ผีเสื้อ', 'ความสุข'
          ]
        },
        {
          id: 'mix-4',
          unitNum: 4,
          title: 'Capitals + ภาษาไทย',
          subtitleTh: 'ตัวพิมพ์ใหญ่อังกฤษ + คำไทย',
          description: 'Watch out for Capital letters while switching to Thai!',
          keysBadge: '⇧ A–Z + ภาษาไทย',
          isMixed: true,
          icon: '🦄',
          theme: 'lavender',
          goalWords: 22,
          fallSpeed: 43,
          spawnInterval: 2300,
          maxActive: 3,
          words: [
            'Apple', 'Panda', 'Rabbit', 'Cookie', 'Tiger', 'Happy', 'Sunday', 'Friend', 'Sun', 'Star',
            'ช้าง', 'เต่า', 'กระต่าย', 'สวัสดี', 'ขนมเค้ก', 'แตงกวา', 'คิดถึง', 'จริงใจ', 'ทุ่งนา'
          ]
        },
        {
          id: 'mix-5',
          unitNum: 5,
          title: 'Double Shift Stars',
          subtitleTh: 'Shift ทั้งอังกฤษและไทย!',
          description: 'English Capitals mixed with Thai Shift words (โ ู ็ ๊ ๋ ์)!',
          keysBadge: '⇧ EN + ⇧ ไทย',
          isMixed: true,
          icon: '🌟',
          theme: 'pink',
          goalWords: 24,
          fallSpeed: 46,
          spawnInterval: 2200,
          maxActive: 4,
          words: [
            'Rainbow', 'Dolphin', 'Unicorn', 'Giraffe', 'Monkey', 'Lemon', 'Music', 'Rocket', 'garden', 'ocean',
            'ลูกแมว', 'สายรุ้ง', 'ตุ๊กตา', 'เด็กดี', 'คุณครู', 'ของขวัญ', 'แตงโม', 'กระเป๋า', 'นกฮูก', 'พระจันทร์'
          ]
        },
        {
          id: 'mix-6',
          unitNum: 6,
          title: 'Bilingual Champion!',
          subtitleTh: 'สุดยอดแชมป์สองภาษา!',
          description: 'Fast falling words mixing tricky English Cases & Master Thai!',
          keysBadge: 'Grand Master EN + ไทย',
          isMixed: true,
          icon: '👑',
          theme: 'rainbow',
          goalWords: 28,
          fallSpeed: 52,
          spawnInterval: 2050,
          maxActive: 4,
          words: [
            'Butterfly', 'Astronaut', 'Chocolate', 'IceCream', 'Adventure', 'Sunshine', 'Pineapple', 'SuperStar', 'Treasure',
            'โรงเรียน', 'ธรรมชาติ', 'ไอศกรีม', 'ไดโนเสาร์', 'จักรยาน', 'สวนสัตว์', 'ปลาวาฬ', 'เพื่อนรัก', 'เก่งมากๆ'
          ]
        }
      ]
    }
  };

  window.LessonsData = {
    TRACKS
  };
})();
