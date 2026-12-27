---
layout: project
title: Solid Stress in Tumors
description: Cell swelling, driven by a lack of nutrients, builds pressure inside tumors.
importance: 3
category: work
status: In review at Nature Biomedical Engineering
overview:
  Question: "Where does the pressure that builds up inside tumors come from?"
  My role: "Co-first author. I built the AI image-analysis pipeline that measures cell shape and arrangement in 3D tumor samples and connects them to the model."
  Methods: "Mechano-electro-osmotic modeling, AI cell segmentation (CellSAM), 3D image analysis"
  Fields: "Mechanics, cancer biology, ion transport, computer vision"
  Finding: "Cells starved of nutrients swell, which compresses the tumor core and stretches its edge."
  Why it matters: "This pressure affects how tumors grow, invade and respond to treatment."
---

## Technical summary

Solid stress is a major determinant of tumor growth, invasion, and therapeutic response, yet its physical origin remains poorly defined. This project develops a mechano-electro-osmotic model integrating metabolic gradients, ion transport, and cellular mechanics to explain residual solid stress in tumor spheroids.

We show that solid stress arises predominantly from osmotic cell swelling driven by metabolic deprivation, generating isotropic compression in the hypoxic core balanced by peripheral tangential tension and pronounced nuclear deformation. Predictions are validated in triple-negative breast cancer spheroids and patient-derived ductal carcinoma in situ lesions using an AI-based cell-segmentation pipeline.

[Read the preprint on bioRxiv](https://www.biorxiv.org/content/10.64898/2026.02.05.704098v1)

[Segmentation pipeline on GitHub](https://github.com/vs-vivek/Tumor_Spheroid_Analysis)
