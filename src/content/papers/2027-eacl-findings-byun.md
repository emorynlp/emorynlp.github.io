---
title: 'UniCoRn: A Benchmark for Unified Compression and Reranking'
authors:
  - Grace Byun
  - Clifton Poth
  - Carlos Lassance
  - Nils Reimers
venue: 'Conference of the European Chapter of the Association for Computational Linguistics (EACL): Findings'
venueAbbrev: 'EACL·F'
year: 2027
publicationType: conference
forthcoming: true
topics:
  researchField: LLM Evaluation
  applicationDomain: General NLP
  task: Benchmark
venueUrl: 'https://2027.eacl.org/'
paperUrl: 'https://arxiv.org/abs/2611.35302'
abstract: >-
  Reranking and context compression are complementary strategies for identifying relevant document context in retrieval-augmented generation. Despite recent methods that combine both, their joint evaluation remains limited. Existing benchmarks measure end-task accuracy in clean retrieval settings, revealing little about why methods fail or how compression interacts with reranking. We introduce UniCoRn, a three-tier benchmark for unified evaluation of compression and reranking. The first tier, unit testing, isolates compression failure modes under controlled, retrieval-free settings. The second-tier, integration testing, evaluates reranking and compression over a fixed retrieval pool spanning 17 datasets, 10 domains, and 5 languages. The final, system testing, measures robustness inside search agents with dynamic retrieval. Further, we introduce metrics for preservation of answer-critical evidence and reranking-pruning alignment. We evaluate 11 compression methods while training models for both hard and soft compression, enabling a direct comparison between the two regimes.
---
