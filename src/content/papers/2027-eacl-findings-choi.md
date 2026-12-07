---
title: 'D-ACR: Dialogue-Aware Context Retrieval for Long-Term Conversational Memory'
authors:
  - Nayoung Choi
  - Jonathan Zhang
  - Jinho D. Choi
venue: 'Conference of the European Chapter of the Association for Computational Linguistics (EACL): Findings'
venueAbbrev: 'EACL·F'
year: 2027
publicationType: conference
forthcoming: true
topics:
  researchField: Conversational AI
  applicationDomain: General NLP
  task: Context Retrieval
venueUrl: 'https://2027.eacl.org/'
paperUrl: 'https://arxiv.org/abs/2612.01976'
abstract: >-
  AI assistants now accumulate conversation history spanning days, months, or years, making retrieval of past context essential for grounded responses. Users may seek specific details from prior interactions, either explicitly through history search or implicitly during ongoing conversations. Unlike typical document retrieval in RAG settings, dialogue history forms a coherent sequential discourse in which the meaning of an utterance depends on its surrounding context. Existing approaches construct dialogue retrieval units through segmentation, summarization, or hybrid memory construction, but these units are constructed offline and therefore cannot adapt to the information needs expressed by the current query. We propose D-ACR (Dialogue-Aware Context Retrieval), which dynamically identifies relevant segments at query time via KadaneDial, our adaptation of Kadane's maximum-subarray algorithm to the dialogue domain. Across four conversational memory benchmarks and four backbone LLMs, D-ACR achieves the highest retrieval hit and recall while retrieving fewer turns than other strong methods, and maintains stable performance regardless of the backbone LLM.
---
