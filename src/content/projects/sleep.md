---
title: SleepStates
cardLine: Finds sleep stages in brain recordings without labels.
group: neuroscience
order: 3
repo: https://github.com/Bhargp08/SleepStates
image: sleep.svg
imageAlt: Sleep stage chart decoded from synthetic data
demo: sleep
---

Sleep has stages. SleepStates tries to find them from one EEG channel without being told the answers, then compares what it found with expert labels from the public Sleep-EDF dataset.

<p class="soft">I wrote the PCA, Gaussian mixture and hidden Markov models from scratch in NumPy.</p>
