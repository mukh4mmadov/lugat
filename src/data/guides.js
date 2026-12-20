export const GUIDES = [
  {
    slug: "hangul",
    emoji: "가",
    title: "Koreys alifbosi (Hangul): harflar, o'qilishi va qoidalar",
    description: "Koreys alifbosi Hangul o'zbek tilida: 14 undosh va 10 unli, qo'shma unlilar, bo'g'in tuzilishi, batchim va asosiy o'qish qoidalari, misollar bilan.",
    intro: "Hangul (한글) — koreys tilining yozuvi. Uni 1443-yilda qirol Sejong yaratgan va 1446-yilda xalqqa e'lon qilgan. Hangulda 24 ta asosiy harf bor: 14 ta undosh va 10 ta unli. Harflar bo'g'in bloklariga birlashadi, shuning uchun alifboni bir-ikki kunda o'rganib, so'zlarni o'qiy boshlash mumkin.",
    sections: [
      {
        heading: "Asosiy undoshlar (14 ta)",
        blocks: [
          { p: "Lotin yozuvi Koreyaning rasmiy transliteratsiya qoidasiga mos. O'zbekcha talaffuz taxminiy: aniq tovushni har bir harfni eshitib o'rganing." },
          {
            table: {
              head: ["Harf", "Nomi", "Lotincha", "Qanday o'qiladi"],
              ko: 0,
              rows: [
                ["ㄱ", "기역", "g / k", "«g», so'z boshida «k» ga yaqin"],
                ["ㄴ", "니은", "n", "«n»"],
                ["ㄷ", "디귿", "d / t", "«d», so'z boshida «t» ga yaqin"],
                ["ㄹ", "리을", "r / l", "unlilar orasida «r», bo'g'in oxirida «l»"],
                ["ㅁ", "미음", "m", "«m»"],
                ["ㅂ", "비읍", "b / p", "«b», so'z boshida «p» ga yaqin"],
                ["ㅅ", "시옷", "s", "«s», ㅣ oldida «sh» ga yaqin"],
                ["ㅇ", "이응", "— / ng", "bo'g'in boshida o'qilmaydi, oxirida «ng»"],
                ["ㅈ", "지읒", "j", "«j» (o'zbekcha «j» kabi, «dj» ga yaqin)"],
                ["ㅊ", "치읓", "ch", "«ch», nafas bilan"],
                ["ㅋ", "키읔", "k", "«k», kuchli nafas bilan"],
                ["ㅌ", "티읕", "t", "«t», kuchli nafas bilan"],
                ["ㅍ", "피읖", "p", "«p», kuchli nafas bilan"],
                ["ㅎ", "히읗", "h", "«h»"],
              ],
            },
          },
        ],
      },
      {
        heading: "Asosiy unlilar (10 ta)",
        blocks: [
          {
            table: {
              head: ["Harf", "Lotincha", "Qanday o'qiladi"],
              ko: 0,
              rows: [
                ["ㅏ", "a", "«a»"],
                ["ㅑ", "ya", "«ya»"],
                ["ㅓ", "eo", "og'iz ochiq «o», o'zbekcha «o» ga yaqin"],
                ["ㅕ", "yeo", "«yo», og'iz ochiqroq"],
                ["ㅗ", "o", "lablar yumaloq, o'zbekcha «o'» ga yaqin"],
                ["ㅛ", "yo", "«yo'»"],
                ["ㅜ", "u", "«u»"],
                ["ㅠ", "yu", "«yu»"],
                ["ㅡ", "eu", "lablar cho'zilgan, «i» va «u» orasidagi tovush"],
                ["ㅣ", "i", "«i»"],
              ],
            },
          },
          { p: "Tik chiziqli unlilar (ㅏ ㅑ ㅓ ㅕ ㅣ) undoshning o'ng tomoniga, yotiq chiziqlilari (ㅗ ㅛ ㅜ ㅠ ㅡ) esa pastiga yoziladi: 가, 고." },
        ],
      },
      {
        heading: "Qo'shma unlilar (11 ta)",
        blocks: [
          {
            table: {
              head: ["Harf", "Lotincha", "Izoh"],
              ko: 0,
              rows: [
                ["ㅐ", "ae", "«e»; bugun ㅔ bilan deyarli bir xil o'qiladi"],
                ["ㅔ", "e", "«e»"],
                ["ㅒ", "yae", "«ye»"],
                ["ㅖ", "ye", "«ye»"],
                ["ㅘ", "wa", "«va», lablar yumaloq"],
                ["ㅙ", "wae", "«ve»"],
                ["ㅚ", "oe", "bugun ko'pincha «ve» deb o'qiladi"],
                ["ㅝ", "wo", "«vo»"],
                ["ㅞ", "we", "«ve»"],
                ["ㅟ", "wi", "«vi»"],
                ["ㅢ", "ui", "«ыи» ga yaqin; so'z o'rtasida ko'pincha «i»"],
              ],
            },
          },
        ],
      },
      {
        heading: "Qo'sh undoshlar (5 ta)",
        blocks: [
          { p: "Qo'sh undoshlar tarang, nafassiz va kuchliroq aytiladi. Ma'noni o'zgartiradi, shuning uchun farqini eshitib o'rganing: 달 (oy) — 딸 (qiz)." },
          {
            table: {
              head: ["Harf", "Lotincha", "Juftligi"],
              ko: 0,
              rows: [
                ["ㄲ", "kk", "ㄱ — ㅋ — ㄲ"],
                ["ㄸ", "tt", "ㄷ — ㅌ — ㄸ"],
                ["ㅃ", "pp", "ㅂ — ㅍ — ㅃ"],
                ["ㅆ", "ss", "ㅅ — ㅆ"],
                ["ㅉ", "jj", "ㅈ — ㅊ — ㅉ"],
              ],
            },
          },
        ],
      },
      {
        heading: "Bo'g'in qanday tuziladi",
        blocks: [
          {
            list: [
              "Har bir bo'g'in bitta blok: undosh + unli (가 = ㄱ + ㅏ) yoki undosh + unli + undosh (각 = ㄱ + ㅏ + ㄱ).",
              "Bo'g'in unli bilan boshlansa, oldiga o'qilmaydigan ㅇ yoziladi: 아, 오, 우.",
              "Bo'g'in oxiridagi undosh pastga yoziladi va «batchim» deyiladi: 한 = ㅎ + ㅏ + ㄴ.",
            ],
          },
          {
            table: {
              head: ["So'z", "Harflarga bo'linishi", "O'qilishi", "Ma'nosi"],
              ko: 0,
              rows: [
                ["한국", "ㅎ+ㅏ+ㄴ · ㄱ+ㅜ+ㄱ", "hanguk", "Koreya"],
                ["사람", "ㅅ+ㅏ · ㄹ+ㅏ+ㅁ", "saram", "odam"],
                ["학생", "ㅎ+ㅏ+ㄱ · ㅅ+ㅐ+ㅇ", "haksaeng", "talaba"],
              ],
            },
          },
        ],
      },
      {
        heading: "Batchim: bo'g'in oxiridagi undosh",
        blocks: [
          { p: "Bo'g'in oxirida undoshlar faqat 7 ta tovushdan biri bo'lib o'qiladi:" },
          {
            table: {
              head: ["Tovush", "Qaysi harflar", "Misol"],
              ko: 2,
              rows: [
                ["[k]", "ㄱ ㅋ ㄲ", "부엌 → [부억] bueok"],
                ["[n]", "ㄴ", "산 → san"],
                ["[t]", "ㄷ ㅅ ㅆ ㅈ ㅊ ㅌ ㅎ", "옷 → [옫] ot"],
                ["[l]", "ㄹ", "물 → mul"],
                ["[m]", "ㅁ", "밤 → bam"],
                ["[p]", "ㅂ ㅍ", "앞 → [압] ap"],
                ["[ng]", "ㅇ", "강 → gang"],
              ],
            },
          },
        ],
      },
      {
        heading: "Eng muhim o'qish qoidalari",
        blocks: [
          {
            list: [
              "Bog'lanish: batchimdan keyin unli bilan boshlangan bo'g'in kelsa, batchim keyingi bo'g'inga o'tib o'qiladi: 한국어 → [한구거] hangugeo, 음악 → [으막] eumak.",
              "Burun tovushiga aylanish: ㄱ, ㄷ, ㅂ batchimi ㄴ yoki ㅁ oldida [ㅇ], [ㄴ], [ㅁ] bo'lib o'qiladi: 합니다 → [함니다] hamnida, 감사합니다 → [감사함니다].",
              "ㅎ ning tushib qolishi: unlilar orasidagi ㅎ deyarli eshitilmaydi: 좋아요 → [조아요] joayo.",
              "ㄹ ning ta'siri: ㄴ va ㄹ yonma-yon kelsa, ikkalasi [ㄹㄹ] bo'ladi: 설날 → [설랄] seollal, 신라 → [실라] silla.",
            ],
          },
        ],
      },
      {
        heading: "Birinchi so'zlaringiz",
        blocks: [
          {
            table: {
              head: ["Koreyscha", "O'qilishi", "Ma'nosi"],
              ko: 0,
              rows: [
                ["안녕하세요", "annyeonghaseyo", "Assalomu alaykum"],
                ["감사합니다", "gamsahamnida", "Rahmat"],
                ["네", "ne", "Ha"],
                ["아니요", "aniyo", "Yo'q"],
                ["죄송합니다", "joesonghamnida", "Kechirasiz"],
                ["한국어", "hangugeo", "Koreys tili"],
                ["우즈베키스탄", "ujeubekiseutan", "O'zbekiston"],
              ],
            },
          },
        ],
      },
      {
        heading: "Keyingi qadam",
        blocks: [
          { p: "Harflarni o'rgangach, ularni so'zlarda mashq qiling: K-TALIM darslarida har bir so'zni eshitib, kartochka va testlar bilan yodlaysiz." },
          { links: [{ to: "/topic/1/study", label: "Birinchi mavzuni boshlash" }, { to: "/guides/korean-numbers", label: "Koreyscha raqamlar" }, { to: "/guides/greetings", label: "Salomlashish" }, { to: "/guides/learn-korean", label: "O'rganish rejasi" }] },
        ],
      },
    ],
  },
  {
    slug: "korean-numbers",
    emoji: "🔢",
    title: "Koreyscha raqamlar: ikki tizim va qachon qaysi biri ishlatiladi",
    description: "Koreyscha raqamlar o'zbek tilida: xitoycha-koreyscha (il, i, sam) va sof koreyscha (hana, dul, set) sanoq, katta sonlar, sanoq so'zlari, soat, pul va sanani aytish.",
    intro: "Koreys tilida ikki xil sanoq tizimi bor: xitoydan kirgan xitoycha-koreyscha raqamlar (일, 이, 삼…) va sof koreyscha raqamlar (하나, 둘, 셋…). Qaysi birini ishlatish nimani sanayotganingizga bog'liq. Ikkalasini ham bilish kerak.",
    sections: [
      {
        heading: "Xitoycha-koreyscha raqamlar",
        blocks: [
          {
            table: {
              head: ["Raqam", "Koreyscha", "O'qilishi"],
              ko: 1,
              rows: [
                ["0", "영 / 공", "yeong / gong"],
                ["1", "일", "il"],
                ["2", "이", "i"],
                ["3", "삼", "sam"],
                ["4", "사", "sa"],
                ["5", "오", "o"],
                ["6", "육", "yuk"],
                ["7", "칠", "chil"],
                ["8", "팔", "pal"],
                ["9", "구", "gu"],
                ["10", "십", "sip"],
              ],
            },
          },
          { p: "Kattaroq sonlar qismlardan yig'iladi: 11 = 십일, 20 = 이십, 35 = 삼십오, 99 = 구십구. 100 «bitta yuz» emas, shunchaki 백 deyiladi." },
        ],
      },
      {
        heading: "Katta sonlar",
        blocks: [
          {
            table: {
              head: ["Son", "Koreyscha", "O'qilishi"],
              ko: 1,
              rows: [
                ["100", "백", "baek"],
                ["1 000", "천", "cheon"],
                ["10 000", "만", "man"],
                ["100 000", "십만", "simman"],
                ["1 000 000", "백만", "baengman"],
                ["100 000 000", "억", "eok"],
              ],
            },
          },
          { p: "Muhim farq: koreys tili sonlarni mingdan emas, o'n mingdan (만) guruhlaydi. 50 000 — «ellik ming» emas, 오만, ya'ni «besh man». 2026 = 이천이십육, 365 = 삼백육십오." },
        ],
      },
      {
        heading: "Sof koreyscha raqamlar",
        blocks: [
          {
            table: {
              head: ["Raqam", "Koreyscha", "O'qilishi", "Sanoq so'zi oldida"],
              ko: 1,
              rows: [
                ["1", "하나", "hana", "한"],
                ["2", "둘", "dul", "두"],
                ["3", "셋", "set", "세"],
                ["4", "넷", "net", "네"],
                ["5", "다섯", "daseot", "다섯"],
                ["6", "여섯", "yeoseot", "여섯"],
                ["7", "일곱", "ilgop", "일곱"],
                ["8", "여덟", "yeodeol", "여덟"],
                ["9", "아홉", "ahop", "아홉"],
                ["10", "열", "yeol", "열"],
                ["20", "스물", "seumul", "스무"],
                ["30", "서른", "seoreun", "서른"],
                ["40", "마흔", "maheun", "마흔"],
                ["50", "쉰", "swin", "쉰"],
                ["60", "예순", "yesun", "예순"],
                ["70", "일흔", "ilheun", "일흔"],
                ["80", "여든", "yeodeun", "여든"],
                ["90", "아흔", "aheun", "아흔"],
              ],
            },
          },
          { p: "Sof koreyscha raqamlar 99 gacha ishlatiladi: 11 = 열하나, 25 = 스물다섯. Sanoq so'zi oldida 1, 2, 3, 4 va 20 qisqaradi: 한 개, 두 명, 세 살, 스무 살." },
        ],
      },
      {
        heading: "Qachon qaysi biri ishlatiladi",
        blocks: [
          {
            list: [
              "Xitoycha-koreyscha: sana (2026년 11월 11일), pul (5 000원 = 오천 원), telefon raqami (010 = 공일공), daqiqa va soniya (30분 = 삼십 분), qavat (3층), dars va sahifa raqami (1과, 10쪽), matematika.",
              "Sof koreyscha: buyum va odamlarni sanash (사과 세 개, 학생 두 명), yosh (스무 살), soat (세 시), necha marta (한 번), necha oy davom etgani (두 달).",
            ],
          },
          { p: "Soat aytilganda ikkalasi birga keladi: soat sof koreyscha, daqiqa xitoycha-koreyscha. 3:30 = 세 시 삼십 분 (se si samsip bun)." },
        ],
      },
      {
        heading: "Ko'p ishlatiladigan sanoq so'zlari",
        blocks: [
          {
            table: {
              head: ["Sanoq so'zi", "Nimani sanaydi", "Raqam turi", "Misol"],
              ko: 0,
              rows: [
                ["개", "buyumlar", "sof koreyscha", "사과 두 개 — ikkita olma"],
                ["명", "odamlar", "sof koreyscha", "학생 세 명 — uchta talaba"],
                ["살", "yosh", "sof koreyscha", "스무 살 — 20 yosh"],
                ["시", "soat", "sof koreyscha", "다섯 시 — soat besh"],
                ["번", "marta", "sof koreyscha", "한 번 — bir marta"],
                ["권", "kitoblar", "sof koreyscha", "책 한 권 — bitta kitob"],
                ["마리", "hayvonlar", "sof koreyscha", "고양이 두 마리 — ikkita mushuk"],
                ["분", "daqiqa", "xitoycha-koreyscha", "십 분 — o'n daqiqa"],
                ["원", "von (pul)", "xitoycha-koreyscha", "만 원 — o'n ming von"],
                ["층", "qavat", "xitoycha-koreyscha", "삼 층 — uchinchi qavat"],
              ],
            },
          },
        ],
      },
      {
        heading: "Keyingi qadam",
        blocks: [
          { p: "Raqamlarni yodlashning eng yaxshi yo'li — ularni har kuni ishlatish: narxlarni, soatni va sanani koreyscha ayting. K-TALIM darslari va hikoyalarida raqamlar real gaplar ichida uchraydi." },
          { links: [{ to: "/study", label: "Darslar" }, { to: "/guides/hangul", label: "Koreys alifbosi (Hangul)" }] },
        ],
      },
    ],
  },
  {
    slug: "topik",
    emoji: "📝",
    title: "TOPIK nima va qanday topshiriladi: darajalar, tuzilish, tayyorgarlik",
    description: "TOPIK — koreys tilining rasmiy imtihoni: TOPIK I va TOPIK II tuzilishi, savollar, vaqt, darajalar uchun ballar, O'zbekistonda qayerda topshiriladi va qanday tayyorlanish kerak.",
    intro: "TOPIK (Test of Proficiency in Korean, 한국어능력시험) — koreys tilini bilish darajasini aniqlaydigan rasmiy imtihon. Uni Koreya Ta'lim vazirligi qoshidagi Milliy xalqaro ta'lim instituti (NIIED) o'tkazadi. TOPIK natijasi Koreya universitetlariga qabulda, stipendiyalarda va ishga kirishda talab qilinadi.",
    sections: [
      {
        heading: "TOPIK I va TOPIK II",
        blocks: [
          {
            list: [
              "TOPIK I — boshlang'ich daraja (1–2-daraja). Kundalik hayotdagi oddiy suhbat va matnlar.",
              "TOPIK II — o'rta va yuqori daraja (3–6-daraja). O'qish, ish va jamiyat mavzulari, yozma ish ham bor.",
            ],
          },
        ],
      },
      {
        heading: "Imtihon tuzilishi",
        blocks: [
          {
            table: {
              head: ["Imtihon", "Bo'lim", "Savollar", "Vaqt", "Ball"],
              rows: [
                ["TOPIK I", "Tinglash", "30 ta, test", "40 daqiqa", "100"],
                ["TOPIK I", "O'qish", "40 ta, test", "60 daqiqa", "100"],
                ["TOPIK II", "Tinglash", "50 ta, test", "60 daqiqa", "100"],
                ["TOPIK II", "Yozish", "4 ta topshiriq", "50 daqiqa", "100"],
                ["TOPIK II", "O'qish", "50 ta, test", "70 daqiqa", "100"],
              ],
            },
          },
          { p: "TOPIK I jami 200 ball, TOPIK II jami 300 ball. Test savollarida 4 ta javob varianti bo'ladi." },
        ],
      },
      {
        heading: "Darajalar uchun kerakli ball",
        blocks: [
          {
            table: {
              head: ["Imtihon", "Daraja", "Kerakli ball"],
              rows: [
                ["TOPIK I", "1-daraja", "200 dan 80+"],
                ["TOPIK I", "2-daraja", "200 dan 140+"],
                ["TOPIK II", "3-daraja", "300 dan 120+"],
                ["TOPIK II", "4-daraja", "300 dan 150+"],
                ["TOPIK II", "5-daraja", "300 dan 190+"],
                ["TOPIK II", "6-daraja", "300 dan 230+"],
              ],
            },
          },
          { p: "Natija e'lon qilingan kundan boshlab odatda 2 yil amal qiladi." },
        ],
      },
      {
        heading: "TOPIK nima uchun kerak",
        blocks: [
          {
            list: [
              "Koreya universitetlariga qabul: ko'p universitetlar ma'lum TOPIK darajasini talab qiladi, aniq talab universitet va yo'nalishga bog'liq.",
              "Stipendiyalar, masalan GKS, va universitetlarning o'z grantlari.",
              "Koreyada ish topish va ba'zi viza turlari.",
              "O'z darajangizni rasmiy hujjat bilan tasdiqlash.",
            ],
          },
          { links: [{ to: "/korea", label: "Koreya universitetlari va TOPIK talablari" }] },
        ],
      },
      {
        heading: "O'zbekistonda qanday topshiriladi",
        blocks: [
          {
            list: [
              "TOPIK yiliga bir necha marta o'tkaziladi. O'zbekistonda ro'yxatdan o'tish va imtihon tashkiloti Toshkentdagi Koreya ta'lim markazi orqali amalga oshiriladi: topiktashkec.uz.",
              "Imtihon Toshkentda va boshqa viloyat shaharlarida o'tkaziladi. Qaysi shaharlarda bo'lishi har bir imtihonda e'lon qilinadi.",
              "Imtihon qog'ozda (PBT) yoki kompyuterda (IBT) bo'lishi mumkin. Qaysi turi bo'lishini rasmiy e'londan tekshiring.",
              "Sanalar, ro'yxatdan o'tish muddati va narx har yili e'lon qilinadi va o'zgarib turadi. Ularni faqat rasmiy saytlardan oling: topik.go.kr va topiktashkec.uz.",
              "Ro'yxatdan o'tish odatda imtihondan bir necha oy oldin bo'ladi va joylar tez tugaydi, shuning uchun e'lonlarni oldindan kuzating.",
              "Natijalar topik.go.kr saytida e'lon qilinadi.",
            ],
          },
        ],
      },
      {
        heading: "Qanday tayyorlanish kerak",
        blocks: [
          {
            list: [
              "Avval darajangizni aniqlang: haqiqiy imtihon varag'ini vaqt bilan yechib ko'ring.",
              "So'z boyligini oshiring: TOPIK I uchun kundalik so'zlar va asosiy grammatika yetarli.",
              "Tinglashni har kuni mashq qiling: imtihonda har bir audio faqat bir yoki ikki marta eshittiriladi.",
              "Xatolaringizni tahlil qiling: qaysi turdagi savollarda ball yo'qotayotganingizni bilsangiz, tayyorgarlik tezlashadi.",
              "Imtihon oldidan kamida bir marta to'liq imtihonni vaqt bilan yeching.",
            ],
          },
          { p: "K-TALIM'da o'tgan yillardagi haqiqiy TOPIK I va TOPIK II varaqlari asosida mock imtihonlar bor: vaqt bilan yoki bo'limma-bo'lim, natija va taxminiy daraja, xatolaringizni AI o'zbek tilida tushuntiradi. Har bir imtihonning muhim so'zlari ham alohida." },
          { links: [{ to: "/topik", label: "TOPIK mock imtihonni boshlash" }, { to: "/grammar", label: "Grammatika" }, { to: "/study", label: "So'z yodlash" }, { to: "/guides/eps-topik", label: "EPS-TOPIK" }, { to: "/guides/milliy-sertifikat", label: "Koreys tilidan milliy sertifikat" }] },
        ],
      },
      {
        heading: "Rasmiy manbalar",
        blocks: [
          { p: "Imtihon sanasi, narxi va qoidalari bo'yicha yakuniy ma'lumot faqat rasmiy saytlarda: topik.go.kr (TOPIK rasmiy sayti) va topiktashkec.uz (Toshkentdagi Koreya ta'lim markazi)." },
        ],
      },
    ],
  },
  {
    slug: "greetings",
    emoji: "👋",
    title: "Koreys tilida salomlashish, xayrlashish va tanishuv",
    description: "Koreys tilida salom, xayr va tanishuv o'zbek tilida: annyeonghaseyo, annyeonghi gaseyo va gyeseyo farqi, o'zingizni tanishtirish. Talaffuzi bilan.",
    intro: "Koreys tilida salomlashish suhbatdoshning yoshi va mavqeiga qarab o'zgaradi. Eng ko'p ishlatiladigani 안녕하세요 (annyeonghaseyo): u istalgan odamga, kunning istalgan vaqtida mos keladi. Quyida eng kerakli salomlashish, xayrlashish va tanishuv iboralari. Koreyscha so'z ustiga bossangiz, talaffuzini eshitasiz.",
    sections: [
      {
        heading: "Salomlashish",
        blocks: [
          {
            table: {
              head: ["Koreyscha", "O'qilishi", "Ma'nosi", "Qachon ishlatiladi"],
              ko: 0,
              rows: [
                ["안녕하세요", "annyeonghaseyo", "Assalomu alaykum, salom", "istalgan odamga, kun bo'yi"],
                ["안녕하십니까", "annyeonghasimnikka", "Assalomu alaykum (rasmiy)", "ish joyida, rasmiy chiqishda"],
                ["안녕", "annyeong", "Salom (yoki xayr)", "do'stga, yoshi kichikka"],
                ["여보세요", "yeoboseyo", "Allo", "faqat telefonda"],
                ["좋은 아침이에요", "joeun achimieyo", "Xayrli tong", "kamroq ishlatiladi, 안녕하세요 ham bo'ladi"],
              ],
            },
          },
          { p: "Koreyslar kundalik hayotda «xayrli tong», «xayrli kech» kabi alohida salomlarni kam ishlatadi: 안녕하세요 ertalab ham, kechqurun ham to'g'ri. Tanish odamga ko'pincha «ovqatlandingizmi?» deb ham salom beriladi: 식사하셨어요? (siksahasyeosseoyo?)." },
        ],
      },
      {
        heading: "Xayrlashish: 가세요 va 계세요 farqi",
        blocks: [
          {
            table: {
              head: ["Koreyscha", "O'qilishi", "Ma'nosi", "Qachon ishlatiladi"],
              ko: 0,
              rows: [
                ["안녕히 가세요", "annyeonghi gaseyo", "Yaxshi boring", "u ketyapti, siz qolyapsiz"],
                ["안녕히 계세요", "annyeonghi gyeseyo", "Yaxshi qoling", "siz ketyapsiz, u qolyapti"],
                ["잘 가", "jal ga", "Yaxshi bor", "do'stga"],
                ["또 만나요", "tto mannayo", "Yana ko'rishguncha", "muloyim"],
                ["내일 봐요", "naeil bwayo", "Ertaga ko'rishamiz", "muloyim"],
                ["안녕히 주무세요", "annyeonghi jumuseyo", "Xayrli tun (yaxshi uxlang)", "kattalarga"],
                ["잘 자", "jal ja", "Xayrli tun", "do'stga, yoshi kichikka"],
              ],
            },
          },
          { p: "Eng ko'p uchraydigan xato: 가세요 bilan 계세요 ni chalkashtirish. 가다 — «ketmoq», 계시다 — «bo'lmoq, qolmoq» (hurmat shakli). Ketayotgan odamga «yaxshi boring», qolayotgan odamga «yaxshi qoling» deysiz. Ikkalangiz ham ketayotgan bo'lsangiz, 안녕히 가세요 deyiladi." },
        ],
      },
      {
        heading: "Tanishuv: o'zingizni tanishtirish",
        blocks: [
          {
            table: {
              head: ["Koreyscha", "O'qilishi", "Ma'nosi"],
              ko: 0,
              rows: [
                ["처음 뵙겠습니다", "cheoeum boepgetseumnida", "Birinchi marta ko'rishib turibmiz (rasmiy tanishuv)"],
                ["만나서 반가워요", "mannaseo bangawoyo", "Tanishganimdan xursandman"],
                ["반갑습니다", "bangapseumnida", "Tanishganimdan xursandman (rasmiy)"],
                ["이름이 뭐예요?", "ireumi mwoyeyo?", "Ismingiz nima?"],
                ["저는 알리입니다", "jeoneun alliimnida", "Men Aliman"],
                ["저는 우즈베키스탄 사람이에요", "jeoneun ujeubekiseutan saramieyo", "Men o'zbekistonlikman"],
                ["저는 학생이에요", "jeoneun haksaengieyo", "Men talabaman"],
                ["잘 부탁드립니다", "jal butakdeurimnida", "Yaxshi munosabatda bo'laylik (tanishuv oxirida)"],
              ],
            },
          },
          { p: "O'zingizni tanishtirish uchun 저는 + ism + 입니다 yetarli: 저는 디요라입니다 — «Men Diyoraman». 잘 부탁드립니다 o'zbek tilida aniq tarjimasi yo'q ibora: yangi jamoa, sinf yoki ish joyida tanishuv oxirida aytiladi." },
        ],
      },
      {
        heading: "Ta'zim va odob",
        blocks: [
          {
            list: [
              "Koreyada salomlashganda bosh egib ta'zim qilinadi. Kattalarga va rasmiy vaziyatda chuqurroq egiladi, do'stlar orasida bosh qimirlatish yetarli.",
              "Kattaga biror narsa berganda yoki qo'l berib ko'rishganda ikkinchi qo'l bilan bilak yoki tirsakni ushlab turish hurmat belgisi.",
              "Yoshi katta yoki notanish odamga 안녕 yoki 잘 가 demang: bu norasmiy shakl. Shubha bo'lsa, 요 bilan tugaydigan shaklni tanlang.",
            ],
          },
          { links: [{ to: "/guides/basic-phrases", label: "Eng kerakli iboralar" }, { to: "/guides/politeness", label: "Hurmat darajalari" }, { to: "/courses", label: "Darslarni boshlash" }] },
        ],
      },
    ],
  },
  {
    slug: "basic-phrases",
    emoji: "💬",
    title: "Koreys tilida eng kerakli iboralar: rahmat, kechirasiz, ha, yo'q",
    description: "Koreys tilida rahmat, kechirasiz, ha, yo'q, qancha turadi, sevaman va boshqa kerakli iboralar o'zbek tilida: o'qilishi, ma'nosi va talaffuzi.",
    intro: "Koreys tilini endi boshlayotgan bo'lsangiz yoki Koreyaga ketayotgan bo'lsangiz, avval shu iboralarni o'rganing: ular kundalik hayotda har kuni kerak bo'ladi. Ko'p iboralarning rasmiy va muloyim shakli bor, jadvalda qaysi biri qachon ishlatilishi yozilgan. Koreyscha so'z ustiga bossangiz, talaffuzini eshitasiz.",
    sections: [
      {
        heading: "Rahmat va kechirasiz",
        blocks: [
          {
            table: {
              head: ["Koreyscha", "O'qilishi", "Ma'nosi"],
              ko: 0,
              rows: [
                ["감사합니다", "gamsahamnida", "Rahmat (eng ko'p ishlatiladi, rasmiy)"],
                ["고맙습니다", "gomapseumnida", "Rahmat (rasmiy)"],
                ["고마워요", "gomawoyo", "Rahmat (muloyim)"],
                ["고마워", "gomawo", "Rahmat (do'stga)"],
                ["천만에요", "cheonmaneyo", "Arzimaydi"],
                ["죄송합니다", "joesonghamnida", "Kechirasiz, uzr so'rayman (rasmiy)"],
                ["미안해요", "mianhaeyo", "Kechirasiz (muloyim)"],
                ["미안해", "mianhae", "Kechir (do'stga)"],
                ["저기요", "jeogiyo", "Kechirasiz! (e'tiborni tortish, ofitsiantni chaqirish)"],
                ["괜찮아요", "gwaenchanayo", "Hechqisi yo'q / Yaxshiman"],
              ],
            },
          },
          { p: "죄송합니다 haqiqatan uzr so'raganda ishlatiladi. Ko'chada yo'l so'rash yoki kafeda ofitsiantni chaqirish uchun 저기요 deyiladi." },
        ],
      },
      {
        heading: "Ha, yo'q va suhbatdagi javoblar",
        blocks: [
          {
            table: {
              head: ["Koreyscha", "O'qilishi", "Ma'nosi"],
              ko: 0,
              rows: [
                ["네", "ne", "Ha"],
                ["예", "ye", "Ha (rasmiyroq)"],
                ["아니요", "aniyo", "Yo'q"],
                ["맞아요", "majayo", "To'g'ri"],
                ["알겠습니다", "algetseumnida", "Tushundim, xo'p"],
                ["몰라요", "mollayo", "Bilmayman"],
                ["잘 모르겠어요", "jal moreugesseoyo", "Unchalik tushunmadim / bilmadim"],
                ["다시 한 번 말해 주세요", "dasi han beon malhae juseyo", "Yana bir marta ayting"],
                ["천천히 말해 주세요", "cheoncheonhi malhae juseyo", "Sekinroq gapiring"],
                ["한국어를 조금 해요", "hangugeoreul jogeum haeyo", "Koreyschani ozgina bilaman"],
              ],
            },
          },
        ],
      },
      {
        heading: "Do'kon, kafe va ko'chada",
        blocks: [
          {
            table: {
              head: ["Koreyscha", "O'qilishi", "Ma'nosi"],
              ko: 0,
              rows: [
                ["얼마예요?", "eolmayeyo?", "Qancha turadi?"],
                ["이거 주세요", "igeo juseyo", "Buni bering"],
                ["물 주세요", "mul juseyo", "Suv bering"],
                ["계산해 주세요", "gyesanhae juseyo", "Hisobni keltiring"],
                ["카드 돼요?", "kadeu dwaeyo?", "Karta bilan to'lasa bo'ladimi?"],
                ["화장실이 어디예요?", "hwajangsiri eodiyeyo?", "Hojatxona qayerda?"],
                ["역이 어디예요?", "yeogi eodiyeyo?", "Bekat qayerda?"],
                ["맛있어요", "masisseoyo", "Mazali"],
                ["잘 먹겠습니다", "jal meokgetseumnida", "Ovqat oldidan aytiladi (yoqimli ishtaha)"],
                ["잘 먹었습니다", "jal meogeotseumnida", "Ovqatdan keyin aytiladi (rahmat, mazali edi)"],
              ],
            },
          },
          { p: "주세요 (juseyo) — eng foydali so'zlardan biri: ot bilan «...ni bering» (커피 주세요 — kofe bering), fe'l bilan «iltimos, ...ib bering» (도와주세요 — yordam bering) ma'nosini beradi." },
        ],
      },
      {
        heading: "His-tuyg'u va tabriklar",
        blocks: [
          {
            table: {
              head: ["Koreyscha", "O'qilishi", "Ma'nosi"],
              ko: 0,
              rows: [
                ["사랑해요", "saranghaeyo", "Sizni sevaman"],
                ["보고 싶어요", "bogo sipeoyo", "Sog'indim"],
                ["좋아요", "joayo", "Yaxshi / Yoqadi"],
                ["축하해요", "chukahaeyo", "Tabriklayman"],
                ["생일 축하해요", "saengil chukahaeyo", "Tug'ilgan kuningiz bilan"],
                ["새해 복 많이 받으세요", "saehae bok mani badeuseyo", "Yangi yilingiz bilan"],
                ["화이팅", "hwaiting", "Omad! Olg'a!"],
                ["수고하셨습니다", "sugohasyeotseumnida", "Rahmat, charchamang (ishdan keyin)"],
              ],
            },
          },
          { links: [{ to: "/guides/congratulations", label: "Koreyscha tabriklar" }, { to: "/guides/love-phrases", label: "Sevgi so'zlari" }, { to: "/guides/greetings", label: "Salomlashish va tanishuv" }, { to: "/guides/kdrama-words", label: "K-drama va K-pop so'zlari" }, { to: "/guides/korean-numbers", label: "Koreyscha raqamlar" }] },
        ],
      },
    ],
  },
  {
    slug: "kdrama-words",
    emoji: "🎬",
    title: "K-drama va K-pop so'zlari: oppa, saranghae, daebak nima degani",
    description: "K-drama va K-pop so'zlari o'zbek tilida: oppa, unnie, hyung, noona, saranghae, daebak, aigoo, jinjja, maknae — ma'nosi, kimga aytiladi, talaffuzi.",
    intro: "Koreys seriallari va K-pop qo'shiqlarida bir xil so'zlar qayta-qayta eshitiladi: oppa, saranghae, daebak, aigoo. Ularning ko'pchiligi kundalik so'zlashuv tilidan, ba'zilari esa faqat muxlislar orasida ishlatiladi. Quyida eng mashhurlari, ma'nosi va kimga aytilishi bilan. Koreyscha so'z ustiga bossangiz, talaffuzini eshitasiz.",
    sections: [
      {
        heading: "Murojaat so'zlari: oppa, hyung, unnie, noona",
        blocks: [
          { p: "Koreyada yoshi kattaroq odamni ismi bilan chaqirish odobsizlik hisoblanadi. Shuning uchun aka-opa ma'nosidagi so'zlar juda ko'p ishlatiladi, va ular gapirayotgan odamning jinsiga qarab o'zgaradi." },
          {
            table: {
              head: ["Koreyscha", "O'qilishi", "Ma'nosi", "Kim kimga aytadi"],
              ko: 0,
              rows: [
                ["오빠", "oppa", "aka", "qiz o'zidan katta yigitga"],
                ["형", "hyeong (hyung)", "aka", "yigit o'zidan katta yigitga"],
                ["언니", "eonni (unnie)", "opa", "qiz o'zidan katta qizga"],
                ["누나", "nuna (noona)", "opa", "yigit o'zidan katta qizga"],
                ["동생", "dongsaeng", "uka, singil", "yoshi kichikni nazarda tutib"],
                ["친구", "chingu", "do'st, tengdosh", "bir yoshdagilar"],
                ["선배", "seonbae (sunbae)", "katta kursdosh, tajribali hamkasb", "maktab, universitet, ishda"],
                ["후배", "hubae (hoobae)", "kichik kursdosh, yangi hamkasb", "maktab, universitet, ishda"],
                ["막내", "maknae", "eng kichigi", "guruh yoki oiladagi eng yoshi kichik"],
                ["아저씨", "ajeossi (ahjussi)", "amaki", "o'rta yoshli erkakka"],
                ["아줌마", "ajumma", "xola", "o'rta yoshli ayolga (ba'zan qo'pol eshitiladi)"],
              ],
            },
          },
          { p: "Qavs ichida muxlislar orasida tarqalgan yozilishi berilgan. Serialda qiz sevgan yigitiga ham 오빠 deydi, shuning uchun bu so'z ba'zan «aka» emas, «azizim» ma'nosiga yaqin eshitiladi." },
        ],
      },
      {
        heading: "Seriallarda eng ko'p eshitiladigan so'zlar",
        blocks: [
          {
            table: {
              head: ["Koreyscha", "O'qilishi", "Ma'nosi"],
              ko: 0,
              rows: [
                ["사랑해", "saranghae", "Seni sevaman"],
                ["보고 싶어", "bogo sipeo", "Seni sog'indim"],
                ["대박", "daebak", "Zo'r! Ajoyib!"],
                ["진짜?", "jinjja?", "Rostdanmi?"],
                ["아이고", "aigo", "Voy! (charchoq, afsus, hayrat)"],
                ["헐", "heol", "Voy! (kutilmagan hayrat)"],
                ["괜찮아", "gwaenchana", "Hechqisi yo'q / Yaxshiman"],
                ["미안해", "mianhae", "Kechir"],
                ["고마워", "gomawo", "Rahmat"],
                ["잠깐만", "jamkkanman", "Bir daqiqa! To'xta!"],
                ["어떡해", "eotteokae", "Endi nima qilaman?"],
                ["가자", "gaja", "Ketdik!"],
                ["배고파", "baegopa", "Qornim och"],
                ["예쁘다", "yeppeuda", "Chiroyli"],
                ["귀여워", "gwiyeowo", "Yoqimtoy"],
                ["화이팅", "hwaiting (fighting)", "Olg'a! Omad!"],
              ],
            },
          },
        ],
      },
      {
        heading: "K-pop muxlislari so'zlari",
        blocks: [
          {
            table: {
              head: ["Koreyscha", "O'qilishi", "Ma'nosi"],
              ko: 0,
              rows: [
                ["최애", "choeae", "Eng sevimli a'zo (bias)"],
                ["애교", "aegyo", "Erkalanish, yoqimtoylik ko'rsatish"],
                ["컴백", "keombaek", "Guruhning yangi qo'shiq yoki albom bilan qaytishi"],
                ["팬덤", "paendeom", "Muxlislar jamoasi"],
                ["비주얼", "bijueol", "Guruhning eng chiroyli deb hisoblangan a'zosi"],
                ["데뷔", "debwi", "Debyut, birinchi chiqish"],
                ["연습생", "yeonseupsaeng", "Debyutgacha tayyorlanayotgan stajyor (trainee)"],
              ],
            },
          },
        ],
      },
      {
        heading: "Diqqat: bu so'zlarni kimga aytish mumkin",
        blocks: [
          { p: "Seriallardagi ko'p so'zlar norasmiy shaklda (반말). Ularni yaqin do'stga aytish mumkin, lekin notanish yoki yoshi katta odamga oxiriga 요 qo'shib gapiring: 사랑해요, 고마워요, 괜찮아요, 미안해요. Batafsil hurmat darajalari qo'llanmasida." },
          { links: [{ to: "/guides/politeness", label: "Hurmat darajalari" }, { to: "/guides/basic-phrases", label: "Eng kerakli iboralar" }, { to: "/guides/hangul", label: "Hangul alifbosi" }] },
        ],
      },
    ],
  },
  {
    slug: "politeness",
    emoji: "🙇",
    title: "Koreys tilida hurmat darajalari: 합니다, 해요 va 반말",
    description: "Koreys tilida rasmiy (합니다), muloyim (해요) va norasmiy (반말) gapirish: qachon qaysi biri, fe'l qanday o'zgaradi, hurmat so'zlari. Misollar bilan.",
    intro: "Koreys tilida bir gapni bir necha xil aytish mumkin: fe'l oxiri suhbatdoshga munosabatingizni bildiradi. O'zbek tilidagi «sen» va «siz» farqiga o'xshaydi, lekin koreys tilida u har bir gapning oxirida seziladi. Kundalik hayotda uchta daraja yetarli: rasmiy, muloyim va norasmiy.",
    sections: [
      {
        heading: "Uchta asosiy daraja",
        blocks: [
          {
            table: {
              head: ["Daraja", "Misol", "Qachon ishlatiladi"],
              ko: 1,
              rows: [
                ["Rasmiy (합쇼체)", "감사합니다", "rasmiy chiqish, yangiliklar, ish, harbiy xizmat, mijozga murojaat"],
                ["Muloyim (해요체)", "고마워요", "kundalik muloqot: do'kon, notanishlar, hamkasblar. Eng xavfsiz tanlov"],
                ["Norasmiy (반말)", "고마워", "yaqin do'stlar, tengdoshlar, yoshi kichiklar, oila"],
              ],
            },
          },
          { p: "Koreys tilini o'rganayotgan bo'lsangiz, avval muloyim darajani (해요체) o'rganing: u deyarli hamma vaziyatda to'g'ri keladi va hech kimni xafa qilmaydi." },
        ],
      },
      {
        heading: "Bitta fe'l uch darajada",
        blocks: [
          {
            table: {
              head: ["Ma'nosi", "Muloyim", "Rasmiy", "Norasmiy"],
              ko: 1,
              rows: [
                ["bormoq (가다)", "가요", "갑니다", "가"],
                ["yemoq (먹다)", "먹어요", "먹습니다", "먹어"],
                ["qilmoq (하다)", "해요", "합니다", "해"],
                ["bor (있다)", "있어요", "있습니다", "있어"],
                ["talaba (학생이다)", "학생이에요", "학생입니다", "학생이야"],
              ],
            },
          },
        ],
      },
      {
        heading: "Qanday yasaladi",
        blocks: [
          {
            list: [
              "Rasmiy: unli bilan tugagan o'zakka -ㅂ니다 qo'shiladi (가다 → 갑니다), undosh bilan tugaganga -습니다 (먹다 → 먹습니다). So'roq shakli: -ㅂ니까? / -습니까? (갑니까?).",
              "Muloyim: o'zakning oxirgi unlisi ㅏ yoki ㅗ bo'lsa -아요 (가다 → 가요, 보다 → 봐요), boshqa hollarda -어요 (먹다 → 먹어요). 하다 → 해요. So'roq ham shu shaklda, faqat ohang ko'tariladi: 가요? — borasizmi?",
              "Norasmiy: muloyim shakldan 요 olib tashlanadi (가요 → 가, 먹어요 → 먹어). Istisno: 이에요 / 예요 → 이야 / 야.",
            ],
          },
        ],
      },
      {
        heading: "Hurmat qo'shimchasi -시- va hurmat so'zlari",
        blocks: [
          { p: "Yoshi katta odam haqida yoki unga gapirganda fe'lga -(으)시- qo'shiladi: 가세요 (boring), 하세요 (qiling), 읽으세요 (o'qing). Ba'zi so'zlarning alohida hurmat shakli bor:" },
          {
            table: {
              head: ["Oddiy", "Hurmat shakli", "Ma'nosi"],
              ko: 1,
              rows: [
                ["먹다", "드시다", "yemoq"],
                ["자다", "주무시다", "uxlamoq"],
                ["있다", "계시다", "bo'lmoq (biror joyda)"],
                ["말하다", "말씀하시다", "gapirmoq"],
                ["이름", "성함", "ism"],
                ["나이", "연세", "yosh"],
                ["집", "댁", "uy"],
              ],
            },
          },
          { p: "Masalan: 할머니께서 주무세요 — «Buvim uxlayaptilar». O'zingiz haqingizda hech qachon hurmat shaklini ishlatmang: 제가 주무세요 emas, 제가 자요." },
        ],
      },
      {
        heading: "Qachon 반말 ga o'tish mumkin",
        blocks: [
          {
            list: [
              "Koreyada yosh juda muhim, shuning uchun tanishganda yoshni so'rash odatiy hol: 몇 살이에요? (necha yoshdasiz?).",
              "Norasmiyga odatda yoshi katta odam taklif qilgandan keyin o'tiladi: 말 놓을까요? — «Senlashsak bo'ladimi?».",
              "Hech kim taklif qilmagan bo'lsa, muloyim darajada qoling: bu xato bo'lmaydi.",
            ],
          },
          { links: [{ to: "/grammar", label: "Grammatika" }, { to: "/guides/greetings", label: "Salomlashish" }, { to: "/guides/kdrama-words", label: "K-drama so'zlari" }] },
        ],
      },
    ],
  },
  {
    slug: "learn-korean",
    emoji: "🗺️",
    title: "Koreys tilini noldan o'rganish: bosqichma-bosqich reja",
    description: "Koreys tilini noldan o'rganish rejasi o'zbek tilida: Hangul, birinchi so'zlar, grammatika, tinglash va gapirish, TOPIK. Muddatlar va ko'p xatolar.",
    intro: "Koreys tili o'zbek tilida so'zlashuvchilar uchun kutilganidan osonroq: gap tartibi bir xil, qo'shimchalar ham so'z oxiriga qo'shiladi. Quyida koreys tilini noldan o'rganish uchun bosqichma-bosqich reja. Muddatlar taxminiy: hammasi kuniga qancha vaqt ajratishingizga bog'liq.",
    sections: [
      {
        heading: "Koreys tilining o'zbeklar uchun oson va qiyin tomonlari",
        blocks: [
          {
            list: [
              "Gap tartibi bir xil: ega — to'ldiruvchi — kesim. 저는 사과를 먹어요 so'zma-so'z «men olma-ni yeyman».",
              "Qo'shimchalar so'z oxiriga qo'shiladi, o'zbek tilidagi kabi: -를 ≈ -ni, -에 ≈ -ga, -에서 ≈ -da (harakat joyi), -도 ≈ ham.",
              "Hangul alifbosi mantiqiy tuzilgan, uni bir necha kunda o'qishni o'rganish mumkin.",
              "Qiyin tomonlari: ㄱ / ㅋ / ㄲ kabi o'xshash tovushlar farqi, hurmat darajalari va xitoy tilidan kirgan ko'p so'zlar.",
            ],
          },
        ],
      },
      {
        heading: "1-bosqich: Hangul alifbosi (1–7 kun)",
        blocks: [
          { p: "Romanizatsiya (lotincha yozuv) bilan o'rganmang: u talaffuzni noto'g'ri o'rgatadi. Avval 24 ta harfni har birini eshitib o'rganing, keyin bo'g'in va batchim qoidalarini." },
          { links: [{ to: "/guides/hangul", label: "Hangul alifbosi qo'llanmasi" }] },
        ],
      },
      {
        heading: "2-bosqich: Birinchi so'zlar va iboralar (1–2 oy)",
        blocks: [
          { p: "Salomlashish, raqamlar, oila, ovqat, vaqt kabi kundalik mavzulardan boshlang. Har kuni 10–20 ta yangi so'z oling va eskilarini takrorlang: unutish oldidan takrorlash (spaced repetition) so'zni uzoq xotirada saqlaydi." },
          { p: "K-TALIM'da so'zlar mavzular bo'yicha: kartochkalar, tinglash, test, yozish va diktant mashqlari, takrorlash vaqti kelgan so'zlar alohida eslatiladi." },
          { links: [{ to: "/courses", label: "Darslar" }, { to: "/guides/greetings", label: "Salomlashish" }, { to: "/guides/basic-phrases", label: "Kerakli iboralar" }, { to: "/guides/korean-numbers", label: "Raqamlar" }] },
        ],
      },
      {
        heading: "3-bosqich: Asosiy grammatika (2–6 oy)",
        blocks: [
          {
            list: [
              "Ega va mavzu qo'shimchalari: 은/는, 이/가.",
              "Tushum kelishigi: 을/를. Joy va yo'nalish: 에, 에서.",
              "«...dir»: 이에요 / 예요 va inkor 아니에요.",
              "Hozirgi zamon -아요/어요, o'tgan zamon -았어요/었어요, kelasi zamon -(으)ㄹ 거예요.",
              "Inkor: 안 va -지 않다. Istak: -고 싶어요. Imkoniyat: -(으)ㄹ 수 있어요.",
            ],
          },
          { links: [{ to: "/grammar", label: "Grammatika darslari" }, { to: "/guides/politeness", label: "Hurmat darajalari" }] },
        ],
      },
      {
        heading: "4-bosqich: Tinglash, o'qish va gapirish",
        blocks: [
          { p: "So'z va grammatikani matn ichida ko'rish kerak. Oddiy hikoyalarni o'qing, audio tinglang va ovoz chiqarib takrorlang. Serial ko'rsangiz, o'zbekcha emas, koreyscha subtitr bilan ko'ring." },
          { links: [{ to: "/stories", label: "Hikoyalar" }, { to: "/speaking", label: "Gaplashish mashqi" }, { to: "/guides/kdrama-words", label: "K-drama so'zlari" }] },
        ],
      },
      {
        heading: "5-bosqich: TOPIK imtihoni",
        blocks: [
          { p: "Koreyada o'qish yoki ishlash uchun TOPIK sertifikati kerak bo'ladi. TOPIK I (1–2 daraja) boshlang'ich bilimni tekshiradi. Imtihondan oldin haqiqiy varaqlarni vaqt bilan yechib ko'ring." },
          { links: [{ to: "/topik", label: "TOPIK mock imtihon" }, { to: "/guides/topik", label: "TOPIK haqida qo'llanma" }, { to: "/korea", label: "Koreyada o'qish" }] },
        ],
      },
      {
        heading: "Ko'p uchraydigan xatolar",
        blocks: [
          {
            list: [
              "Romanizatsiyaga tayanish va Hangulni kechiktirish.",
              "So'zlarni yodlab, takrorlamaslik: bir haftadan keyin ko'pi unutiladi.",
              "Faqat so'z yodlab, grammatikani o'rganmaslik yoki aksincha.",
              "Gapirishdan qo'rqish: xato qilib gapirish, umuman gapirmaslikdan yaxshi.",
              "Uzoq tanaffus qilish: haftada bir marta 3 soatdan ko'ra har kuni 20–30 daqiqa samaraliroq.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "family",
    emoji: "👨‍👩‍👧",
    title: "Koreys tilida oila a'zolari: ota, ona, aka, opa va boshqalar",
    description: "Koreys tilida oila a'zolari o'zbek tilida: ota-ona, aka-uka, opa-singil, bobo-buvi. Aka va opa so'zlari kim gapirayotganiga qarab o'zgaradi. Talaffuzi bilan.",
    intro: "Koreys tilida oila so'zlari o'zbek tiliga juda o'xshaydi: aka, uka, opa va singil alohida so'zlar bilan aytiladi. Bitta farq bor: «aka» va «opa» so'zlari gapirayotgan odam qiz yoki o'g'il bolaligiga qarab o'zgaradi. Koreyscha so'z ustiga bossangiz, talaffuzini eshitasiz.",
    sections: [
      {
        heading: "Ota-ona, bobo-buvi",
        blocks: [
          {
            table: {
              head: ["Koreyscha", "O'qilishi", "Ma'nosi"],
              ko: 0,
              rows: [
                ["아버지", "abeoji", "ota"],
                ["아빠", "appa", "dada (yaqin, erkalab)"],
                ["어머니", "eomeoni", "ona"],
                ["엄마", "eomma", "oyi (yaqin, erkalab)"],
                ["부모님", "bumonim", "ota-ona (hurmat bilan)"],
                ["할아버지", "harabeoji", "bobo"],
                ["할머니", "halmeoni", "buvi"],
                ["가족", "gajok", "oila"],
              ],
            },
          },
        ],
      },
      {
        heading: "Aka-uka, opa-singil: kim gapiryapti, shunga qarab",
        blocks: [
          {
            table: {
              head: ["Koreyscha", "O'qilishi", "Ma'nosi", "Kim aytadi"],
              ko: 0,
              rows: [
                ["오빠", "oppa", "aka", "qiz bola"],
                ["형", "hyeong", "aka", "o'g'il bola"],
                ["언니", "eonni", "opa", "qiz bola"],
                ["누나", "nuna", "opa", "o'g'il bola"],
                ["남동생", "namdongsaeng", "uka", "hamma"],
                ["여동생", "yeodongsaeng", "singil", "hamma"],
                ["동생", "dongsaeng", "uka yoki singil", "hamma"],
              ],
            },
          },
          { p: "Masalan, Aziz akasini 형 (hyeong) deb chaqiradi, Madina esa o'z akasini 오빠 (oppa) deydi. Bu so'zlar faqat qarindoshga emas, yoshi kattaroq do'stga ham aytiladi." },
        ],
      },
      {
        heading: "Er-xotin, farzandlar va boshqa qarindoshlar",
        blocks: [
          {
            table: {
              head: ["Koreyscha", "O'qilishi", "Ma'nosi"],
              ko: 0,
              rows: [
                ["남편", "nampyeon", "er"],
                ["아내", "anae", "xotin, rafiqa"],
                ["아들", "adeul", "o'g'il"],
                ["딸", "ttal", "qiz (farzand)"],
                ["아이", "ai", "bola"],
                ["삼촌", "samchon", "amaki (otaning aka-ukasi)"],
                ["이모", "imo", "xola (onaning opa-singlisi)"],
                ["고모", "gomo", "amma (otaning opa-singlisi)"],
                ["사촌", "sachon", "amakivachcha, xolavachcha"],
              ],
            },
          },
          { p: "Koreyslar kafedagi ayol xodimni ham ko'pincha 이모 (imo, «xola») deb chaqiradi: bu iliq va hurmatli murojaat." },
        ],
      },
      {
        heading: "Oila haqida gaplar",
        blocks: [
          {
            table: {
              head: ["Koreyscha", "O'qilishi", "Ma'nosi"],
              ko: 0,
              rows: [
                ["가족이 몇 명이에요?", "gajogi myeot myeongieyo?", "Oilangiz necha kishi?"],
                ["우리 가족은 다섯 명이에요", "uri gajogeun daseot myeongieyo", "Oilamiz besh kishi"],
                ["형제가 있어요?", "hyeongjega isseoyo?", "Aka-ukangiz bormi?"],
                ["저는 막내예요", "jeoneun mangnaeyeyo", "Men kenjaman"],
              ],
            },
          },
          { links: [{ to: "/guides/korean-numbers", label: "Koreyscha raqamlar" }, { to: "/guides/politeness", label: "Hurmat darajalari" }, { to: "/koreyscha-ism", label: "Ismingiz koreyscha" }] },
        ],
      },
    ],
  },
  {
    slug: "korean-food",
    emoji: "🍜",
    title: "Koreys taomlari va ovqat so'zlari: kimchi, bibimbap, ramyon",
    description: "Mashhur koreys taomlari o'zbek tilida: kimchi, bibimbap, ramyon, tteokbokki. Ta'm so'zlari va kafeda buyurtma berish iboralari. Talaffuzi bilan.",
    intro: "Koreys taomlari K-drama va K-pop bilan birga butun dunyoga tarqaldi. Bu qo'llanmada eng mashhur taomlar nomi, ta'm so'zlari va kafeda kerak bo'ladigan iboralar bor. Koreyscha so'z ustiga bossangiz, talaffuzini eshitasiz.",
    sections: [
      {
        heading: "Mashhur koreys taomlari",
        blocks: [
          {
            table: {
              head: ["Koreyscha", "O'qilishi", "Bu nima"],
              ko: 0,
              rows: [
                ["김치", "gimchi", "achchiq tuzlangan karam, deyarli har ovqatda"],
                ["비빔밥", "bibimbap", "guruch ustida sabzavot, tuxum va qalampir pastasi, aralashtirib yeyiladi"],
                ["라면", "ramyeon", "tez tayyorlanadigan achchiq lag'mon"],
                ["떡볶이", "tteokbokki", "achchiq sousdagi guruch xamiri bo'laklari"],
                ["김밥", "gimbap", "dengiz o'tiga o'ralgan guruch va ichlik"],
                ["불고기", "bulgogi", "shirin sousda qovurilgan go'sht"],
                ["삼겹살", "samgyeopsal", "stol ustida pishiriladigan cho'chqa go'shti"],
                ["냉면", "naengmyeon", "sovuq lag'mon"],
                ["치킨", "chikin", "qovurilgan tovuq"],
                ["밥", "bap", "guruch, ovqat"],
              ],
            },
          },
          { p: "Diqqat: Koreyada cho'chqa go'shti juda ko'p ishlatiladi. Halol ovqat qidirsangiz, «돼지고기 있어요?» (dwaejigogi isseoyo? — cho'chqa go'shti bormi?) deb so'rang. 돼지고기 — cho'chqa go'shti, 소고기 — mol go'shti, 닭고기 — tovuq go'shti." },
        ],
      },
      {
        heading: "Ta'm so'zlari",
        blocks: [
          {
            table: {
              head: ["Koreyscha", "O'qilishi", "Ma'nosi"],
              ko: 0,
              rows: [
                ["맛있어요", "masisseoyo", "mazali"],
                ["맛없어요", "madeopseoyo", "mazasiz"],
                ["매워요", "maewoyo", "achchiq"],
                ["달아요", "darayo", "shirin"],
                ["짜요", "jjayo", "sho'r"],
                ["셔요", "syeoyo", "nordon"],
                ["배불러요", "baebulleoyo", "to'ydim"],
                ["배고파요", "baegopayo", "qornim och"],
              ],
            },
          },
        ],
      },
      {
        heading: "Kafeda",
        blocks: [
          {
            table: {
              head: ["Koreyscha", "O'qilishi", "Ma'nosi"],
              ko: 0,
              rows: [
                ["메뉴 주세요", "menyu juseyo", "Menyu bering"],
                ["이거 하나 주세요", "igeo hana juseyo", "Shundan bitta bering"],
                ["안 맵게 해 주세요", "an maepge hae juseyo", "Achchiq qilmang"],
                ["물 좀 주세요", "mul jom juseyo", "Suv bering"],
                ["포장해 주세요", "pojanghae juseyo", "Olib ketaman (o'rab bering)"],
                ["잘 먹겠습니다", "jal meokgetseumnida", "Yoqimli ishtaha (ovqat oldidan)"],
                ["잘 먹었습니다", "jal meogeotseumnida", "Rahmat, mazali edi (ovqatdan keyin)"],
              ],
            },
          },
          { links: [{ to: "/guides/basic-phrases", label: "Kerakli iboralar" }, { to: "/korea", label: "Koreyada o'qish" }] },
        ],
      },
    ],
  },
  {
    slug: "days-months-time",
    emoji: "📅",
    title: "Koreys tilida hafta kunlari, oylar, soat va sana",
    description: "Koreys tilida hafta kunlari, oylar, soat va sana o'zbek tilida: 월요일, 일월, 세 시 삼십 분. Qaysi raqam tizimi qachon ishlatiladi. Talaffuzi bilan.",
    intro: "Kunlar, oylar va vaqtni aytish uchun koreyscha raqamlarni bilish kerak. Oylar va daqiqalar xitoycha raqamlar bilan, soat esa koreyscha raqamlar bilan aytiladi. Koreyscha so'z ustiga bossangiz, talaffuzini eshitasiz.",
    sections: [
      {
        heading: "Hafta kunlari",
        blocks: [
          {
            table: {
              head: ["Koreyscha", "O'qilishi", "Ma'nosi"],
              ko: 0,
              rows: [
                ["월요일", "woryoil", "dushanba"],
                ["화요일", "hwayoil", "seshanba"],
                ["수요일", "suyoil", "chorshanba"],
                ["목요일", "mogyoil", "payshanba"],
                ["금요일", "geumyoil", "juma"],
                ["토요일", "toyoil", "shanba"],
                ["일요일", "iryoil", "yakshanba"],
              ],
            },
          },
          { p: "Kun nomlari tabiat bilan bog'liq: 월 — oy, 화 — olov, 수 — suv, 목 — daraxt, 금 — oltin, 토 — tuproq, 일 — quyosh. 요일 «hafta kuni» degani." },
        ],
      },
      {
        heading: "Oylar",
        blocks: [
          {
            table: {
              head: ["Koreyscha", "O'qilishi", "Ma'nosi"],
              ko: 0,
              rows: [
                ["일월", "irwol", "yanvar"],
                ["이월", "iwol", "fevral"],
                ["삼월", "samwol", "mart"],
                ["사월", "sawol", "aprel"],
                ["오월", "owol", "may"],
                ["유월", "yuwol", "iyun (육월 emas)"],
                ["칠월", "chirwol", "iyul"],
                ["팔월", "parwol", "avgust"],
                ["구월", "guwol", "sentyabr"],
                ["시월", "siwol", "oktyabr (십월 emas)"],
                ["십일월", "sibirwol", "noyabr"],
                ["십이월", "sibiwol", "dekabr"],
              ],
            },
          },
          { p: "Oylar oddiy: raqam + 월. Faqat ikkita istisno bor: iyun 유월, oktyabr 시월 deb yoziladi." },
        ],
      },
      {
        heading: "Soat va daqiqa",
        blocks: [
          {
            table: {
              head: ["Koreyscha", "O'qilishi", "Ma'nosi"],
              ko: 0,
              rows: [
                ["한 시", "han si", "soat bir"],
                ["세 시 삼십 분", "se si samsip bun", "uch o'ttiz"],
                ["세 시 반", "se si ban", "uch yarim"],
                ["열두 시", "yeoldu si", "soat o'n ikki"],
                ["오전", "ojeon", "tushdan oldin"],
                ["오후", "ohu", "tushdan keyin"],
                ["지금 몇 시예요?", "jigeum myeot siyeyo?", "Hozir soat necha?"],
              ],
            },
          },
          { p: "Soat koreyscha raqam bilan (한, 두, 세 시), daqiqa esa xitoycha raqam bilan (십, 삼십 분) aytiladi. Bu boshlovchilarning eng ko'p xatosi." },
        ],
      },
      {
        heading: "Sana va vaqt so'zlari",
        blocks: [
          {
            table: {
              head: ["Koreyscha", "O'qilishi", "Ma'nosi"],
              ko: 0,
              rows: [
                ["오늘", "oneul", "bugun"],
                ["어제", "eoje", "kecha"],
                ["내일", "naeil", "ertaga"],
                ["이번 주", "ibeon ju", "shu hafta"],
                ["주말", "jumal", "dam olish kunlari"],
                ["오월 칠일", "owol chiril", "7-may"],
                ["생일이 언제예요?", "saengiri eonjeyeyo?", "Tug'ilgan kuningiz qachon?"],
              ],
            },
          },
          { p: "Koreyada sana o'zbekchadan teskari tartibda yoziladi: yil, oy, kun. Masalan, 2026년 5월 7일 — 2026-yil 7-may." },
          { links: [{ to: "/guides/korean-numbers", label: "Koreyscha raqamlar" }, { to: "/topik", label: "TOPIK mock imtihon" }] },
        ],
      },
    ],
  },
  {
    slug: "eps-topik",
    emoji: "🏭",
    title: "EPS-TOPIK nima: Koreyaga ishga borish uchun koreys tili imtihoni",
    description: "EPS-TOPIK o'zbek tilida: kim topshira oladi, imtihon tuzilishi (40 savol, 50 daqiqa), ro'yxatdan o'tish, 2026 natijalari, malaka testi va qanday tayyorlanish kerak.",
    intro: "EPS-TOPIK — Koreyaga E-9 vizasi bilan ishlashga bormoqchi bo'lganlar uchun koreys tili imtihoni. Uni Koreya Inson resurslarini rivojlantirish xizmati (HRD Korea) o'tkazadi. Bu oddiy TOPIK emas: savollar zavod, xizmat ko'rsatish va kundalik ish hayotidagi koreys tiliga qaratilgan.",
    sections: [
      {
        heading: "Imtihon tuzilishi",
        blocks: [
          {
            table: {
              head: ["Bo'lim", "Savollar", "Vaqt", "Ball"],
              rows: [
                ["O'qish", "20 ta, 4 variantli test", "25 daqiqa", "50"],
                ["Tinglash", "20 ta, 4 variantli test", "25 daqiqa", "50"],
                ["Jami", "40 ta", "50 daqiqa", "100"],
              ],
            },
          },
          { p: "Imtihon kompyuterda (CBT) o'tkaziladi, ikki bo'lim tanaffussiz ketma-ket topshiriladi. Savollar soni va vaqt o'zgarishi mumkin, shuning uchun har yilgi rasmiy e'lonni tekshiring." },
        ],
      },
      {
        heading: "Kim topshira oladi (2026-yil e'loni bo'yicha)",
        blocks: [
          {
            list: [
              "O'zbekiston fuqarosi, amaldagi xorijiy pasport bilan.",
              "Yosh chegarasi: 2026-yilgi e'londa 1986-yil 10-martdan 2008-yil 9-martgacha tug'ilganlar.",
              "O'zbekistonda sudlanmagan va jinoiy javobgarlikka tortilmagan bo'lish.",
              "Ro'yxatdan o'tish uchun pasport sahifasining rangli skani, oq fonli rangli rasm va ishlaydigan telefon raqami kerak.",
              "2026-yilda imtihon to'lovi 28 AQSh dollari ekvivalentida, so'mda to'langan.",
            ],
          },
        ],
      },
      {
        heading: "2026-yil qanday o'tdi",
        blocks: [
          {
            table: {
              head: ["Bosqich", "Sana yoki son"],
              rows: [
                ["Onlayn ro'yxatdan o'tish", "9–12-mart 2026"],
                ["Ro'yxatdan o'tganlar", "8 158 kishi"],
                ["Imtihon", "6–23-aprel 2026"],
                ["Imtihonda qatnashganlar", "6 468 kishi"],
                ["Natijalar", "26-may 2026"],
                ["O'tganlar", "1 878 kishi: ishlab chiqarish 1 653, xizmat ko'rsatish 225"],
                ["Malaka testi", "28–31-iyul 2026, Toshkent"],
              ],
            },
          },
          { p: "Ya'ni imtihonda qatnashganlarning taxminan har uchtasidan bittasi o'tgan. Har bir soha uchun eng past ball belgilanadi, undan yuqori ball olganlar esa ball bo'yicha saralanadi: ball qancha yuqori bo'lsa, imkoniyat shuncha katta." },
        ],
      },
      {
        heading: "Imtihondan keyin nima bo'ladi",
        blocks: [
          {
            list: [
              "Til imtihonidan o'tganlar malaka testiga chaqiriladi: jismoniy tayyorgarlik, suhbat va kasbiy ko'nikmalar. Test koreys tilida o'tadi.",
              "Ikkala testdan o'tganlar Koreyadagi ish izlovchilar bazasiga kiritiladi va 2 yil davomida ish beruvchilar tanloviga qatnashadi.",
              "Imtihondan o'tish ishga joylashishni kafolatlamaydi: ish beruvchi o'zi tanlaydi.",
            ],
          },
        ],
      },
      {
        heading: "Qanday tayyorlanish kerak",
        blocks: [
          {
            list: [
              "Hangulni mukammal o'qishni o'rganing: o'qish bo'limida vaqt kam, har bir savolga 1 daqiqadan ko'proq qolmaydi.",
              "Kundalik va ishxona so'zlarini yodlang: asboblar, xavfsizlik belgilari, ish vaqti, maosh, kasallik va kundalik buyumlar.",
              "Tinglashni har kuni mashq qiling: rasm bilan savollarda gapni eshitib, to'g'ri rasmni tanlash kerak bo'ladi.",
              "Asosiy grammatikani biling: -아요/어요, -고 싶다, -(으)세요, -지 마세요 kabi buyruq va iltimoslar ishda ko'p ishlatiladi.",
              "Imtihondan oldin vaqt bilan mashq qiling: 40 savolni 50 daqiqada yechishga o'rganing.",
            ],
          },
          { p: "K-TALIM'da EPS-TOPIK uchun alohida test hozircha yo'q, lekin asosiy so'zlar, grammatika va TOPIK I tinglash va o'qish mashqlari xuddi shu bilimni beradi." },
          { links: [{ to: "/guides/hangul", label: "Koreys alifbosi" }, { to: "/study", label: "So'z yodlash" }, { to: "/grammar", label: "Grammatika" }, { to: "/topik", label: "TOPIK I mashqlari" }] },
        ],
      },
      {
        heading: "Rasmiy manbalar",
        blocks: [
          { p: "Ro'yxatdan o'tish sanasi, yosh chegarasi va to'lov har yili yangidan e'lon qilinadi. Ularni faqat rasmiy manbalardan oling: O'zbekiston Migratsiya agentligining gov.uz sahifasi va EPS rasmiy sayti eps.go.kr. Pul evaziga «kafolatli» joy va'da qiladiganlarga ishonmang." },
        ],
      },
    ],
  },
  {
    slug: "milliy-sertifikat",
    emoji: "🎓",
    title: "Koreys tilidan milliy sertifikat: 2027-yil sanalari, format va darajalar",
    description: "Koreys tilidan milliy sertifikat imtihoni 2027: yanvar va aprel sessiyalari, ro'yxatdan o'tish muddatlari, Multi-level format (B1, B2, C1) va tayyorgarlik.",
    intro: "Koreys tilidan milliy sertifikat imtihonini Bilim va malakalarni baholash agentligi o'tkazadi. 2026-yil 1-sentabrdan koreys tili Multi-level formatga o'tdi: endi bitta imtihon topshirasiz, olgan ballingizga qarab B1, B2 yoki C1 darajasi avtomatik belgilanadi.",
    sections: [
      {
        heading: "2027-yilning birinchi yarmidagi sanalar",
        blocks: [
          {
            table: {
              head: ["Sessiya", "Ro'yxatdan o'tish", "To'lov muddati", "Imtihon"],
              rows: [
                ["Yanvar", "16–28-dekabr 2026", "29-dekabrgacha", "9–22-yanvar 2027"],
                ["Aprel", "22-dekabr 2026 – 24-mart 2027", "25-martgacha", "10–30-aprel 2027"],
              ],
            },
          },
          { p: "Koreys tili fevral sessiyasida yo'q. Imtihon qog'ozda o'tkaziladi. Aniq imtihon kuni imtihon boshlanishidan kamida 3 kun oldin ro'yxatdan o'tgan portalda e'lon qilinadi, sanalar o'zgarishi mumkin." },
        ],
      },
      {
        heading: "Multi-level format",
        blocks: [
          { p: "Agentlik sahifasidagi Multi-level chet tili imtihonining yozma qismi 2 soat 45 daqiqa davom etadi:" },
          {
            table: {
              head: ["Bo'lim", "Qismlar", "Savol yoki topshiriq", "Vaqt"],
              rows: [
                ["Tinglash", "6 ta", "35 ta savol", "45 daqiqa"],
                ["O'qish", "5 ta", "35 ta savol", "60 daqiqa"],
                ["Yozish", "2 ta", "3 ta topshiriq", "60 daqiqa"],
              ],
            },
          },
          { p: "Bu barcha Multi-level tillar uchun umumiy tuzilish. Koreys tili uchun aniq tuzilishni va og'zaki qismni rasmiy e'londan tekshiring." },
        ],
      },
      {
        heading: "Milliy sertifikat va TOPIK farqi",
        blocks: [
          {
            list: [
              "Milliy sertifikat O'zbekiston ichida kerak bo'ladi: oliy ta'limga kirish imtiyozlari, o'qituvchilar malakasi va boshqa ichki talablar uchun.",
              "TOPIK Koreyaning rasmiy imtihoni: Koreya universitetlari, GKS stipendiyasi va Koreyada ishlash uchun aynan TOPIK so'raladi.",
              "Ikkalasining asosi bir xil: so'z boyligi, grammatika, tinglash va o'qish. Biriga tayyorlansangiz, ikkinchisiga ham foydasi tegadi.",
            ],
          },
          { links: [{ to: "/guides/topik", label: "TOPIK nima va qanday topshiriladi" }] },
        ],
      },
      {
        heading: "Qanday tayyorlanish kerak",
        blocks: [
          {
            list: [
              "Darajangizni aniqlang: B1 uchun kundalik mavzular, B2 va C1 uchun jamiyat, ta'lim va ish mavzulari kerak.",
              "Tinglash va o'qishda vaqt bilan mashq qiling: 35 ta savolga 45–60 daqiqa.",
              "Yozishni har hafta mashq qiling: rasmiy xat va insho yozishni o'rganing.",
              "Grammatikani o'zbek tilidagi izohlar bilan takrorlang.",
            ],
          },
          { p: "K-TALIM'da milliy sertifikat uchun alohida test yo'q, lekin grammatika, so'z yodlash, TOPIK tinglash va o'qish mashqlari xuddi shu ko'nikmalarni rivojlantiradi." },
          { links: [{ to: "/grammar", label: "Grammatika" }, { to: "/study", label: "So'z yodlash" }, { to: "/topik", label: "TOPIK mashqlari" }] },
        ],
      },
      {
        heading: "Rasmiy manbalar",
        blocks: [
          { p: "Sanalar, narx va qoidalar bo'yicha yakuniy ma'lumot Bilim va malakalarni baholash agentligining rasmiy sahifalarida (gov.uz/uzbmb). Ro'yxatdan o'tish davlat xizmatlari portali orqali." },
        ],
      },
    ],
  },
  {
    slug: "congratulations",
    emoji: "🎉",
    title: "Koreyscha tabriklar: Yangi yil, tug'ilgan kun va bayramlar",
    description: "Koreys tilida tabriklash: Yangi yilingiz bilan, tug'ilgan kuningiz bilan, imtihon, to'y va bayram tabriklari. Do'stga va kattalarga qanday aytiladi, talaffuzi bilan.",
    intro: "Koreys tilida bitta tabrik do'stga, kattalarga va rasmiy vaziyatda turlicha aytiladi. Bu qo'llanmada eng ko'p ishlatiladigan tabriklar va ularni kimga qanday aytish kerakligi bor. Koreyscha so'z ustiga bossangiz, talaffuzini eshitasiz.",
    sections: [
      {
        heading: "Yangi yil tabriklari",
        blocks: [
          {
            table: {
              head: ["Koreyscha", "O'qilishi", "Ma'nosi"],
              ko: 0,
              rows: [
                ["새해 복 많이 받으세요", "saehae bok mani badeuseyo", "Yangi yilingiz bilan (hurmat bilan)"],
                ["새해 복 많이 받아", "saehae bok mani bada", "Yangi yiling bilan (do'stga)"],
                ["즐거운 연말 보내세요", "jeulgeoun yeonmal bonaeseyo", "Yil oxirini yaxshi o'tkazing"],
                ["메리 크리스마스", "meri keuriseumaseu", "Rojdestvo bilan"],
                ["올해도 잘 부탁드립니다", "olhaedo jal butakdeurimnida", "Bu yil ham birga yaxshi ishlaylik (ishda)"],
              ],
            },
          },
          { p: "새해 복 많이 받으세요 so'zma-so'z «yangi yilda ko'p baxt oling» degani. Koreyada ikki yangi yil bor: 1-yanvar va oy taqvimi bo'yicha 설날 (seollal), u yanvar oxiri yoki fevralga to'g'ri keladi. 설날 eng katta oilaviy bayram: oila yig'iladi, bolalar kattalarga ta'zim qiladi (세배, sebae) va pul sovg'a oladi (세뱃돈, sebaetdon)." },
        ],
      },
      {
        heading: "Tug'ilgan kun tabriklari",
        blocks: [
          {
            table: {
              head: ["Koreyscha", "O'qilishi", "Ma'nosi"],
              ko: 0,
              rows: [
                ["생일 축하해", "saengil chukahae", "Tug'ilgan kuning bilan (do'stga)"],
                ["생일 축하해요", "saengil chukahaeyo", "Tug'ilgan kuningiz bilan"],
                ["생일 축하드립니다", "saengil chukadeurimnida", "Tug'ilgan kuningiz bilan (kattalarga, rasmiy)"],
                ["생일 축하합니다", "saengil chukahamnida", "Tug'ilgan kun qo'shig'i shunday boshlanadi"],
                ["미역국 먹었어요?", "miyeokguk meogeosseoyo?", "Dengiz o'ti sho'rvasini ichdingizmi?"],
              ],
            },
          },
          { p: "Koreyada tug'ilgan kuni 미역국 (miyeokguk), dengiz o'ti sho'rvasi ichiladi. Shuning uchun «미역국 먹었어요?» savoli ham tabrik o'rnida ishlatiladi." },
        ],
      },
      {
        heading: "Boshqa tabriklar",
        blocks: [
          {
            table: {
              head: ["Koreyscha", "O'qilishi", "Ma'nosi"],
              ko: 0,
              rows: [
                ["축하해요", "chukahaeyo", "Tabriklayman"],
                ["합격 축하해요", "hapgyeok chukahaeyo", "Imtihondan o'tganingiz bilan"],
                ["졸업 축하해요", "joreop chukahaeyo", "O'qishni tugatganingiz bilan"],
                ["결혼 축하해요", "gyeolhon chukahaeyo", "To'yingiz muborak"],
                ["추석 잘 보내세요", "chuseok jal bonaeseyo", "Chuseok bayramini yaxshi o'tkazing"],
                ["행복한 하루 보내세요", "haengbokan haru bonaeseyo", "Kuningiz baxtli o'tsin"],
                ["화이팅", "hwaiting", "Omad! Olg'a!"],
              ],
            },
          },
          { p: "추석 (Chuseok) — kuzgi hosil bayrami, 설날 bilan birga Koreyaning eng katta bayramlaridan biri." },
        ],
      },
      {
        heading: "Kimga qanday aytiladi",
        blocks: [
          {
            list: [
              "Do'stga va o'zingizdan kichikka: oxiri -해 (축하해).",
              "Tanish bo'lmagan odamga, o'qituvchiga, hamkasbga: oxiri -해요 (축하해요).",
              "Kattalarga, rahbarga va rasmiy xatda: -드립니다 yoki -합니다 (축하드립니다).",
            ],
          },
          { links: [{ to: "/guides/politeness", label: "Hurmat darajalari" }, { to: "/guides/basic-phrases", label: "Kerakli iboralar" }, { to: "/guides/love-phrases", label: "Sevgi so'zlari" }, { to: "/guides/days-months-time", label: "Kunlar va oylar" }] },
        ],
      },
    ],
  },
  {
    slug: "love-phrases",
    emoji: "💕",
    title: "Koreyscha sevgi so'zlari: «Seni sevaman» va boshqa iboralar",
    description: "Koreys tilida «seni sevaman», «sog'indim», «azizim» qanday aytiladi. K-dramalardagi sevgi so'zlari, murojaatlar va ularni kimga aytish mumkinligi, talaffuzi bilan.",
    intro: "K-dramalarda eng ko'p eshitiladigan so'z — 사랑해 (saranghae), «seni sevaman». Bu qo'llanmada sevgi va iliq munosabat haqidagi iboralar, sevgililar bir-biriga qanday murojaat qilishi va bu so'zlarni kimga aytish mumkinligi bor. Koreyscha so'z ustiga bossangiz, talaffuzini eshitasiz.",
    sections: [
      {
        heading: "«Seni sevaman» uch xil",
        blocks: [
          {
            table: {
              head: ["Koreyscha", "O'qilishi", "Qachon"],
              ko: 0,
              rows: [
                ["사랑해", "saranghae", "Sevgan odamga, yaqin do'stga, oilaga"],
                ["사랑해요", "saranghaeyo", "Yumshoqroq va hurmat bilan, masalan ota-onaga"],
                ["사랑합니다", "saranghamnida", "Rasmiy: sahnadan, muxlislarga, xatda"],
              ],
            },
          },
        ],
      },
      {
        heading: "Iliq so'zlar",
        blocks: [
          {
            table: {
              head: ["Koreyscha", "O'qilishi", "Ma'nosi"],
              ko: 0,
              rows: [
                ["좋아해", "joahae", "Sen menga yoqasan"],
                ["보고 싶어", "bogo sipeo", "Seni sog'indim"],
                ["같이 있고 싶어", "gachi itgo sipeo", "Sen bilan birga bo'lgim keladi"],
                ["너밖에 없어", "neobakke eopseo", "Mening faqat sen borsan"],
                ["예뻐", "yeppeo", "Chiroylisan"],
                ["멋있어", "meosisseo", "Zo'rsan, kelishgansan"],
                ["잘 자", "jal ja", "Yaxshi uxla"],
              ],
            },
          },
          { p: "Bu iboralarning hammasi 반말 (banmal), ya'ni yaqin odamlar orasidagi shaklda. Notanish odamga yoki kattalarga oxiriga 요 qo'shib aytiladi: 보고 싶어요, 좋아해요." },
        ],
      },
      {
        heading: "Sevgililar bir-biriga qanday murojaat qiladi",
        blocks: [
          {
            table: {
              head: ["Koreyscha", "O'qilishi", "Ma'nosi"],
              ko: 0,
              rows: [
                ["자기야", "jagiya", "Azizim, jonim"],
                ["여보", "yeobo", "Er-xotin bir-biriga aytadi"],
                ["내 사랑", "nae sarang", "Mening sevgim"],
                ["오빠", "oppa", "Qiz o'zidan katta yigitga aytadi"],
              ],
            },
          },
          { links: [{ to: "/guides/kdrama-words", label: "K-drama so'zlari: oppa, unnie va boshqalar" }] },
        ],
      },
      {
        heading: "Sevgi haqidagi so'zlar",
        blocks: [
          {
            table: {
              head: ["Koreyscha", "O'qilishi", "Ma'nosi"],
              ko: 0,
              rows: [
                ["첫사랑", "cheotsarang", "Birinchi muhabbat"],
                ["고백", "gobaek", "Sevgi izhori"],
                ["썸", "sseom", "Bir-biriga yoqadi, lekin hali juft emas"],
                ["남자친구", "namjachingu", "Yigiti (sevgilisi)"],
                ["여자친구", "yeojachingu", "Qiz do'sti (sevgilisi)"],
                ["데이트", "deiteu", "Uchrashuv"],
                ["커플", "keopeul", "Juftlik"],
              ],
            },
          },
          { links: [{ to: "/guides/politeness", label: "Hurmat darajalari" }, { to: "/guides/congratulations", label: "Tabriklar" }, { to: "/courses", label: "So'zlarni mavzular bo'yicha o'rganish" }] },
        ],
      },
    ],
  },
];

export const getGuide = (slug) => GUIDES.find((guide) => guide.slug === slug) || null;
