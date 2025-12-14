const express = require('express');
const app = express();
const port = 3000;

// Отдаём CSS из папки public
app.use(express.static('public'));

// Главная страница с HTML и встроенным JS
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>BMI Calculator</title>
      <link rel="stylesheet" href="style.css">
    </head>
    <body>
      <div class="container">
        <h2>BMI Calculator</h2>
        <form id="bmiForm">
          <label for="weight">Weight (kg)</label>
          <input type="number" step="0.1" id="weight" required>

          <label for="height">Height (m)</label>
          <input type="number" step="0.01" id="height" required>

          <button type="submit">Calculate</button>
        </form>
        <p id="result" class="result"></p>
      </div>

      <script>
        const form = document.getElementById('bmiForm');
        const resultEl = document.getElementById('result');

        form.addEventListener('submit', function(e) {
          e.preventDefault();

          const weight = parseFloat(document.getElementById('weight').value);
          const height = parseFloat(document.getElementById('height').value);

          if (!weight || !height || weight <= 0 || height <= 0) {
            alert('Please enter positive numbers for weight and height.');
            return;
          }

          const bmi = weight / (height * height);
          let category = '';
          let color = '';

          if (bmi < 18.5) {
            category = 'Underweight';
            color = 'blue';
          } else if (bmi < 24.9) {
            category = 'Normal';
            color = 'green';
          } else if (bmi < 29.9) {
            category = 'Overweight';
            color = 'orange';
          } else {
            category = 'Obese';
            color = 'red';
          }

          resultEl.textContent = \`Your BMI: \${bmi.toFixed(2)} - \${category}\`;
          resultEl.style.color = color;
        });
      </script>
    </body>
    </html>
  `);
});
app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
