[**henkan**](../README.md)

***

[henkan](../README.md) / UsefulRegExps

# Interface: UsefulRegExps

Defined in: [types.ts:1098](https://github.com/Skadro/Henkan/blob/main/src/types.ts#L1098)

Some useful regular expressions

## Properties

### hiragana

> `readonly` **hiragana**: `RegExp`

Defined in: [types.ts:1102](https://github.com/Skadro/Henkan/blob/main/src/types.ts#L1102)

Matches any *hiragana* character(s)

***

### kanji

> `readonly` **kanji**: `RegExp`

Defined in: [types.ts:1110](https://github.com/Skadro/Henkan/blob/main/src/types.ts#L1110)

Matches any *kanji* character(s)

***

### katakana

> `readonly` **katakana**: `RegExp`

Defined in: [types.ts:1106](https://github.com/Skadro/Henkan/blob/main/src/types.ts#L1106)

Matches any *katakana* character(s)

***

### regExChars

> `readonly` **regExChars**: `RegExp`

Defined in: [types.ts:1114](https://github.com/Skadro/Henkan/blob/main/src/types.ts#L1114)

Matches any character that is part of the regex syntax

***

### tanakaID

> `readonly` **tanakaID**: `RegExp`

Defined in: [types.ts:1118](https://github.com/Skadro/Henkan/blob/main/src/types.ts#L1118)

Matches the `#ID=` part in a Tanaka Corpus `examples.utf` file

***

### tanakaPart

> `readonly` **tanakaPart**: `RegExp`

Defined in: [types.ts:1122](https://github.com/Skadro/Henkan/blob/main/src/types.ts#L1122)

Matches and splits a part found in the `B` section of a Tanaka Corpus `examples.utf` file

***

### tanakaReferenceID

> `readonly` **tanakaReferenceID**: `RegExp`

Defined in: [types.ts:1126](https://github.com/Skadro/Henkan/blob/main/src/types.ts#L1126)

Matches the reference ID element of a Tanaka example part
