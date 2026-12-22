// ==============================
// Learning Star — Curriculum Data (Arabic & English)
// ==============================

const ARABIC_LETTERS = [
  { ch: 'أ', ar: 'أرنب', en: 'Rabbit', emoji: '🐰', color: '#FECACA', text: '#7F1D1D', speakAr: 'ألف. أرنب' },
  { ch: 'ب', ar: 'بطة', en: 'Duck', emoji: '🦆', color: '#FEF08A', text: '#713F12', speakAr: 'باء. بطة' },
  { ch: 'ت', ar: 'تفاحة', en: 'Apple', emoji: '🍎', color: '#FCA5A5', text: '#7F1D1D', speakAr: 'تاء. تفاحة' },
  { ch: 'ث', ar: 'ثعلب', en: 'Fox', emoji: '🦊', color: '#FED7AA', text: '#7C2D12', speakAr: 'ثاء. ثعلب' },
  { ch: 'ج', ar: 'جمل', en: 'Camel', emoji: '🐫', color: '#FDE68A', text: '#78350F', speakAr: 'جيم. جمل' },
  { ch: 'ح', ar: 'حصان', en: 'Horse', emoji: '🐴', color: '#E7E5E4', text: '#44403C', speakAr: 'حاء. حصان' },
  { ch: 'خ', ar: 'خروف', en: 'Sheep', emoji: '🐑', color: '#E0F2FE', text: '#0C4A6E', speakAr: 'خاء. خروف' },
  { ch: 'د', ar: 'دب', en: 'Bear', emoji: '🐻', color: '#FED7AA', text: '#7C2D12', speakAr: 'دال. دب' },
  { ch: 'ذ', ar: 'ذرة', en: 'Corn', emoji: '🌽', color: '#FEF08A', text: '#713F12', speakAr: 'ذال. ذرة' },
  { ch: 'ر', ar: 'روبوت', en: 'Robot', emoji: '🤖', color: '#E0E7FF', text: '#312E81', speakAr: 'راء. روبوت' },
  { ch: 'ز', ar: 'زرافة', en: 'Giraffe', emoji: '🦒', color: '#FDE68A', text: '#78350F', speakAr: 'زاي. زرافة' },
  { ch: 'س', ar: 'سمكة', en: 'Fish', emoji: '🐟', color: '#BAE6FD', text: '#0C4A6E', speakAr: 'سين. سمكة' },
  { ch: 'ش', ar: 'شمس', en: 'Sun', emoji: '☀️', color: '#FEF08A', text: '#854D0E', speakAr: 'شين. شمس' },
  { ch: 'ص', ar: 'صاروخ', en: 'Rocket', emoji: '🚀', color: '#DDD6FE', text: '#4C1D95', speakAr: 'صاد. صاروخ' },
  { ch: 'ض', ar: 'ضفدع', en: 'Frog', emoji: '🐸', color: '#BBF7D0', text: '#14532D', speakAr: 'ضاد. ضفدع' },
  { ch: 'ط', ar: 'طائرة', en: 'Plane', emoji: '✈️', color: '#BFDBFE', text: '#1E3A8A', speakAr: 'طاء. طائرة' },
  { ch: 'ظ', ar: 'ظرف', en: 'Envelope', emoji: '✉️', color: '#E2E8F0', text: '#1E293B', speakAr: 'ظاء. ظرف' },
  { ch: 'ع', ar: 'عصفور', en: 'Bird', emoji: '🐦', color: '#BAE6FD', text: '#0C4A6E', speakAr: 'عين. عصفور' },
  { ch: 'غ', ar: 'غيمة', en: 'Cloud', emoji: '☁️', color: '#E0F2FE', text: '#075985', speakAr: 'غين. غيمة' },
  { ch: 'ف', ar: 'فيل', en: 'Elephant', emoji: '🐘', color: '#E2E8F0', text: '#334155', speakAr: 'فاء. فيل' },
  { ch: 'ق', ar: 'قطة', en: 'Cat', emoji: '🐱', color: '#FFEDD5', text: '#7C2D12', speakAr: 'قاف. قطة' },
  { ch: 'ك', ar: 'كلب', en: 'Dog', emoji: '🐶', color: '#FDE68A', text: '#78350F', speakAr: 'كاف. كلب' },
  { ch: 'ل', ar: 'ليمون', en: 'Lemon', emoji: '🍋', color: '#FEF08A', text: '#713F12', speakAr: 'لام. ليمون' },
  { ch: 'م', ar: 'موز', en: 'Banana', emoji: '🍌', color: '#FEF9C3', text: '#854D0E', speakAr: 'ميم. موز' },
  { ch: 'ن', ar: 'نحلة', en: 'Bee', emoji: '🐝', color: '#FDE047', text: '#713F12', speakAr: 'نون. نحلة' },
  { ch: 'هـ', traceCh: 'ه', ar: 'هلال', en: 'Crescent', emoji: '🌙', color: '#E0E7FF', text: '#312E81', speakAr: 'هاء. هلال' },
  { ch: 'و', ar: 'وردة', en: 'Flower', emoji: '🌸', color: '#FBCFE8', text: '#831843', speakAr: 'واو. وردة' },
  { ch: 'ي', ar: 'يد', en: 'Hand', emoji: '✋', color: '#FED7AA', text: '#7C2D12', speakAr: 'ياء. يد' }
];

const ENGLISH_LETTERS = [
  { ch: 'A', en: 'Apple', ar: 'تفاحة', emoji: '🍎', color: '#FECACA', text: '#7F1D1D' },
  { ch: 'B', en: 'Ball', ar: 'كرة', emoji: '⚽', color: '#E0F2FE', text: '#0C4A6E' },
  { ch: 'C', en: 'Cat', ar: 'قطة', emoji: '🐱', color: '#FFEDD5', text: '#7C2D12' },
  { ch: 'D', en: 'Dog', ar: 'كلب', emoji: '🐶', color: '#FDE68A', text: '#78350F' },
  { ch: 'E', en: 'Elephant', ar: 'فيل', emoji: '🐘', color: '#E2E8F0', text: '#334155' },
  { ch: 'F', en: 'Fish', ar: 'سمكة', emoji: '🐟', color: '#BAE6FD', text: '#0C4A6E' },
  { ch: 'G', en: 'Giraffe', ar: 'زرافة', emoji: '🦒', color: '#FEF08A', text: '#713F12' },
  { ch: 'H', en: 'Heart', ar: 'قلب', emoji: '❤️', color: '#FECDD3', text: '#881337' },
  { ch: 'I', en: 'Ice Cream', ar: 'مثلجات', emoji: '🍦', color: '#FCE7F3', text: '#831843' },
  { ch: 'J', en: 'Juice', ar: 'عصير', emoji: '🧃', color: '#FED7AA', text: '#7C2D12' },
  { ch: 'K', en: 'Kite', ar: 'طائرة ورقية', emoji: '🪁', color: '#DDD6FE', text: '#4C1D95' },
  { ch: 'L', en: 'Lion', ar: 'أسد', emoji: '🦁', color: '#FDE68A', text: '#78350F' },
  { ch: 'M', en: 'Moon', ar: 'قمر', emoji: '🌙', color: '#E0E7FF', text: '#312E81' },
  { ch: 'N', en: 'Nest', ar: 'عش', emoji: '🪺', color: '#DCFCE7', text: '#14532D' },
  { ch: 'O', en: 'Orange', ar: 'برتقالة', emoji: '🍊', color: '#FED7AA', text: '#7C2D12' },
  { ch: 'P', en: 'Penguin', ar: 'بطريق', emoji: '🐧', color: '#DBEAFE', text: '#1E3A8A' },
  { ch: 'Q', en: 'Queen', ar: 'ملكة', emoji: '👑', color: '#FEF08A', text: '#854D0E' },
  { ch: 'R', en: 'Rainbow', ar: 'قوس قزح', emoji: '🌈', color: '#FBCFE8', text: '#831843' },
  { ch: 'S', en: 'Sun', ar: 'شمس', emoji: '☀️', color: '#FEF08A', text: '#713F12' },
  { ch: 'T', en: 'Tree', ar: 'شجرة', emoji: '🌳', color: '#BBF7D0', text: '#14532D' },
  { ch: 'U', en: 'Umbrella', ar: 'مظلة', emoji: '☂️', color: '#E9D5FF', text: '#581C87' },
  { ch: 'V', en: 'Violin', ar: 'كمان', emoji: '🎻', color: '#FFEDD5', text: '#7C2D12' },
  { ch: 'W', en: 'Whale', ar: 'حوت', emoji: '🐳', color: '#BAE6FD', text: '#0C4A6E' },
  { ch: 'X', en: 'Xylophone', ar: 'إكسيليفون', emoji: '🎶', color: '#F5D0FE', text: '#701A75' },
  { ch: 'Y', en: 'Yo-yo', ar: 'يويو', emoji: '🪀', color: '#BBF7D0', text: '#14532D' },
  { ch: 'Z', en: 'Zebra', ar: 'حمار وحشي', emoji: '🦓', color: '#E2E8F0', text: '#1E293B' }
];

const NUMBERS = [
  { n: 0, arNum: '٠', ar: 'صفر', en: 'Zero', emoji: '⭕', color: '#E2E8F0', text: '#1E293B' },
  { n: 1, arNum: '١', ar: 'واحد', en: 'One', emoji: '🍎', color: '#FECACA', text: '#7F1D1D' },
  { n: 2, arNum: '٢', ar: 'اثنان', en: 'Two', emoji: '🦆', color: '#FEF08A', text: '#713F12' },
  { n: 3, arNum: '٣', ar: 'ثلاثة', en: 'Three', emoji: '⭐', color: '#FDE68A', text: '#78350F' },
  { n: 4, arNum: '٤', ar: 'أربعة', en: 'Four', emoji: '🌸', color: '#FBCFE8', text: '#831843' },
  { n: 5, arNum: '٥', ar: 'خمسة', en: 'Five', emoji: '🎈', color: '#FED7AA', text: '#7C2D12' },
  { n: 6, arNum: '٦', ar: 'ستة', en: 'Six', emoji: '🍓', color: '#FECDD3', text: '#881337' },
  { n: 7, arNum: '٧', ar: 'سبعة', en: 'Seven', emoji: '🐟', color: '#BAE6FD', text: '#0C4A6E' },
  { n: 8, arNum: '٨', ar: 'ثمانية', en: 'Eight', emoji: '🍇', color: '#E9D5FF', text: '#581C87' },
  { n: 9, arNum: '٩', ar: 'تسعة', en: 'Nine', emoji: '🦋', color: '#BBF7D0', text: '#14532D' },
  { n: 10, arNum: '١٠', ar: 'عشرة', en: 'Ten', emoji: '🚀', color: '#BFDBFE', text: '#1E3A8A' }
];

const COLORS = [
  { id: 'red', ar: 'أحمر', en: 'Red', hex: '#EF4444', text: '#FFFFFF', itemEmoji: '🍎', itemAr: 'تفاحة حمراء', itemEn: 'Red Apple' },
  { id: 'blue', ar: 'أزرق', en: 'Blue', hex: '#3B82F6', text: '#FFFFFF', itemEmoji: '🐳', itemAr: 'حوت أزرق', itemEn: 'Blue Whale' },
  { id: 'yellow', ar: 'أصفر', en: 'Yellow', hex: '#FACC15', text: '#422006', itemEmoji: '🍌', itemAr: 'موزة صفراء', itemEn: 'Yellow Banana' },
  { id: 'green', ar: 'أخضر', en: 'Green', hex: '#22C55E', text: '#FFFFFF', itemEmoji: '🐸', itemAr: 'ضفدع أخضر', itemEn: 'Green Frog' },
  { id: 'orange', ar: 'برتقالي', en: 'Orange', hex: '#F97316', text: '#FFFFFF', itemEmoji: '🍊', itemAr: 'برتقالة', itemEn: 'Orange Fruit' },
  { id: 'purple', ar: 'بنفسجي', en: 'Purple', hex: '#A855F7', text: '#FFFFFF', itemEmoji: '🍇', itemAr: 'عنب بنفسجي', itemEn: 'Purple Grapes' },
  { id: 'pink', ar: 'وردي', en: 'Pink', hex: '#EC4899', text: '#FFFFFF', itemEmoji: '🌸', itemAr: 'وردة وردية', itemEn: 'Pink Flower' },
  { id: 'brown', ar: 'بني', en: 'Brown', hex: '#92400E', text: '#FFFFFF', itemEmoji: '🐻', itemAr: 'دب بني', itemEn: 'Brown Bear' }
];

const SHAPES = [
  {
    id: 'circle', ar: 'دائرة', en: 'Circle', color: '#EF4444', bg: '#FEE2E2', text: '#7F1D1D',
    exampleAr: 'مثل الكرة والشمس', exampleEn: 'Like a ball & sun',
    svg: (size = 110, fill = '#EF4444') => `<svg width="${size}" height="${size}" viewBox="0 0 120 120"><circle cx="60" cy="60" r="46" fill="${fill}" stroke="rgba(0,0,0,0.12)" stroke-width="5"/></svg>`
  },
  {
    id: 'square', ar: 'مربع', en: 'Square', color: '#3B82F6', bg: '#DBEAFE', text: '#1E3A8A',
    exampleAr: 'له 4 أضلاع متساوية', exampleEn: '4 equal sides',
    svg: (size = 110, fill = '#3B82F6') => `<svg width="${size}" height="${size}" viewBox="0 0 120 120"><rect x="18" y="18" width="84" height="84" rx="10" fill="${fill}" stroke="rgba(0,0,0,0.12)" stroke-width="5"/></svg>`
  },
  {
    id: 'triangle', ar: 'مثلث', en: 'Triangle', color: '#22C55E', bg: '#DCFCE7', text: '#14532D',
    exampleAr: 'له 3 أضلاع وزوايا', exampleEn: '3 sides & corners',
    svg: (size = 110, fill = '#22C55E') => `<svg width="${size}" height="${size}" viewBox="0 0 120 120"><polygon points="60,16 106,100 14,100" fill="${fill}" stroke="rgba(0,0,0,0.12)" stroke-width="5" stroke-linejoin="round"/></svg>`
  },
  {
    id: 'rectangle', ar: 'مستطيل', en: 'Rectangle', color: '#F97316', bg: '#FFEDD5', text: '#7C2D12',
    exampleAr: 'مثل الباب والكتاب', exampleEn: 'Like a door & book',
    svg: (size = 110, fill = '#F97316') => `<svg width="${size}" height="${size}" viewBox="0 0 120 120"><rect x="10" y="30" width="100" height="60" rx="10" fill="${fill}" stroke="rgba(0,0,0,0.12)" stroke-width="5"/></svg>`
  },
  {
    id: 'star', ar: 'نجمة', en: 'Star', color: '#EAB308', bg: '#FEF9C3', text: '#713F12',
    exampleAr: 'تلمع في السماء', exampleEn: 'Shines in the sky',
    svg: (size = 110, fill = '#FACC15') => `<svg width="${size}" height="${size}" viewBox="0 0 120 120"><polygon points="60,10 74,44 110,46 82,70 91,106 60,86 29,106 38,70 10,46 46,44" fill="${fill}" stroke="rgba(0,0,0,0.12)" stroke-width="5" stroke-linejoin="round"/></svg>`
  },
  {
    id: 'heart', ar: 'قلب', en: 'Heart', color: '#EC4899', bg: '#FCE7F3', text: '#831843',
    exampleAr: 'رمز المحبة والفرح', exampleEn: 'Symbol of love',
    svg: (size = 110, fill = '#EC4899') => `<svg width="${size}" height="${size}" viewBox="0 0 120 120"><path d="M60 102 C22 76, 12 48, 28 30 C40 16, 56 24, 60 36 C64 24, 80 16, 92 30 C108 48, 98 76, 60 102 Z" fill="${fill}" stroke="rgba(0,0,0,0.12)" stroke-width="5" stroke-linejoin="round"/></svg>`
  },
  {
    id: 'diamond', ar: 'معيّن', en: 'Diamond', color: '#8B5CF6', bg: '#EDE9FE', text: '#4C1D95',
    exampleAr: 'مثل الطائرة الورقية', exampleEn: 'Like a kite',
    svg: (size = 110, fill = '#8B5CF6') => `<svg width="${size}" height="${size}" viewBox="0 0 120 120"><polygon points="60,12 104,60 60,108 16,60" fill="${fill}" stroke="rgba(0,0,0,0.12)" stroke-width="5" stroke-linejoin="round"/></svg>`
  },
  {
    id: 'oval', ar: 'بيضاوي', en: 'Oval', color: '#06B6D4', bg: '#CFFAFE', text: '#164E63',
    exampleAr: 'مثل البيضة اللطيفة', exampleEn: 'Like an egg',
    svg: (size = 110, fill = '#06B6D4') => `<svg width="${size}" height="${size}" viewBox="0 0 120 120"><ellipse cx="60" cy="60" rx="48" ry="34" fill="${fill}" stroke="rgba(0,0,0,0.12)" stroke-width="5"/></svg>`
  }
];

const ANIMALS = [
  { id: 'cat', ar: 'قطة', en: 'Cat', emoji: '🐱', soundAr: 'مياو مياو!', soundEn: 'Meow meow!', bg: '#FFEDD5', text: '#7C2D12', sfx: 'meow' },
  { id: 'dog', ar: 'كلب', en: 'Dog', emoji: '🐶', soundAr: 'هو هو!', soundEn: 'Woof woof!', bg: '#FEF3C7', text: '#78350F', sfx: 'bark' },
  { id: 'cow', ar: 'بقرة', en: 'Cow', emoji: '🐮', soundAr: 'موووو!', soundEn: 'Moooo!', bg: '#E2E8F0', text: '#1E293B', sfx: 'moo' },
  { id: 'sheep', ar: 'خروف', en: 'Sheep', emoji: '🐑', soundAr: 'ماء ماء!', soundEn: 'Baa baa!', bg: '#E0F2FE', text: '#0C4A6E', sfx: 'baa' },
  { id: 'lion', ar: 'أسد', en: 'Lion', emoji: '🦁', soundAr: 'زئير! روووور!', soundEn: 'Roaaar!', bg: '#FDE68A', text: '#713F12', sfx: 'roar' },
  { id: 'duck', ar: 'بطة', en: 'Duck', emoji: '🦆', soundAr: 'واك واك!', soundEn: 'Quack quack!', bg: '#FEF08A', text: '#854D0E', sfx: 'quack' },
  { id: 'frog', ar: 'ضفدع', en: 'Frog', emoji: '🐸', soundAr: 'ربيت ربيت!', soundEn: 'Ribbit ribbit!', bg: '#DCFCE7', text: '#14532D', sfx: 'ribbit' },
  { id: 'bird', ar: 'عصفور', en: 'Bird', emoji: '🐦', soundAr: 'زق زق!', soundEn: 'Tweet tweet!', bg: '#BAE6FD', text: '#0C4A6E', sfx: 'chirp' }
];

const STICKERS = [
  { need: 3, emoji: '🌟', name: 'نجم' },
  { need: 6, emoji: '🚀', name: 'صاروخ' },
  { need: 9, emoji: '🦋', name: 'فراشة' },
  { need: 12, emoji: '🌈', name: 'قوس قزح' },
  { need: 15, emoji: '🦄', name: 'حصان' },
  { need: 20, emoji: '👑', name: 'بطل' }
];

const THEMES = [
  { id: 'sunny', name: 'مشمس', dot: '#FACC15' },
  { id: 'ocean', name: 'محيط', dot: '#38BDF8' },
  { id: 'garden', name: 'حديقة', dot: '#4ADE80' },
  { id: 'berry', name: 'توت', dot: '#F472B6' }
];

const BRUSH_COLORS = ['#EF4444', '#3B82F6', '#22C55E', '#F97316', '#A855F7', '#EC4899'];
