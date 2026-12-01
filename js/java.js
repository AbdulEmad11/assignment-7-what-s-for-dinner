var meals = [
  {
    name: "Chicken Stir-Fry",
    description: "Quick and healthy stir-fry with colorful vegetables",
    image: "./images/Screenshot 2026-12-01 202128.png",
    rating: 4.5,
    reviews: 324,
    level: "Easy",
    cuisine: "Asian",
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    ingredients: [
      "500g chicken breast, sliced",
      "2 bell peppers, sliced",
      "1 broccoli head, florets",
      "2 carrots, julienned",
      "3 tablespoons soy sauce",
      "2 tablespoons oyster sauce",
      "1 tablespoon sesame oil",
      "2 cloves garlic, minced",
      "Fresh ginger, grated"
    ],
    instructions: [
      "Mix soy sauce, oyster sauce, and sesame oil for the sauce.",
      "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.",
      "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.",
      "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.",
      "Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes."
    ],
    nutrition: {
      calories: "320 kcal",
      protein: "34g",
      carbs: "18g",
      fat: "12g",
      fiber: "5g",
      sodium: "840mg"
    },
    tips: [
      "Cut all ingredients before starting to cook",
      "Keep heat high for authentic stir-fry texture",
      "Don't overcrowd the wok or vegetables will steam",
      "Add cashews or peanuts for extra crunch"
    ]
  },

  {
    name: "Greek Moussaka",
    description: "Traditional layered eggplant casserole with lamb",
    image: "./images/Screenshot 2026-12-01 202138.png",
    rating: 4.8,
    reviews: 234,
    level: "Intermediate",
    cuisine: "Mediterranean",
    prepTime: 30,
    cookTime: 60,
    servings: 4,
    ingredients: [
      "3 large eggplants, sliced",
      "500g ground lamb",
      "400g canned tomatoes",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "500ml béchamel sauce",
      "100g parmesan cheese",
      "Cinnamon and oregano",
      "Olive oil"
    ],
    instructions: [
      "Slice the eggplants, salt them and leave for 20 minutes, then pat dry.",
      "Fry the eggplant slices in olive oil until golden on both sides.",
      "Cook the onion and garlic, add the lamb and brown it well.",
      "Add tomatoes, cinnamon and oregano. Simmer for 20 minutes.",
      "Layer eggplant and meat sauce in a dish, then cover with béchamel and parmesan.",
      "Bake at 180°C for 40 minutes until the top is golden."
    ],
    nutrition: {
      calories: "520 kcal",
      protein: "28g",
      carbs: "26g",
      fat: "34g",
      fiber: "7g",
      sodium: "720mg"
    },
    tips: [
      "Salting the eggplant removes the bitterness",
      "Let the moussaka rest 15 minutes before cutting",
      "Use a pinch of nutmeg in the béchamel",
      "You can bake the eggplant instead of frying it"
    ]
  },

  {
    name: "Creamy Pasta Alfredo",
    description: "Silky pasta tossed in a rich parmesan cream sauce",
    image: "./images/Screenshot 2026-12-01 202122.png",
    rating: 4.6,
    reviews: 512,
    level: "Easy",
    cuisine: "Italian",
    prepTime: 10,
    cookTime: 20,
    servings: 3,
    ingredients: [
      "300g fettuccine",
      "250ml heavy cream",
      "100g parmesan, grated",
      "3 tablespoons butter",
      "2 cloves garlic, minced",
      "Salt and black pepper",
      "Fresh parsley"
    ],
    instructions: [
      "Boil the pasta in salted water until al dente, keep a cup of the water.",
      "Melt the butter in a pan and cook the garlic for 1 minute.",
      "Pour in the cream and simmer gently for 3 minutes.",
      "Add the parmesan and stir until the sauce is smooth.",
      "Toss in the pasta, add a splash of pasta water and top with parsley."
    ],
    nutrition: {
      calories: "610 kcal",
      protein: "21g",
      carbs: "62g",
      fat: "32g",
      fiber: "3g",
      sodium: "560mg"
    },
    tips: [
      "Use freshly grated parmesan, not the packaged one",
      "Don't let the cream boil or it will split",
      "Pasta water makes the sauce silky",
      "Add grilled chicken for a full meal"
    ]
  },

  {
    name: "Beef Tacos",
    description: "Crispy shells filled with spiced beef and fresh toppings",
    image: "./images/Screenshot 2026-12-01 202104.png",
    rating: 4.4,
    reviews: 198,
    level: "Easy",
    cuisine: "Mexican",
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    ingredients: [
      "500g ground beef",
      "8 taco shells",
      "1 onion, diced",
      "2 tomatoes, chopped",
      "1 cup shredded lettuce",
      "1 cup grated cheddar",
      "2 tablespoons taco seasoning",
      "Sour cream"
    ],
    instructions: [
      "Cook the onion in a pan until soft.",
      "Add the beef and brown it, breaking up the lumps.",
      "Stir in the taco seasoning and a little water. Simmer for 5 minutes.",
      "Warm the taco shells in the oven for 3 minutes.",
      "Fill the shells with beef, lettuce, tomato, cheese and sour cream."
    ],
    nutrition: {
      calories: "430 kcal",
      protein: "27g",
      carbs: "30g",
      fat: "22g",
      fiber: "4g",
      sodium: "690mg"
    },
    tips: [
      "Drain the fat from the beef before adding spices",
      "Warm the shells so they don't crack",
      "Add lime juice on top for freshness",
      "Try a little jalapeño for some heat"
    ]
  }
];
var nutritionInfo = [
  { key: "calories", label: "Calories", icon: "fa-fire", bg: "#ffedd5", color: "#ea580c" },
  { key: "protein", label: "Protein", icon: "fa-dumbbell", bg: "#dbeafe", color: "#2563eb" },
  { key: "carbs", label: "Carbohydrates", icon: "fa-wheat-awn", bg: "#fef9c3", color: "#ca8a04" },
  { key: "fat", label: "Fat", icon: "fa-droplet", bg: "#fee2e2", color: "#dc2626" },
  { key: "fiber", label: "Fiber", icon: "fa-seedling", bg: "#dcfce7", color: "#16a34a" },
  { key: "sodium", label: "Sodium", icon: "fa-cube", bg: "#fce7f3", color: "#db2777" }
];
var currentMeal = null;
var currentTab = "ingredients";
var tabNames = ["ingredients", "instructions", "nutrition", "tips"];
function getRandomMeal() {
  var randomIndex = Math.floor(Math.random() * meals.length);
  return meals[randomIndex];
}
function getAnotherMeal() {
  var meal = getRandomMeal();
  while (meal === currentMeal) {
    meal = getRandomMeal();
  }
  return meal;
}
function showMeal(meal) {
  currentMeal = meal;

  document.getElementById("mealImage").src = meal.image;
  document.getElementById("mealName").textContent = meal.name;
  document.getElementById("mealDesc").textContent = meal.description;
  document.getElementById("mealRating").textContent = meal.rating;
  document.getElementById("mealReviews").textContent = "(" + meal.reviews + " reviews)";
  document.getElementById("mealLevel").textContent = meal.level;
  document.getElementById("mealCuisine").textContent = meal.cuisine;
  document.getElementById("mealPrep").textContent = meal.prepTime + " min";
  document.getElementById("mealCook").textContent = meal.cookTime + " min";
  document.getElementById("mealServings").textContent = meal.servings + " people";
  var warningBox = document.getElementById("warningBox");
  if (meal.prepTime + meal.cookTime > 45) {
    warningBox.style.display = "flex";
  } else {
    warningBox.style.display = "none";
  }
  document.getElementById("saveBtn").classList.remove("saved");
  showTab("ingredients");
}
function showTab(tabName) {
  currentTab = tabName;
  var html = "";

  if (tabName === "ingredients") {
    for (var i = 0; i < currentMeal.ingredients.length; i++) {
      html += '<div class="ingredient">' +
                '<span class="num-circle">' + (i + 1) + '</span>' +
                currentMeal.ingredients[i] +
              '</div>';
    }
  }

  if (tabName === "instructions") {
    for (var i = 0; i < currentMeal.instructions.length; i++) {
      html += '<div class="step">' +
                '<span class="num-square">' + (i + 1) + '</span>' +
                '<p>' + currentMeal.instructions[i] + '</p>' +
              '</div>';
    }
  }

  if (tabName === "nutrition") {
    html += '<div class="nutrition-grid">';
    for (var i = 0; i < nutritionInfo.length; i++) {
      var item = nutritionInfo[i];
      html += '<div class="nutri-item">' +
                '<span class="nutri-icon" style="background:' + item.bg + '; color:' + item.color + '">' +
                  '<i class="fa-solid ' + item.icon + '"></i>' +
                '</span>' +
                '<span class="label">' + item.label + '</span>' +
                '<span class="value">' + currentMeal.nutrition[item.key] + '</span>' +
              '</div>';
    }
    html += '</div>';
  }

  if (tabName === "tips") {
    for (var i = 0; i < currentMeal.tips.length; i++) {
      html += '<div class="tip">' +
                '<i class="fa-solid fa-circle-check"></i>' +
                '<span>' + currentMeal.tips[i] + '</span>' +
              '</div>';
    }
  }

  var content = document.getElementById("tabContent");
  content.innerHTML = html;
  content.scrollTop = 0;
  for (var i = 0; i < tabNames.length; i++) {
    document.getElementById("tab-" + tabNames[i]).classList.remove("active");
  }
  document.getElementById("tab-" + tabName).classList.add("active");
}
function toggleSave() {
  document.getElementById("saveBtn").classList.toggle("saved");
}
function shareMeal() {
  alert("Check out this meal: " + currentMeal.name);
}
document.getElementById("tab-ingredients").onclick = function () { showTab("ingredients"); };
document.getElementById("tab-instructions").onclick = function () { showTab("instructions"); };
document.getElementById("tab-nutrition").onclick = function () { showTab("nutrition"); };
document.getElementById("tab-tips").onclick = function () { showTab("tips"); };

document.getElementById("newMealBtn").onclick = function () {
  showMeal(getAnotherMeal());
};

document.getElementById("saveBtn").onclick = toggleSave;
document.getElementById("shareBtn").onclick = shareMeal;
showMeal(getRandomMeal());
