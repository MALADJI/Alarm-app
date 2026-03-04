# ⏰ Angular Multi-Alarm Clock

A sleek, feature-rich alarm clock web application built with **Angular**. Set multiple alarms with custom sounds and volume control, snooze or stop ringing alarms, and switch between light and dark themes — all in a clean, responsive UI.

---

## 📖 About

**Angular Multi-Alarm Clock** is a front-end web application that lets users manage multiple alarms simultaneously from their browser. It was built as a hands-on Angular project to practice component-based architecture, two-way data binding, and real-time interval-based logic.

The app checks the current time every second and automatically triggers any alarm whose set time matches — playing a looping audio alert and notifying the user. Each alarm is fully independent, with its own sound choice and volume setting.

---

## ✨ Features

- 🕐 **Live Clock** — Displays the current time, updated every second
- ➕ **Multiple Alarms** — Add as many alarms as you need, all tracked independently
- 🔔 **Custom Sounds** — Choose from 4 built-in alarm sounds (Beep, Soft Bell, Chime, Bell)
- 🔊 **Volume Control** — Fine-tune the volume per alarm using a range slider
- 😴 **Snooze** — Snooze any ringing alarm by 5 minutes with one click
- ⏹️ **Stop** — Instantly silence a ringing alarm
- 🗑️ **Delete** — Remove any alarm from the list at any time
- 🌙 **Dark / Light Theme** — Toggle between dark and light UI themes

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [Angular](https://angular.io/) | Front-end framework |
| TypeScript | Component logic |
| HTML5 / CSS3 | Templating and styling |
| Web Audio API | Alarm sound playback |
| Angular `FormsModule` | Two-way data binding (`ngModel`) |

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- Angular CLI

```bash
npm install -g @angular/cli
```

### Installation

```bash
# Clone the repository
git clone https://github.com/MALADJI/Alarm-app.git

# Navigate into the project
cd Alarm-app

# Install dependencies
npm install

# Start the development server
ng serve
```

Then open your browser at `http://localhost:4200`.

---

## 📂 Project Structure

```
src/
└── app/
    ├── alarm/
    │   ├── alarm.component.ts       # Alarm logic (add, play, snooze, stop, delete)
    │   ├── alarm.component.html     # Alarm UI template
    │   └── alarm.component.css      # Component styles
    ├── app.html                     # Root template
    └── app-module.ts                # App module & imports
```

---

## 📸 How It Works

1. **Set a time** using the time picker input
2. **Choose a sound** from the dropdown list
3. **Adjust the volume** with the slider
4. Click **Add Alarm** — the alarm is saved to the list
5. When the current time matches an alarm, it **rings automatically**
6. Use **Snooze** to delay by 5 minutes, or **Stop** to silence it

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

> Built with ❤️ using Angular
