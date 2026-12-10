export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  link?: string;
  logo?: string;
}

export const experiences: Experience[] = [
  {
    id: "lensvision",
    company: "Lenixvision",
    role: "Embedded Systems Intern",
    duration: "May – Aug 2026",
    location: "Hybrid",
    description: "Integrated sensors and hardware interfaces for a vision-based embedded prototype.",
    responsibilities: ["Implemented peripheral communication routines and debugged communication between modules.", "Validated hardware operation, firmware execution and system integration."],
    technologies: ["Sensors", "Peripheral Interfacing", "Hardware Debugging"],
  },
  {
    id: "emoolar",
    company: "Emoolar Technology Pvt. Ltd.",
    role: "Embedded Systems Intern",
    duration: "Feb – Apr 2026",
    location: "Remote",
    description: "Developed and debugged embedded applications on ESP32, Arduino and Raspberry Pi.",
    responsibilities: ["Used Embedded C to exchange sensor data and support remote monitoring.", "Tested hardware and firmware and documented circuits, code changes and test procedures."],
    technologies: ["ESP32", "Arduino", "Raspberry Pi", "Embedded C"],
  },
  {
    id: "firmware-research",
    company: "Professor-guided research",
    role: "Firmware Development Research Intern",
    duration: "Nov 2025–2026",
    location: "",
    description: "Developed C/C++ firmware under the guidance of a professor at IIT Madras.",
    responsibilities: ["Investigated microcontroller architectures and RTOS task scheduling.", "Explored UART, SPI and I2C through hardware interfacing."],
    technologies: ["C/C++", "RTOS", "UART", "SPI", "I2C"],
  },
  {
    id: "techqware",
    company: "TechQware",
    role: "IoT & Robotics Engineer",
    duration: "Aug – Sep 2025",
    location: "Remote",
    description: "Built connected prototypes for IoT, robotics and industrial automation.",
    responsibilities: ["Integrated microcontrollers, sensors and motor control.", "Debugged circuits and tested communication between peripherals."],
    technologies: ["IoT", "Microcontrollers", "Motor Control", "Sensor Interfacing"],
  },
];
