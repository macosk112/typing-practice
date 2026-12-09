// Complete English (QWERTY) & Thai (Kedmanee) Keyboard Mapping & Finger Guide Data
(function () {
  const FINGERS = {
    LP: {
      id: 'LP',
      hand: 'left',
      nameEn: 'Left Pinky',
      nameTh: 'นิ้วก้อยซ้าย',
      colorClass: 'finger-lp'
    },
    LR: {
      id: 'LR',
      hand: 'left',
      nameEn: 'Left Ring',
      nameTh: 'นิ้วนางซ้าย',
      colorClass: 'finger-lr'
    },
    LM: {
      id: 'LM',
      hand: 'left',
      nameEn: 'Left Middle',
      nameTh: 'นิ้วกลางซ้าย',
      colorClass: 'finger-lm'
    },
    LI: {
      id: 'LI',
      hand: 'left',
      nameEn: 'Left Index',
      nameTh: 'นิ้วชี้ซ้าย',
      colorClass: 'finger-li'
    },
    RI: {
      id: 'RI',
      hand: 'right',
      nameEn: 'Right Index',
      nameTh: 'นิ้วชี้ขวา',
      colorClass: 'finger-ri'
    },
    RM: {
      id: 'RM',
      hand: 'right',
      nameEn: 'Right Middle',
      nameTh: 'นิ้วกลางขวา',
      colorClass: 'finger-rm'
    },
    RR: {
      id: 'RR',
      hand: 'right',
      nameEn: 'Right Ring',
      nameTh: 'นิ้วนางขวา',
      colorClass: 'finger-rr'
    },
    RP: {
      id: 'RP',
      hand: 'right',
      nameEn: 'Right Pinky',
      nameTh: 'นิ้วก้อยขวา',
      colorClass: 'finger-rp'
    },
    TH: {
      id: 'TH',
      hand: 'both',
      nameEn: 'Thumb (Space)',
      nameTh: 'นิ้วโป้ง (เว้นวรรค)',
      colorClass: 'finger-th'
    }
  };

  // Physical rows of standard ANSI keyboard with English QWERTY + Thai Kedmanee
  const KEYBOARD_ROWS = [
    [
      { code: 'Digit1', en: '1', enShift: '!', th: 'ๅ', thShift: '+', finger: 'LP' },
      { code: 'Digit2', en: '2', enShift: '@', th: '/', thShift: '๑', finger: 'LR' },
      { code: 'Digit3', en: '3', enShift: '#', th: '-', thShift: '๒', finger: 'LM' },
      { code: 'Digit4', en: '4', enShift: '$', th: 'ภ', thShift: '๓', finger: 'LI' },
      { code: 'Digit5', en: '5', enShift: '%', th: 'ถ', thShift: '๔', finger: 'LI' },
      { code: 'Digit6', en: '6', enShift: '^', th: 'ุ', thShift: 'ู', finger: 'RI' },
      { code: 'Digit7', en: '7', enShift: '&', th: 'ึ', thShift: '฿', finger: 'RI' },
      { code: 'Digit8', en: '8', enShift: '*', th: 'ค', thShift: '๕', finger: 'RM' },
      { code: 'Digit9', en: '9', enShift: '(', th: 'ต', thShift: '๖', finger: 'RR' },
      { code: 'Digit0', en: '0', enShift: ')', th: 'จ', thShift: '๗', finger: 'RP' },
      { code: 'Minus', en: '-', enShift: '_', th: 'ข', thShift: '๘', finger: 'RP' },
      { code: 'Equal', en: '=', enShift: '+', th: 'ช', thShift: '๙', finger: 'RP' }
    ],
    [
      { code: 'KeyQ', en: 'q', enShift: 'Q', th: 'ๆ', thShift: '๐', finger: 'LP' },
      { code: 'KeyW', en: 'w', enShift: 'W', th: 'ไ', thShift: '"', finger: 'LR' },
      { code: 'KeyE', en: 'e', enShift: 'E', th: 'ำ', thShift: 'ฎ', finger: 'LM' },
      { code: 'KeyR', en: 'r', enShift: 'R', th: 'พ', thShift: 'ฑ', finger: 'LI' },
      { code: 'KeyT', en: 't', enShift: 'T', th: 'ะ', thShift: 'ธ', finger: 'LI' },
      { code: 'KeyY', en: 'y', enShift: 'Y', th: 'ั', thShift: 'ํ', finger: 'RI' },
      { code: 'KeyU', en: 'u', enShift: 'U', th: 'ี', thShift: '๊', finger: 'RI' },
      { code: 'KeyI', en: 'i', enShift: 'I', th: 'ร', thShift: 'ณ', finger: 'RM' },
      { code: 'KeyO', en: 'o', enShift: 'O', th: 'น', thShift: 'ฯ', finger: 'RR' },
      { code: 'KeyP', en: 'p', enShift: 'P', th: 'ย', thShift: 'ญ', finger: 'RP' },
      { code: 'BracketLeft', en: '[', enShift: '{', th: 'บ', thShift: 'ฐ', finger: 'RP' },
      { code: 'BracketRight', en: ']', enShift: '}', th: 'ล', thShift: ',', finger: 'RP' }
    ],
    [
      { code: 'KeyA', en: 'a', enShift: 'A', th: 'ฟ', thShift: 'ฤ', finger: 'LP', home: true },
      { code: 'KeyS', en: 's', enShift: 'S', th: 'ห', thShift: 'ฆ', finger: 'LR', home: true },
      { code: 'KeyD', en: 'd', enShift: 'D', th: 'ก', thShift: 'ฏ', finger: 'LM', home: true },
      { code: 'KeyF', en: 'f', enShift: 'F', th: 'ด', thShift: 'โ', finger: 'LI', home: true, bump: true },
      { code: 'KeyG', en: 'g', enShift: 'G', th: 'เ', thShift: 'ฌ', finger: 'LI' },
      { code: 'KeyH', en: 'h', enShift: 'H', th: '้', thShift: '็', finger: 'RI' },
      { code: 'KeyJ', en: 'j', enShift: 'J', th: '่', thShift: '๋', finger: 'RI', home: true, bump: true },
      { code: 'KeyK', en: 'k', enShift: 'K', th: 'า', thShift: 'ษ', finger: 'RM', home: true },
      { code: 'KeyL', en: 'l', enShift: 'L', th: 'ส', thShift: 'ศ', finger: 'RR', home: true },
      { code: 'Semicolon', en: ';', enShift: ':', th: 'ว', thShift: 'ซ', finger: 'RP', home: true },
      { code: 'Quote', en: "'", enShift: '"', th: 'ง', thShift: '.', finger: 'RP' }
    ],
    [
      { code: 'ShiftLeft', special: 'shift', label: '⇧ Shift', finger: 'LP', wide: true },
      { code: 'KeyZ', en: 'z', enShift: 'Z', th: 'ผ', thShift: '(', finger: 'LP' },
      { code: 'KeyX', en: 'x', enShift: 'X', th: 'ป', thShift: ')', finger: 'LR' },
      { code: 'KeyC', en: 'c', enShift: 'C', th: 'แ', thShift: 'ฉ', finger: 'LM' },
      { code: 'KeyV', en: 'v', enShift: 'V', th: 'อ', thShift: 'ฮ', finger: 'LI' },
      { code: 'KeyB', en: 'b', enShift: 'B', th: 'ิ', thShift: 'ฺ', finger: 'LI' },
      { code: 'KeyN', en: 'n', enShift: 'N', th: 'ื', thShift: '์', finger: 'RI' },
      { code: 'KeyM', en: 'm', enShift: 'M', th: 'ท', thShift: '?', finger: 'RI' },
      { code: 'Comma', en: ',', enShift: '<', th: 'ม', thShift: 'ฒ', finger: 'RM' },
      { code: 'Period', en: '.', enShift: '>', th: 'ใ', thShift: 'ฬ', finger: 'RR' },
      { code: 'Slash', en: '/', enShift: '?', th: 'ฝ', thShift: 'ฦ', finger: 'RP' },
      { code: 'ShiftRight', special: 'shift', label: '⇧ Shift', finger: 'RP', wide: true }
    ],
    [
      { code: 'Space', en: ' ', enShift: ' ', th: ' ', thShift: ' ', special: 'space', label: 'Space / เว้นวรรค', finger: 'TH', space: true }
    ]
  ];

  const EN_CHAR_MAP = {};
  const TH_CHAR_MAP = {};

  KEYBOARD_ROWS.forEach((row) => {
    row.forEach((key) => {
      if (key.special === 'shift') return;
      if (key.en) {
        EN_CHAR_MAP[key.en] = { code: key.code, shift: false, finger: key.finger, keyObj: key };
      }
      if (key.enShift && !EN_CHAR_MAP[key.enShift]) {
        EN_CHAR_MAP[key.enShift] = { code: key.code, shift: true, finger: key.finger, keyObj: key };
      }
      if (key.th) {
        TH_CHAR_MAP[key.th] = { code: key.code, shift: false, finger: key.finger, keyObj: key };
      }
      if (key.thShift && !TH_CHAR_MAP[key.thShift]) {
        TH_CHAR_MAP[key.thShift] = { code: key.code, shift: true, finger: key.finger, keyObj: key };
      }
    });
  });

  // Thai combining characters (above/below vowels, tone marks, sara am)
  const THAI_COMBINING_RE = /[\u0E31\u0E33-\u0E3A\u0E47-\u0E4E]/;
  const THAI_RANGE_RE = /[\u0E00-\u0E7F]/;

  function isThaiChar(ch) {
    return THAI_RANGE_RE.test(ch);
  }

  function isCombiningThai(ch) {
    return THAI_COMBINING_RE.test(ch);
  }

  function detectWordLang(word) {
    return THAI_RANGE_RE.test(word) ? 'th' : 'en';
  }

  function lookupKeyForChar(ch) {
    if (isThaiChar(ch)) {
      return TH_CHAR_MAP[ch] ? Object.assign({ lang: 'th' }, TH_CHAR_MAP[ch]) : null;
    }
    return EN_CHAR_MAP[ch] ? Object.assign({ lang: 'en' }, EN_CHAR_MAP[ch]) : null;
  }

  function getShiftCodeForFinger(fingerId) {
    const f = FINGERS[fingerId];
    if (!f || f.hand === 'both') return null;
    return f.hand === 'left' ? 'ShiftRight' : 'ShiftLeft';
  }

  // Group characters of a word into visual grapheme clusters so Thai tone marks
  // and above/below vowels stay attached to their base consonant without broken dotted circles.
  function segmentWordClusters(word) {
    const chars = Array.from(word);
    const clusters = [];
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      if (clusters.length > 0 && isCombiningThai(ch)) {
        const prev = clusters[clusters.length - 1];
        prev.text += ch;
        prev.endIndex = i + 1;
      } else {
        clusters.push({
          text: ch,
          startIndex: i,
          endIndex: i + 1
        });
      }
    }
    return { chars, clusters };
  }

  // Format a single character cleanly for a standalone keycap hint
  function formatSingleCharDisplay(ch) {
    if (ch === ' ') return '␣';
    if (isCombiningThai(ch)) {
      // Pair with a subtle dotted base placeholder or clean carrier only inside standalone badge
      return '◌' + ch;
    }
    return ch;
  }

  window.KeyboardData = {
    FINGERS,
    KEYBOARD_ROWS,
    EN_CHAR_MAP,
    TH_CHAR_MAP,
    isThaiChar,
    isCombiningThai,
    detectWordLang,
    lookupKeyForChar,
    getShiftCodeForFinger,
    segmentWordClusters,
    formatSingleCharDisplay
  };
})();
