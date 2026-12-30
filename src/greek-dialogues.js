
export class GreekDialogues {
  constructor() {
    this.enabled = 'speechSynthesis' in window;
    this.lastTalk = 0;
  }

  speak(text, pitch = 1) {
    if (!this.enabled || document.hidden) return;

    const message = new SpeechSynthesisUtterance(text);
    message.lang = 'el-GR';
    message.rate = 0.95;
    message.pitch = pitch;

    speechSynthesis.speak(message);
  }

  pickup() {
    const lines = [
      'Καλησπέρα σας! Ευχαριστώ που ήρθατε.',
      'Γεια σας! Πάμε στον προορισμό μας;',
      'Ευχαριστώ, τσογλάνι! Πάμε εκεί που θέλω!'
    ];

    this.speak(lines[Math.floor(Math.random() * lines.length)]);
  }

  driving() {
    const lines = [
      'Πολύ ωραία πόλη η Αθήνα!',
      'Έχει αρκετή κίνηση σήμερα!',
      'Μήπως μπορούμε να αποφύγουμε την κίνηση;',
      'Παρακαλώ, στρίψτε στο επόμενο στενό.',
      'Τσογλάνι, μη τρέχεις τόσο! Γαμώτο, θα σκοτωθούμε!'
      'Τσογλάνε, μη τρέχεις τόσο! γαμω την αλβανια σου!'
    ];

    this.speak(lines[Math.floor(Math.random() * lines.length)], 1.1);
  }

  dropoff() {
    const lines = [
      'Εδώ είμαστε! Ευχαριστώ πολύ!',
      'Τέλεια! Καλή συνέχεια!',
      'Ευχαριστώ για τη διαδρομή!'
    ];

    this.speak(lines[Math.floor(Math.random() * lines.length)]);
  }
}
