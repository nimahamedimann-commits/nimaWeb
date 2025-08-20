const quizFragen = [
  {
    frage: "Welche drei Rollen gibt es im Scrum Team?",
    antworten: [
      "Product Owner, Scrum Master, Developers",
      "Manager, Tester, Entwickler",
      "Projektleiter, Kunde, Entwickler",
      "Scrum Master, Projektleiter, Sponsor",
    ],
    korrekt: "Product Owner, Scrum Master, Developers",
  },
  {
    frage: "Wie lange dauert ein Sprint üblicherweise?",
    antworten: ["1-4 Wochen", "6 Monate", "1 Tag", "Unbegrenzt"],
    korrekt: "1-4 Wochen",
  },
  {
    frage: "Wie lange dauert ein Daily Scrum maximal?",
    antworten: ["15 Minuten", "30 Minuten", "1 Stunde", "Unbegrenzt"],
    korrekt: "15 Minuten",
  },
  {
    frage: "Was ist das Ziel eines Sprint Reviews?",
    antworten: [
      "Das Inkrement präsentieren und Feedback einholen",
      "Neue Entwickler einstellen",
      "Das Team bewerten",
      "Den nächsten Sprint planen",
    ],
    korrekt: "Das Inkrement präsentieren und Feedback einholen",
  },
  {
    frage: "Wer ist verantwortlich für die Product Backlog Items?",
    antworten: ["Scrum Master", "Product Owner", "Developers", "Stakeholder"],
    korrekt: "Product Owner",
  },
  {
    frage: "Was ist ein Inkrement?",
    antworten: [
      "Ein fertiggestelltes Produktteil mit Wert",
      "Ein Sprintziel",
      "Ein neues Backlog",
      "Ein Prototyp ohne Funktion",
    ],
    korrekt: "Ein fertiggestelltes Produktteil mit Wert",
  },
  {
    frage: "Wann endet ein Sprint?",
    antworten: [
      "Wenn alle Aufgaben erledigt sind",
      "Nach Ablauf der Sprint-Zeit",
      "Wenn der Product Owner es entscheidet",
      "Wenn der Scrum Master es beendet",
    ],
    korrekt: "Nach Ablauf der Sprint-Zeit",
  },
  {
    frage: "Welche Zeremonie dient der kontinuierlichen Verbesserung?",
    antworten: [
      "Sprint Retrospektive",
      "Sprint Review",
      "Daily Scrum",
      "Release Planning",
    ],
    korrekt: "Sprint Retrospektive",
  },
  {
    frage: "Wer sorgt dafür, dass Scrum verstanden und angewendet wird?",
    antworten: ["Scrum Master", "Product Owner", "Projektleiter", "Manager"],
    korrekt: "Scrum Master",
  },
  {
    frage: "Wie heißt die Liste aller bekannten Anforderungen?",
    antworten: [
      "Product Backlog",
      "Sprint Backlog",
      "Task Liste",
      "User Story Map",
    ],
    korrekt: "Product Backlog",
  },
  {
    frage: "Was ist das Sprint Goal?",
    antworten: [
      "Das Ziel, das im Sprint erreicht werden soll",
      "Die Kapazität des Teams",
      "Die Definition of Done",
      "Das Review-Ergebnis",
    ],
    korrekt: "Das Ziel, das im Sprint erreicht werden soll",
  },
  {
    frage: "Wer erstellt das Sprint Backlog?",
    antworten: ["Developers", "Product Owner", "Scrum Master", "Stakeholder"],
    korrekt: "Developers",
  },
  {
    frage: "Was passiert, wenn ein Sprint-Ziel nicht erreicht wird?",
    antworten: [
      "Das Team lernt daraus und macht Retrospektive",
      "Der Sprint wird sofort abgebrochen",
      "Der Product Owner wird ersetzt",
      "Das Inkrement wird gelöscht",
    ],
    korrekt: "Das Team lernt daraus und macht Retrospektive",
  },
  {
    frage: "Wie groß sollte ein Scrum Team sein?",
    antworten: [
      "10 oder weniger Personen",
      "Mindestens 20 Personen",
      "Nur 2 Personen",
      "Unbegrenzt viele Personen",
    ],
    korrekt: "10 oder weniger Personen",
  },
  {
    frage: "Wer ist für die Qualität des Inkrements verantwortlich?",
    antworten: ["Developers", "Product Owner", "Scrum Master", "Tester"],
    korrekt: "Developers",
  },
  {
    frage: "Was ist die Definition of Done?",
    antworten: [
      "Eine Vereinbarung, wann Arbeit als fertig gilt",
      "Das Sprintziel",
      "Die Priorisierung der Backlog Items",
      "Ein Bericht für das Management",
    ],
    korrekt: "Eine Vereinbarung, wann Arbeit als fertig gilt",
  },
  {
    frage: "Welche Meeting-Artefakte gibt es in Scrum?",
    antworten: [
      "Product Backlog, Sprint Backlog, Inkrement",
      "Projektplan, Meilensteine, Roadmap",
      "Daily Report, Weekly Report, Statusbericht",
      "Use Cases, Testpläne, Pflichtenheft",
    ],
    korrekt: "Product Backlog, Sprint Backlog, Inkrement",
  },
  {
    frage: "Wer darf ein Sprint abbrechen?",
    antworten: [
      "Nur der Product Owner",
      "Scrum Master",
      "Developers",
      "Management",
    ],
    korrekt: "Nur der Product Owner",
  },
  {
    frage: "Wofür steht das Empirische im Scrum?",
    antworten: [
      "Transparenz, Überprüfung, Anpassung",
      "Planung, Dokumentation, Kontrolle",
      "Analyse, Reporting, Management",
      "Vorgaben, Anweisungen, Kontrolle",
    ],
    korrekt: "Transparenz, Überprüfung, Anpassung",
  },
  {
    frage: "Was ist der Zweck des Daily Scrum?",
    antworten: [
      "Das Team synchronisiert sich und plant den Tag",
      "Stakeholder informieren",
      "Der Product Owner erklärt neue Anforderungen",
      "Management überprüft den Fortschritt",
    ],
    korrekt: "Das Team synchronisiert sich und plant den Tag",
  },
];

// Variablen
let aktuelleFrage = 0;
let punkte = 0;

const frageElement = document.getElementById("frage");
const antwortenElement = document.getElementById("antworten");
const naechsteFrageBtn = document.getElementById("naechsteFrage");
const ergebnisElement = document.getElementById("ergebnis");

// Frage anzeigen
function zeigeFrage() {
  let frage = quizFragen[aktuelleFrage];
  frageElement.textContent = frage.frage;
  antwortenElement.innerHTML = "";

  frage.antworten.forEach((antwort) => {
    const button = document.createElement("button");
    button.textContent = antwort;
    button.classList.add("antwort");
    button.onclick = () => pruefeAntwort(antwort);
    antwortenElement.appendChild(button);
  });
}

function pruefeAntwort(antwort) {
  let frage = quizFragen[aktuelleFrage];
  if (antwort === frage.korrekt) {
    punkte++;
  }
  naechsteFrageBtn.style.display = "block";
}

naechsteFrageBtn.addEventListener("click", () => {
  aktuelleFrage++;
  naechsteFrageBtn.style.display = "none";
  if (aktuelleFrage < quizFragen.length) {
    zeigeFrage();
  } else {
    zeigeErgebnis();
  }
});

function zeigeErgebnis() {
  document.getElementById("quiz").classList.add("hidden");
  ergebnisElement.classList.remove("hidden");

  let prozent = (punkte / quizFragen.length) * 100;
  let note;

  if (prozent >= 90) {
    note = "Note 1 (Sehr gut)";
  } else if (prozent >= 80) {
    note = "Note 2 (Gut)";
  } else if (prozent >= 65) {
    note = "Note 3 (Befriedigend)";
  } else if (prozent >= 50) {
    note = "Note 4 (Ausreichend)";
  } else if (prozent >= 30) {
    note = "Note 5 (Mangelhaft)";
  } else {
    note = "Note 6 (Ungenügend)";
  }

  ergebnisElement.innerHTML = `
    <h2>Fertig! 🎉</h2>
    <p>Du hast ${punkte} von ${
    quizFragen.length
  } Fragen richtig beantwortet.</p>
    <p>Das sind ${prozent.toFixed(1)}%.</p>
    <h3>${note}</h3>
  `;
}

zeigeFrage();

document.querySelectorAll(".antwort").forEach((el) => {
  el.addEventListener("click", function () {
    // Entferne Auswahl von allen Antworten
    document
      .querySelectorAll(".antwort")
      .forEach((a) => a.classList.remove("ausgewaehlt"));
    // Setze Auswahl auf die geklickte Antwort
    el.classList.add("ausgewaehlt");
  });
});
