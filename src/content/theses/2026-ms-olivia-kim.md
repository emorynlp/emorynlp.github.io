---
title: "FORM: Form-tolerant Outcomes of Recognition for Multi-form items"
author: "Olivia Kim"
degree: "MS"
abstract: |
  A spoken item may have more than one correct written form: a Korean loanword in Hangul or Latin script, a mathematical expression in words or notation. Standard metrics compare the output with one reference spelling, so an item recognized but written in the other form counts as an error. Form-tolerant metrics mitigate this but still yield one number, merging form errors with recognition errors. This thesis defines an item-level measure recording two outcomes per item: whether it was recognized and which form was produced. It compares items with the ordinary words of the same recordings and audits the scorer by blind annotation. Across ten end-to-end recognizers, much of the error attributed to recognition is a difference of written form: on Whisper large-v3, 80.5% of loanword errors and 48.4% of expression errors. Loanwords nonetheless remain less often recognized than ordinary words after adjustment for frequency and length. Matched prompts at decoding time shift the written form substantially, raising the Latin-script share of recognized loanwords from 18% to 51% and the digit share of numbers from 11% to 93%. Recognition changes far less. Recall increases by 2.7 percentage points among loanwords that Whisper typically writes in Hangul and is unchanged for numbers, whereas a prompt toward operator symbols, a form Whisper rarely produces, reduces recall by 16.8 percentage points through deletion of the operators. The decoder’s probability of the item follows the same pattern, increasing under Latin-script and digit prompts and decreasing roughly tenfold under symbol prompts, so the prompts alter decoder confidence even where recall is stable. In spoken mathematics, the dominant error lies downstream of recognition: a fixed converter fails on 61.7% of lecture expressions even given reference transcripts, and recognition errors add little. These findings indicate that evaluation of multi-form vocabulary requires two outcome variables rather than one, that a form the recognizer already produces can be selected at decoding time at small measured cost whereas a form it rarely produces cannot, and that improvement in spoken mathematics should target the conversion stage.
term: "Fall 2026"
department: "Computer Science"
committee:
  - "Jinho D. Choi, Computer Science, Emory University (Chair)"
  - "Kai Shu, Computer Science, Emory University"
  - "Michelangelo Grigni, Computer Science, Emory University"
photo: "/theses/2026-ms-olivia-kim.webp"
slidesUrl: "https://drive.google.com/file/d/1bSr3jSSKD7PsWDbZfU5EhWpoY8L695fz/view?usp=sharing"
---
