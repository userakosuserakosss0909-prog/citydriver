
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
      'Γεια σου τσογλάνε!',
      'Άντε, πού ήσουν τόση ώρα;',
      'Αντε ρε μαλακα περιμενω τοσες ωρες'
    ];

    this.speak(lines[Math.floor(Math.random() * lines.length)]);
  }

  driving() {
    const lines = [
      'Για τον πουτσο η αθηνα',
      'Έχει αρκετή κίνηση σήμερα!',
      'Μήπως μπορούμε να αποφύγουμε την κίνηση;',
      'Παρακαλώ, στρίψτε στο επόμενο στενό.',
      'Μη τρέχεις τόσο!'
    ];

    this.speak(lines[Math.floor(Math.random() * lines.length)], 1.1);
  }

  dropoff() {
    const lines = [
      'Νασε καλα γαμω την αλβανια σου',
      'Παραλιγο να με σκοτωσεις αχρηστε!',
      'αι στοδιαολο δεν ξανα μπαινω στο ταξι σου , αλβαναρα'
    ];

    this.speak(lines[Math.floor(Math.random() * lines.length)]);
  }

  ouch() {
    const now = Date.now();

    if (now - this.lastTalk < 1800) return;

    this.lastTalk = now;
    this.speak('Αουτς! Πρόσεχε!');
  }
}
