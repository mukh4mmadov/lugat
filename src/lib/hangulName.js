// Writes a name (Uzbek Latin or Cyrillic, Russian, simple English) in Hangul by sound.
// It follows the usual Korean way of spelling foreign names, so the result is close
// to how a Korean would write it, not an official spelling.

const CYRILLIC = {
  а: "a", б: "b", в: "v", г: "g", ғ: "g'", д: "d", е: "e", ё: "yo", ж: "j", з: "z", и: "i", й: "y", к: "k", қ: "q",
  л: "l", м: "m", н: "n", о: "o", ў: "o'", п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "x", ҳ: "h", ц: "ts",
  ч: "ch", ш: "sh", щ: "sh", ъ: "", ы: "i", ь: "", э: "e", ю: "yu", я: "ya",
};

const ONSET = { g: 0, n: 2, d: 3, r: 5, l: 5, z: 12, v: 7, gh: 0, m: 6, b: 7, s: 9, "": 11, j: 12, ch: 14, k: 15, t: 16, p: 17, h: 18 };
const VOWEL = { a: 0, e: 5, i: 20, o: 8, u: 13, eu: 18, ya: 2, ye: 7, yo: 12, yu: 17, wa: 9, we: 15, wi: 16, wo: 14 };
const CODA = { "": 0, k: 1, n: 4, l: 8, m: 16, p: 17, ng: 21 };

// Uzbek/Latin letter (or pair) -> Korean consonant sound
const CONSONANT = {
  b: "b", c: "k", d: "d", f: "p", g: "g", "g'": "gh", h: "h", x: "h", j: "j", k: "k", q: "k", l: "l", m: "m",
  n: "n", p: "p", r: "r", s: "s", t: "t", v: "v", z: "z", sh: "sh", ch: "ch", ng: "ng", ts: "ch", w: "w", th: "s", ph: "p",
};
const VOWELS = new Set(["a", "e", "i", "o", "u", "o'"]);

function tokens(word) {
  const text = word
    .toLowerCase()
    .replace(/^е/, "ye")
    .replace(/[а-ӿ]/g, (letter) => CYRILLIC[letter] ?? letter)
    .replace(/[ʻʼ‘’`´]/g, "'")
    .replace(/[^a-z']/g, "");
  const list = [];
  for (let i = 0; i < text.length; i += 1) {
    const two = text.slice(i, i + 2);
    if (two === "o'" || two === "g'") {
      list.push(two);
      i += 1;
    } else if (["sh", "ch", "ts", "th", "ph"].includes(two)) {
      list.push(two);
      i += 1;
    } else if (two === "ng" && !VOWELS.has(text[i + 2])) {
      list.push("ng");
      i += 1;
    } else if (text[i] === "'") {
      // tutuq belgisi: ma'no, ra'no
    } else if (text[i] === "y" && i > 0 && text[i - 1] === "y") {
      // double y
    } else {
      list.push(text[i]);
    }
  }
  // two of the same consonant read as one, except the ones Korean keeps (Muhammad, Anna, Alla)
  return list.filter((token, index) => !(token === list[index - 1] && !VOWELS.has(token) && !["m", "n", "l", "b"].includes(token)));
}

const isVowel = (token) => VOWELS.has(token) || token === "y";
const vowelOf = (token) => (token === "o'" ? "o" : token);

// Turns the letters into syllables: {onset, vowel, coda}
function syllables(list) {
  const result = [];
  let i = 0;
  const next = (offset = 0) => list[i + offset];
  const startsVowel = (offset) => {
    const token = list[i + offset];
    return token !== undefined && (VOWELS.has(token) || (token === "y" && VOWELS.has(list[i + offset + 1])));
  };
  while (i < list.length) {
    const token = next();
    if (VOWELS.has(token)) {
      result.push({ onset: "", vowel: vowelOf(token), coda: "" });
      i += 1;
    } else if (token === "y") {
      if (VOWELS.has(next(1))) {
        const vowel = vowelOf(next(1));
        result.push({ onset: "", vowel: vowel === "i" ? "i" : `y${vowel}`, coda: "" });
        i += 2;
      } else {
        // -iy at the end (Дмитрий) is one sound
        if (result[result.length - 1]?.vowel !== "i") result.push({ onset: "", vowel: "i", coda: "" });
        i += 1;
      }
    } else {
      const sound = CONSONANT[token];
      if (!sound) {
        i += 1;
        continue;
      }
      const last = result[result.length - 1];
      if (VOWELS.has(next(1)) || (next(1) === "y" && VOWELS.has(next(2)) && !(last && !last.coda && last.vowel !== "eu" && ["n", "m", "l", "ng"].includes(sound)))) {
        // consonant + vowel
        const glide = next(1) === "y";
        let vowel = vowelOf(glide ? next(2) : next(1));
        if (glide && vowel !== "i") vowel = `y${vowel}`;
        let onset = sound;
        if (sound === "sh") {
          onset = "s";
          if (vowel === "a" || vowel === "o" || vowel === "u" || vowel === "e") vowel = `y${vowel}`;
        } else if (sound === "w") {
          onset = "";
          vowel = { a: "wa", e: "we", i: "wi", o: "wo", u: "u" }[vowel] || vowel;
        } else if (sound === "ng") {
          onset = "";
          if (last && !last.coda) last.coda = "ng";
        }
        // l between sounds is written twice: Lola -> 롤라, Islom -> 이슬롬
        if (sound === "l" && last && !last.coda) last.coda = "l";
        result.push({ onset, vowel, coda: "" });
        i += glide ? 3 : 2;
      } else {
        // consonant with no vowel after it
        const end = next(1) === undefined;
        const canClose = last && !last.coda && last.vowel !== "eu";
        if (canClose && ["n", "m", "l", "ng"].includes(sound)) last.coda = sound;
        else if (canClose && (sound === "k" || sound === "g") && !startsVowel(1) && (end || !["n", "m"].includes(CONSONANT[next(1)]))) last.coda = "k";
        else if (canClose && sound === "b" && ["b", "d"].includes(next(1))) last.coda = "p";
        else if (sound === "v") result.push({ onset: "p", vowel: "eu", coda: "" });
        else if (sound === "sh") result.push({ onset: "s", vowel: end ? "i" : "yu", coda: "" });
        else if (sound === "ch" || sound === "j") result.push({ onset: sound, vowel: "i", coda: "" });
        else if (sound === "w") result.push({ onset: "", vowel: "u", coda: "" });
        else if (sound === "ng") result.push({ onset: "", vowel: "eu", coda: "ng" });
        else result.push({ onset: sound, vowel: "eu", coda: "" });
        i += 1;
      }
    }
  }
  return result;
}

const compose = ({ onset, vowel, coda }) =>
  String.fromCharCode(0xac00 + (ONSET[onset] * 21 + VOWEL[vowel]) * 28 + CODA[coda]);

export function toHangul(name) {
  return String(name || "")
    .trim()
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, 4)
    .map((word) => syllables(tokens(word)).map(compose).join(""))
    .filter(Boolean)
    .join(" ");
}

// Each Hangul block split into its letters, for the "how it is built" table.
const JAMO_ONSET = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
const JAMO_VOWEL = "ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ";
const JAMO_CODA = ["", "ㄱ", "ㄲ", "ㄳ", "ㄴ", "ㄵ", "ㄶ", "ㄷ", "ㄹ", "ㄺ", "ㄻ", "ㄼ", "ㄽ", "ㄾ", "ㄿ", "ㅀ", "ㅁ", "ㅂ", "ㅄ", "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"];

export function splitBlock(block) {
  const code = block.charCodeAt(0) - 0xac00;
  if (code < 0 || code > 11171) return [block];
  return [JAMO_ONSET[Math.floor(code / 588)], JAMO_VOWEL[Math.floor((code % 588) / 28)], JAMO_CODA[code % 28]].filter(Boolean);
}

// Common Russian and Kazakh names, for the Russian page.
export const POPULAR_NAMES_RU = [
  "Александр", "Дмитрий", "Максим", "Иван", "Артём", "Михаил", "Никита", "Даниил", "Тимур", "Руслан", "Нурсултан", "Ержан",
  "Анастасия", "Мария", "Анна", "Елена", "Екатерина", "Наталья", "Дарья", "Алина", "София", "Виктория", "Айгерим", "Асель",
];

// Common Uzbek names, shown as a ready list on the page.
export const POPULAR_NAMES = [
  "Muhammad", "Abdulloh", "Aziz", "Bobur", "Doniyor", "Jasur", "Javohir", "Jahongir", "Sardor", "Shahzod", "Shohruh", "Otabek",
  "Bekzod", "Dilshod", "Xurshid", "Islom", "Temur", "Asadbek", "Ulug'bek", "Sanjar", "Sherzod", "Akmal", "Farrux", "Diyorbek",
  "Madina", "Dilnoza", "Gulnora", "Nigora", "Sevara", "Kamola", "Malika", "Zarina", "Mohinur", "Shahnoza", "Nodira", "Feruza",
  "Aziza", "Sabina", "Lola", "Ozoda", "Dildora", "Munisa", "Mohira", "Gulruh", "Barno", "Sitora", "Laylo", "Zilola",
];
