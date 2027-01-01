// SeizureCast long-context experiment. Figures are the median per-patient AUROC on 23 held-out
// CHB-MIT patients (0.5 is chance), from the run records behind docs/long_context.md.
export const casestudy = {
  title: 'The result I had to throw out',
  summary: 'A SeizureCast experiment that looked like a breakthrough, and the test that showed it was not.',
  question: 'The released model looks at the last 60 seconds of EEG. Would 10 to 60 minutes of history help it pick out the minutes before a seizure?',
  method: 'I kept the model’s 60 input steps and made each step a longer average, for 10, 20, 30 and 60 minutes. Every run used the same patient-independent folds and windows, with the pass mark written down before it ran.',
  mistake: [
    'The 60 minute version jumped from 0.545 to 0.623 and passed the first screen.',
    'But missing history was filled with zeros, and the minutes before a seizure tend to have less of it, because of recording gaps and the cut-off after an earlier seizure. How much history a window had ranked windows about as well as the model did.',
  ],
  checks: 'Before running anything else, I wrote down what would count as an artifact. Then I gave the same model no EEG at all, only which parts of the history were missing. It scored 0.627.',
  chartTitle: 'Median per-patient AUROC (0.5 is chance)',
  chart: [
    { label: '60 seconds, the baseline', value: 0.545, kind: '' },
    { label: '10 minutes', value: 0.544, kind: '' },
    { label: '20 minutes', value: 0.57, kind: '' },
    { label: '30 minutes', value: 0.55, kind: '' },
    { label: '60 minutes', value: 0.623, kind: 'eeg' },
    { label: '60 minutes, second random seed', value: 0.54, kind: '' },
    { label: '60 minutes, no EEG at all', value: 0.627, kind: 'none' },
  ],
  result: 'Longer context was not confirmed. The 60 minute run also failed its second random seed, at 0.540. The released model still uses 60 seconds and scores 0.544.',
  lesson: 'My leak audit passed this run: it checks for seizure and future data, not for this kind of shortcut. Now any version that can see how much history it has, or how long since a seizure, must beat a control that gets only that and no EEG.',
};
