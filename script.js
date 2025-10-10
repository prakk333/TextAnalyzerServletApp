function analyzeText() {
  const text = document.getElementById("textInput").value.trim();
  const wordList = text.split(/\s+/).filter(w => w);
  const sentences = text.split(/[.!?]+/).filter(s => s.trim());
  const paragraphs = text.split(/\n\s*\n/).filter(p => p.trim());
  const characters = text.replace(/\s/g, '');

  // Frequency Analysis
  const freq = {};
  wordList.forEach(word => {
    let clean = word.toLowerCase().replace(/[^a-z]/gi, '');
    if (clean) freq[clean] = (freq[clean] || 0) + 1;
  });

  const topWords = Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([word, count]) => `${word} (${count})`)
    .join(', ');

  const resultHTML = `
    <li class="list-group-item">🧮 Words: <strong>${wordList.length}</strong></li>
    <li class="list-group-item">🔡 Characters (no spaces): <strong>${characters.length}</strong></li>
    <li class="list-group-item">📌 Sentences: <strong>${sentences.length}</strong></li>
    <li class="list-group-item">📄 Paragraphs: <strong>${paragraphs.length}</strong></li>
    <li class="list-group-item">⏱️ Reading Time (200 WPM): <strong>${(wordList.length / 200).toFixed(2)} min</strong></li>
    <li class="list-group-item">🔥 Top Words: <strong>${topWords || "N/A"}</strong></li>
  `;

  document.getElementById("results").innerHTML = resultHTML;

  const percent = Math.min((wordList.length / 1000) * 100, 100).toFixed(0);
  document.getElementById("progressBar").style.width = `${percent}%`;
  document.getElementById("progressBar").innerText = `${percent}%`;
}

function clearText() {
  document.getElementById("textInput").value = "";
  document.getElementById("results").innerHTML = "";
  document.getElementById("progressBar").style.width = "0%";
  document.getElementById("progressBar").innerText = "0%";
}

function exportResults() {
  const results = document.getElementById("results").innerText;
  const blob = new Blob([results], { type: "text/plain" });
  const link = document.createElement("a");
  link.download = "analysis.txt";
  link.href = URL.createObjectURL(blob);
  link.click();
  URL.revokeObjectURL(link.href);
}

function loadFile() {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (e) {
    document.getElementById("textInput").value = e.target.result;
  };
  reader.readAsText(file);
}

function toggleTheme() {
  const theme = document.getElementById("theme-style");
  theme.href = theme.href.includes("style.css") ? "dark.css" : "style.css";
}

function copyResults() {
  const text = document.getElementById("results").innerText;
  navigator.clipboard.writeText(text).then(() => alert("Copied!"));
}
