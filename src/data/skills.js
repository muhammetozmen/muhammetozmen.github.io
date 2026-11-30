// Yetenek grupları. Yeni grup: diziye ekle. Kaynak: eski site about.md ("Teknik olarak" ve "Araçlar").
import clangIcon from "../images/skillsIcon/C_lang.png"
import cpuIcon from "../images/skillsIcon/CPU.svg"
import codeIcon from "../images/skillsIcon/code.svg"
import openCvIcon from "../images/skillsIcon/OpenCV.png"

export const skills = [
  { title: { tr: "Programlama", en: "Programming" }, img: clangIcon, para: "C, C++, Python" },
  {
    title: { tr: "Gömülü Donanım", en: "Embedded Hardware" },
    img: cpuIcon,
    para: "ESP8266, Raspberry Pi, NVIDIA Jetson Nano, Arduino, STM32 (ARM Cortex-M), FreeRTOS",
  },
  {
    title: { tr: "Haberleşme", en: "Communication" },
    img: codeIcon,
    para: "UART, I2C, SPI, GPIO, MAVLink, MQTT, TCP/IP",
  },
  { title: { tr: "Görüntü İşleme", en: "Computer Vision" }, img: openCvIcon, para: "OpenCV, YOLO, MediaPipe" },
  { title: { tr: "Masaüstü Arayüz", en: "Desktop UI" }, img: codeIcon, para: "Qt (Widgets/QML)" },
  {
    title: { tr: "Yapay Zekâ", en: "AI" },
    img: codeIcon,
    para: { tr: "LLM entegrasyonu, yerel yapay zekâ modelleri", en: "LLM integration, local AI models" },
  },
  { title: { tr: "Araçlar", en: "Tools" }, img: codeIcon, para: "Git, GitHub, Linux, Bash" },
]
