'use strict';
// One focused basic sound per step; dictate the whole example word.
LESSONS.unshift(...[
  {
    "id": "hiragana-a",
    "title": "Hiragana 1 · a i u e o",
    "description": "5 sounds, introduced one at a time. Focus on just the highlighted sign.",
    "sources": [
      "hiragana-supplement"
    ]
  },
  {
    "id": "hiragana-k",
    "title": "Hiragana 2 · ka ki ku ke ko",
    "description": "5 sounds, introduced one at a time. Focus on just the highlighted sign.",
    "sources": [
      "hiragana-supplement"
    ]
  },
  {
    "id": "hiragana-s",
    "title": "Hiragana 3 · sa shi su se so",
    "description": "5 sounds, introduced one at a time. Focus on just the highlighted sign.",
    "sources": [
      "hiragana-supplement"
    ]
  },
  {
    "id": "hiragana-t",
    "title": "Hiragana 4 · ta chi tsu te to",
    "description": "5 sounds, introduced one at a time. Focus on just the highlighted sign.",
    "sources": [
      "hiragana-supplement"
    ]
  },
  {
    "id": "hiragana-n",
    "title": "Hiragana 5 · na ni nu ne no",
    "description": "5 sounds, introduced one at a time. Focus on just the highlighted sign.",
    "sources": [
      "hiragana-supplement"
    ]
  },
  {
    "id": "hiragana-h",
    "title": "Hiragana 6 · ha hi fu he ho",
    "description": "5 sounds, introduced one at a time. Focus on just the highlighted sign.",
    "sources": [
      "hiragana-supplement"
    ]
  },
  {
    "id": "hiragana-m",
    "title": "Hiragana 7 · ma mi mu me mo",
    "description": "5 sounds, introduced one at a time. Focus on just the highlighted sign.",
    "sources": [
      "hiragana-supplement"
    ]
  },
  {
    "id": "hiragana-y",
    "title": "Hiragana 8 · ya yu yo",
    "description": "3 sounds, introduced one at a time. Focus on just the highlighted sign.",
    "sources": [
      "hiragana-supplement"
    ]
  },
  {
    "id": "hiragana-r",
    "title": "Hiragana 9 · ra ri ru re ro",
    "description": "5 sounds, introduced one at a time. Focus on just the highlighted sign.",
    "sources": [
      "hiragana-supplement"
    ]
  },
  {
    "id": "hiragana-w",
    "title": "Hiragana 10 · wa o n",
    "description": "3 sounds, introduced one at a time. Focus on just the highlighted sign.",
    "sources": [
      "hiragana-supplement"
    ]
  }
]);
CARDS.unshift(...[
  {
    "id": "hiragana-sound-a",
    "lesson": "hiragana-a",
    "prompt": "Red.",
    "target": "あか",
    "kana": "あか",
    "spoken": "あか",
    "romaji": "aka.",
    "focusKana": "あ",
    "focusRomaji": "a",
    "focusIndex": 0,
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
    "note": "Focus on あ (a). Say the whole example word for dictation.",
    "accepted": [
      "赤"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-a"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-i",
    "lesson": "hiragana-a",
    "prompt": "Dog.",
    "target": "いぬ",
    "kana": "いぬ",
    "spoken": "いぬ",
    "romaji": "inu.",
    "focusKana": "い",
    "focusRomaji": "i",
    "focusIndex": 0,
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
    "note": "Focus on い (i). Say the whole example word for dictation.",
    "accepted": [
      "犬"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-a"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-u",
    "lesson": "hiragana-a",
    "prompt": "Cow.",
    "target": "うし",
    "kana": "うし",
    "spoken": "うし",
    "romaji": "ushi.",
    "focusKana": "う",
    "focusRomaji": "u",
    "focusIndex": 0,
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
    "note": "Focus on う (u). Say the whole example word for dictation.",
    "accepted": [
      "牛"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-a"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-e",
    "lesson": "hiragana-a",
    "prompt": "Station.",
    "target": "えき",
    "kana": "えき",
    "spoken": "えき",
    "romaji": "eki.",
    "focusKana": "え",
    "focusRomaji": "e",
    "focusIndex": 0,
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
    "note": "Focus on え (e). Say the whole example word for dictation.",
    "accepted": [
      "駅"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-a"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-o",
    "lesson": "hiragana-a",
    "prompt": "Sound.",
    "target": "おと",
    "kana": "おと",
    "spoken": "おと",
    "romaji": "oto.",
    "focusKana": "お",
    "focusRomaji": "o",
    "focusIndex": 0,
    "kanaParts": [
      {
        "kana": "お",
        "romaji": "o"
      },
      {
        "kana": "と",
        "romaji": "to"
      }
    ],
    "keywords": [
      {
        "ja": "おと",
        "romaji": "oto",
        "meaning": "sound"
      }
    ],
    "note": "Focus on お (o). Say the whole example word for dictation.",
    "accepted": [
      "音"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-a"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-ka",
    "lesson": "hiragana-k",
    "prompt": "Umbrella.",
    "target": "かさ",
    "kana": "かさ",
    "spoken": "かさ",
    "romaji": "kasa.",
    "focusKana": "か",
    "focusRomaji": "ka",
    "focusIndex": 0,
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
    "note": "Focus on か (ka). Say the whole example word for dictation.",
    "accepted": [
      "傘"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-k"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-ki",
    "lesson": "hiragana-k",
    "prompt": "Kimono.",
    "target": "きもの",
    "kana": "きもの",
    "spoken": "きもの",
    "romaji": "kimono.",
    "focusKana": "き",
    "focusRomaji": "ki",
    "focusIndex": 0,
    "kanaParts": [
      {
        "kana": "き",
        "romaji": "ki"
      },
      {
        "kana": "も",
        "romaji": "mo"
      },
      {
        "kana": "の",
        "romaji": "no"
      }
    ],
    "keywords": [
      {
        "ja": "きもの",
        "romaji": "kimono",
        "meaning": "kimono"
      }
    ],
    "note": "Focus on き (ki). Say the whole example word for dictation.",
    "accepted": [
      "着物"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-k"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-ku",
    "lesson": "hiragana-k",
    "prompt": "Shoes.",
    "target": "くつ",
    "kana": "くつ",
    "spoken": "くつ",
    "romaji": "kutsu.",
    "focusKana": "く",
    "focusRomaji": "ku",
    "focusIndex": 0,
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
    "note": "Focus on く (ku). Say the whole example word for dictation.",
    "accepted": [
      "靴"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-k"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-ke",
    "lesson": "hiragana-k",
    "prompt": "Smoke.",
    "target": "けむり",
    "kana": "けむり",
    "spoken": "けむり",
    "romaji": "kemuri.",
    "focusKana": "け",
    "focusRomaji": "ke",
    "focusIndex": 0,
    "kanaParts": [
      {
        "kana": "け",
        "romaji": "ke"
      },
      {
        "kana": "む",
        "romaji": "mu"
      },
      {
        "kana": "り",
        "romaji": "ri"
      }
    ],
    "keywords": [
      {
        "ja": "けむり",
        "romaji": "kemuri",
        "meaning": "smoke"
      }
    ],
    "note": "Focus on け (ke). Say the whole example word for dictation.",
    "accepted": [
      "煙"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-k"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-ko",
    "lesson": "hiragana-k",
    "prompt": "Voice.",
    "target": "こえ",
    "kana": "こえ",
    "spoken": "こえ",
    "romaji": "koe.",
    "focusKana": "こ",
    "focusRomaji": "ko",
    "focusIndex": 0,
    "kanaParts": [
      {
        "kana": "こ",
        "romaji": "ko"
      },
      {
        "kana": "え",
        "romaji": "e"
      }
    ],
    "keywords": [
      {
        "ja": "こえ",
        "romaji": "koe",
        "meaning": "voice"
      }
    ],
    "note": "Focus on こ (ko). Say the whole example word for dictation.",
    "accepted": [
      "声"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-k"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-sa",
    "lesson": "hiragana-s",
    "prompt": "Fish.",
    "target": "さかな",
    "kana": "さかな",
    "spoken": "さかな",
    "romaji": "sakana.",
    "focusKana": "さ",
    "focusRomaji": "sa",
    "focusIndex": 0,
    "kanaParts": [
      {
        "kana": "さ",
        "romaji": "sa"
      },
      {
        "kana": "か",
        "romaji": "ka"
      },
      {
        "kana": "な",
        "romaji": "na"
      }
    ],
    "keywords": [
      {
        "ja": "さかな",
        "romaji": "sakana",
        "meaning": "fish"
      }
    ],
    "note": "Focus on さ (sa). Say the whole example word for dictation.",
    "accepted": [
      "魚"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-s"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-shi",
    "lesson": "hiragana-s",
    "prompt": "Salt.",
    "target": "しお",
    "kana": "しお",
    "spoken": "しお",
    "romaji": "shio.",
    "focusKana": "し",
    "focusRomaji": "shi",
    "focusIndex": 0,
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
    "note": "Focus on し (shi). Say the whole example word for dictation.",
    "accepted": [
      "塩"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-s"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-su",
    "lesson": "hiragana-s",
    "prompt": "Sushi.",
    "target": "すし",
    "kana": "すし",
    "spoken": "すし",
    "romaji": "sushi.",
    "focusKana": "す",
    "focusRomaji": "su",
    "focusIndex": 0,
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
    "note": "Focus on す (su). Say the whole example word for dictation.",
    "accepted": [
      "寿司",
      "鮨"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-s"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-se",
    "lesson": "hiragana-s",
    "prompt": "Cicada.",
    "target": "せみ",
    "kana": "せみ",
    "spoken": "せみ",
    "romaji": "semi.",
    "focusKana": "せ",
    "focusRomaji": "se",
    "focusIndex": 0,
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
    "note": "Focus on せ (se). Say the whole example word for dictation.",
    "accepted": [
      "蝉",
      "蟬"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-s"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-so",
    "lesson": "hiragana-s",
    "prompt": "Sky.",
    "target": "そら",
    "kana": "そら",
    "spoken": "そら",
    "romaji": "sora.",
    "focusKana": "そ",
    "focusRomaji": "so",
    "focusIndex": 0,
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
    "note": "Focus on そ (so). Say the whole example word for dictation.",
    "accepted": [
      "空"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-s"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-ta",
    "lesson": "hiragana-t",
    "prompt": "Expensive.",
    "target": "たかい",
    "kana": "たかい",
    "spoken": "たかい",
    "romaji": "takai.",
    "focusKana": "た",
    "focusRomaji": "ta",
    "focusIndex": 0,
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
    "note": "Focus on た (ta). Say the whole example word for dictation.",
    "accepted": [
      "高い"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-t"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-chi",
    "lesson": "hiragana-t",
    "prompt": "Nearby.",
    "target": "ちかい",
    "kana": "ちかい",
    "spoken": "ちかい",
    "romaji": "chikai.",
    "focusKana": "ち",
    "focusRomaji": "chi",
    "focusIndex": 0,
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
    "note": "Focus on ち (chi). Say the whole example word for dictation.",
    "accepted": [
      "近い"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-t"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-tsu",
    "lesson": "hiragana-t",
    "prompt": "Moon.",
    "target": "つき",
    "kana": "つき",
    "spoken": "つき",
    "romaji": "tsuki.",
    "focusKana": "つ",
    "focusRomaji": "tsu",
    "focusIndex": 0,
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
    "note": "Focus on つ (tsu). Say the whole example word for dictation.",
    "accepted": [
      "月"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-t"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-te",
    "lesson": "hiragana-t",
    "prompt": "Temple.",
    "target": "てら",
    "kana": "てら",
    "spoken": "てら",
    "romaji": "tera.",
    "focusKana": "て",
    "focusRomaji": "te",
    "focusIndex": 0,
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
    "note": "Focus on て (te). Say the whole example word for dictation.",
    "accepted": [
      "寺"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-t"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-to",
    "lesson": "hiragana-t",
    "prompt": "Bird.",
    "target": "とり",
    "kana": "とり",
    "spoken": "とり",
    "romaji": "tori.",
    "focusKana": "と",
    "focusRomaji": "to",
    "focusIndex": 0,
    "kanaParts": [
      {
        "kana": "と",
        "romaji": "to"
      },
      {
        "kana": "り",
        "romaji": "ri"
      }
    ],
    "keywords": [
      {
        "ja": "とり",
        "romaji": "tori",
        "meaning": "bird"
      }
    ],
    "note": "Focus on と (to). Say the whole example word for dictation.",
    "accepted": [
      "鳥"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-t"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-na",
    "lesson": "hiragana-n",
    "prompt": "Summer.",
    "target": "なつ",
    "kana": "なつ",
    "spoken": "なつ",
    "romaji": "natsu.",
    "focusKana": "な",
    "focusRomaji": "na",
    "focusIndex": 0,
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
    "note": "Focus on な (na). Say the whole example word for dictation.",
    "accepted": [
      "夏"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-n"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-ni",
    "lesson": "hiragana-n",
    "prompt": "Meat.",
    "target": "にく",
    "kana": "にく",
    "spoken": "にく",
    "romaji": "niku.",
    "focusKana": "に",
    "focusRomaji": "ni",
    "focusIndex": 0,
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
    "note": "Focus on に (ni). Say the whole example word for dictation.",
    "accepted": [
      "肉"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-n"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-nu",
    "lesson": "hiragana-n",
    "prompt": "Cloth.",
    "target": "ぬの",
    "kana": "ぬの",
    "spoken": "ぬの",
    "romaji": "nuno.",
    "focusKana": "ぬ",
    "focusRomaji": "nu",
    "focusIndex": 0,
    "kanaParts": [
      {
        "kana": "ぬ",
        "romaji": "nu"
      },
      {
        "kana": "の",
        "romaji": "no"
      }
    ],
    "keywords": [
      {
        "ja": "ぬの",
        "romaji": "nuno",
        "meaning": "cloth"
      }
    ],
    "note": "Focus on ぬ (nu). Say the whole example word for dictation.",
    "accepted": [
      "布"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-n"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-ne",
    "lesson": "hiragana-n",
    "prompt": "Cat.",
    "target": "ねこ",
    "kana": "ねこ",
    "spoken": "ねこ",
    "romaji": "neko.",
    "focusKana": "ね",
    "focusRomaji": "ne",
    "focusIndex": 0,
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
    "note": "Focus on ね (ne). Say the whole example word for dictation.",
    "accepted": [
      "猫"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-n"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-no",
    "lesson": "hiragana-n",
    "prompt": "Nori seaweed.",
    "target": "のり",
    "kana": "のり",
    "spoken": "のり",
    "romaji": "nori.",
    "focusKana": "の",
    "focusRomaji": "no",
    "focusIndex": 0,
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
    "note": "Focus on の (no). Say the whole example word for dictation.",
    "accepted": [
      "海苔"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-n"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-ha",
    "lesson": "hiragana-h",
    "prompt": "Box.",
    "target": "はこ",
    "kana": "はこ",
    "spoken": "はこ",
    "romaji": "hako.",
    "focusKana": "は",
    "focusRomaji": "ha",
    "focusIndex": 0,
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
    "note": "Focus on は (ha). Say the whole example word for dictation.",
    "accepted": [
      "箱"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-h"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-hi",
    "lesson": "hiragana-h",
    "prompt": "Person.",
    "target": "ひと",
    "kana": "ひと",
    "spoken": "ひと",
    "romaji": "hito.",
    "focusKana": "ひ",
    "focusRomaji": "hi",
    "focusIndex": 0,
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
    "note": "Focus on ひ (hi). Say the whole example word for dictation.",
    "accepted": [
      "人"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-h"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-fu",
    "lesson": "hiragana-h",
    "prompt": "Boat.",
    "target": "ふね",
    "kana": "ふね",
    "spoken": "ふね",
    "romaji": "fune.",
    "focusKana": "ふ",
    "focusRomaji": "fu",
    "focusIndex": 0,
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
    "note": "Focus on ふ (fu). Say the whole example word for dictation.",
    "accepted": [
      "船",
      "舟"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-h"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-he",
    "lesson": "hiragana-h",
    "prompt": "Room.",
    "target": "へや",
    "kana": "へや",
    "spoken": "へや",
    "romaji": "heya.",
    "focusKana": "へ",
    "focusRomaji": "he",
    "focusIndex": 0,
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
    "note": "Focus on へ (he). Say the whole example word for dictation.",
    "accepted": [
      "部屋"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-h"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-ho",
    "lesson": "hiragana-h",
    "prompt": "Star.",
    "target": "ほし",
    "kana": "ほし",
    "spoken": "ほし",
    "romaji": "hoshi.",
    "focusKana": "ほ",
    "focusRomaji": "ho",
    "focusIndex": 0,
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
    "note": "Focus on ほ (ho). Say the whole example word for dictation.",
    "accepted": [
      "星"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-h"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-ma",
    "lesson": "hiragana-m",
    "prompt": "Beans.",
    "target": "まめ",
    "kana": "まめ",
    "spoken": "まめ",
    "romaji": "mame.",
    "focusKana": "ま",
    "focusRomaji": "ma",
    "focusIndex": 0,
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
    "note": "Focus on ま (ma). Say the whole example word for dictation.",
    "accepted": [
      "豆"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-m"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-mi",
    "lesson": "hiragana-m",
    "prompt": "Ear / ears.",
    "target": "みみ",
    "kana": "みみ",
    "spoken": "みみ",
    "romaji": "mimi.",
    "focusKana": "み",
    "focusRomaji": "mi",
    "focusIndex": 0,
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
    "note": "Focus on み (mi). Say the whole example word for dictation.",
    "accepted": [
      "耳"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-m"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-mu",
    "lesson": "hiragana-m",
    "prompt": "Insect.",
    "target": "むし",
    "kana": "むし",
    "spoken": "むし",
    "romaji": "mushi.",
    "focusKana": "む",
    "focusRomaji": "mu",
    "focusIndex": 0,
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
    "note": "Focus on む (mu). Say the whole example word for dictation.",
    "accepted": [
      "虫"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-m"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-me",
    "lesson": "hiragana-m",
    "prompt": "Beans.",
    "target": "まめ",
    "kana": "まめ",
    "spoken": "まめ",
    "romaji": "mame.",
    "focusKana": "め",
    "focusRomaji": "me",
    "focusIndex": 1,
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
    "note": "Focus on め (me). Say the whole example word for dictation. Revisit ma-me: today, notice the final sign.",
    "accepted": [
      "豆"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-m"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-mo",
    "lesson": "hiragana-m",
    "prompt": "Peach.",
    "target": "もも",
    "kana": "もも",
    "spoken": "もも",
    "romaji": "momo.",
    "focusKana": "も",
    "focusRomaji": "mo",
    "focusIndex": 0,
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
    "note": "Focus on も (mo). Say the whole example word for dictation.",
    "accepted": [
      "桃"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-m"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-ya",
    "lesson": "hiragana-y",
    "prompt": "Mountain.",
    "target": "やま",
    "kana": "やま",
    "spoken": "やま",
    "romaji": "yama.",
    "focusKana": "や",
    "focusRomaji": "ya",
    "focusIndex": 0,
    "kanaParts": [
      {
        "kana": "や",
        "romaji": "ya"
      },
      {
        "kana": "ま",
        "romaji": "ma"
      }
    ],
    "keywords": [
      {
        "ja": "やま",
        "romaji": "yama",
        "meaning": "mountain"
      }
    ],
    "note": "Focus on や (ya). Say the whole example word for dictation.",
    "accepted": [
      "山"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-y"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-yu",
    "lesson": "hiragana-y",
    "prompt": "Snow.",
    "target": "ゆき",
    "kana": "ゆき",
    "spoken": "ゆき",
    "romaji": "yuki.",
    "focusKana": "ゆ",
    "focusRomaji": "yu",
    "focusIndex": 0,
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
    "note": "Focus on ゆ (yu). Say the whole example word for dictation.",
    "accepted": [
      "雪"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-y"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-yo",
    "lesson": "hiragana-y",
    "prompt": "Night.",
    "target": "よる",
    "kana": "よる",
    "spoken": "よる",
    "romaji": "yoru.",
    "focusKana": "よ",
    "focusRomaji": "yo",
    "focusIndex": 0,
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
    "note": "Focus on よ (yo). Say the whole example word for dictation.",
    "accepted": [
      "夜"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-y"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-ra",
    "lesson": "hiragana-r",
    "prompt": "Cherry blossom.",
    "target": "さくら",
    "kana": "さくら",
    "spoken": "さくら",
    "romaji": "sakura.",
    "focusKana": "ら",
    "focusRomaji": "ra",
    "focusIndex": 2,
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
    "note": "Focus on ら (ra). Say the whole example word for dictation. The highlighted sound is inside this useful word.",
    "accepted": [
      "桜",
      "櫻"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-r"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-ri",
    "lesson": "hiragana-r",
    "prompt": "Squirrel.",
    "target": "りす",
    "kana": "りす",
    "spoken": "りす",
    "romaji": "risu.",
    "focusKana": "り",
    "focusRomaji": "ri",
    "focusIndex": 0,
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
    "note": "Focus on り (ri). Say the whole example word for dictation.",
    "accepted": [
      "栗鼠"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-r"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-ru",
    "lesson": "hiragana-r",
    "prompt": "Car.",
    "target": "くるま",
    "kana": "くるま",
    "spoken": "くるま",
    "romaji": "kuruma.",
    "focusKana": "る",
    "focusRomaji": "ru",
    "focusIndex": 1,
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
    "note": "Focus on る (ru). Say the whole example word for dictation. The highlighted sound is inside this useful word.",
    "accepted": [
      "車"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-r"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-re",
    "lesson": "hiragana-r",
    "prompt": "History.",
    "target": "れきし",
    "kana": "れきし",
    "spoken": "れきし",
    "romaji": "rekishi.",
    "focusKana": "れ",
    "focusRomaji": "re",
    "focusIndex": 0,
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
    "note": "Focus on れ (re). Say the whole example word for dictation.",
    "accepted": [
      "歴史"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-r"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-ro",
    "lesson": "hiragana-r",
    "prompt": "Bag.",
    "target": "ふくろ",
    "kana": "ふくろ",
    "spoken": "ふくろ",
    "romaji": "fukuro.",
    "focusKana": "ろ",
    "focusRomaji": "ro",
    "focusIndex": 2,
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
    "note": "Focus on ろ (ro). Say the whole example word for dictation. The highlighted sound is inside this useful word.",
    "accepted": [
      "袋"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-r"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-wa",
    "lesson": "hiragana-w",
    "prompt": "I / me.",
    "target": "わたし",
    "kana": "わたし",
    "spoken": "わたし",
    "romaji": "watashi.",
    "focusKana": "わ",
    "focusRomaji": "wa",
    "focusIndex": 0,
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
    "note": "Focus on わ (wa). Say the whole example word for dictation.",
    "accepted": [
      "私"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-w"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-o-particle",
    "lesson": "hiragana-w",
    "prompt": "Sushi, please.",
    "target": "すしをください",
    "kana": "すしをください",
    "spoken": "すしをください",
    "romaji": "sushi o kudasai.",
    "focusKana": "を",
    "focusRomaji": "o",
    "focusIndex": 2,
    "kanaParts": [
      {
        "kana": "す",
        "romaji": "su"
      },
      {
        "kana": "し",
        "romaji": "shi"
      },
      {
        "kana": "を",
        "romaji": "o"
      },
      {
        "kana": "く",
        "romaji": "ku"
      },
      {
        "kana": "だ",
        "romaji": "da"
      },
      {
        "kana": "さ",
        "romaji": "sa"
      },
      {
        "kana": "い",
        "romaji": "i"
      }
    ],
    "keywords": [
      {
        "ja": "すしをください",
        "romaji": "sushi o kudasai",
        "meaning": "sushi, please"
      }
    ],
    "note": "Focus on を (o). Say the whole example word for dictation. This grammar particle sounds like o; learn it inside a request.",
    "accepted": [
      "寿司をください",
      "鮨をください"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-w"
    ],
    "type": "hiragana-step"
  },
  {
    "id": "hiragana-sound-n",
    "lesson": "hiragana-w",
    "prompt": "Mandarin orange.",
    "target": "みかん",
    "kana": "みかん",
    "spoken": "みかん",
    "romaji": "mikan.",
    "focusKana": "ん",
    "focusRomaji": "n",
    "focusIndex": 2,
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
    "note": "Focus on ん (n). Say the whole example word for dictation. Final n is a beat of its own: mi-ka-n.",
    "accepted": [
      "蜜柑"
    ],
    "source": "hiragana-supplement",
    "example": "",
    "grammar": [],
    "targets": [
      "hiragana-w"
    ],
    "type": "hiragana-step"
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
Object.assign(LESSON_AUDIO,{
  "hiragana-a": [
    {
      "lang": "en",
      "text": "This row introduces 5 sounds. Learn one highlighted sign at a time. The other signs in the example word are previews; you will meet them again later.",
      "display": "This row introduces 5 sounds. Learn one highlighted sign at a time. The other signs in the example word are previews; you will meet them again later."
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: red.",
      "display": "Listen to this sound, then the example word: red."
    },
    {
      "lang": "ja-JP",
      "text": "あ",
      "display": "あ · a"
    },
    {
      "lang": "ja-JP",
      "text": "あか",
      "display": "あか · aka · red"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: dog.",
      "display": "Listen to this sound, then the example word: dog."
    },
    {
      "lang": "ja-JP",
      "text": "い",
      "display": "い · i"
    },
    {
      "lang": "ja-JP",
      "text": "いぬ",
      "display": "いぬ · inu · dog"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: cow.",
      "display": "Listen to this sound, then the example word: cow."
    },
    {
      "lang": "ja-JP",
      "text": "う",
      "display": "う · u"
    },
    {
      "lang": "ja-JP",
      "text": "うし",
      "display": "うし · ushi · cow"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: station.",
      "display": "Listen to this sound, then the example word: station."
    },
    {
      "lang": "ja-JP",
      "text": "え",
      "display": "え · e"
    },
    {
      "lang": "ja-JP",
      "text": "えき",
      "display": "えき · eki · station"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: sound.",
      "display": "Listen to this sound, then the example word: sound."
    },
    {
      "lang": "ja-JP",
      "text": "お",
      "display": "お · o"
    },
    {
      "lang": "ja-JP",
      "text": "おと",
      "display": "おと · oto · sound"
    },
    {
      "lang": "en",
      "text": "Return to the one-sound view. Repeat the example word, then move on when you are ready.",
      "display": "Return to the one-sound view. Repeat the example word, then move on when you are ready."
    }
  ],
  "hiragana-k": [
    {
      "lang": "en",
      "text": "This row introduces 5 sounds. Learn one highlighted sign at a time. The other signs in the example word are previews; you will meet them again later.",
      "display": "This row introduces 5 sounds. Learn one highlighted sign at a time. The other signs in the example word are previews; you will meet them again later."
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: umbrella.",
      "display": "Listen to this sound, then the example word: umbrella."
    },
    {
      "lang": "ja-JP",
      "text": "か",
      "display": "か · ka"
    },
    {
      "lang": "ja-JP",
      "text": "かさ",
      "display": "かさ · kasa · umbrella"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: kimono.",
      "display": "Listen to this sound, then the example word: kimono."
    },
    {
      "lang": "ja-JP",
      "text": "き",
      "display": "き · ki"
    },
    {
      "lang": "ja-JP",
      "text": "きもの",
      "display": "きもの · kimono · kimono"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: shoes.",
      "display": "Listen to this sound, then the example word: shoes."
    },
    {
      "lang": "ja-JP",
      "text": "く",
      "display": "く · ku"
    },
    {
      "lang": "ja-JP",
      "text": "くつ",
      "display": "くつ · kutsu · shoes"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: smoke.",
      "display": "Listen to this sound, then the example word: smoke."
    },
    {
      "lang": "ja-JP",
      "text": "け",
      "display": "け · ke"
    },
    {
      "lang": "ja-JP",
      "text": "けむり",
      "display": "けむり · kemuri · smoke"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: voice.",
      "display": "Listen to this sound, then the example word: voice."
    },
    {
      "lang": "ja-JP",
      "text": "こ",
      "display": "こ · ko"
    },
    {
      "lang": "ja-JP",
      "text": "こえ",
      "display": "こえ · koe · voice"
    },
    {
      "lang": "en",
      "text": "Return to the one-sound view. Repeat the example word, then move on when you are ready.",
      "display": "Return to the one-sound view. Repeat the example word, then move on when you are ready."
    }
  ],
  "hiragana-s": [
    {
      "lang": "en",
      "text": "This row introduces 5 sounds. Learn one highlighted sign at a time. The other signs in the example word are previews; you will meet them again later.",
      "display": "This row introduces 5 sounds. Learn one highlighted sign at a time. The other signs in the example word are previews; you will meet them again later."
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: fish.",
      "display": "Listen to this sound, then the example word: fish."
    },
    {
      "lang": "ja-JP",
      "text": "さ",
      "display": "さ · sa"
    },
    {
      "lang": "ja-JP",
      "text": "さかな",
      "display": "さかな · sakana · fish"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: salt.",
      "display": "Listen to this sound, then the example word: salt."
    },
    {
      "lang": "ja-JP",
      "text": "し",
      "display": "し · shi"
    },
    {
      "lang": "ja-JP",
      "text": "しお",
      "display": "しお · shio · salt"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: sushi.",
      "display": "Listen to this sound, then the example word: sushi."
    },
    {
      "lang": "ja-JP",
      "text": "す",
      "display": "す · su"
    },
    {
      "lang": "ja-JP",
      "text": "すし",
      "display": "すし · sushi · sushi"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: cicada.",
      "display": "Listen to this sound, then the example word: cicada."
    },
    {
      "lang": "ja-JP",
      "text": "せ",
      "display": "せ · se"
    },
    {
      "lang": "ja-JP",
      "text": "せみ",
      "display": "せみ · semi · cicada"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: sky.",
      "display": "Listen to this sound, then the example word: sky."
    },
    {
      "lang": "ja-JP",
      "text": "そ",
      "display": "そ · so"
    },
    {
      "lang": "ja-JP",
      "text": "そら",
      "display": "そら · sora · sky"
    },
    {
      "lang": "en",
      "text": "Return to the one-sound view. Repeat the example word, then move on when you are ready.",
      "display": "Return to the one-sound view. Repeat the example word, then move on when you are ready."
    }
  ],
  "hiragana-t": [
    {
      "lang": "en",
      "text": "This row introduces 5 sounds. Learn one highlighted sign at a time. The other signs in the example word are previews; you will meet them again later.",
      "display": "This row introduces 5 sounds. Learn one highlighted sign at a time. The other signs in the example word are previews; you will meet them again later."
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: expensive.",
      "display": "Listen to this sound, then the example word: expensive."
    },
    {
      "lang": "ja-JP",
      "text": "た",
      "display": "た · ta"
    },
    {
      "lang": "ja-JP",
      "text": "たかい",
      "display": "たかい · takai · expensive"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: nearby.",
      "display": "Listen to this sound, then the example word: nearby."
    },
    {
      "lang": "ja-JP",
      "text": "ち",
      "display": "ち · chi"
    },
    {
      "lang": "ja-JP",
      "text": "ちかい",
      "display": "ちかい · chikai · nearby"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: moon.",
      "display": "Listen to this sound, then the example word: moon."
    },
    {
      "lang": "ja-JP",
      "text": "つ",
      "display": "つ · tsu"
    },
    {
      "lang": "ja-JP",
      "text": "つき",
      "display": "つき · tsuki · moon"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: temple.",
      "display": "Listen to this sound, then the example word: temple."
    },
    {
      "lang": "ja-JP",
      "text": "て",
      "display": "て · te"
    },
    {
      "lang": "ja-JP",
      "text": "てら",
      "display": "てら · tera · temple"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: bird.",
      "display": "Listen to this sound, then the example word: bird."
    },
    {
      "lang": "ja-JP",
      "text": "と",
      "display": "と · to"
    },
    {
      "lang": "ja-JP",
      "text": "とり",
      "display": "とり · tori · bird"
    },
    {
      "lang": "en",
      "text": "Return to the one-sound view. Repeat the example word, then move on when you are ready.",
      "display": "Return to the one-sound view. Repeat the example word, then move on when you are ready."
    }
  ],
  "hiragana-n": [
    {
      "lang": "en",
      "text": "This row introduces 5 sounds. Learn one highlighted sign at a time. The other signs in the example word are previews; you will meet them again later.",
      "display": "This row introduces 5 sounds. Learn one highlighted sign at a time. The other signs in the example word are previews; you will meet them again later."
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: summer.",
      "display": "Listen to this sound, then the example word: summer."
    },
    {
      "lang": "ja-JP",
      "text": "な",
      "display": "な · na"
    },
    {
      "lang": "ja-JP",
      "text": "なつ",
      "display": "なつ · natsu · summer"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: meat.",
      "display": "Listen to this sound, then the example word: meat."
    },
    {
      "lang": "ja-JP",
      "text": "に",
      "display": "に · ni"
    },
    {
      "lang": "ja-JP",
      "text": "にく",
      "display": "にく · niku · meat"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: cloth.",
      "display": "Listen to this sound, then the example word: cloth."
    },
    {
      "lang": "ja-JP",
      "text": "ぬ",
      "display": "ぬ · nu"
    },
    {
      "lang": "ja-JP",
      "text": "ぬの",
      "display": "ぬの · nuno · cloth"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: cat.",
      "display": "Listen to this sound, then the example word: cat."
    },
    {
      "lang": "ja-JP",
      "text": "ね",
      "display": "ね · ne"
    },
    {
      "lang": "ja-JP",
      "text": "ねこ",
      "display": "ねこ · neko · cat"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: nori seaweed.",
      "display": "Listen to this sound, then the example word: nori seaweed."
    },
    {
      "lang": "ja-JP",
      "text": "の",
      "display": "の · no"
    },
    {
      "lang": "ja-JP",
      "text": "のり",
      "display": "のり · nori · nori seaweed"
    },
    {
      "lang": "en",
      "text": "Return to the one-sound view. Repeat the example word, then move on when you are ready.",
      "display": "Return to the one-sound view. Repeat the example word, then move on when you are ready."
    }
  ],
  "hiragana-h": [
    {
      "lang": "en",
      "text": "This row introduces 5 sounds. Learn one highlighted sign at a time. The other signs in the example word are previews; you will meet them again later.",
      "display": "This row introduces 5 sounds. Learn one highlighted sign at a time. The other signs in the example word are previews; you will meet them again later."
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: box.",
      "display": "Listen to this sound, then the example word: box."
    },
    {
      "lang": "ja-JP",
      "text": "は",
      "display": "は · ha"
    },
    {
      "lang": "ja-JP",
      "text": "はこ",
      "display": "はこ · hako · box"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: person.",
      "display": "Listen to this sound, then the example word: person."
    },
    {
      "lang": "ja-JP",
      "text": "ひ",
      "display": "ひ · hi"
    },
    {
      "lang": "ja-JP",
      "text": "ひと",
      "display": "ひと · hito · person"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: boat.",
      "display": "Listen to this sound, then the example word: boat."
    },
    {
      "lang": "ja-JP",
      "text": "ふ",
      "display": "ふ · fu"
    },
    {
      "lang": "ja-JP",
      "text": "ふね",
      "display": "ふね · fune · boat"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: room.",
      "display": "Listen to this sound, then the example word: room."
    },
    {
      "lang": "ja-JP",
      "text": "へ",
      "display": "へ · he"
    },
    {
      "lang": "ja-JP",
      "text": "へや",
      "display": "へや · heya · room"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: star.",
      "display": "Listen to this sound, then the example word: star."
    },
    {
      "lang": "ja-JP",
      "text": "ほ",
      "display": "ほ · ho"
    },
    {
      "lang": "ja-JP",
      "text": "ほし",
      "display": "ほし · hoshi · star"
    },
    {
      "lang": "en",
      "text": "Return to the one-sound view. Repeat the example word, then move on when you are ready.",
      "display": "Return to the one-sound view. Repeat the example word, then move on when you are ready."
    }
  ],
  "hiragana-m": [
    {
      "lang": "en",
      "text": "This row introduces 5 sounds. Learn one highlighted sign at a time. The other signs in the example word are previews; you will meet them again later.",
      "display": "This row introduces 5 sounds. Learn one highlighted sign at a time. The other signs in the example word are previews; you will meet them again later."
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: beans.",
      "display": "Listen to this sound, then the example word: beans."
    },
    {
      "lang": "ja-JP",
      "text": "ま",
      "display": "ま · ma"
    },
    {
      "lang": "ja-JP",
      "text": "まめ",
      "display": "まめ · mame · beans"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: ear / ears.",
      "display": "Listen to this sound, then the example word: ear / ears."
    },
    {
      "lang": "ja-JP",
      "text": "み",
      "display": "み · mi"
    },
    {
      "lang": "ja-JP",
      "text": "みみ",
      "display": "みみ · mimi · ear / ears"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: insect.",
      "display": "Listen to this sound, then the example word: insect."
    },
    {
      "lang": "ja-JP",
      "text": "む",
      "display": "む · mu"
    },
    {
      "lang": "ja-JP",
      "text": "むし",
      "display": "むし · mushi · insect"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: beans.",
      "display": "Listen to this sound, then the example word: beans."
    },
    {
      "lang": "ja-JP",
      "text": "め",
      "display": "め · me"
    },
    {
      "lang": "ja-JP",
      "text": "まめ",
      "display": "まめ · mame · beans"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: peach.",
      "display": "Listen to this sound, then the example word: peach."
    },
    {
      "lang": "ja-JP",
      "text": "も",
      "display": "も · mo"
    },
    {
      "lang": "ja-JP",
      "text": "もも",
      "display": "もも · momo · peach"
    },
    {
      "lang": "en",
      "text": "Return to the one-sound view. Repeat the example word, then move on when you are ready.",
      "display": "Return to the one-sound view. Repeat the example word, then move on when you are ready."
    }
  ],
  "hiragana-y": [
    {
      "lang": "en",
      "text": "This row introduces 3 sounds. Learn one highlighted sign at a time. The other signs in the example word are previews; you will meet them again later.",
      "display": "This row introduces 3 sounds. Learn one highlighted sign at a time. The other signs in the example word are previews; you will meet them again later."
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: mountain.",
      "display": "Listen to this sound, then the example word: mountain."
    },
    {
      "lang": "ja-JP",
      "text": "や",
      "display": "や · ya"
    },
    {
      "lang": "ja-JP",
      "text": "やま",
      "display": "やま · yama · mountain"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: snow.",
      "display": "Listen to this sound, then the example word: snow."
    },
    {
      "lang": "ja-JP",
      "text": "ゆ",
      "display": "ゆ · yu"
    },
    {
      "lang": "ja-JP",
      "text": "ゆき",
      "display": "ゆき · yuki · snow"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: night.",
      "display": "Listen to this sound, then the example word: night."
    },
    {
      "lang": "ja-JP",
      "text": "よ",
      "display": "よ · yo"
    },
    {
      "lang": "ja-JP",
      "text": "よる",
      "display": "よる · yoru · night"
    },
    {
      "lang": "en",
      "text": "Return to the one-sound view. Repeat the example word, then move on when you are ready.",
      "display": "Return to the one-sound view. Repeat the example word, then move on when you are ready."
    }
  ],
  "hiragana-r": [
    {
      "lang": "en",
      "text": "This row introduces 5 sounds. Learn one highlighted sign at a time. The other signs in the example word are previews; you will meet them again later.",
      "display": "This row introduces 5 sounds. Learn one highlighted sign at a time. The other signs in the example word are previews; you will meet them again later."
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: cherry blossom.",
      "display": "Listen to this sound, then the example word: cherry blossom."
    },
    {
      "lang": "ja-JP",
      "text": "ら",
      "display": "ら · ra"
    },
    {
      "lang": "ja-JP",
      "text": "さくら",
      "display": "さくら · sakura · cherry blossom"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: squirrel.",
      "display": "Listen to this sound, then the example word: squirrel."
    },
    {
      "lang": "ja-JP",
      "text": "り",
      "display": "り · ri"
    },
    {
      "lang": "ja-JP",
      "text": "りす",
      "display": "りす · risu · squirrel"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: car.",
      "display": "Listen to this sound, then the example word: car."
    },
    {
      "lang": "ja-JP",
      "text": "る",
      "display": "る · ru"
    },
    {
      "lang": "ja-JP",
      "text": "くるま",
      "display": "くるま · kuruma · car"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: history.",
      "display": "Listen to this sound, then the example word: history."
    },
    {
      "lang": "ja-JP",
      "text": "れ",
      "display": "れ · re"
    },
    {
      "lang": "ja-JP",
      "text": "れきし",
      "display": "れきし · rekishi · history"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: bag.",
      "display": "Listen to this sound, then the example word: bag."
    },
    {
      "lang": "ja-JP",
      "text": "ろ",
      "display": "ろ · ro"
    },
    {
      "lang": "ja-JP",
      "text": "ふくろ",
      "display": "ふくろ · fukuro · bag"
    },
    {
      "lang": "en",
      "text": "Return to the one-sound view. Repeat the example word, then move on when you are ready.",
      "display": "Return to the one-sound view. Repeat the example word, then move on when you are ready."
    }
  ],
  "hiragana-w": [
    {
      "lang": "en",
      "text": "This row introduces 3 sounds. Learn one highlighted sign at a time. The other signs in the example word are previews; you will meet them again later.",
      "display": "This row introduces 3 sounds. Learn one highlighted sign at a time. The other signs in the example word are previews; you will meet them again later."
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: i / me.",
      "display": "Listen to this sound, then the example word: i / me."
    },
    {
      "lang": "ja-JP",
      "text": "わ",
      "display": "わ · wa"
    },
    {
      "lang": "ja-JP",
      "text": "わたし",
      "display": "わたし · watashi · i / me"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: sushi, please.",
      "display": "Listen to this sound, then the example word: sushi, please."
    },
    {
      "lang": "ja-JP",
      "text": "を",
      "display": "を · o"
    },
    {
      "lang": "ja-JP",
      "text": "すしをください",
      "display": "すしをください · sushi o kudasai · sushi, please"
    },
    {
      "lang": "en",
      "text": "Listen to this sound, then the example word: mandarin orange.",
      "display": "Listen to this sound, then the example word: mandarin orange."
    },
    {
      "lang": "ja-JP",
      "text": "ん",
      "display": "ん · n"
    },
    {
      "lang": "ja-JP",
      "text": "みかん",
      "display": "みかん · mikan · mandarin orange"
    },
    {
      "lang": "en",
      "text": "Return to the one-sound view. Repeat the example word, then move on when you are ready.",
      "display": "Return to the one-sound view. Repeat the example word, then move on when you are ready."
    }
  ]
});
