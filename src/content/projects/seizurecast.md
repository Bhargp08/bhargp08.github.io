---
title: SeizureCast
cardLine: Seizure forecasting from raw EEG, and the inflated result I caught.
featured: true
order: 1
repo: https://github.com/Bhargp08/SeizureCast
image: seizurecast.png
imageAlt: The SeizureCast replay demo showing a score rank over time
live: https://huggingface.co/spaces/Bhargp08/SeizureCast
story: /projects/seizurecast/
---

An end-to-end seizure forecasting prototype I built solo, from raw scalp EEG to a public demo.

**The system:** a CNN and BiGRU ensemble reads 18 EEG channel pairs, scoring each one-minute window in about 37 ms. It runs behind a FastAPI dashboard with live traces and a risk timeline, backed by 86 tests.

**The catch:** giving the model an hour of history lifted median AUROC from 0.54 to 0.62. A version that saw no EEG at all scored just as high, so the gain was a shortcut and I threw it out.

**The experiments:** I tried longer context, simpler features, direction-invariant features, pretrained EEG embeddings and a longer warning horizon, with the pass mark set before each run.

<p class="soft">Where it stands: median AUROC is 0.544 on patients the model never saw (0.5 is chance) and 0.450 on adults from another hospital.</p>
