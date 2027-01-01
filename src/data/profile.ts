export const profile = {
  name: 'Bharg Patel',
  footer: 'Bharg Patel, San Jose, California',
  description:
    'Bharg Patel: first-year student working on seizure prediction and robot safety. Seeking a summer 2027 internship in machine learning or robotics software.',
  ogDescription: 'EEG research, robot safety and software projects.',
  email: 'bhargdb@gmail.com',
  links: {
    linkedin: 'https://linkedin.com/in/bharg-patel',
    github: 'https://github.com/Bhargp08',
    resume: '/resume.pdf',
  },
  hero: {
    title: 'I build and stress-test AI for brain signals and robots.',
    paragraphs: [
      'First-year student in San Jose, building safety software for a simulated humanoid. Previously researched seizure prediction with UC San Diego’s Swartz Center. Hackathon winner. Seeking a summer 2027 internship in machine learning or robotics software.',
    ],
  },
  experience: [
    { heading: 'Swartz Center, UC San Diego', line: 'Computational Neuroscience Research Intern, August 2026 to December 2026', did: 'I built models that looked for the minutes before a seizure in scalp EEG, using pretrained models like REVE.', href: '/research/' },
    { heading: 'World Trade Factory', line: 'Robotics Humanoid Engineer, October 2026 to present', did: 'I work with a robotics team on safety software for a simulated humanoid, so it holds back when it isn’t sure.', href: '/robotics/' },
  ],
  contact: {
    title: 'Let’s work together',
    asks: [
      { heading: 'Hiring interns?', text: 'I’m looking for a summer 2027 internship in machine learning or robotics software.' },
      { heading: 'Running a lab or research project?', text: 'I’d like to contribute to work on EEG, neurotechnology, or robots that handle uncertainty well.' },
    ],
  },
};
