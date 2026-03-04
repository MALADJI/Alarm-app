import { Component, OnInit } from '@angular/core';
import {FormsModule} from '@angular/forms';
import {DecimalPipe} from '@angular/common';

@Component({
  selector: 'app-alarm',

  templateUrl: './alarm.component.html',
  standalone: false,
  styleUrls: ['./alarm.component.css']
})
export class AlarmComponent implements OnInit {
  currentTime: string = '';
  isDarkTheme: boolean = false;

  alarms: any[] = [];
  audioPlayers: HTMLAudioElement[] = [];

  newAlarm = {
    time: '',
    sound: '',
    volume: 0.5
  };
  soundOptions = [
    { name: 'Beep', url: 'https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3' },
    { name: 'Soft bell', url: 'https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg' },
    { name: 'Chime', url: 'https://actions.google.com/sounds/v1/alarms/digital_watch_alarm_long.ogg' },
    { name: 'Bell', url: 'https://actions.google.com/sounds/v1/alarms/medium_bell_ringing_near.ogg' }
  ];


  ngOnInit() {
    this.newAlarm.sound = this.soundOptions[0].url;

    setInterval(() => {
      const now = new Date();
      this.currentTime = now.toTimeString().slice(0, 5);

      this.alarms.forEach((alarm, index) => {
        if (!alarm.ringing && this.currentTime === alarm.time) {
          this.playAlarm(index);
        }
      });
    }, 1000);
  }

  addAlarm() {
    const testAudio = new Audio(this.newAlarm.sound);
    testAudio.volume = this.newAlarm.volume;
    testAudio.play().catch(console.error); // this counts as user interaction

    this.alarms.push({
      ...this.newAlarm,
      ringing: false
    });
    this.audioPlayers.push(new Audio());
    this.newAlarm.time = '';
  }


  playAlarm(index: number) {
    const alarm = this.alarms[index];
    const audio = this.audioPlayers[index];

    console.log("Playing sound:", alarm.sound); // ✅ Log it

    audio.src = alarm.sound;
    audio.loop = true;
    audio.volume = alarm.volume;

    audio.play().then(() => {
      console.log("Audio started");
    }).catch(err => {
      console.error("Audio play failed:", err);
    });

    alarm.ringing = true;
    alert(`🔔 Alarm for ${alarm.time} is ringing!`);
  }


  stopAlarm(index: number) {
    this.audioPlayers[index].pause();
    this.audioPlayers[index].currentTime = 0;
    this.alarms[index].ringing = false;
  }

  snoozeAlarm(index: number) {
    const alarm = this.alarms[index];
    const [hour, min] = alarm.time.split(':').map(Number);
    const snoozeTime = new Date();
    snoozeTime.setHours(hour);
    snoozeTime.setMinutes(min + 5); // add 5 min
    snoozeTime.setSeconds(0);

    const newTime = snoozeTime.toTimeString().slice(0, 5);
    this.stopAlarm(index);
    this.alarms[index].time = newTime;
    alert(`😴 Snoozed to ${newTime}`);
  }

  deleteAlarm(index: number) {
    this.stopAlarm(index);
    this.alarms.splice(index, 1);
    this.audioPlayers.splice(index, 1);
  }

  getSoundName(url: string): string {
    return this.soundOptions.find(s => s.url === url)?.name || 'Custom';
  }
}
