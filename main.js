const recipes = [
  {
    title: "French Onion Soup",
    desc: "Quick and healthy stir-fry with colorful vegetables",
    img:"./css/img/dinner1.avif",
    rating: 4.7,
    reviews: 267,
    prepTime: "15 min",
    cookTime: "60 min",
    servings: 4,
    level: "Intermediate",
    cuisine: "Mediterranean",
    ingredients: [
      "4 large onions, thinly sliced",
      "1/2 cup white wine",
      "1 liter beef broth",
      "4 tablespoons butter"
    ],
    instruction: [
      "Melt butter in a large pot and caramelize onions for 40 minutes.",
      "Add white wine and deglaze the pot.",
      "Add beef broth, bay leaves, and thyme. Simmer 20 minutes.",
      "Toast baguette slices.",
      "Top soup with bread and cheese, then broil 3-5 minutes."
    ],
    nutrition: {
      calories: 380,
      protein: "18g",
      carbs: "36g",
      fat: "18g",
      fiber: "4g",
      sodium: "980mg"
    }
  },

  {
    title: "Chicken Alfredo Pasta",
    desc: "Rich beef broth with caramelized onions and melted cheese",
    rating: 4.8,
    reviews: 421,
    img:"./css/img/dinner2.avif",
    prepTime: "20 min",
    cookTime: "30 min",
    servings: 3,
    level: "Easy",
    cuisine: "Italian",
    ingredients: [
      "250g fettuccine pasta",
      "2 chicken breasts, sliced",
      "1 cup heavy cream",
      "1 cup grated parmesan",
      "2 tablespoons butter"
    ],
    instruction: [
      "Cook pasta until al dente.",
      "Sauté chicken until golden.",
      "Melt butter, add cream and parmesan to form sauce.",
      "Mix pasta with sauce and chicken.",
      "Serve hot with parsley."
    ],
    nutrition: {
      calories: 520,
      protein: "32g",
      carbs: "45g",
      fat: "22g",
      fiber: "3g",
      sodium: "640mg"
    }
  },

  {
    title: "Beef Tacos",
    desc: "Traditional layered eggplant casserole with lamb",
    rating: 4.2,
    reviews: 310,
    img:"./css/img/dinner3.jpg",
    prepTime: "10 min",
    cookTime: "15 min",
    servings: 4,
    level: "Easy",
    cuisine: "Mexican",
    ingredients: [
      "500g ground beef",
      "1 packet taco seasoning",
      "8 small tortillas",
      "1 cup shredded lettuce",
      "1 cup cheddar cheese"
    ],
    instruction: [
      "Brown beef in a skillet.",
      "Add taco seasoning and water; let simmer.",
      "Warm tortillas.",
      "Fill tortillas with beef, lettuce, and cheese.",
      "Serve immediately."
    ],
    nutrition: {
      calories: 290,
      protein: "20g",
      carbs: "28g",
      fat: "12g",
      fiber: "2g",
      sodium: "760mg"
    }
  },

  {
    title: "Vegetable Stir Fry",
    desc: "Classic salad with crispy romaine and creamy dressing",
    rating: 4.6,
    reviews: 189,
    img:"./css/img/dinner4.avif",
    prepTime: "15 min",
    cookTime: "10 min",
    servings: 2,
    level: "Easy",
    cuisine: "Asian",
    ingredients: [
      "1 bell pepper, sliced",
      "1 carrot, sliced",
      "1 broccoli head, chopped",
      "2 tablespoons soy sauce",
      "1 tablespoon sesame oil"
    ],
    instruction: [
      "Heat oil in a wok.",
      "Add garlic then vegetables; stir fry 5 minutes.",
      "Add soy sauce and sesame oil.",
      "Cook another 2 minutes.",
      "Serve over rice or noodles."
    ],
    nutrition: {
      calories: 210,
      protein: "8g",
      carbs: "32g",
      fat: "6g",
      fiber: "5g",
      sodium: "540mg"
    }
  },

  {
    title: "Margherita Pizza",
    desc: "Classic Italian pizza with fresh mozzarella and basil",
    rating: 4.9,
    reviews: 502,
    img:"./css/img/dinner5.avif",
    prepTime: "25 min",
    cookTime: "15 min",
    servings: 2,
    level: "Intermediate",
    cuisine: "Italian",
    ingredients: [
      "1 pizza dough",
      "1/2 cup tomato sauce",
      "200g fresh mozzarella",
      "Fresh basil leaves",
      "1 tablespoon olive oil"
    ],
    instruction: [
      "Spread pizza dough on a tray.",
      "Add tomato sauce evenly.",
      "Place mozzarella slices and basil.",
      "Bake at high heat for 12–15 minutes.",
      "Drizzle olive oil before serving."
    ],
    nutrition: {
      calories: 430,
      protein: "19g",
      carbs: "50g",
      fat: "14g",
      fiber: "3g",
      sodium: "720mg"
    }
  }
];


function changeRecipes(){
var i = Math.floor(Math.random() * recipes.length);
    document.getElementById("Recip").innerHTML=`
     <div class="cont1 d-flex flex-column flex-lg-row m-auto" id="Recip">
      <div class="leftCont rounded-4 position-relative">
        <img src=${recipes[i].img} alt="">
        <div class="left-cont-div1 d-flex justify-content-center align-items-center gap-2">
          <i class="fa-solid fa-star"></i>
          <span>${recipes[i].rating}</span>
          <span>(${recipes[i].reviews} reviews)</span>
        </div>
        <div class="left-cont-div2 d-flex justify-content-evenly align-items-center gap-3">
          <div class="div2-inner d-flex flex-column align-items-center">
            <i class="fa-solid fa-clock mb-1"></i>
            <p class="m-0">Prep Time</p>
            <p class="m-0">${recipes[i].prepTime}</p>
          </div>
          <div class="div2-inner d-flex flex-column align-items-center">
            <i class="fa-solid fa-fire-burner mb-1"></i>
            <p class="m-0">Cook Time</p>
            <p class="m-0">${recipes[i].cookTime}</p>
          </div>
          <div class="div2-inner d-flex flex-column align-items-center">
            <i class="fa-solid fa-users mb-1"></i>
            <p class="m-0">Servings</p>
            <p class="m-0">${recipes[i].servings}</p>
          </div>
        </div>
      </div>

      <div class="rightCont">
        <div class="rightCont1">
          <div class="rightCont1-top">
            <span class="me-2">${recipes[i].level}</span>
            <span>${recipes[i].cuisine}</span>
          </div>

          <div class="d-flex justify-content-between align-items-center mt-3">
            <h3>${recipes[i].title}</h3>
            <div class="d-flex align-items-center gap-2">
              <div class="rightCont-icons d-flex align-items-center justify-content-center"><i
                  class="fa-solid fa-bookmark"></i></div>
              <div class="rightCont-icons d-flex align-items-center justify-content-center"><i
                  class="fa-solid fa-share-nodes"></i></div>
            </div>
          </div>
          <div class="rightCont1-btm">
            <p>${recipes[i].desc}</p>
          </div>
        </div>

        <div>
          <ul class="nav nav-underline" id="myTab" role="tablist">
            <li class="nav-item" role="presentation">
              <button class="nav-link active" id="home-tab" data-bs-toggle="tab" data-bs-target="#home-tab-pane"
                type="button" role="tab" aria-controls="home-tab-pane" aria-selected="true"> <i
                  class="fa-solid fa-list-check me-2"></i>Ingredients</button>
            </li>
            <li class="nav-item" role="presentation">
              <button class="nav-link" id="profile-tab" data-bs-toggle="tab" data-bs-target="#profile-tab-pane"
                type="button" role="tab" aria-controls="profile-tab-pane" aria-selected="false">
                <i class="fa-solid fa-book-open me-2"></i>Instructions</button>
            </li>
            <li class="nav-item" role="presentation">
              <button class="nav-link" id="contact-tab" data-bs-toggle="tab" data-bs-target="#contact-tab-pane"
                type="button" role="tab" aria-controls="contact-tab-pane" aria-selected="false"><i
                  class="fa-solid fa-chart-pie  me-2"></i>Nutrition</button>
            </li>
            <li class="nav-item" role="presentation">
              <button class="nav-link" id="disabled-tab" data-bs-toggle="tab" data-bs-target="#disabled-tab-pane"
                type="button" role="tab" aria-controls="disabled-tab-pane" aria-selected="false"><i
                  class="fa-solid fa-lightbulb me-2"></i>Chef's Tips</button>
            </li>
          </ul>

          <div class="tab-content mt-3" id="myTabContent">
            <div class="tab-pane fade show active" id="home-tab-pane" role="tabpanel" aria-labelledby="home-tab"
              tabindex="0">
              <div class="recipes d-flex flex-column gap-3">
                <div><span class="recipes-span1 me-2">1</span> <span class="recipes-span2">${recipes[i].ingredients[0]}</span></div>
                <div><span class="recipes-span1 me-2">2</span> <span class="recipes-span2">${recipes[i].ingredients[1]}</span></div>
                <div><span class="recipes-span1 me-2">3</span> <span class="recipes-span2">${recipes[i].ingredients[2]}</span></div>
                <div><span class="recipes-span1 me-2">4</span> <span class="recipes-span2">${recipes[i].ingredients[3]}</span></div>
                <div><span class="recipes-span1 me-2">5</span> <span class="recipes-span2">${recipes[i].ingredients[4]}</span></div>
              </div>
            </div>

            <div class="tab-pane fade" id="profile-tab-pane" role="tabpanel" aria-labelledby="profile-tab" tabindex="0">
              <div class="recipes d-flex flex-column gap-5 my-scroll">
                <div>
                  <span class="recipes-span1-tap2 me-2">1</span>
                  <span class="recipes-span2">${recipes[i].instruction[0]}</span>
                </div>
                <div>
                  <span class="recipes-span1-tap2 me-2">2</span>
                  <span class="recipes-span2">${recipes[i].instruction[1]}</span>
                </div>
                <div>
                  <span class="recipes-span1-tap2 me-2">3</span>
                  <span class="recipes-span2">${recipes[i].instruction[2]}</span>
                </div>
                <div>
                  <span class="recipes-span1-tap2 me-2">4</span>
                  <span class="recipes-span2">${recipes[i].instruction[3]}</span>
                </div>
                <div>
                  <span class="recipes-span1-tap2 me-2">5</span>
                  <span class="recipes-span2">${recipes[i].instruction[4]}</span>
                </div>
            
              </div>
            </div>

            <div class="tab-pane fade" id="contact-tab-pane" role="tabpanel" aria-labelledby="contact-tab" tabindex="0">
              <div class="d-flex flex-column gap-3">
                <div class="d-flex gap-3">
                  <div class="col1 d-flex align-items-center">
                    <div class="tab3-icons1 d-flex align-items-center justify-content-center me-2">
                      <i class="fa-solid fa-fire"></i>
                    </div>
                    <span class="me-auto">Calories</span>
                    <span>${recipes[i].nutrition.calories} kcal</span>
                  </div>

                     <div class="col1 d-flex align-items-center">
                    <div class="tab3-icons2 d-flex align-items-center justify-content-center me-2">
                      <i class="fa-solid fa-dumbbell"></i>
                    </div>
                    <span class="me-auto">Protein</span>
                    <span>${recipes[i].nutrition.protein}</span>
                  </div>
                </div>

                <div class="d-flex gap-3">
                  <div class="col1 d-flex align-items-center">
                    <div class="tab3-icons3 d-flex align-items-center justify-content-center me-2">
                     <i class="fa-solid fa-wheat-awn"></i>
                    </div>
                    <span class="me-auto">Carbohydrates</span>
                    <span>${recipes[i].nutrition.carbs}</span>
                  </div>

                     <div class="col1 d-flex align-items-center">
                    <div class="tab3-icons4 d-flex align-items-center justify-content-center me-2">
                      <i class="fa-solid fa-droplet"></i>
                    </div>
                    <span class="me-auto">Fat</span>
                    <span>${recipes[i].nutrition.fat}</span>
                  </div>
                </div>

                <div class="d-flex gap-3">
                  <div class="col1 d-flex align-items-center">
                    <div class="tab3-icons5 d-flex align-items-center justify-content-center me-2">
                      <i class="fa-solid fa-seedling"></i>
                    </div>
                    <span class="me-auto">Fiber</span>
                    <span>${recipes[i].nutrition.fiber}</span>
                  </div>

                     <div class="col1 d-flex align-items-center">
                    <div class="tab3-icons6 d-flex align-items-center justify-content-center me-2">
                      <i class="fa-solid fa-cube"></i>
                    </div>
                    <span class="me-auto">Sodium</span>
                    <span>${recipes[i].nutrition.sodium}</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="tab-pane fade" id="disabled-tab-pane" role="tabpanel" aria-labelledby="disabled-tab"
              tabindex="0">
            <div class="d-flex flex-column gap-3 my-scroll">
              <div class="tab4-inner d-flex align-items-center gap-2">
                <div class="tab-4-icons d-flex justify-content-center align-items-center"><i class="fa-solid fa-check"></i></div>
                <span>Use cold, crisp lettuce for best texture</span>
              </div>
                <div class="tab4-inner d-flex align-items-center gap-2">
                <div class="tab-4-icons d-flex justify-content-center align-items-center"><i class="fa-solid fa-check"></i></div>
                <span>Use cold, crisp lettuce for best texture</span>
              </div>
                <div class="tab4-inner d-flex align-items-center gap-2">
                <div class="tab-4-icons d-flex justify-content-center align-items-center"><i class="fa-solid fa-check"></i></div>
                <span>Use cold, crisp lettuce for best texture</span>
              </div>
                <div class="tab4-inner d-flex align-items-center gap-2">
                <div class="tab-4-icons d-flex justify-content-center align-items-center"><i class="fa-solid fa-check"></i></div>
                <span>Use cold, crisp lettuce for best texture</span>
              </div>
            </div>
            </div>
          </div>
        </div>

        <div class="p-3">
          <button onclick="changeRecipes()" class="btn-1"><i class="fa-solid fa-arrows-rotate me-2"></i>Try Another Recipe</button>
        </div>
      </div>
    </div>
    `
}

