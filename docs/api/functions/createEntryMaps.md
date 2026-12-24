[**henkan**](../README.md)

***

[henkan](../README.md) / createEntryMaps

# Function: createEntryMaps()

> **createEntryMaps**(`jmDict?`, `jmNedict?`, `kanjiDic?`, `tanakaExamples?`, `wordDefinitionPairs?`, `svgList?`): [`EntryMaps`](../interfaces/EntryMaps.md)

Defined in: [utils.ts:1021](https://github.com/Skadro/Henkan/blob/main/src/utils.ts#L1021)

Maps entry properties (IDs and kanji) with other entries.

- If `jmDict` is provided => `WordIDEntryMap`, `KanjiWordsMap`

- If `jmNedict` is provided => `NameIDEntryMap`

- If `kanjiDic` is provided => `KanjiEntryMap`, `KanjiSVGMap` (only if `svgList` is present)

- If `tanakaExamples` is provided => `EntryExamplesMap` (requires `jmDict` or/and `jmNedict`)

- If `wordDefinitionPairs` is provided => `WordDefinitionsMap`

## Parameters

### jmDict?

readonly [`DictWord`](../interfaces/DictWord.md)[]

An array of converted `JMdict` entries

### jmNedict?

readonly [`DictName`](../interfaces/DictName.md)[]

### kanjiDic?

readonly [`DictKanji`](../interfaces/DictKanji.md)[]

An array of converted `KANJIDIC` entries

### tanakaExamples?

readonly [`TanakaExample`](../interfaces/TanakaExample.md)[]

An array of converted `Tanaka Corpus` examples

### wordDefinitionPairs?

readonly [`WordDefinitionPair`](../interfaces/WordDefinitionPair.md)[]

An array of `ja.wiktionary.org` word-definitions pairs

### svgList?

readonly `string`[]

An array of SVG file names

## Returns

[`EntryMaps`](../interfaces/EntryMaps.md)

An object containing of any entry maps, their presence being dependent on the provided arguments.
