export class GreekDialogues {
  constructor() {
    this.enabled = 'speechSynthesis' in window;
    this.lastTalk = 0;
    this.lastLines = {};
  }

  speak(text, pitch = 1) {
    if (!this.enabled || document.hidden) return;

    const message = new SpeechSynthesisUtterance(text);
    message.lang = 'el-GR';
    message.rate = 0.95;
    message.pitch = pitch;

    speechSynthesis.speak(message);
  }

  randomLine(group, lines, pitch = 1) {
    let choices = lines.filter(line => line !== this.lastLines[group]);

    if (choices.length === 0) choices = lines;

    const line = choices[Math.floor(Math.random() * choices.length)];

    this.lastLines[group] = line;
    this.speak(line, pitch);
  }

  pickup() {
    const lines = [
      'Γεια σου τσογλάνε!',
      'Άντε, πού ήσουν τόση ώρα;',
      'Αντε ρε μαλακα περιμενω τοσες ωρες',
      'Καλησπέρα! Ξέρεις τον δρόμο;',
      'Πάμε στο κέντρο, βιάζομαι μαλακα αλί!',
      'Ελπίζω να μην έχει κίνηση σήμερα γιατι αλλιως θα τα σπασω ολα!',
      'Άνοιξε την πόρτα, έφτασα μαλακα!',
      'Πάμε τσογλανη, έχω αργήσει!'
    ];

    this.randomLine('pickup', lines);
  }

  driving() {
    const lines = [
      'Για τον πουτσο η αθηνα',
      'Έχει αρκετή κίνηση σήμερα!',
      'Μήπως μπορούμε να αποφύγουμε την κίνηση;',
      'στρίψτε στο επόμενο στενό και γρηγορα.',
      'Μη τρέχεις τόσο ρε μαλακα θα μας σκοτωσεις!',
      'Πόση ώρα έχουμε ακόμα οδηγε;',
      'Νομίζω ότι χάσαμε τον δρόμο αχρηστε οδηγε , μην σου καψω το σπιτι!',
      'Άντε λίγο πιο γρήγορα , πατα γκαζι μωρη αναπηρη!',
      'Πρόσεχε τα φανάρια ρε ακαταληλε!',
      'Σκατα οδηγείς σήμερα!'
    ];

    this.randomLine('driving', lines, 1.1);
  }

  dropoff() {
    const lines = [
      'Νασε καλα γαμω την αλβανια σου',
      'Παραλιγο να με σκοτωσεις αχρηστε!',
      'αι στοδιαολο δεν ξανα μπαινω στο ταξι σου , αλβαναρα',
      'χαλια η διαδρομή, δεν θα ξανα μπω σε ταξι!',
      'Την επόμενη φορά θα πάρω λεωφορείο αντε στοδιαολο!',
      'Να είσαι καλά, γεια σου!',
      'Πολύ καλή δουλειά οδηγέ , πανε καψε το αμαξι!',
      'Αυτή ήταν περιπέτεια , παραλιγο να πεθανω!'
    ];

    this.randomLine('dropoff', lines);
  }

  ouch() {
    const now = Date.now();

    if (now - this.lastTalk < 1800) return;

    this.lastTalk = now;

    const lines = [
      'Αουτς! Γαμω το σπιτι σου',
      'Ρε! Κοίτα πού πας ρε ανηκανε!',
      'Ωχ! Με τρόμαξες , έλα να το τελειωσουμε τσογλανε αλβανε μαλακα!',
      'Πρόσεχε λίγο ρε τσογλανε σκουλικι της λασπης!',
      'Τι κάνεις εκεί ρε μπασταρδε;',
      'Έι! Είμαι κι εγώ εδώ σου μιλαω ρε μουνοσκυλο!',
      'Πω πω! Δεν κοιτάς μπροστά αχρηστε;',
      'Σιγά! Θα μας τρελάνεις γαμω!'
    ];

    this.randomLine('ouch', lines);
  }
}
