// Resimler: img/<vnum>.png
// Sandıklar: drops = olası EXP çıktıları, yang = olası Yang çıktıları (oran yüzde)
const CHESTS = [
  { id: 'bronz-okey-senlik', vnum: 50269, name: 'Bronz Okey Şenlik Kutusu',
    exp: [{ amount: 100000, chance: 10 }], yang: [{ amount: 50000, chance: 70 }, { amount: 100000, chance: 18 }] },
  { id: 'bronz-okey', vnum: 50277, name: 'Bronz Okey Sandığı',
    exp: [{ amount: 100000, chance: 10 }], yang: [{ amount: 50000, chance: 69 }, { amount: 100000, chance: 19 }] },
  { id: 'bronz-yutnori', vnum: 50922, name: 'Bronz Yutnori Paketi',
    exp: [{ amount: 100000, chance: 10 }], yang: [{ amount: 50000, chance: 70 }, { amount: 100000, chance: 18 }] },
  { id: 'bronz-kahin', vnum: 83043, name: 'Bronz Kahin Sandığı',
    exp: [{ amount: 100000, chance: 10 }], yang: [{ amount: 50000, chance: 70 }, { amount: 100000, chance: 18 }] },
  { id: 'bronz-kral', vnum: 50930, name: 'Bronz Kral Ganimeti',
    exp: [{ amount: 100000, chance: 10 }], yang: [{ amount: 50000, chance: 68 }, { amount: 100000, chance: 19 }] },
  { id: 'ayisigi', vnum: 50011, name: 'Ayışığı Define Sandığı',
    exp: [{ amount: 1000, chance: 5 }, { amount: 10000, chance: 5 }, { amount: 50000, chance: 5 }], yang: [] },
  { id: 'gumus-define', vnum: 50007, name: 'Gümüş Define Sandığı',
    exp: [{ amount: 5000, chance: 7.9 }, { amount: 10000, chance: 7.9 }, { amount: 15000, chance: 7.9 }, { amount: 20000, chance: 7.9 }], yang: [] },
  { id: 'altin-define', vnum: 50006, name: 'Altın Define Sandığı',
    exp: [{ amount: 10000, chance: 3.8 }, { amount: 20000, chance: 3.8 }, { amount: 40000, chance: 3.8 }, { amount: 50000, chance: 3.8 }], yang: [] },
  { id: 'ozel', name: 'Özel sandık (kendin gir)', custom: true,
    exp: [{ amount: 100000, chance: 10 }], yang: [] },
];
