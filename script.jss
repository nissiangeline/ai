document.getElementById("generateBtn").addEventListener("click", () => {
  const prompt = document.getElementById("promptInput").value;
  const previewBox = document.getElementById("previewBox");

  if (prompt.trim() === "") {
    previewBox.innerText = "Please enter a prompt first!";
    return;
  }

  previewBox.innerText = `Generating preview for: "${prompt}"`;
});

