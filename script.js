// Vocabulary data
const words = [
  {
    word: "irritating",
    syllables: 4,
    definition: "annoying or making someone a little angry",
    synonym: "annoying"
  },
  {
    word: "terrified",
    syllables: 3,
    definition: "very scared",
    synonym: ""
  },
  {
    word: "gurgling",
    syllables: 2,
    definition: "making a bubbling or flowing sound",
    synonym: "bubbling sound"
  },
  {
    word: "supposedly",
    syllables: 4,
    definition: "as people say, but not sure if it is true",
    synonym: "so they say"
  },
  {
    word: "villager",
    syllables: 3,
    definition: "a person who lives in a village",
    synonym: "townsfolk"
  },
  {
    word: "awkward",
    syllables: 2,
    definition: "feeling strange or uncomfortable",
    synonym: "uncomfortable"
  },
  {
    word: "miserable",
    syllables: 4,
    definition: "very unhappy",
    synonym: ""
  },
  {
    word: "panic",
    syllables: 2,
    definition: "a sudden strong feeling of fear",
    synonym: "sudden fear"
  },
  {
    word: "gloomy",
    syllables: 2,
    definition: "dark or sad",
    synonym: "sad"
  },
  {
    word: "clumsy",
    syllables: 2,
    definition: "often dropping or bumping into things",
    synonym: "uncoordinated"
  }
];

// Simple shuffled copy helper
function shuffle(array) {
  const arr = array.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

document.addEventListener("DOMContentLoaded", () => {
  buildWordBank();
  buildSyllableActivity();
  buildSentenceActivity();
  buildMatchActivity();

  document.getElementById("checkSyllablesBtn").addEventListener("click", checkSyllables);
  document.getElementById("checkSentenceBtn").addEventListener("click", saveSentence);
  document.getElementById("checkMatchBtn").addEventListener("click", checkMatches);
});

// Word bank list
function buildWordBank() {
  const list = document.getElementById("wordList");

  words.forEach((w) => {
    const li = document.createElement("li");

    // Word text
    const text = document.createElement("span");
    text.textContent = w.word;

    // Speaker button
    const btn = document.createElement("button");
    btn.textContent = "🔊";
    btn.style.marginLeft = "8px";
    btn.style.padding = "2px 6px";
    btn.style.borderRadius = "6px";
    btn.style.border = "none";
    btn.style.cursor = "pointer";
    btn.style.background = "#e2e8f0";

    btn.addEventListener("click", () => speakWord(w.word));

    li.appendChild(text);
    li.appendChild(btn);
    list.appendChild(li);
  });
}
// Text-to-speech function
function speakWord(word) {
  if ("speechSynthesis" in window) {
    const utterance = new SpeechSynthesisUtterance(word);
    speechSynthesis.speak(utterance);
    utterance.rate = 0.8; // Slow down the speech for better clarity
    utterance.pitch = 1.8; // Slightly higher pitch for better distinction
  }
}


// Activity 1: syllables
function buildSyllableActivity() {
  const container = document.getElementById("syllableContainer");
  words.forEach((w, index) => {
    const row = document.createElement("div");
    row.className = "syllable-row";

    const label = document.createElement("span");
    label.textContent = w.word;

    const input = document.createElement("input");
    input.type = "number";
    input.min = "1";
    input.dataset.index = index;

    row.appendChild(label);
    row.appendChild(input);
    container.appendChild(row);
  });
}

function checkSyllables() {
  const inputs = document.querySelectorAll("#syllableContainer input");
  let correctCount = 0;

  inputs.forEach((input) => {
    const index = parseInt(input.dataset.index, 10);
    const expected = words[index].syllables;
    const value = parseInt(input.value, 10);

    if (!isNaN(value) && value === expected) {
      correctCount++;
      input.style.borderColor = "#38a169";
    } else {
      input.style.borderColor = "#e53e3e";
    }
  });

  const feedback = document.getElementById("syllableFeedback");
  if (correctCount === words.length) {
    feedback.textContent = "Great job! You got all the syllables correct.";
    feedback.className = "feedback correct";
  } else {
    feedback.textContent = `You got ${correctCount} out of ${words.length} correct. Try again!`;
    feedback.className = "feedback incorrect";
  }
}

// Activity 2: sentences
function buildSentenceActivity() {
  const select = document.getElementById("sentenceWordSelect");
  words.forEach((w) => {
    const option = document.createElement("option");
    option.value = w.word;
    option.textContent = w.word;
    select.appendChild(option);
  });
}

function saveSentence() {
  const word = document.getElementById("sentenceWordSelect").value;
  const sentence = document.getElementById("sentenceInput").value.trim();
  const feedback = document.getElementById("sentenceFeedback");

  if (sentence.length < 5) {
    feedback.textContent = "Try writing a full sentence with at least a few words.";
    feedback.className = "feedback incorrect";
    return;
  }

  const li = document.createElement("li");
  li.textContent = `${word}: ${sentence}`;
  document.getElementById("sentenceList").appendChild(li);

  feedback.textContent = "Nice sentence! Keep going.";
  feedback.className = "feedback correct";
  document.getElementById("sentenceInput").value = "";
}

// Activity 3: match synonyms/definitions
function buildMatchActivity() {
  const wordList = document.getElementById("matchWords");
  const defList = document.getElementById("matchDefinitions");

  const shuffledDefs = shuffle(
    words.map((w, i) => ({
      index: i,
      text: w.synonym + " — " + w.definition
    }))
  );

  // Left column: words with dropdown
  words.forEach((w, i) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.className = "word-label";
    span.textContent = w.word;

    const select = document.createElement("select");
    select.dataset.index = i;

    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "Choose match";
    select.appendChild(defaultOption);

    shuffledDefs.forEach((defObj, idx) => {
      const option = document.createElement("option");
      option.value = defObj.index;
      option.textContent = `Option ${idx + 1}`;
      select.appendChild(option);
    });

    li.appendChild(span);
    li.appendChild(select);
    wordList.appendChild(li);
  });

  // Right column: numbered definitions
  shuffledDefs.forEach((defObj, idx) => {
    const li = document.createElement("li");
    li.textContent = `Option ${idx + 1}: ${defObj.text}`;
    defList.appendChild(li);
  });
}

function checkMatches() {
  const selects = document.querySelectorAll("#matchWords select");
  let correctCount = 0;

  selects.forEach((select) => {
    const wordIndex = parseInt(select.dataset.index, 10);
    const chosen = select.value === "" ? null : parseInt(select.value, 10);

    if (chosen === wordIndex) {
      correctCount++;
      select.style.borderColor = "#38a169";
    } else {
      select.style.borderColor = "#e53e3e";
    }
  });

  const feedback = document.getElementById("matchFeedback");
  if (correctCount === words.length) {
    feedback.textContent = "Excellent! All your matches are correct.";
    feedback.className = "feedback correct";
  } else {
    feedback.textContent = `You matched ${correctCount} out of ${words.length} correctly. Keep trying!`;
    feedback.className = "feedback incorrect";
  }
}
