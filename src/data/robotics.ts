// NDA: keep this high level, describe results as simulated, and get written approval before adding detail.
export const robotics = {
  intro: 'When should a robot act, and when should it hold back?',
  title: 'Teaching robots to say “I’m not sure”',
  summary: 'At World Trade Factory I work on safety software for a simulated humanoid robot.',
  role: 'Robotics Humanoid Engineer, October 2026 to present',
  boxes: [
    { heading: 'Confidence and Safety', text: 'I build the confidence and safety layer in Python, using MuJoCo simulation, so a robot knows when not to trust its own predictions. That means calibrating probabilities so stated confidence matches what actually happens, monitoring sensor health and drift, testing grasp success in simulation, and adding gates that fail closed, so the robot holds back instead of guessing.' },
    { heading: 'Simulator to Hardware', text: 'I also define the software boundary between the robot’s decision and safety code and its body, so one interface can work for both the simulator and a physical humanoid. That covers the core data types, the safety rules that must always hold, the fail-closed checks, and the open questions to settle before anything runs on real hardware.' },
  ],
  note: 'The code is private under a confidentiality agreement.',
};
