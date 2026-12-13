'use strict';
// Authored hiragana supplement: short whole words with normal dictation spellings accepted.
LESSONS.unshift(...[
  {
    "id": "hiragana-first",
    "title": "Hiragana · first words",
    "description": "Start with snow, cats and everyday two-sound words.",
    "sources": [
      "hiragana-supplement"
    ]
  },
  {
    "id": "hiragana-travel",
    "title": "Hiragana · more everyday words",
    "description": "Read signs through short words for places, things and seasons.",
    "sources": [
      "hiragana-supplement"
    ]
  },
  {
    "id": "hiragana-more",
    "title": "Hiragana · complete the basic sounds",
    "description": "Meet the remaining basic signs in two- and three-beat words.",
    "sources": [
      "hiragana-supplement"
    ]
  }
]);
CARDS.unshift(...[
  {
    "id": "hiragana-first-01",
    "lesson": "hiragana-first",
    "prompt": "Snow.",
    "target": "ゆき",
    "kana": "ゆき",
    "spoken": "ゆき",
    "romaji": "yuki.",
    "kanaParts": [
      {
        "kana": "ゆ",
        "romaji": "yu"
      },
      {
        "kana": "き",
        "romaji": "ki"
      }
    ],
    "keywords": [
      {
        "ja": "ゆき",
        "romaji": "yuki",
        "meaning": "snow"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation. Keep it short: yu-ki, not yū-ki.",
    "accepted": [
      "雪"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-first"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-first-02",
    "lesson": "hiragana-first",
    "prompt": "Cat.",
    "target": "ねこ",
    "kana": "ねこ",
    "spoken": "ねこ",
    "romaji": "neko.",
    "kanaParts": [
      {
        "kana": "ね",
        "romaji": "ne"
      },
      {
        "kana": "こ",
        "romaji": "ko"
      }
    ],
    "keywords": [
      {
        "ja": "ねこ",
        "romaji": "neko",
        "meaning": "cat"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "猫"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-first"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-first-03",
    "lesson": "hiragana-first",
    "prompt": "Dog.",
    "target": "いぬ",
    "kana": "いぬ",
    "spoken": "いぬ",
    "romaji": "inu.",
    "kanaParts": [
      {
        "kana": "い",
        "romaji": "i"
      },
      {
        "kana": "ぬ",
        "romaji": "nu"
      }
    ],
    "keywords": [
      {
        "ja": "いぬ",
        "romaji": "inu",
        "meaning": "dog"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "犬"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-first"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-first-04",
    "lesson": "hiragana-first",
    "prompt": "Cow.",
    "target": "うし",
    "kana": "うし",
    "spoken": "うし",
    "romaji": "ushi.",
    "kanaParts": [
      {
        "kana": "う",
        "romaji": "u"
      },
      {
        "kana": "し",
        "romaji": "shi"
      }
    ],
    "keywords": [
      {
        "ja": "うし",
        "romaji": "ushi",
        "meaning": "cow"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "牛"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-first"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-first-05",
    "lesson": "hiragana-first",
    "prompt": "House.",
    "target": "いえ",
    "kana": "いえ",
    "spoken": "いえ",
    "romaji": "ie.",
    "kanaParts": [
      {
        "kana": "い",
        "romaji": "i"
      },
      {
        "kana": "え",
        "romaji": "e"
      }
    ],
    "keywords": [
      {
        "ja": "いえ",
        "romaji": "ie",
        "meaning": "house"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "家"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-first"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-first-06",
    "lesson": "hiragana-first",
    "prompt": "Blue.",
    "target": "あお",
    "kana": "あお",
    "spoken": "あお",
    "romaji": "ao.",
    "kanaParts": [
      {
        "kana": "あ",
        "romaji": "a"
      },
      {
        "kana": "お",
        "romaji": "o"
      }
    ],
    "keywords": [
      {
        "ja": "あお",
        "romaji": "ao",
        "meaning": "blue"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "青"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-first"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-first-07",
    "lesson": "hiragana-first",
    "prompt": "Red.",
    "target": "あか",
    "kana": "あか",
    "spoken": "あか",
    "romaji": "aka.",
    "kanaParts": [
      {
        "kana": "あ",
        "romaji": "a"
      },
      {
        "kana": "か",
        "romaji": "ka"
      }
    ],
    "keywords": [
      {
        "ja": "あか",
        "romaji": "aka",
        "meaning": "red"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "赤"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-first"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-first-08",
    "lesson": "hiragana-first",
    "prompt": "Station.",
    "target": "えき",
    "kana": "えき",
    "spoken": "えき",
    "romaji": "eki.",
    "kanaParts": [
      {
        "kana": "え",
        "romaji": "e"
      },
      {
        "kana": "き",
        "romaji": "ki"
      }
    ],
    "keywords": [
      {
        "ja": "えき",
        "romaji": "eki",
        "meaning": "station"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "駅"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-first"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-first-09",
    "lesson": "hiragana-first",
    "prompt": "Umbrella.",
    "target": "かさ",
    "kana": "かさ",
    "spoken": "かさ",
    "romaji": "kasa.",
    "kanaParts": [
      {
        "kana": "か",
        "romaji": "ka"
      },
      {
        "kana": "さ",
        "romaji": "sa"
      }
    ],
    "keywords": [
      {
        "ja": "かさ",
        "romaji": "kasa",
        "meaning": "umbrella"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "傘"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-first"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-first-10",
    "lesson": "hiragana-first",
    "prompt": "Sushi.",
    "target": "すし",
    "kana": "すし",
    "spoken": "すし",
    "romaji": "sushi.",
    "kanaParts": [
      {
        "kana": "す",
        "romaji": "su"
      },
      {
        "kana": "し",
        "romaji": "shi"
      }
    ],
    "keywords": [
      {
        "ja": "すし",
        "romaji": "sushi",
        "meaning": "sushi"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "寿司",
      "鮨"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-first"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-first-11",
    "lesson": "hiragana-first",
    "prompt": "Salt.",
    "target": "しお",
    "kana": "しお",
    "spoken": "しお",
    "romaji": "shio.",
    "kanaParts": [
      {
        "kana": "し",
        "romaji": "shi"
      },
      {
        "kana": "お",
        "romaji": "o"
      }
    ],
    "keywords": [
      {
        "ja": "しお",
        "romaji": "shio",
        "meaning": "salt"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "塩"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-first"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-first-12",
    "lesson": "hiragana-first",
    "prompt": "Sky.",
    "target": "そら",
    "kana": "そら",
    "spoken": "そら",
    "romaji": "sora.",
    "kanaParts": [
      {
        "kana": "そ",
        "romaji": "so"
      },
      {
        "kana": "ら",
        "romaji": "ra"
      }
    ],
    "keywords": [
      {
        "ja": "そら",
        "romaji": "sora",
        "meaning": "sky"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "空"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-first"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-first-13",
    "lesson": "hiragana-first",
    "prompt": "Foot / leg.",
    "target": "あし",
    "kana": "あし",
    "spoken": "あし",
    "romaji": "ashi.",
    "kanaParts": [
      {
        "kana": "あ",
        "romaji": "a"
      },
      {
        "kana": "し",
        "romaji": "shi"
      }
    ],
    "keywords": [
      {
        "ja": "あし",
        "romaji": "ashi",
        "meaning": "foot / leg"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "足",
      "脚"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-first"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-first-14",
    "lesson": "hiragana-first",
    "prompt": "Shoes.",
    "target": "くつ",
    "kana": "くつ",
    "spoken": "くつ",
    "romaji": "kutsu.",
    "kanaParts": [
      {
        "kana": "く",
        "romaji": "ku"
      },
      {
        "kana": "つ",
        "romaji": "tsu"
      }
    ],
    "keywords": [
      {
        "ja": "くつ",
        "romaji": "kutsu",
        "meaning": "shoes"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "靴"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-first"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-first-15",
    "lesson": "hiragana-first",
    "prompt": "Cicada.",
    "target": "せみ",
    "kana": "せみ",
    "spoken": "せみ",
    "romaji": "semi.",
    "kanaParts": [
      {
        "kana": "せ",
        "romaji": "se"
      },
      {
        "kana": "み",
        "romaji": "mi"
      }
    ],
    "keywords": [
      {
        "ja": "せみ",
        "romaji": "semi",
        "meaning": "cicada"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "蝉",
      "蟬"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-first"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-travel-01",
    "lesson": "hiragana-travel",
    "prompt": "Expensive.",
    "target": "たかい",
    "kana": "たかい",
    "spoken": "たかい",
    "romaji": "takai.",
    "kanaParts": [
      {
        "kana": "た",
        "romaji": "ta"
      },
      {
        "kana": "か",
        "romaji": "ka"
      },
      {
        "kana": "い",
        "romaji": "i"
      }
    ],
    "keywords": [
      {
        "ja": "たかい",
        "romaji": "takai",
        "meaning": "expensive"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "高い"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-travel"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-travel-02",
    "lesson": "hiragana-travel",
    "prompt": "Nearby.",
    "target": "ちかい",
    "kana": "ちかい",
    "spoken": "ちかい",
    "romaji": "chikai.",
    "kanaParts": [
      {
        "kana": "ち",
        "romaji": "chi"
      },
      {
        "kana": "か",
        "romaji": "ka"
      },
      {
        "kana": "い",
        "romaji": "i"
      }
    ],
    "keywords": [
      {
        "ja": "ちかい",
        "romaji": "chikai",
        "meaning": "nearby"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "近い"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-travel"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-travel-03",
    "lesson": "hiragana-travel",
    "prompt": "Moon.",
    "target": "つき",
    "kana": "つき",
    "spoken": "つき",
    "romaji": "tsuki.",
    "kanaParts": [
      {
        "kana": "つ",
        "romaji": "tsu"
      },
      {
        "kana": "き",
        "romaji": "ki"
      }
    ],
    "keywords": [
      {
        "ja": "つき",
        "romaji": "tsuki",
        "meaning": "moon"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "月"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-travel"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-travel-04",
    "lesson": "hiragana-travel",
    "prompt": "Temple.",
    "target": "てら",
    "kana": "てら",
    "spoken": "てら",
    "romaji": "tera.",
    "kanaParts": [
      {
        "kana": "て",
        "romaji": "te"
      },
      {
        "kana": "ら",
        "romaji": "ra"
      }
    ],
    "keywords": [
      {
        "ja": "てら",
        "romaji": "tera",
        "meaning": "temple"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "寺"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-travel"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-travel-05",
    "lesson": "hiragana-travel",
    "prompt": "Clock / watch.",
    "target": "とけい",
    "kana": "とけい",
    "spoken": "とけい",
    "romaji": "tokei.",
    "kanaParts": [
      {
        "kana": "と",
        "romaji": "to"
      },
      {
        "kana": "け",
        "romaji": "ke"
      },
      {
        "kana": "い",
        "romaji": "i"
      }
    ],
    "keywords": [
      {
        "ja": "とけい",
        "romaji": "tokei",
        "meaning": "clock / watch"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation. The けい ending is often heard as a long e; keep both signs when reading.",
    "accepted": [
      "時計"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-travel"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-travel-06",
    "lesson": "hiragana-travel",
    "prompt": "Summer.",
    "target": "なつ",
    "kana": "なつ",
    "spoken": "なつ",
    "romaji": "natsu.",
    "kanaParts": [
      {
        "kana": "な",
        "romaji": "na"
      },
      {
        "kana": "つ",
        "romaji": "tsu"
      }
    ],
    "keywords": [
      {
        "ja": "なつ",
        "romaji": "natsu",
        "meaning": "summer"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "夏"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-travel"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-travel-07",
    "lesson": "hiragana-travel",
    "prompt": "Meat.",
    "target": "にく",
    "kana": "にく",
    "spoken": "にく",
    "romaji": "niku.",
    "kanaParts": [
      {
        "kana": "に",
        "romaji": "ni"
      },
      {
        "kana": "く",
        "romaji": "ku"
      }
    ],
    "keywords": [
      {
        "ja": "にく",
        "romaji": "niku",
        "meaning": "meat"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "肉"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-travel"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-travel-08",
    "lesson": "hiragana-travel",
    "prompt": "Nori seaweed.",
    "target": "のり",
    "kana": "のり",
    "spoken": "のり",
    "romaji": "nori.",
    "kanaParts": [
      {
        "kana": "の",
        "romaji": "no"
      },
      {
        "kana": "り",
        "romaji": "ri"
      }
    ],
    "keywords": [
      {
        "ja": "のり",
        "romaji": "nori",
        "meaning": "nori seaweed"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "海苔"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-travel"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-travel-09",
    "lesson": "hiragana-travel",
    "prompt": "Box.",
    "target": "はこ",
    "kana": "はこ",
    "spoken": "はこ",
    "romaji": "hako.",
    "kanaParts": [
      {
        "kana": "は",
        "romaji": "ha"
      },
      {
        "kana": "こ",
        "romaji": "ko"
      }
    ],
    "keywords": [
      {
        "ja": "はこ",
        "romaji": "hako",
        "meaning": "box"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "箱"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-travel"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-travel-10",
    "lesson": "hiragana-travel",
    "prompt": "Person.",
    "target": "ひと",
    "kana": "ひと",
    "spoken": "ひと",
    "romaji": "hito.",
    "kanaParts": [
      {
        "kana": "ひ",
        "romaji": "hi"
      },
      {
        "kana": "と",
        "romaji": "to"
      }
    ],
    "keywords": [
      {
        "ja": "ひと",
        "romaji": "hito",
        "meaning": "person"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "人"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-travel"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-travel-11",
    "lesson": "hiragana-travel",
    "prompt": "Boat.",
    "target": "ふね",
    "kana": "ふね",
    "spoken": "ふね",
    "romaji": "fune.",
    "kanaParts": [
      {
        "kana": "ふ",
        "romaji": "fu"
      },
      {
        "kana": "ね",
        "romaji": "ne"
      }
    ],
    "keywords": [
      {
        "ja": "ふね",
        "romaji": "fune",
        "meaning": "boat"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "船",
      "舟"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-travel"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-travel-12",
    "lesson": "hiragana-travel",
    "prompt": "Room.",
    "target": "へや",
    "kana": "へや",
    "spoken": "へや",
    "romaji": "heya.",
    "kanaParts": [
      {
        "kana": "へ",
        "romaji": "he"
      },
      {
        "kana": "や",
        "romaji": "ya"
      }
    ],
    "keywords": [
      {
        "ja": "へや",
        "romaji": "heya",
        "meaning": "room"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "部屋"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-travel"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-travel-13",
    "lesson": "hiragana-travel",
    "prompt": "Star.",
    "target": "ほし",
    "kana": "ほし",
    "spoken": "ほし",
    "romaji": "hoshi.",
    "kanaParts": [
      {
        "kana": "ほ",
        "romaji": "ho"
      },
      {
        "kana": "し",
        "romaji": "shi"
      }
    ],
    "keywords": [
      {
        "ja": "ほし",
        "romaji": "hoshi",
        "meaning": "star"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "星"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-travel"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-more-01",
    "lesson": "hiragana-more",
    "prompt": "Beans.",
    "target": "まめ",
    "kana": "まめ",
    "spoken": "まめ",
    "romaji": "mame.",
    "kanaParts": [
      {
        "kana": "ま",
        "romaji": "ma"
      },
      {
        "kana": "め",
        "romaji": "me"
      }
    ],
    "keywords": [
      {
        "ja": "まめ",
        "romaji": "mame",
        "meaning": "beans"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "豆"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-more"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-more-02",
    "lesson": "hiragana-more",
    "prompt": "Ear / ears.",
    "target": "みみ",
    "kana": "みみ",
    "spoken": "みみ",
    "romaji": "mimi.",
    "kanaParts": [
      {
        "kana": "み",
        "romaji": "mi"
      },
      {
        "kana": "み",
        "romaji": "mi"
      }
    ],
    "keywords": [
      {
        "ja": "みみ",
        "romaji": "mimi",
        "meaning": "ear / ears"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "耳"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-more"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-more-03",
    "lesson": "hiragana-more",
    "prompt": "Insect.",
    "target": "むし",
    "kana": "むし",
    "spoken": "むし",
    "romaji": "mushi.",
    "kanaParts": [
      {
        "kana": "む",
        "romaji": "mu"
      },
      {
        "kana": "し",
        "romaji": "shi"
      }
    ],
    "keywords": [
      {
        "ja": "むし",
        "romaji": "mushi",
        "meaning": "insect"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "虫"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-more"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-more-04",
    "lesson": "hiragana-more",
    "prompt": "Peach.",
    "target": "もも",
    "kana": "もも",
    "spoken": "もも",
    "romaji": "momo.",
    "kanaParts": [
      {
        "kana": "も",
        "romaji": "mo"
      },
      {
        "kana": "も",
        "romaji": "mo"
      }
    ],
    "keywords": [
      {
        "ja": "もも",
        "romaji": "momo",
        "meaning": "peach"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "桃"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-more"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-more-05",
    "lesson": "hiragana-more",
    "prompt": "Night.",
    "target": "よる",
    "kana": "よる",
    "spoken": "よる",
    "romaji": "yoru.",
    "kanaParts": [
      {
        "kana": "よ",
        "romaji": "yo"
      },
      {
        "kana": "る",
        "romaji": "ru"
      }
    ],
    "keywords": [
      {
        "ja": "よる",
        "romaji": "yoru",
        "meaning": "night"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "夜"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-more"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-more-06",
    "lesson": "hiragana-more",
    "prompt": "Cherry blossom.",
    "target": "さくら",
    "kana": "さくら",
    "spoken": "さくら",
    "romaji": "sakura.",
    "kanaParts": [
      {
        "kana": "さ",
        "romaji": "sa"
      },
      {
        "kana": "く",
        "romaji": "ku"
      },
      {
        "kana": "ら",
        "romaji": "ra"
      }
    ],
    "keywords": [
      {
        "ja": "さくら",
        "romaji": "sakura",
        "meaning": "cherry blossom"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "桜",
      "櫻"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-more"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-more-07",
    "lesson": "hiragana-more",
    "prompt": "Squirrel.",
    "target": "りす",
    "kana": "りす",
    "spoken": "りす",
    "romaji": "risu.",
    "kanaParts": [
      {
        "kana": "り",
        "romaji": "ri"
      },
      {
        "kana": "す",
        "romaji": "su"
      }
    ],
    "keywords": [
      {
        "ja": "りす",
        "romaji": "risu",
        "meaning": "squirrel"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "栗鼠"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-more"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-more-08",
    "lesson": "hiragana-more",
    "prompt": "Car.",
    "target": "くるま",
    "kana": "くるま",
    "spoken": "くるま",
    "romaji": "kuruma.",
    "kanaParts": [
      {
        "kana": "く",
        "romaji": "ku"
      },
      {
        "kana": "る",
        "romaji": "ru"
      },
      {
        "kana": "ま",
        "romaji": "ma"
      }
    ],
    "keywords": [
      {
        "ja": "くるま",
        "romaji": "kuruma",
        "meaning": "car"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "車"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-more"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-more-09",
    "lesson": "hiragana-more",
    "prompt": "History.",
    "target": "れきし",
    "kana": "れきし",
    "spoken": "れきし",
    "romaji": "rekishi.",
    "kanaParts": [
      {
        "kana": "れ",
        "romaji": "re"
      },
      {
        "kana": "き",
        "romaji": "ki"
      },
      {
        "kana": "し",
        "romaji": "shi"
      }
    ],
    "keywords": [
      {
        "ja": "れきし",
        "romaji": "rekishi",
        "meaning": "history"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "歴史"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-more"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-more-10",
    "lesson": "hiragana-more",
    "prompt": "Bag.",
    "target": "ふくろ",
    "kana": "ふくろ",
    "spoken": "ふくろ",
    "romaji": "fukuro.",
    "kanaParts": [
      {
        "kana": "ふ",
        "romaji": "fu"
      },
      {
        "kana": "く",
        "romaji": "ku"
      },
      {
        "kana": "ろ",
        "romaji": "ro"
      }
    ],
    "keywords": [
      {
        "ja": "ふくろ",
        "romaji": "fukuro",
        "meaning": "bag"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "袋"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-more"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-more-11",
    "lesson": "hiragana-more",
    "prompt": "I / me.",
    "target": "わたし",
    "kana": "わたし",
    "spoken": "わたし",
    "romaji": "watashi.",
    "kanaParts": [
      {
        "kana": "わ",
        "romaji": "wa"
      },
      {
        "kana": "た",
        "romaji": "ta"
      },
      {
        "kana": "し",
        "romaji": "shi"
      }
    ],
    "keywords": [
      {
        "ja": "わたし",
        "romaji": "watashi",
        "meaning": "i / me"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation.",
    "accepted": [
      "私"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-more"
    ],
    "type": "hiragana-word"
  },
  {
    "id": "hiragana-more-12",
    "lesson": "hiragana-more",
    "prompt": "Mandarin orange.",
    "target": "みかん",
    "kana": "みかん",
    "spoken": "みかん",
    "romaji": "mikan.",
    "kanaParts": [
      {
        "kana": "み",
        "romaji": "mi"
      },
      {
        "kana": "か",
        "romaji": "ka"
      },
      {
        "kana": "ん",
        "romaji": "n"
      }
    ],
    "keywords": [
      {
        "ja": "みかん",
        "romaji": "mikan",
        "meaning": "mandarin orange"
      }
    ],
    "note": "Read each sign, then say the whole word in one dictation. The final ん is its own beat: mi-ka-n.",
    "accepted": [
      "蜜柑"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-more"
    ],
    "type": "hiragana-word"
  }
]);
const HIRAGANA_CHART = [
  [
    {
      "kana": "あ",
      "romaji": "a"
    },
    {
      "kana": "い",
      "romaji": "i"
    },
    {
      "kana": "う",
      "romaji": "u"
    },
    {
      "kana": "え",
      "romaji": "e"
    },
    {
      "kana": "お",
      "romaji": "o"
    }
  ],
  [
    {
      "kana": "か",
      "romaji": "ka"
    },
    {
      "kana": "き",
      "romaji": "ki"
    },
    {
      "kana": "く",
      "romaji": "ku"
    },
    {
      "kana": "け",
      "romaji": "ke"
    },
    {
      "kana": "こ",
      "romaji": "ko"
    }
  ],
  [
    {
      "kana": "さ",
      "romaji": "sa"
    },
    {
      "kana": "し",
      "romaji": "shi"
    },
    {
      "kana": "す",
      "romaji": "su"
    },
    {
      "kana": "せ",
      "romaji": "se"
    },
    {
      "kana": "そ",
      "romaji": "so"
    }
  ],
  [
    {
      "kana": "た",
      "romaji": "ta"
    },
    {
      "kana": "ち",
      "romaji": "chi"
    },
    {
      "kana": "つ",
      "romaji": "tsu"
    },
    {
      "kana": "て",
      "romaji": "te"
    },
    {
      "kana": "と",
      "romaji": "to"
    }
  ],
  [
    {
      "kana": "な",
      "romaji": "na"
    },
    {
      "kana": "に",
      "romaji": "ni"
    },
    {
      "kana": "ぬ",
      "romaji": "nu"
    },
    {
      "kana": "ね",
      "romaji": "ne"
    },
    {
      "kana": "の",
      "romaji": "no"
    }
  ],
  [
    {
      "kana": "は",
      "romaji": "ha"
    },
    {
      "kana": "ひ",
      "romaji": "hi"
    },
    {
      "kana": "ふ",
      "romaji": "fu"
    },
    {
      "kana": "へ",
      "romaji": "he"
    },
    {
      "kana": "ほ",
      "romaji": "ho"
    }
  ],
  [
    {
      "kana": "ま",
      "romaji": "ma"
    },
    {
      "kana": "み",
      "romaji": "mi"
    },
    {
      "kana": "む",
      "romaji": "mu"
    },
    {
      "kana": "め",
      "romaji": "me"
    },
    {
      "kana": "も",
      "romaji": "mo"
    }
  ],
  [
    {
      "kana": "や",
      "romaji": "ya"
    },
    null,
    {
      "kana": "ゆ",
      "romaji": "yu"
    },
    null,
    {
      "kana": "よ",
      "romaji": "yo"
    }
  ],
  [
    {
      "kana": "ら",
      "romaji": "ra"
    },
    {
      "kana": "り",
      "romaji": "ri"
    },
    {
      "kana": "る",
      "romaji": "ru"
    },
    {
      "kana": "れ",
      "romaji": "re"
    },
    {
      "kana": "ろ",
      "romaji": "ro"
    }
  ],
  [
    {
      "kana": "わ",
      "romaji": "wa"
    },
    null,
    null,
    null,
    {
      "kana": "を",
      "romaji": "o"
    }
  ],
  [
    {
      "kana": "ん",
      "romaji": "n"
    },
    null,
    null,
    null,
    null
  ]
];
Object.assign(COUNTER_GUIDES,{
  "hiragana-first": [
    [
      "Read a whole word",
      "ゆき is yuki, snow: ゆ (yu) + き (ki). Look at each sign, listen to the complete word, then say it together. The cards use two or three Japanese sound beats rather than isolated vowel sounds."
    ],
    [
      "Keep romaji beside the signs",
      "Romaji is a bridge to the sound. Compare ねこ (neko, cat) and いぬ (inu, dog). Start noticing the same signs when they return in other words."
    ],
    [
      "Read kana; dictate normally",
      "Your keyboard may write 雪 when you say yuki. That is accepted: these cards teach the hiragana reading, not kanji spelling. Homophones can still confuse dictation; use Accept my answer when the sound was right."
    ],
    [
      "How practice works",
      "Preparation and Listen and repeat show hiragana with romaji and a character breakdown. Recall and say hides those clues until you reveal or check the answer. Autoplay lets you see the word as you listen."
    ]
  ],
  "hiragana-travel": [
    [
      "Learn the special row sounds",
      "し is shi, ち is chi, つ is tsu and ふ is fu. Practise them inside words: しお (shio, salt), ちかい (chikai, nearby), つき (tsuki, moon), and ふね (fune, boat)."
    ],
    [
      "Two signs or three",
      "はこ is ha-ko, box. とけい is to-ke-i, clock or watch; the last two signs are often pronounced with a long e sound. へや is he-ya, room. Say the whole word rather than leaving gaps between signs."
    ],
    [
      "Start with the basic shapes",
      "These lessons cover the basic hiragana signs. Voiced marks, small ゃ・ゅ・ょ, and small っ are later steps. Use the reference below to look up a shape, then return to a word."
    ]
  ],
  "hiragana-more": [
    [
      "Build up familiar pieces",
      "まめ is ma-me, beans; みみ is mi-mi, ears; くるま is ku-ru-ma, car. Notice signs you have already met instead of learning each word as a new shape."
    ],
    [
      "Give ん a beat",
      "みかん is mi-ka-n, a mandarin orange. Final ん is a sound beat of its own. Japanese beats do not always match English syllables."
    ],
    [
      "The last special sign: を",
      "を is usually a grammar particle, pronounced o. It is best learned in a phrase: すしをください (sushi o kudasai), sushi please. The reference chart includes all 46 basic signs; the word cards introduce the other 45."
    ],
    [
      "A useful next step",
      "Once the shapes are familiar, try Recall and say for these words, then move on to the existing counting and traveller phrases. Romaji can be hidden in settings when you are ready."
    ]
  ]
});
Object.assign(LESSON_AUDIO,{
  "hiragana-first": [
    {
      "lang": "en",
      "text": "Let’s learn hiragana through short words. Keep the written word and its roman letters together. Our first word means snow.",
      "display": "Let’s learn hiragana through short words. Keep the written word and its roman letters together. Our first word means snow."
    },
    {
      "lang": "ja-JP",
      "text": "ゆき",
      "display": "ゆき · yuki · snow"
    },
    {
      "lang": "en",
      "text": "There are two signs. Follow them from left to right as you listen to the complete word again.",
      "display": "There are two signs. Follow them from left to right as you listen to the complete word again."
    },
    {
      "lang": "ja-JP",
      "text": "ゆき",
      "display": "ゆき · ゆ yu + き ki"
    },
    {
      "lang": "en",
      "text": "Now cat, then dog. Follow each sign as you listen.",
      "display": "Now cat, then dog. Follow each sign as you listen."
    },
    {
      "lang": "ja-JP",
      "text": "ねこ、いぬ",
      "display": "ねこ neko · いぬ inu"
    },
    {
      "lang": "en",
      "text": "Try house, then station.",
      "display": "Try house, then station."
    },
    {
      "lang": "ja-JP",
      "text": "いえ、えき",
      "display": "いえ ie · えき eki"
    },
    {
      "lang": "en",
      "text": "In practice, say the whole word into the Japanese keyboard. It may write a kanji character instead of hiragana. That normal spelling is accepted. The aim here is to connect the sound with the hiragana shapes.",
      "display": "In practice, say the whole word into the Japanese keyboard. It may write a kanji character instead of hiragana. That normal spelling is accepted. The aim here is to connect the sound with the hiragana shapes."
    },
    {
      "lang": "en",
      "text": "Finally, umbrella, sushi, and shoes.",
      "display": "Finally, umbrella, sushi, and shoes."
    },
    {
      "lang": "ja-JP",
      "text": "かさ、すし、くつ",
      "display": "かさ kasa · すし sushi · くつ kutsu"
    },
    {
      "lang": "en",
      "text": "Start with the preparation list. Listen to each word, notice its signs, then use Listen and repeat.",
      "display": "Start with the preparation list. Listen to each word, notice its signs, then use Listen and repeat."
    }
  ],
  "hiragana-travel": [
    {
      "lang": "en",
      "text": "This lesson adds more everyday words. Listen for the sounds that differ from a simple consonant and vowel pattern. Salt; nearby; moon; boat.",
      "display": "This lesson adds more everyday words. Listen for the sounds that differ from a simple consonant and vowel pattern. Salt; nearby; moon; boat."
    },
    {
      "lang": "ja-JP",
      "text": "しお、ちかい、つき、ふね",
      "display": "しお shio · ちかい chikai · つき tsuki · ふね fune"
    },
    {
      "lang": "en",
      "text": "Now box, person, room, and star. See how each written sign matches part of the word.",
      "display": "Now box, person, room, and star. See how each written sign matches part of the word."
    },
    {
      "lang": "ja-JP",
      "text": "はこ、ひと、へや、ほし",
      "display": "はこ hako · ひと hito · へや heya · ほし hoshi"
    },
    {
      "lang": "en",
      "text": "The word for a clock or watch has three signs. Its ending is often heard as a long vowel.",
      "display": "The word for a clock or watch has three signs. Its ending is often heard as a long vowel."
    },
    {
      "lang": "ja-JP",
      "text": "とけい",
      "display": "とけい · to-ke-i · clock / watch"
    },
    {
      "lang": "en",
      "text": "The words for expensive and nearby are three beats each.",
      "display": "The words for expensive and nearby are three beats each."
    },
    {
      "lang": "ja-JP",
      "text": "たかい、ちかい",
      "display": "たかい takai · ちかい chikai"
    },
    {
      "lang": "en",
      "text": "Try the whole-word cards, with the hiragana and roman letters together. The reference chart is there whenever you need to look up a shape.",
      "display": "Try the whole-word cards, with the hiragana and roman letters together. The reference chart is there whenever you need to look up a shape."
    }
  ],
  "hiragana-more": [
    {
      "lang": "en",
      "text": "Let’s finish the basic signs through more short words. Beans, ears, and peach.",
      "display": "Let’s finish the basic signs through more short words. Beans, ears, and peach."
    },
    {
      "lang": "ja-JP",
      "text": "まめ、みみ、もも",
      "display": "まめ mame · みみ mimi · もも momo"
    },
    {
      "lang": "en",
      "text": "Now night, cherry blossom, and car.",
      "display": "Now night, cherry blossom, and car."
    },
    {
      "lang": "ja-JP",
      "text": "よる、さくら、くるま",
      "display": "よる yoru · さくら sakura · くるま kuruma"
    },
    {
      "lang": "en",
      "text": "One sign at the end of a word deserves its own beat. Listen to the word for mandarin orange.",
      "display": "One sign at the end of a word deserves its own beat. Listen to the word for mandarin orange."
    },
    {
      "lang": "ja-JP",
      "text": "みかん",
      "display": "みかん · mi-ka-n · mandarin orange"
    },
    {
      "lang": "en",
      "text": "The final special sign is usually used as a grammar particle, rather than a whole word. It sounds like the vowel in the following request: sushi please.",
      "display": "The final special sign is usually used as a grammar particle, rather than a whole word. It sounds like the vowel in the following request: sushi please."
    },
    {
      "lang": "ja-JP",
      "text": "すしをください",
      "display": "すしをください · sushi o kudasai"
    },
    {
      "lang": "en",
      "text": "You have now met the basic hiragana through words and a phrase. This is a beginning, not a handwriting test. Return to these words, notice the shapes in your traveller phrases, and hide the roman letters when you feel ready.",
      "display": "You have now met the basic hiragana through words and a phrase. This is a beginning, not a handwriting test. Return to these words, notice the shapes in your traveller phrases, and hide the roman letters when you feel ready."
    }
  ]
});
