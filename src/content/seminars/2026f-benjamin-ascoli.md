---
title: >-
  Enabling Language Models to Track Computational Thinking in Conversation
date: 2026-11-06
term: Fall 2026
time: '3:00 - 4:00 PM'
speakers:
  - Benjamin Ascoli
location: White Hall 100
note: Dissertation Proposal Practice
abstract: >-
  Large language models are increasingly used not only to produce programs and designs
  but to help people work out what those artifacts should be. In these settings, the
  user’s computational thinking develops through conversation: requests are
  incomplete, earlier decisions are revised, and much of what the user intends is
  never stated explicitly. Yet models are largely evaluated on whether they can
  realize a complete specification, and they tend to treat each turn as an independent
  prediction. This dissertation studies how language models understand computational
  thinking in conversation, and hypothesizes that they do so more reliably when they
  maintain and revise a representation of the user’s reasoning as it evolves. The
  hypothesis is examined through three research questions at increasing levels of
  abstraction. The first asks how models can reliably interpret computational intent
  in conversational Text-to-SQL. It introduces Enhanced Tree Matching, an evaluation
  metric that judges queries by their meaning under the guarantees of the database
  schema, reducing the false positive and false negative rates of standard metrics
  from as much as 23% and 29% to under 3%. It also shows that compressing a
  conversation into a single request hurts mainly by resolving ambiguity prematurely.
  The second asks whether models can track a structured representation of a user’s
  design as it develops. It introduces ConvoGraph, a benchmark in which models update
  an evolving design graph at each turn of long tutoring conversations, and finds that
  models capture new components reasonably well but struggle to relate new
  contributions to the existing design. A supporting study shows that inconsistency
  under meaning-preserving prompt changes limits the reliability of model outputs. The
  third, proposed research question asks whether agentic mechanisms that explicitly
  maintain, update, and revise a latent state can improve reasoning about cognitive
  states inferred from sequential evidence. It proposes representing each character in
  a narrative with an agent that maintains its own evidence-linked memory and receives
  only the events that character could perceive, evaluated first on conversational
  Theory-of-Mind benchmarks. Together, these studies will show where current models
  fail to follow human reasoning in conversation and test whether explicitly
  maintaining it helps.
slidesUrl: 'https://drive.google.com/file/d/1xRFvmsIhJobvgRICaa8EaCf-8hxxBykP/view?usp=sharing'
---
