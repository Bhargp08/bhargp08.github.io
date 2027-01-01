export const research = {
  title: 'Swartz Center, UC San Diego',
  summary: 'At the Swartz Center I worked on EEG signal processing for deep learning, focused on seizure prediction.',
  role: 'Computational Neuroscience Research Intern, August 2026 to December 2026',
  boxes: [
    {
      heading: 'Seizure Prediction',
      text: 'I worked with the public CHB-MIT scalp EEG dataset, classifying segments of EEG as preictal or interictal, meaning brain states before a seizure versus between seizures.',
    },
    {
      heading: 'Foundation Models',
      text: 'A big part of it was applying pretrained EEG foundation models like REVE to that problem instead of training everything from scratch.',
    },
  ],
  reve: {
    heading: 'Can a frozen EEG model spot the run-up to a seizure?',
    name: 'REVE-Model',
    label: 'Research code',
    text: 'A linear head on REVE, a frozen EEG foundation model, separating the 5 minutes before a seizure from recordings without seizures. One patient (CHB-MIT chb01). Train, validation and test are split by recording file.',
    status: 'No result yet: the code is written but has not scored the test set. One problem to fix first: every before-seizure window comes from a file with a seizure, and every other window from a file without one, so the model could learn the difference between recordings rather than a warning sign.',
    flowLabel: 'How the REVE experiment works',
    flow: [
      { title: 'Raw EEG', text: 'One patient’s recordings from the public CHB-MIT scalp EEG dataset' },
      { title: 'Windows', text: 'Resampled to 200 Hz and cut into 10 second pieces' },
      { title: 'Frozen encoder', text: 'REVE turns each window into features' },
      { title: 'Linear head', text: 'Before a seizure, or a recording without one' },
    ],
  },
};
