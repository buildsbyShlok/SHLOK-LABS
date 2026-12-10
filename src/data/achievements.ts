export interface Achievement {
  id: string;
  title: string;
  event: string;
  year: string;
  metric?: string;
  description: string;
}

export const achievements: Achievement[] = [
  {
    id: "wrc",
    title: "Global Top 5",
    event: "World Robotics Championship",
    year: "2025",
    description: "Led development of an autonomous line-following robot, including sensor calibration and motion control.",
  },
  {
    id: "ieee",
    title: "2nd Position",
    event: "IEEE Hardware Innovation Challenge",
    year: "",
    description: "Built a microcontroller-based prototype for energy-efficient power management.",
  },
  {
    id: "iag",
    title: "National Rank 12",
    event: "India Automation Games",
    year: "2025",
    description: "Competed in PLC programming, 6-DOF robotics, hydraulics and industrial automation.",
  },
  {
    id: "eyantra",
    title: "Semifinalist",
    event: "e-Yantra Innovation Challenge · IIT Bombay",
    year: "2024–25",
    description: "Developed Third Eye, an AI-powered tactile Braille device.",
  },
  {
    id: "saeindia",
    title: "Final Evaluation Qualifier",
    event: "SAEINDIA Student EV Design Challenge",
    year: "",
    description: "Contributed to battery management, motor controller integration and electrical testing.",
  },
  {
    id: "sih",
    title: "Hardware Category",
    event: "Smart India Hackathon",
    year: "2025",
    description: "Developed an IoT waste monitoring system with a six-member team.",
  },
];
