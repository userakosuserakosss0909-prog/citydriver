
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
      'Γεια σου τσογλανε μαλακα',
      'Αντε ρε μαλακα γαμω την αλβανια σου που ησουν;',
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
      'Τσογλάνε μαλακα μην τρεχεις γαμω την αλβανια σου!'
    ];

    this.speak(lines[Math.floor(Math.random() * lines.length)], 1.1);
  }

  dropoff() {
    const lines = [
      'Εδώ είμαστε τσογλανι! Ευχαριστώ πολύ!',
      'Τέλεια! Καλή συνέχεια μπασταρδε!',
      'Γαμω την αλαβανια σου φευγω!'
    ];

    this.speak(lines[Math.floor(Math.random() * lines.length)]);
  }
}
  ouch() {
    const now = Date.now();

    // Να μην επαναλαμβάνεται συνεχώς η φωνή
    if (now - this.lastTalk < 1800) return;

    this.lastTalk = now;
    this.speak('Αουτς! Πρόσεχε!');
  }
