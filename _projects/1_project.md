---
layout: project
title: Cancer Cell Migration
description: Why cancer cells move differently on materials that relax over time.
img: assets/img/Picture1.png
importance: 1
category: work
status: Published in Nature Communications, 2026
related_publications: true
overview:
  Question: "Why do some cancer cells get stuck in place while others travel far, depending on how quickly the material around them relaxes?"
  My role: "First author. I developed the model and tested it against time-lapse microscopy and experiments that disrupted the cell skeleton."
  Methods: "Stochastic modeling, Monte Carlo simulation, statistical analysis of cell tracks"
  Fields: "Biophysics, statistical physics, cell biology, materials science"
  Finding: "Slow-relaxing materials trap cells, and fast-relaxing ones let them take larger steps. One model explains both."
  Why it matters: "Cell migration drives metastasis, the spread of cancer to other parts of the body."
---

## Technical summary

<div class="justify-text">
Cell migration is pivotal in cancer metastasis, where cells navigate the extracellular matrix (ECM) and invade distant tissues. While the ECM is viscoelastic—exhibiting time-dependent stress relaxation—its influence on cell migration remains poorly understood. Here, we employ an integrated experimental and modeling approach to investigate filopodial cancer cell migration on viscoelastic substrates and uncover a striking transition from sub-diffusive to super-diffusive behavior driven by the substrate’s viscous relaxation timescale. Conventional motor-clutch based migration models fail to capture these anomalous migration modes, as they overlook the complex adhesion dynamics shaped by broad distribution of adhesion lifetimes. To address this, we develop a glassy motor-clutch model {% cite sharma2025glassy %} that incorporates the rugged energy landscape of adhesion clusters, where multiple metastable states yield long-tailed adhesion timescales. Our model reveals that migration dynamics are governed by the interplay between cellular and substrate timescales: slow-relaxing substrates prolong trapping, leading to sub-diffusion, while fast-relaxing substrates promote larger steps limiting trapping, leading to super-diffusion. Additionally, we uncover the role of actin polymerization and contractility in modulating adhesion dynamics and driving anomalous migration. These findings establish a mechanistic framework linking substrate viscoelasticity to cell motility, with implications for metastasis and cancer progression.

</div>

[Read the paper in Nature Communications](https://www.nature.com/articles/s41467-025-67709-1)

[Free full text on PubMed Central](https://pmc.ncbi.nlm.nih.gov/articles/PMC12848116/)

[Code on GitHub](https://github.com/vs-vivek/Glassy_adhesion_dynamics)

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/glassy_model.png" title="Glassy Motor Clutch Model" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    The glassy motor-clutch model captures both sub- and super-diffusive migration modes modulated by substrate stress relaxation. A, Schematic representation of the 2D motor clutch model illustrating cell migration on a viscoelastic substrate. The model utilizes independent clutch modules in the X and Y directions. B, Energy landscape depicting protein unfolding with multiple pathways, each with varying off rates. 
</div>
