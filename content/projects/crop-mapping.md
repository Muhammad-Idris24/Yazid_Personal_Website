---
title: "Mapping Crops in Mexico with Satellite Data and AI"
slug: crop-mapping
status: published
order: 2
card_title: "Mapping cropland in Mexico"
card_summary: "My co-authors and I studied what a series of satellite observations can tell us about the land below."
tags: [Research, Earth observation]
lede: "My co-authors and I studied how machine learning could help identify crop types from satellite observations."
location: Mexico
organisation: "Co-authored research"
period: "Research proof of concept, 2024"
role: Co-author
context: "Can satellite observations over time help distinguish a crop pixel from a non-crop pixel in Mexico?\n\nKnowing where crops are grown underpins agricultural planning, but field surveys are slow and expensive. Satellites observe the same land repeatedly through a season, and the way a pixel changes over time can hint at whether it is cropland."
role_detail: "I co-authored the study with E. Ulises Moya-Sánchez, Daisy Nyang’anyi, Michael J. Smith and Isabella Smythe."
team_contribution: "The study is a joint piece of work by all five authors. Results belong to the author group, not to any one contributor."
approach: "We explored how changing training data affected a transformer model evaluated in Mexico, comparing a Mexico-only training sample, a global sample and a filtered sample on a binary crop / non-crop task."
evidence: "The global sample gave the highest overall accuracy. Yet only 65% of the pixels it labelled as crops were correct. A planner concerned about missed fields would also want to examine recall. The filtered sample had a small advantage on that measure."
limitations:
  - "These are preliminary results for a binary classification task in Mexico, not production performance."
  - "Identifying individual crop types would require further work."
  - "Testing the approach in another region would require further work."
next_action: "Read the preprint, or discuss how evaluation metrics can change the conclusion a decision-maker draws from a map."
metrics_caption: "Preliminary binary crop / non-crop classification results in Mexico, by training sample. Source: Table 1 of the preprint."
metrics:
  - { sample: Mexico, accuracy: "86.3%", precision: "52.2%", recall: "60.8%" }
  - { sample: Global, accuracy: "90.0%", precision: "65.0%", recall: "67.0%" }
  - { sample: Filtered, accuracy: "88.0%", precision: "56.9%", recall: "68.0%" }
sources:
  - label: "Moya-Sánchez, E. U., Mikail, Y. S., Nyang’anyi, D., Smith, M. J. & Smythe, I. (2024). Towards more efficient agricultural practices via transformer-based crop type classification. arXiv:2411.02627."
    url: "https://arxiv.org/abs/2411.02627"
enquiry_type: research
---
