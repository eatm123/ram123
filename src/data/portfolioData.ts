import { Project, SkillItem, ExperienceItem, EducationItem, CertificateItem, GalleryItem } from '../types';
import profilePhotoUrl from '../assets/images/regenerated_image_1787030133231.webp';
import smartWaterLevelImg from '../assets/images/regenerated_image_1787031915202.png';
import aiSafetyCamImg from '../assets/images/regenerated_image_1787031922913.png';
import roboticArmImg from '../assets/images/regenerated_image_1787032403670.png';
import loraCommunicatorImg from '../assets/images/regenerated_image_1787032294508.webp';
import rfidAttendanceImg from '../assets/images/rfid_attendance_1787031008164.jpg';
import switchyardImg from '../assets/images/substation_switchyard_gal3_1787033307794.jpg';

export const personalInfo = {
  name: "Shlok Kumar Sahu",
  title: "Electrical Engineering Student | Electronics & IoT Enthusiast",
  tagline: "Bridging the gap between high-voltage power systems, intelligent microcontrollers, and modern IoT automation.",
  shortBio: "I am a B.Tech Electrical Engineering student passionate about electrical systems, electronics, automation, embedded systems, IoT and innovative engineering solutions.",
  fullBio: `I am currently pursuing my B.Tech in Electrical Engineering from Einstein Academy of Technology and Management, Khordha, with a strong foundation built through my prior Diploma in Electrical Engineering. 

My engineering journey revolves around turning circuit schematics and embedded code into real-world automated prototypes. From building wireless RF-based industrial water monitors and 6-DOF robotic sorting arms to deploying ESP32-based AI safety cameras and LoRa emergency transceivers, I enjoy tackling engineering challenges from the component level to complete integrated systems.`,
  location: "Loisingha, Balangir, Odisha, India",
  email: "shloksahu089@gmail.com",
  phone: "+91 93371 92382",
  profileImage: profilePhotoUrl,
  status: "Available for Internships & Engineering Roles",
  socials: {
    github: "https://github.com/shloksahu",
    linkedin: "https://www.linkedin.com/in/shlok-kumar-sahu-5b34b7386?trk=contact-info",
    instagram: "https://www.instagram.com/shlok___kumar___",
  },
  interests: [
    "Electrical Engineering",
    "Industrial Electrical Systems",
    "Electronics & Hardware Design",
    "Embedded Systems (ESP32/Arduino)",
    "Industrial Automation & PLC",
    "Internet of Things (IoT)",
    "Robotics & Mechatronics",
    "Renewable Energy & Solar",
    "Industrial Safety Protocols"
  ],
  stats: [
    { label: "Degree Path", value: "B.Tech (EE)", description: "Electrical Engineering at EATM" },
    { label: "Foundation", value: "Diploma (EE)", description: "Core Electrical Engineering" },
    { label: "Hands-on Projects", value: "5+ Built", description: "IoT, Robotics & Automation" },
    { label: "Specialization", value: "IoT & Embedded", description: "Hardware & Microcontrollers" }
  ]
};

export const skillsData: SkillItem[] = [
  // Electrical Engineering
  { name: "Electrical Machines (Transformers, Motors, Generators)", level: 85, category: "electrical", iconName: "Zap", description: "AC/DC Motors, Transformers, Synchronous machines operation and testing" },
  { name: "Power Systems (Generation, Transmission & Distribution)", level: 82, category: "electrical", iconName: "Activity", description: "Power transmission parameters, load flow, grid fundamentals" },
  { name: "Electrical Measurements & Instrumentation", level: 88, category: "electrical", iconName: "Gauge", description: "Energy meters, multimeters, oscilloscopes, CT/PT transducers" },
  { name: "Basic Protection Systems & Switchgear", level: 80, category: "electrical", iconName: "ShieldCheck", description: "Circuit breakers (MCB/MCCB/SF6), protective relays, earthing systems" },

  // Electronics & Embedded
  { name: "Arduino Development (Uno, Mega, Nano)", level: 90, category: "electronics", iconName: "Cpu", description: "Hardware prototyping, analog/digital I/O, timer interrupts, serial debugging" },
  { name: "ESP32 & NodeMCU Microcontrollers", level: 88, category: "electronics", iconName: "Radio", description: "Dual-core ESP32, ESP32-CAM, Wi-Fi webservers, deep sleep modes, OTA" },
  { name: "Sensor Interfacing & Signal Conditioning", level: 88, category: "electronics", iconName: "Disc", description: "Ultrasonic, IR, TCS34725 RGB, PIR, temperature, current transducers" },
  { name: "Embedded Hardware & Circuit Design", level: 82, category: "electronics", iconName: "Layers", description: "Custom prototype soldering, breadboarding, voltage regulators, power filtering" },

  // IoT & Communication
  { name: "Wi-Fi (HTTP, REST, WebSockets)", level: 85, category: "iot", iconName: "Wifi", description: "ESP32 asynchronous web server, REST API calls, telemetry streaming" },
  { name: "LoRa Long-Range Communication", level: 82, category: "iot", iconName: "Antenna", description: "SX1278 transceiver, point-to-point telemetry, frequency hopping" },
  { name: "RF 433 MHz Telemetry (HT12E/HT12D)", level: 88, category: "iot", iconName: "RadioTower", description: "Encoder/decoder ICs, wireless switching without microcontrollers" },
  { name: "IoT Automation & Cloud Telemetry", level: 84, category: "iot", iconName: "Cloud", description: "ThingSpeak, Blynk, Telegram Bot API automated alerting" },

  // Tools & Simulation
  { name: "MATLAB & Simulink", level: 78, category: "tools", iconName: "Binary", description: "Electrical circuit simulation, waveform analysis, mathematical modeling" },
  { name: "Proteus VSM & Simulation", level: 82, category: "tools", iconName: "CircuitBoard", description: "Microcontroller circuit simulation, PCB trace routing, virtual test bench" },
  { name: "Embedded C / C++ Firmware", level: 88, category: "programming", iconName: "Code", description: "Firmware flashing, register manipulation, memory-optimized algorithms" },
  { name: "AutoCAD Electrical (SLD)", level: 75, category: "tools", iconName: "PenTool", description: "Single line diagrams (SLD), panel layouts, schematic drafting" }
];

export const projectsData: Project[] = [
  {
    id: "smart-water-level-indicator",
    title: "Smart Water Level Indicator & Auto-Controller",
    subtitle: "Automated RF Wireless Water Level Monitoring with Dual-Mode Pump Protection",
    category: "Electrical & Automation",
    description: "An automated wireless water monitoring and management system designed to prevent overflow and dry-run pump damage. It utilizes 433MHz RF communication with HT12E/HT12D encoder/decoder pairs to transmit multi-level tank status to a master receiver station equipped with automatic relay pump control.",
    technologies: ["Arduino Uno", "RF 433 MHz (TX/RX)", "HT12E & HT12D ICs", "Relay Module", "Multi-probe Sensors", "Buzzer Alarm", "Solar Concept"],
    features: [
      "Four-level real-time water monitoring (25%, 50%, 75%, 100%)",
      "Wireless RF telemetry eliminates long cabling between overhead tank and ground pump",
      "Automated pump ON when water falls below threshold & automatic cut-off when full",
      "Audible buzzer alert for tank full and dry-run protection states",
      "Fail-safe manual bypass switch for maintenance and emergency operations",
      "Low-power solar charging circuit concept for remote rooftop installation"
    ],
    image: smartWaterLevelImg,
    githubUrl: "https://github.com/shloksahu/smart-water-level-controller",
    liveDemoUrl: "#",
    circuitDetails: {
      microcontroller: "Arduino Uno / Standalone ATmega328P with HT12E Encoder",
      sensorsAndModules: ["4-Stage Stainless Steel Water Probes", "433 MHz RF Transmitter & Receiver Pair", "HT12E/HT12D Encoder-Decoder", "10A 250V AC Relay Module", "Active Piezo Buzzer", "LED Bar Indicator"],
      powerSupply: "12V DC Adapter stepped down to 5V DC via LM7805 regulator + Solar Battery Option",
      communication: "Simplex Wireless RF 433MHz amplitude shift keying (ASK)",
      workingPrinciple: "Water contact with immersion probes closes low-voltage sensing loops, driving the HT12E parallel data pins. The encoded nibble is broadcast over RF 433MHz. The receiver HT12D decodes valid transmissions and triggers both the LED status array and an optoisolated relay driving the pump motor contactor.",
      pinConnections: [
        "Tank Probe Levels -> Transistor Level Switchers -> HT12E Data Pins (AD8-AD11)",
        "HT12E DOUT -> 433 MHz RF Transmitter DATA",
        "433 MHz RF Receiver DATA -> HT12D DIN",
        "HT12D Data Outputs -> Arduino Digital Pins D2-D5 & Status LEDs",
        "Arduino Pin D8 -> Relay Module IN (Pump Control)",
        "Arduino Pin D9 -> Buzzer Alarm"
      ]
    }
  },
  {
    id: "ai-industrial-safety-camera",
    title: "AI Industrial Safety & Surveillance Camera",
    subtitle: "Real-time Machine Vision Intrusion & Safety Violation Alerting System",
    category: "IoT & Embedded",
    description: "An edge-AI powered IoT surveillance unit built around the ESP32-CAM module. Designed for industrial plant safety, it captures video frames, detects personnel or unauthorized zone presence, and instantly transmits alert photos and warning telemetry to an industrial supervisor's Telegram channel via Wi-Fi.",
    technologies: ["ESP32-CAM (AI-Thinker)", "OV2640 2MP Camera", "Telegram Bot API", "HTTPS / Wi-Fi", "PIR Motion Sensor", "Edge AI Image Capture"],
    features: [
      "Industrial safety and restricted zone boundary monitoring",
      "Camera-based snapshot capture triggered by movement or timed intervals",
      "Real-time instant alert notifications pushed directly to authorized Telegram chats",
      "High-resolution image transmission over secure HTTPS TLS protocols",
      "Web streaming interface accessible via local network for remote inspection",
      "Compact form factor suitable for mounting in electrical control rooms & switchyards"
    ],
    image: aiSafetyCamImg,
    githubUrl: "https://github.com/shloksahu/esp32-cam-industrial-safety",
    liveDemoUrl: "#",
    circuitDetails: {
      microcontroller: "ESP32-S dual-core 240MHz with 4MB PSRAM (AI-Thinker CAM)",
      sensorsAndModules: ["OV2640 2-Megapixel Camera Sensor", "HC-SR501 Passive Infrared (PIR) Sensor", "High-intensity Flash LED", "MicroSD Card Module (local logging)"],
      powerSupply: "5V 2A DC Regulated Switch-Mode Power Supply (SMPS)",
      communication: "IEEE 802.11 b/g/n Wi-Fi with TLS 1.2 Telegram Bot API endpoint integration",
      workingPrinciple: "The PIR sensor wakes the ESP32-CAM from light sleep upon detecting movement in hazard zones. The camera captures an optimized JPEG frame into PSRAM, formats a multipart POST request with camera timestamp, and transmits it directly to the Telegram cloud server for supervisor triage.",
      pinConnections: [
        "PIR Sensor OUT -> ESP32-CAM GPIO 13",
        "Onboard Flash LED -> ESP32-CAM GPIO 4",
        "OV2640 D0-D7, PCLK, VSYNC, HREF -> Dedicated parallel DVP camera interface",
        "Power VCC -> 5V external rail, GND -> Common GND"
      ]
    }
  },
  {
    id: "colour-sorting-robotic-arm",
    title: "Colour Sorting 6-DOF Robotic Arm",
    subtitle: "Automated Industrial Material Inspection & Mechatronic Sorting Cell",
    category: "Robotics",
    description: "An automated mechatronic workstation that detects moving parts on a conveyor belt, analyzes their exact RGB chromatic profile using the TCS34725 sensor, and commands a multi-axis 6-servo robotic arm to pick and place items into designated color bins.",
    technologies: ["Arduino Mega 2560", "PCA9685 16-Ch PWM Driver", "TCS34725 RGB Sensor", "MG996R & SG90 Servos", "Conveyor Belt", "I2C Bus"],
    features: [
      "High-accuracy optical RGB color detection with integrated white LED illuminator",
      "Automated conveyor belt indexing using DC motor driver synchronization",
      "Six-axis articulated robotic arm kinematics for smooth pick-and-place trajectories",
      "I2C-driven PCA9685 PWM controller offloading all servo timing from the main MCU",
      "Configurable sorting logic for red, green, blue, yellow, and defective components",
      "Real-time sorting count and status telemetry output to serial monitor / LCD display"
    ],
    image: roboticArmImg,
    githubUrl: "https://github.com/shloksahu/colour-sorting-robotic-arm",
    liveDemoUrl: "#",
    circuitDetails: {
      microcontroller: "Arduino Mega 2560 R3 (54 Digital I/O, 16 Analog Inputs)",
      sensorsAndModules: ["Adafruit TCS34725 Color Sensor with IR filter", "PCA9685 16-Channel 12-Bit PWM I2C Driver", "4x MG996R High-Torque Metal Gear Servos", "2x SG90 Micro Servos", "L298N Motor Driver", "DC Gear Motor for Conveyor"],
      powerSupply: "Dual Power Rails: 5V 10A dedicated servo power supply + 12V 2A conveyor rail + 9V Arduino logic",
      communication: "I2C protocol (SDA/SCL) at 400kHz Fast Mode",
      workingPrinciple: "As parts approach the inspection station on the conveyor, the TCS34725 reads normalized RGB chromaticity values. The Arduino Mega calculates the target color class, stops the conveyor briefly, calculates inverse kinematic servo angles, and writes PWM pulse widths over I2C to execute smooth sorting.",
      pinConnections: [
        "TCS34725 (SDA, SCL) -> Arduino Mega Pins 20 (SDA), 21 (SCL)",
        "PCA9685 (SDA, SCL) -> Arduino Mega Pins 20 (SDA), 21 (SCL)",
        "PCA9685 PWM Ch 0-5 -> Robotic Arm Base, Shoulder, Elbow, Wrist Pitch, Wrist Roll, Gripper",
        "Arduino Pin D7, D8 -> L298N IN1, IN2 (Conveyor Direction)",
        "Arduino Pin D9 -> L298N ENA (Conveyor PWM Speed)"
      ]
    }
  },
  {
    id: "lora-walkie-talkie",
    title: "Long-Range LoRa Emergency Communicator",
    subtitle: "Off-Grid Point-to-Point Industrial Voice & Data Transceiver",
    category: "IoT & Embedded",
    description: "A resilient, off-grid communication handset designed for industrial substations, remote mining sites, and emergency disaster scenarios where cellular and Wi-Fi networks are unavailable. Features point-to-point text and packetized voice telemetry over the 433/868 MHz LoRa spectrum.",
    technologies: ["ESP32 DevKit", "SX1278 LoRa Module (433MHz)", "0.96\" I2C OLED Display", "Push-To-Talk (PTT) Switch", "3.7V Li-ion & TP4056 BMS", "Rotary Encoder"],
    features: [
      "Long-range off-grid RF communication covering multiple kilometers with line of sight",
      "OLED display showing signal RSSI, SNR, packet sequence, and battery percentage",
      "Multi-channel frequency and spreading factor selection (SF7 to SF12)",
      "Push-To-Talk (PTT) interface with ergonomic tactile buttons and vibration alert",
      "Integrated TP4056 lithium battery charging system with over-discharge protection",
      "CRC error checking and acknowledged transmission protocols for reliable delivery"
    ],
    image: loraCommunicatorImg,
    githubUrl: "https://github.com/shloksahu/lora-emergency-communicator",
    liveDemoUrl: "#",
    circuitDetails: {
      microcontroller: "ESP32 NodeMCU 38-Pin Module with Dual Core Xtensa LX6",
      sensorsAndModules: ["Semtech SX1278 RA-02 LoRa Transceiver (433MHz)", "SSD1306 128x64 I2C OLED Screen", "Rotary Encoder with Push Button", "Tactile PTT Switch", "MAX9814 Electret Mic & PAM8403 Audio Amp", "TP4056 Battery Management Module"],
      powerSupply: "3.7V 2000mAh 18650 Li-ion Cell with 3.3V Ultra-Low Dropout (LDO) Regulator",
      communication: "SPI Bus for LoRa SX1278 (SCK, MISO, MOSI, NSS) + I2C Bus for OLED",
      workingPrinciple: "Messages or encoded voice packets are loaded into the SX1278 FIFO buffer. The transceiver modulates the carrier using Chirp Spread Spectrum (CSS), achieving exceptional receiver sensitivity (-148 dBm) to overcome industrial electromagnetic interference.",
      pinConnections: [
        "SX1278 NSS -> ESP32 GPIO 5",
        "SX1278 SCK -> ESP32 GPIO 18",
        "SX1278 MOSI -> ESP32 GPIO 23",
        "SX1278 MISO -> ESP32 GPIO 19",
        "SX1278 DIO0 -> ESP32 GPIO 2 (Interrupt Pin)",
        "OLED SDA/SCL -> ESP32 GPIO 21, GPIO 22",
        "PTT Button -> ESP32 GPIO 4 (Internal Pull-Up)"
      ]
    }
  },
  {
    id: "rfid-attendance-system",
    title: "Smart RFID Attendance & Access Management",
    subtitle: "Contactless Campus & Industrial Attendance with Web Telemetry Dashboard",
    category: "IoT & Embedded",
    description: "A contactless, anti-tamper attendance logging station built with an ESP32 microcontroller and RC522 13.56MHz RFID reader. It logs student or worker timestamps, verifies credentials against local EEPROM / internal flash, and serves an administrative dashboard over Wi-Fi.",
    technologies: ["ESP32 NodeMCU", "RC522 13.56 MHz RFID", "SPI Protocol", "Web Dashboard", "Buzzer & RGB LEDs", "NTP Time Sync"],
    features: [
      "Contactless high-speed 13.56MHz RFID card and key fob identification",
      "Instant visual and acoustic confirmation (Buzzer tone + Green/Red LED indicators)",
      "Automated NTP internet clock synchronization for tamper-proof timestamping",
      "Built-in lightweight web dashboard hosted on ESP32 for attendance logs and reports",
      "Admin mode for enrolling new student UID smart cards directly through the web UI",
      "CSV attendance export functionality for direct ingestion into Excel or college databases"
    ],
    image: rfidAttendanceImg,
    githubUrl: "https://github.com/shloksahu/esp32-rfid-attendance",
    liveDemoUrl: "#",
    circuitDetails: {
      microcontroller: "ESP32-WROOM-32 32-Bit Microcontroller with Wi-Fi & Bluetooth",
      sensorsAndModules: ["MFRC522 RFID Reader / Writer Module (13.56MHz)", "16x2 I2C LCD Display", "Bicolor / RGB Status LED", "Piezo Buzzer", "Push Button (Mode Select)"],
      powerSupply: "5V USB / 5V 1A DC External Power Adapter",
      communication: "SPI Bus (RFID Reader) + I2C (16x2 LCD) + Wi-Fi HTTP Server",
      workingPrinciple: "When an RFID tag enters the 13.56MHz electromagnetic field, the tag's unique 4-byte or 7-byte UID is read via SPI. The ESP32 compares the UID against the registered database, records the exact NTP timestamp, triggers the affirmative buzzer, updates the LCD, and publishes the record to the web portal.",
      pinConnections: [
        "RC522 SDA(SS) -> ESP32 GPIO 5",
        "RC522 SCK -> ESP32 GPIO 18",
        "RC522 MOSI -> ESP32 GPIO 23",
        "RC522 MISO -> ESP32 GPIO 19",
        "RC522 RST -> ESP32 GPIO 22",
        "I2C LCD SDA/SCL -> ESP32 GPIO 21, GPIO 22",
        "Status Buzzer -> ESP32 GPIO 15",
        "Green LED -> ESP32 GPIO 2, Red LED -> ESP32 GPIO 4"
      ]
    }
  }
];

export const experienceData: ExperienceItem[] = [
  {
    id: "industrial-training-internship",
    company: "Industrial Training & Technical Workshops",
    role: "Electrical Systems & Embedded Automation Trainee",
    type: "Industrial Training / Internship",
    period: "Academic Training Sessions",
    location: "Odisha, India",
    department: "Power Distribution, Motor Controls & Microcontroller Interfacing",
    responsibilities: [
      "Hands-on practice in assembling and wiring AC motor starters (DOL, Star-Delta, Auto-transformer).",
      "Fault-finding and testing of electrical control panels and relay logic circuits.",
      "Calibration and handling of precision electrical measuring instruments (Earth tester, Megger, Clamp meter).",
      "Interfacing microcontrollers (Arduino, ESP32) with industrial sensors and relays for automated control."
    ],
    skillsLearned: [
      "Motor Starter Wiring",
      "Panel Layout Troubleshooting",
      "Insulation Resistance (Megger) Testing",
      "Relay Logic Troubleshooting"
    ],
    industrialExposure: "Hands-on laboratory and plant environment bridging academic theoretical concepts with practical industrial electrical practices.",
    isPlaceholder: false
  }
];

export const educationData: EducationItem[] = [
  {
    id: "btech-ee",
    degree: "Bachelor of Technology (B.Tech)",
    field: "Electrical Engineering",
    institution: "Einstein Academy of Technology and Management (EATM)",
    location: "Khordha, Bhubaneswar, Odisha, India",
    period: "2023 – Present (Pursuing)",
    score: "Good Academic Standing",
    highlights: [
      "Core focus on Power Systems, Electrical Machines, Control Systems, Power Electronics, and High Voltage Engineering.",
      "Active participant in technical symposiums, robotics clubs, and hands-on hardware project exhibitions.",
      "Lead developer for embedded engineering prototypes representing the department."
    ],
    keyCourses: [
      "Electrical Machines I & II",
      "Power System Analysis",
      "Control Systems Engineering",
      "Power Electronics & Drives",
      "Microprocessors & Microcontrollers",
      "Transmission & Distribution",
      "Renewable Energy Systems"
    ]
  },
  {
    id: "diploma-ee",
    degree: "Diploma in Engineering",
    field: "Electrical Engineering",
    institution: "State Council for Technical Education & Vocational Training (SCTE&VT)",
    location: "Odisha, India",
    period: "Completed",
    score: "First Class with Distinction",
    highlights: [
      "Built a solid practical and laboratory foundation in circuit theory, electrical wiring, machine testing, and electronic components.",
      "Graduated with hands-on technical competencies in workshop fabrication, machine maintenance, and schematic drafting."
    ],
    keyCourses: [
      "Basic Electrical & Electronics",
      "Electrical Workshop Practice",
      "Circuit & Network Theory",
      "Electrical Engineering Drawing",
      "Generation & Economics of Power",
      "Industrial Electronics"
    ]
  },
  {
    id: "matriculation-10th",
    degree: "Secondary School Examination (10th)",
    field: "General Science & Mathematics",
    institution: "Government High School",
    location: "Loisingha, Balangir, Odisha, India",
    period: "Completed (BSE Odisha)",
    score: "Completed with High Merit",
    highlights: [
      "Strong academic foundation in Mathematics, Physical Sciences, and Environmental Studies.",
      "Active participation in school science fairs and regional quiz competitions."
    ],
    keyCourses: [
      "Mathematics",
      "Physical Science",
      "Life Science",
      "English & Regional Studies"
    ]
  }
];

export const certificatesData: CertificateItem[] = [
  {
    id: "cert-1",
    title: "Industrial Electrical Maintenance & Switchyard Systems",
    issuer: "Industrial Training Program / Vedanta Exposure",
    date: "2024",
    credentialId: "IND-EE-2024-089",
    category: "Industrial Training",
    description: "Comprehensive practical exposure covering switchyard operations, transformer maintenance, SF6 circuit breakers, and industrial electrical safety protocols."
  },
  {
    id: "cert-2",
    title: "Embedded Systems & IoT Hardware Prototyping",
    issuer: "Technical Training & Certification",
    date: "2024",
    credentialId: "IOT-ESP-2024-412",
    category: "Technical",
    description: "Hands-on certification in ESP32/Arduino programming, sensor interfacing, wireless communication protocols (RF, LoRa, Wi-Fi), and cloud IoT integration."
  },
  {
    id: "cert-3",
    title: "Academic Excellence in Electrical Engineering",
    issuer: "Einstein Academy of Technology and Management (EATM)",
    date: "2023 - 2024",
    credentialId: "EATM-EE-MERIT-01",
    category: "Academic",
    description: "Recognition for outstanding academic performance, active project contributions, and excellence in electrical laboratory coursework."
  },
  {
    id: "cert-4",
    title: "Robotics & Automation Mechatronics Workshop",
    issuer: "State Level Engineering Tech Fest",
    date: "2023",
    credentialId: "ROBO-WS-2023-99",
    category: "Workshop",
    description: "Intensive training on multi-axis robotic arm kinematics, servo drivers, color vision sensors, and conveyor automation design."
  }
];

export const galleryData: GalleryItem[] = [
  {
    id: "gal-1",
    title: "ESP32 & Arduino Hardware Workbench",
    category: "Electronics",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
    caption: "Prototyping breadboard circuits, sensor arrays, and microcontroller pinout testing at the electronics workbench."
  },
  {
    id: "gal-2",
    title: "6-DOF Robotic Arm Assembly",
    category: "Robotics",
    imageUrl: roboticArmImg,
    caption: "Mechanical calibration of MG996R servo motors and gripper end-effector for color-sorting automated cell."
  },
  {
    id: "gal-3",
    title: "High-Voltage Switchyard & Substation Study",
    category: "Industrial Training",
    imageUrl: switchyardImg,
    caption: "Observing power transformer bushings, isolators, and busbar arrangements during industrial switchyard training."
  },
  {
    id: "gal-4",
    title: "Smart RF Water Level Controller Prototype",
    category: "Projects",
    imageUrl: smartWaterLevelImg,
    caption: "Testing 433MHz wireless telemetry and automatic relay pump switching logic with simulated water probes."
  },
  {
    id: "gal-5",
    title: "LoRa Emergency Handset & OLED Interface",
    category: "Projects",
    imageUrl: loraCommunicatorImg,
    caption: "Field testing point-to-point off-grid communication range, battery life, and RSSI signal strength."
  },
  {
    id: "gal-6",
    title: "Electrical Machine Laboratory & Motor Testing",
    category: "Electrical Work",
    imageUrl: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=900&q=80",
    caption: "Running speed-torque load characterization and efficiency measurements on 3-phase induction motors in the college lab."
  },
  {
    id: "gal-7",
    title: "Campus Engineering Tech Fest & Demonstrations",
    category: "College",
    imageUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80",
    caption: "Demonstrating IoT automated solutions and robotics projects to college professors, peers, and industry evaluators."
  },
  {
    id: "gal-8",
    title: "ESP32-CAM AI Safety Monitoring Unit",
    category: "Electronics",
    imageUrl: aiSafetyCamImg,
    caption: "Configuring the OV2640 camera module and Telegram Bot API triggers for restricted industrial zone alert logging."
  }
];
