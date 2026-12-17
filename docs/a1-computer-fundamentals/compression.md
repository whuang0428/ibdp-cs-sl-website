# Compression

[Checklist](#core-checklist) · [Try it](#independent-practice)

## Start here

Compression reduces the bits needed to represent data. First decide whether the original must be recovered exactly. Then explain how the method reduces size and what trade-off it introduces.

## Syllabus mapping

| Area | Focus |
|---|---|
| A1.1.8 — SL core | Lossless and lossy compression; run-length encoding and transform coding |
| Useful background | Eight bits make one byte. Review [data representation](./data-representation) if needed. |

## Core checklist

- Distinguish exact recovery from permanent information loss.
- Encode and decode a short run-length sequence.
- Explain the stages of transform-based lossy compression conceptually.
- Choose a method for a particular file and user need.

## Lossless and lossy methods

| Method | What happens | Suitable scenario | Limitation |
|---|---|---|---|
| Lossless | Redundancy is represented more efficiently; decoding recovers the original exactly | Source code, records, text documents | Some files compress little or become larger after overhead |
| Lossy | Some information is discarded to obtain a smaller representation | Images, audio or video where some quality loss is acceptable | Discarded information cannot be recovered by decompression |

A smaller file needs less storage and may transfer faster at the same connection speed. Encoding and decoding also take processing time. Compression does not encrypt a file or control who may read it.

## Worked example: run-length encoding

Run-length encoding (RLE) replaces a consecutive run of the same symbol with its count and symbol.

```text
Original: AAAABBBCC
Encoded:  (4,A), (3,B), (2,C)
Decoded:  AAAABBBCC
```

Suppose each original symbol uses one byte, each count uses one byte, and each encoded symbol uses one byte. Ignore headers for this example. The original uses 9 bytes; the three pairs use 6 bytes. The saving is 3 bytes, or about 33.3% of the original size.

For `ABCABC`, there are six runs of length one: the same format uses 12 bytes instead of 6. RLE works well on long repeated runs, not on every kind of data. A real format must also define count limits and how runs are delimited.

## Transform coding

Transform coding represents a block of image or sound data using coefficients that describe patterns such as slowly changing areas and finer detail. In a lossy method, **quantization** rounds coefficients, often discarding less noticeable detail. The remaining values can then be encoded efficiently. Decoding approximately reconstructs the original.

The transform alone need not lose information; the lossy quantization stage does. Stronger quantization can produce smaller files but more visible blocks, blurred detail or audible distortion. No coefficient calculations are needed for this introductory explanation.

## Scenario answer pattern

For a medical record, choose lossless compression because every recorded value must survive unchanged. For a preview photograph, lossy compression may be suitable because a small download matters and a modest loss of detail may be acceptable. Keep an original when later editing needs full quality.

## Independent practice

### A1.1.8 — A satellite image and its preview {#practice-a1-1-8}

A satellite sends an exact row of land-cover codes `AAAABBBBBBCC` and a small photographic preview. Encode the row using one byte each for count and symbol. Calculate the saving. Would you use the same method for a detailed preview?

<details><summary>Check your answer</summary>

`(4,A), (6,B), (2,C)` needs 6 bytes instead of 12, saving 6 bytes or 50% before headers. Decoding restores every land-cover code. A photograph may have few repeated adjacent pixels, so RLE could increase its size. Transform coding with quantization can make a smaller preview if some loss of fine detail is acceptable. Quantization discards information, so keep the original data separately.

</details>

### More practice

1. Encode `XXXXXYYZZZZ` using count-symbol pairs. With the byte assumptions above, calculate the saving.
2. Explain why a compressed program must recover its original contents exactly.
3. Explain why repeatedly saving an image with lossy compression may reduce quality.

<details><summary>Answers</summary>

1. `(5,X), (2,Y), (4,Z)`: 11 bytes become 6 bytes, saving 5 bytes.
2. Changing an instruction or data value may change the program's behaviour or prevent it from running.
3. Each lossy encoding may discard further information; decoding cannot restore previously discarded detail.

</details>

## Quick self-test

Can you distinguish compression from encryption, predict when RLE performs poorly, and locate the information-loss stage in transform-based compression?
