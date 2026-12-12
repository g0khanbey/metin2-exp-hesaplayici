// Sandıklar: drops = olası EXP çıktıları, yang = olası Yang çıktıları (oran yüzde)
const CHESTS = [
  { id: 'bronz-okey-senlik', name: 'Bronz Okey Şenlik Kutusu',
    exp: [{ amount: 100000, chance: 10 }], yang: [{ amount: 50000, chance: 70 }, { amount: 100000, chance: 18 }] },
  { id: 'bronz-okey', name: 'Bronz Okey Sandığı',
    exp: [{ amount: 100000, chance: 10 }], yang: [{ amount: 50000, chance: 69 }, { amount: 100000, chance: 19 }] },
  { id: 'bronz-yutnori', name: 'Bronz Yutnori Paketi',
    exp: [{ amount: 100000, chance: 10 }], yang: [{ amount: 50000, chance: 70 }, { amount: 100000, chance: 18 }] },
  { id: 'bronz-kahin', name: 'Bronz Kahin Sandığı',
    exp: [{ amount: 100000, chance: 10 }], yang: [{ amount: 50000, chance: 70 }, { amount: 100000, chance: 18 }] },
  { id: 'bronz-kral', name: 'Bronz Kral Ganimeti',
    exp: [{ amount: 100000, chance: 10 }], yang: [{ amount: 50000, chance: 68 }, { amount: 100000, chance: 19 }] },
  { id: 'ayisigi', name: 'Ayışığı Define Sandığı',
    exp: [{ amount: 1000, chance: 5 }, { amount: 10000, chance: 5 }, { amount: 50000, chance: 5 }], yang: [] },
  { id: 'ozel', name: 'Özel sandık (kendin gir)', custom: true,
    exp: [{ amount: 100000, chance: 10 }], yang: [] },
];
