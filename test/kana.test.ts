import { describe, it, expect, inject } from "vitest";
import { Kana } from "../src/types.ts";
import {
  generateAnkiNote,
  generateAnkiNotesFile,
  hiraganaToKatakana,
  katakanaToHiragana,
} from "../src/utils.ts";

describe("kana conversion", () => {
  it("keeps long vowel marks and middle dots", () => {
    expect(katakanaToHiragana("コーヒー")).toBe("こーひー");
    expect(katakanaToHiragana("カフェ・オレ")).toBe("かふぇ・おれ");
  });

  it("converts voiced kana and iteration marks in both directions", () => {
    expect(hiraganaToKatakana("か\u3099ぱゝゞ゛゜ゟ")).toBe("ガパヽヾ゛゜ゟ");
    expect(katakanaToHiragana("ガパヽヾ゠ヿ")).toBe("がぱゝゞ゠ヿ");
  });
});

describe("kana note generation", () => {
  it("note generation", () => {
    const kana: readonly Kana[] = [
      ...inject("hiragana.json"),
      ...inject("katakana.json"),
      ...inject("hiragana_extended.json"),
      ...inject("katakana_extended.json"),
    ];

    const randomIndex: number = Math.floor(Math.random() * kana.length);

    for (let i: number = 0; i < kana.length; i++) {
      const char: Kana = kana[i]!;

      if (i === randomIndex) {
        char.audio = undefined;
        char.tags = undefined;
      }

      expect(generateAnkiNote(char).length).toBe(i === randomIndex ? 3 : 4);
    }

    expect(
      generateAnkiNotesFile(kana, undefined, "Test", ["test_tag"]).split("\n")
        .length,
    ).toBe(kana.length + 7);

    const noteID: string = kana[randomIndex]!.noteID!;
    const noteTypeName: string = kana[randomIndex]!.noteTypeName!;
    const deckPath: string = kana[randomIndex]!.deckPath!;

    kana[randomIndex]!.noteID = undefined;

    expect(() =>
      generateAnkiNotesFile(kana, {
        guid: true,
        noteType: true,
        deckPath: true,
      }),
    ).toThrow("Invalid result list");

    kana[randomIndex]!.noteTypeName = noteTypeName;
    kana[randomIndex]!.deckPath = undefined;

    expect(() =>
      generateAnkiNotesFile(kana, {
        guid: true,
        noteType: true,
        deckPath: true,
      }),
    ).toThrow("Invalid result list");

    kana[randomIndex]!.deckPath = deckPath;
    kana[randomIndex]!.noteID = undefined;

    expect(() => generateAnkiNotesFile(kana)).toThrow("Invalid result list");

    kana[randomIndex]!.noteID = noteID;
    kana[randomIndex]!.noteTypeName = undefined;

    expect(() => generateAnkiNotesFile(kana)).toThrow("Invalid result list");

    kana[randomIndex]!.noteTypeName = noteTypeName;
    kana[randomIndex]!.deckPath = undefined;

    expect(() => generateAnkiNotesFile(kana)).toThrow("Invalid result list");

    kana[randomIndex]!.noteID = undefined;
    kana[randomIndex]!.noteTypeName = undefined;
    kana[randomIndex]!.deckPath = undefined;

    expect(
      generateAnkiNotesFile(kana, {
        guid: "main_information",
        noteType: "Basic",
        deckPath: "Test::Test 2",
      }).split("\n").length,
    ).toBe(kana.length + 7);

    expect(
      generateAnkiNotesFile(
        kana.map((char: Kana) => {
          char.noteID = undefined;
          char.noteTypeName = undefined;
          char.deckPath = undefined;
          char.tags = undefined;
          return char;
        }),
        undefined,
        undefined,
        ["test_tag"],
      ).split("\n").length,
    ).toBe(kana.length + 4);
  });
});
