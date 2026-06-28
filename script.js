document.getElementById('analyzeBtn').addEventListener('click', function() {
  const emailText = document.getElementById('emailInput').value.toLowerCase();
  const resultsDiv = document.getElementById('results');
  
  if (!emailText.trim()) {
      alert("Please paste some text first!");
      return;
  }

  // Simple rule-based detection for the MVP
  const rules = [
      { id: 'Urgency', keywords: ['urgent', 'immediately', 'asap', 'within 24 hours', 'last chance', 'hurry'] },
      { id: 'Credential Request', keywords: ['password', 'login', 'verify account', 'update credentials', 'ssn', 'bank details'] },
      { id: 'Threat Language', keywords: ['suspended', 'blocked', 'legal action', 'police', 'unauthorized activity', 'compromised'] },
      { id: 'Suspicious Links', keywords: ['http://', 'bit.ly', 'click here', 'link below', 'login-update'] }
  ];

  let detectedIndicators = [];
  
  // Check text against rules
  rules.forEach(rule => {
      const matches = rule.keywords.some(keyword => emailText.includes(keyword));
      if (matches) {
          detectedIndicators.push(rule.id);
      }
  });

  // Calculate score (Each indicator adds 25%, up to 100%)
  let score = detectedIndicators.length * 25;
  
  // UI Elements
  const scoreEl = document.getElementById('riskScore');
  const levelEl = document.getElementById('riskLevel');
  const indicatorsList = document.getElementById('indicatorsList');
  const recsList = document.getElementById('recommendationsList');

  // Reset lists
  indicatorsList.innerHTML = '';
  recsList.innerHTML = '';

  // Set Risk Level styling
  if (score <= 25) {
      levelEl.textContent = "LOW";
      levelEl.className = "safe";
  } else if (score <= 50) {
      levelEl.textContent = "MEDIUM";
      levelEl.className = "medium";
  } else {
      levelEl.textContent = "HIGH";
      levelEl.className = "high";
  }

  scoreEl.textContent = score + "%";

  // Populate Indicators
  if (detectedIndicators.length === 0) {
      indicatorsList.innerHTML = '<li>✓ No obvious indicators found. Still exercise caution.</li>';
  } else {
      detectedIndicators.forEach(ind => {
          indicatorsList.innerHTML += `<li>⚠️ ${ind}</li>`;
      });
  }

  // Populate Recommendations based on score
  if (score > 0) {
      recsList.innerHTML += '<li>• Do not click any links or download attachments.</li>';
      recsList.innerHTML += '<li>• Verify the sender via a known, official phone number or website.</li>';
      recsList.innerHTML += '<li>• Report this message to your IT department or email provider.</li>';
  } else {
      recsList.innerHTML += '<li>• Standard safety protocols apply. Double-check the sender address.</li>';
  }

  // Reveal Results
  resultsDiv.classList.remove('hidden');
});
