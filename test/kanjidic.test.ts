import { describe, it, expect, inject } from "vitest";
import {
  DictKanji,
  DictKanjiReadingMeaning,
  DictKanjiReadingMeaningGroup,
} from "../src/types.ts";
import { convertKanjiDic } from "../src/utils.ts";
import { regexps } from "../src/constants.ts";

describe("KANJIDIC conversion", () => {
  it("conversion", () => {
    const convertedKanjidic: DictKanji[] = convertKanjiDic(
      inject("kanjidic2.xml"),
    );

    expect(
      convertedKanjidic.every(
        (kanji: DictKanji) =>
          kanji.kanji.length === 1 &&
          regexps.kanji.test(kanji.kanji) &&
          kanji.misc?.strokeNumber !== undefined &&
          kanji.misc.strokeNumber > 0 &&
          Number.isSafeInteger(kanji.misc.strokeNumber),
      ),
    ).toBeTruthy();

    expect(
      convertedKanjidic.some(
        (kanji: DictKanji) =>
          kanji.readingMeaning !== undefined &&
          kanji.readingMeaning.some(
            (rm: DictKanjiReadingMeaning) =>
              rm.nanori !== undefined &&
              rm.nanori.length > 0 &&
              rm.groups !== undefined &&
              rm.groups.some(
                (group: DictKanjiReadingMeaningGroup) =>
                  group.meanings !== undefined &&
                  group.meanings.length > 0 &&
                  group.readings !== undefined &&
                  group.readings.length > 0,
              ),
          ),
      ),
    ).toBeTruthy();
    expect(
      convertedKanjidic.some(
        (kanji: DictKanji) =>
          kanji.misc?.strokeNumber !== undefined &&
          kanji.misc.strokeNumber > 0 &&
          Number.isSafeInteger(kanji.misc.strokeNumber) &&
          kanji.misc.frequency !== undefined &&
          kanji.misc.frequency > 0 &&
          Number.isSafeInteger(kanji.misc.frequency) &&
          kanji.misc.grade !== undefined &&
          kanji.misc.grade > 0 &&
          Number.isSafeInteger(kanji.misc.grade) &&
          kanji.misc.jlpt?.length === 2 &&
          kanji.misc.jlpt.charAt(0) === "N" &&
          ["5", "4", "3", "2", "1"].includes(kanji.misc.jlpt.charAt(1)),
      ),
    ).toBeTruthy();

    expect(
      convertedKanjidic.some((kanji: DictKanji) => kanji.isKokuji === true),
    ).toBeTruthy();
  });

  it("XML conversion error", () => {
    expect(() => convertKanjiDic("NOTKANJIDIC")).toThrow();
  });
});
