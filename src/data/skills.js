// Yetenek grupları. Yeni grup: diziye ekle. Kaynak: eski site about.md ("Teknik olarak" ve "Araçlar").
// İkonlar Simple Icons (CC0) setinden; marka logoları ilgili şirketlerin ticari markasıdır.
import cppIcon from "../images/skillsIcon/cplusplus.svg"
import arduinoIcon from "../images/skillsIcon/arduino.svg"
import mqttIcon from "../images/skillsIcon/mqtt.svg"
import openCvIcon from "../images/skillsIcon/opencv.svg"
import qtIcon from "../images/skillsIcon/qt.svg"
import nvidiaIcon from "../images/skillsIcon/nvidia.svg"
import gitIcon from "../images/skillsIcon/git.svg"

export const skills = [
  { title: { tr: "Programlama", en: "Programming" }, img: cppIcon, para: "C, C++, Python" },
  {
    title: { tr: "Gömülü Donanım", en: "Embedded Hardware" },
    img: arduinoIcon,
    para: "ESP8266, Raspberry Pi, NVIDIA Jetson Nano, Arduino, STM32 (ARM Cortex-M), FreeRTOS",
  },
  {
    title: { tr: "Haberleşme", en: "Communication" },
    img: mqttIcon,
    para: "UART, I2C, SPI, GPIO, MAVLink, MQTT, TCP/IP",
  },
  { title: { tr: "Görüntü İşleme", en: "Computer Vision" }, img: openCvIcon, para: "OpenCV, YOLO, MediaPipe" },
  { title: { tr: "Masaüstü Arayüz", en: "Desktop UI" }, img: qtIcon, para: "Qt (Widgets/QML)" },
  {
    title: { tr: "Yapay Zekâ", en: "AI" },
    img: nvidiaIcon,
    para: { tr: "LLM entegrasyonu, yerel yapay zekâ modelleri", en: "LLM integration, local AI models" },
  },
  { title: { tr: "Araçlar", en: "Tools" }, img: gitIcon, para: "Git, GitHub, Linux, Bash" },
]
