function goToScreen(screenId) {
  // Hide all screens
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  // Show selected screen
  document.getElementById(screenId).classList.add("active");
}

const slider = document.getElementById("incomeSlider");
const incomeValue = document.getElementById("incomeValue");

const bowlLow = document.getElementById("bowl_low");
const bowlMedium = document.getElementById("bowl_medium");
const bowlLarge = document.getElementById("bowl_large");

slider.addEventListener("input", function() {
  const value = parseInt(this.value);

  // Update displayed income
  incomeValue.textContent = value;

  // Hide all bowls
  [bowlLow, bowlMedium, bowlLarge].forEach(bowl =>
    bowl.classList.remove("active-bowl")
  );

  // Show the correct bowl
  if (value < 3000) {
    bowlLow.classList.add("active-bowl");
  } else if (value < 7000) {
    bowlMedium.classList.add("active-bowl");
  } else {
    bowlLarge.classList.add("active-bowl");
  }
});

const selectedExpenses = [];
document.querySelectorAll('.ingredient-checkbox').forEach(box => {
  if(box.checked) selectedExpenses.push(box.value);
});





// Example: selectedExpenses array from previous screen
selectedExpenses = ['Rent', 'Groceries', 'Coffee']; // dynamically set from previous screen
const container = document.getElementById("expenseSlidersContainer");
const totalSpan = document.getElementById("totalExpense");

let expenseValues = {}; // store each expense amount

function createExpenseSliders(expenses) {
  container.innerHTML = ""; // clear previous
  expenses.forEach(exp => {
    // default value 0
    expenseValues[exp] = 0;

    // Create slider container
    const sliderWrapper = document.createElement("div");
    sliderWrapper.classList.add("slider-wrapper");

    sliderWrapper.innerHTML = `
      <label>${exp}: $<span class="expense-value">0</span></label>
      <input type="range" min="0" max="5000" step="50" value="0" data-expense="${exp}">
    `;

    container.appendChild(sliderWrapper);
  });

  // Add listener to all sliders
  container.querySelectorAll('input[type="range"]').forEach(slider => {
    const expenseName = slider.dataset.expense;
    const valueSpan = slider.previousElementSibling.querySelector(".expense-value");

    slider.addEventListener("input", function() {
      const val = parseInt(this.value);
      expenseValues[expenseName] = val;
      valueSpan.textContent = val;

      // Update total
      const total = Object.values(expenseValues).reduce((a,b) => a + b, 0);
      totalSpan.textContent = total;
    });
  });
}

// Initialize sliders for current session
createExpenseSliders(selectedExpenses);