---
layout: project
title: ChromoVerse
description: One generative AI model linking genome structure, accessibility and gene expression.
importance: 4
category: work
status: Manuscript in preparation
overview:
  Question: "Can one AI model predict how DNA is folded, which parts are open, and which genes are active, from only some of those measurements?"
  My role: "First author. I developed the multimodal machine-learning framework."
  Methods: "Diffusion models, variational autoencoders, transformers, PyTorch"
  Fields: "Generative AI, genomics, computational biology"
  Finding: "A single trained model can generate whichever measurement is missing, without retraining for each task."
  Why it matters: "These experiments are often incomplete, so filling the gaps helps show how genes are controlled."
---

## Technical summary

Three-dimensional genome folding, chromatin accessibility, and gene expression are coupled readouts of a single regulatory program, but most predictive models remain unimodal or unidirectional. ChromoVerse formulates cross-modal genomic prediction as a multimodal diffusion problem: a single trained model generates any missing modality (single-cell Hi-C contact maps, ATAC-seq, or RNA-seq) from one or two observed modalities without task-specific retraining.

It combines a learned VAE for contact maps, spectral compression of accessibility and expression tracks, transformer-based joint attention, and a stochastic-interpolant objective with independent per-modality diffusion times, benchmarked against a structured multimodal VAE baseline.
