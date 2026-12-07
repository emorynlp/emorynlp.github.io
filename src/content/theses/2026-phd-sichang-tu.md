---
title: "Towards Accessible Mental Health Diagnosis: Developing LLM-Powered Conversational Agent for PTSD Assessment"
author: "Sichang Tu"
degree: "PhD"
abstract: |
  Formal diagnosis of post-traumatic stress disorder (PTSD) relies on structured clinical interviews such as the Clinician-Administered PTSD Scale for DSM-5 (CAPS-5), whose administration is time-intensive and requires trained clinicians, creating a major barrier to timely diagnosis. In our previous work, we introduced TRUST, a dialogue system in which two cooperative large language model (LLM) modules conduct CAPS-5 interviews: an Assessment module assesses each interview variable and judges whether sufficient information has been collected, and a Conversation module decides what to ask next. This dissertation addresses four gaps that separate this prototype from practical use. First, we refine the real-world interview dataset from which the models learn. We correct speaker diarization errors with an LLM constrained to change only speaker labels and turn boundaries, with 95.9% of its edits judged correct in a manual review. Second, we extend the Assessment module with a sufficiency flag, a probe describing the missing information, and a reasoning that justifies its decisions. Since none of these is documented in clinical data, we derive silver labels from real transcripts by testing whether independent LLM assessors can consistently recover the clinician’s assessment from truncated conversations, anchor probes on the questions clinicians actually asked next, and generate reasoning without leaking information beyond the conversation so far. Third, we fine-tune an open-source LLM on the refined data and this supervision, removing the need to send sensitive transcripts to external providers. Fourth, in collaboration with our sponsor, we deploy TRUST as a web service behind a voice-based web application, using stateless turn processing with persistent sessions and per-session locking to serve multiple users concurrently. Together, these contributions move LLM-based diagnostic interviewing from a research prototype toward a practical tool that supports, rather than replaces, clinicians.
term: "Fall 2026"
department: "Computer Science and Informatics"
committee:
  - "Jinho D. Choi, Computer Science, Emory University (Chair)"
  - "Carl Yang, Computer Science, Emory University"
  - "Wei Jin, Computer Science, Emory University"
  - "Abigail Lott, Psychiatry and Behavioral Sciences, Emory School of Medicine"
photo: "/theses/2026-phd-sichang-tu.webp"
slidesUrl: "https://drive.google.com/file/d/1Xow5tURO61HjXXEz6DXE62xg9LsYzW1O/view?usp=sharing"
---
