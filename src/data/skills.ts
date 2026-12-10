export interface SkillGroup {
  id: string;
  number: string;
  title: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "robotics-embedded",
    number: "01",
    title: "Embedded Systems",
    skills: ["ESP32", "Arduino Uno/Nano", "Raspberry Pi 4", "Embedded C", "UART", "SPI", "I2C", "GPIO"],
  },
  {
    id: "robotics",
    number: "02",
    title: "Robotics & Control",
    skills: ["ROS 2", "Nav2", "Gazebo", "RViz2", "TF2", "URDF", "SLAM", "A*", "Siemens PLC", "Ladder Logic", "Motor Control", "Sensor Interfacing"],
  },
  {
    id: "ai-cv",
    number: "03",
    title: "Vision & IoT",
    skills: ["C++", "Python", "OpenCV", "MediaPipe", "Firebase", "REST APIs", "JSON"],
  },
  {
    id: "tools",
    number: "04",
    title: "Engineering Tools",
    skills: ["MATLAB", "ESP-IDF", "Arduino IDE", "Fusion 360", "PCB Design", "3D Printing", "Hardware Debugging", "VS Code", "Git", "GitHub"],
  },
  {
    id: "fullstack",
    number: "05",
    title: "Software Development",
    skills: ["React", "Next.js", "Node.js", "Express", "Tailwind CSS", "MongoDB", "PostgreSQL"],
  },
];
