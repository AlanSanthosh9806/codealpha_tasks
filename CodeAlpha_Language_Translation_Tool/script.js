document.addEventListener("DOMContentLoaded", () => { 
  const sourceText = document.getElementById("source-text"); 
  const targetText = document.getElementById("target-text"); 
  const sourceLang = document.getElementById("source-lang"); 
  const targetLang = document.getElementById("target-lang"); 
  const translateBtn = document.getElementById("translate-btn"); 
  const swapBtn = document.getElementById("swap-languages"); 
  const copyBtn = document.getElementById("copy-text"); 
  const speakSource = document.getElementById("speak-source"); 
  const speakTarget = document.getElementById("speak-target"); 
  const countDisplay = document.getElementById("count"); 
  const spinner = document.getElementById("loading-spinner");  

  // Live character tracking 
  sourceText.addEventListener("input", () => { 
    let textLength = sourceText.value.length; 
    if(textLength > 5000) { 
      sourceText.value = sourceText.value.substring(0, 5000); 
      textLength = 5000;
    } 
    countDisplay.textContent = textLength; 
  });  

  // Language swapping mechanism 
  swapBtn.addEventListener("click", () => { 
    const tempLang = sourceLang.value; 
    sourceLang.value = targetLang.value; 
    targetLang.value = tempLang;  
    
    const tempText = sourceText.value; 
    sourceText.value = targetText.value; 
    targetText.value = tempText; 
  });  

  // Clipboard Copy Operation 
  copyBtn.addEventListener("click", () => { 
    if (!targetText.value) return; 
    navigator.clipboard.writeText(targetText.value) .then(() => { 
      const icon = copyBtn.querySelector("i"); 
      icon.className = "fa-solid fa-check"; 
      setTimeout(() => icon.className = "fa-solid fa-copy", 2000); 
    }); 
  });  

  // Native Browser Text-to-Speech Feature 
  const speak = (text, langCode) => { 
    if (!text) return; 
    const utterance = new SpeechSynthesisUtterance(text); 
    utterance.lang = langCode; 
    window.speechSynthesis.speak(utterance); 
  };  

  speakSource.addEventListener("click", () => speak(sourceText.value, sourceLang.value)); 
  speakTarget.addEventListener("click", () => speak(targetText.value, targetLang.value));  

  // Core Translation API Engine 
  async function translateText() { 
    const text = sourceText.value.trim();
    const source = sourceLang.value;
    const target = targetLang.value;

    if (!text) {
      targetText.value = "";
      return;
    }

    // Show loading indicator
    if (spinner) spinner.style.display = "block";
    targetText.placeholder = "Translating...";

    try {
      // Example using a free MyMemory Translation API endpoint
      const apiUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source}|${target}`;
      
      const response = await fetch(apiUrl);
      if (!response.ok) throw new Error("API request failed");
      
      const data = await response.json();
      targetText.value = data.responseData.translatedText;
    } catch (error) {
      console.error("Translation Error:", error);
      targetText.value = "Error retrieving translation. Please try again.";
    } finally {
      // Hide loading indicator
      if (spinner) spinner.style.display = "none";
    }
  }

  // Bind translation triggers
  translateBtn.addEventListener("click", translateText);
});
