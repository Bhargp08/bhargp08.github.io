---
title: NeuronLab
cardLine: A small language for describing and simulating neurons.
group: neuroscience
order: 4
repo: https://github.com/Bhargp08/NeuronLab
image: neuron.svg
imageAlt: Simulated spike train from the Izhikevich example
demo: neuron
---

You write a neuron model as a few equations in a small text format, and NeuronLab turns it into code that runs. The examples include FitzHugh–Nagumo, Hodgkin–Huxley and Izhikevich neurons.

**Benchmark:** the Numba backend ran 10,000 neurons for 1 second of simulated time in 4.48 s (best of 3, one CPU core, after compiling).
