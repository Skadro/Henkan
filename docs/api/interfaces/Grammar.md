[**henkan**](../README.md)

***

[henkan](../README.md) / Grammar

# Interface: Grammar

Defined in: [types.ts:1002](https://github.com/Skadro/Henkan/blob/main/src/types.ts#L1002)

Grammar point information

## Extends

- [`ResultEntry`](ResultEntry.md)\<`"grammar"`\>

## Properties

### deckPath?

> `optional` **deckPath?**: `string`

Defined in: [types.ts:668](https://github.com/Skadro/Henkan/blob/main/src/types.ts#L668)

The full path of the Anki deck

#### Inherited from

[`ResultEntry`](ResultEntry.md).[`deckPath`](ResultEntry.md#deckpath)

***

### doNotCreateNote?

> `optional` **doNotCreateNote?**: `true`

Defined in: [types.ts:676](https://github.com/Skadro/Henkan/blob/main/src/types.ts#L676)

Whether or not this entry should be converted into an Anki note

#### Inherited from

[`ResultEntry`](ResultEntry.md).[`doNotCreateNote`](ResultEntry.md#donotcreatenote)

***

### id?

> `optional` **id?**: `` `${number}` ``

Defined in: [types.ts:660](https://github.com/Skadro/Henkan/blob/main/src/types.ts#L660)

ID used for the Anki note ID

#### Inherited from

[`ResultEntry`](ResultEntry.md).[`id`](ResultEntry.md#id)

***

### jlpt?

> `optional` **jlpt?**: `` `N${number}` ``

Defined in: [types.ts:1026](https://github.com/Skadro/Henkan/blob/main/src/types.ts#L1026)

The [post-2010 JLPT](https://en.wikipedia.org/wiki/Japanese-Language_Proficiency_Test#Test_format) level

***

### meaning

> **meaning**: `string`

Defined in: [types.ts:1010](https://github.com/Skadro/Henkan/blob/main/src/types.ts#L1010)

The English meaning/translation of the grammar point

***

### noteID?

> `optional` **noteID?**: `string`

Defined in: [types.ts:656](https://github.com/Skadro/Henkan/blob/main/src/types.ts#L656)

ID used for the resulting Anki note

#### Inherited from

[`ResultEntry`](ResultEntry.md).[`noteID`](ResultEntry.md#noteid)

***

### notes?

> `optional` **notes?**: `string`

Defined in: [types.ts:1022](https://github.com/Skadro/Henkan/blob/main/src/types.ts#L1022)

Additional notes regarding the grammar point

***

### noteTypeName?

> `optional` **noteTypeName?**: `string`

Defined in: [types.ts:664](https://github.com/Skadro/Henkan/blob/main/src/types.ts#L664)

Anki note type name

#### Inherited from

[`ResultEntry`](ResultEntry.md).[`noteTypeName`](ResultEntry.md#notetypename)

***

### phrases

> **phrases**: [`Phrase`](Phrase.md)[]

Defined in: [types.ts:1018](https://github.com/Skadro/Henkan/blob/main/src/types.ts#L1018)

Example phrases using the grammar point

***

### point

> `readonly` **point**: `string`

Defined in: [types.ts:1006](https://github.com/Skadro/Henkan/blob/main/src/types.ts#L1006)

The most common form in which the grammar point written in

***

### tags?

> `optional` **tags?**: `string`[]

Defined in: [types.ts:672](https://github.com/Skadro/Henkan/blob/main/src/types.ts#L672)

Tags generated based on the entry's information

#### Inherited from

[`ResultEntry`](ResultEntry.md).[`tags`](ResultEntry.md#tags)

***

### usage

> **usage**: `string`

Defined in: [types.ts:1014](https://github.com/Skadro/Henkan/blob/main/src/types.ts#L1014)

Ways in which the grammar point is used in Japanese
