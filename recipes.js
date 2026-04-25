const RECIPES = [
    {
        id: "tomato-pasta",
        title: "Classic Tomato Pasta",
        category: "Dinner",
        prepMinutes: 10,
        cookMinutes: 20,
        servings: 4,
        description: "A simple, weeknight pasta with a bright tomato-garlic sauce.",
        ingredients: [
            "400g spaghetti",
            "2 tbsp olive oil",
            "4 garlic cloves, minced",
            "1 can (400g) crushed tomatoes",
            "1 tsp salt",
            "Pinch of red pepper flakes",
            "Fresh basil, torn",
            "Grated parmesan, to serve"
        ],
        steps: [
            "Bring a large pot of salted water to a boil.",
            "Cook spaghetti according to package directions until al dente.",
            "Meanwhile, heat olive oil in a pan over medium heat. Add garlic and cook 30 seconds.",
            "Add crushed tomatoes, salt, and red pepper flakes. Simmer 10 minutes.",
            "Drain pasta and toss with the sauce. Top with basil and parmesan."
        ]
    },
    {
        id: "overnight-oats",
        title: "Overnight Oats",
        category: "Breakfast",
        prepMinutes: 5,
        cookMinutes: 0,
        servings: 1,
        description: "Creamy, no-cook oats you prep the night before.",
        ingredients: [
            "1/2 cup rolled oats",
            "1/2 cup milk of choice",
            "1/4 cup yogurt",
            "1 tbsp chia seeds",
            "1 tbsp maple syrup",
            "Berries, for topping"
        ],
        steps: [
            "Combine oats, milk, yogurt, chia seeds, and maple syrup in a jar.",
            "Stir well, cover, and refrigerate overnight.",
            "In the morning, stir and top with berries."
        ]
    },
    {
        id: "chicken-stir-fry",
        title: "Chicken Stir Fry",
        category: "Dinner",
        prepMinutes: 15,
        cookMinutes: 15,
        servings: 4,
        description: "A fast, colorful stir fry over rice.",
        ingredients: [
            "500g chicken breast, sliced",
            "2 tbsp soy sauce",
            "1 tbsp cornstarch",
            "2 tbsp vegetable oil",
            "1 bell pepper, sliced",
            "1 head broccoli, in florets",
            "2 garlic cloves, minced",
            "1 tbsp grated ginger",
            "3 tbsp stir-fry sauce",
            "Cooked rice, to serve"
        ],
        steps: [
            "Toss chicken with soy sauce and cornstarch.",
            "Heat oil in a wok or large pan over high heat.",
            "Stir-fry chicken until golden, about 4 minutes. Remove.",
            "Add vegetables, garlic, and ginger; stir-fry 4 minutes.",
            "Return chicken to pan, add stir-fry sauce, and toss to coat.",
            "Serve over rice."
        ]
    },
    {
        id: "chocolate-chip-cookies",
        title: "Chocolate Chip Cookies",
        category: "Dessert",
        prepMinutes: 15,
        cookMinutes: 12,
        servings: 24,
        description: "Soft, chewy classic cookies with crisp edges.",
        ingredients: [
            "225g butter, softened",
            "200g brown sugar",
            "100g white sugar",
            "2 eggs",
            "1 tsp vanilla extract",
            "320g flour",
            "1 tsp baking soda",
            "1/2 tsp salt",
            "300g chocolate chips"
        ],
        steps: [
            "Preheat oven to 180C / 350F.",
            "Cream butter and sugars until fluffy.",
            "Beat in eggs and vanilla.",
            "Whisk together flour, baking soda, and salt; mix into wet ingredients.",
            "Stir in chocolate chips.",
            "Scoop onto a lined sheet and bake 10-12 minutes until golden at the edges.",
            "Cool on the sheet for 5 minutes."
        ]
    },
    {
        id: "greek-salad",
        title: "Greek Salad",
        category: "Lunch",
        prepMinutes: 10,
        cookMinutes: 0,
        servings: 4,
        description: "Crisp vegetables with feta and a lemony dressing.",
        ingredients: [
            "4 tomatoes, chopped",
            "1 cucumber, chopped",
            "1/2 red onion, thinly sliced",
            "1 green pepper, sliced",
            "150g feta, cubed",
            "Handful of kalamata olives",
            "3 tbsp olive oil",
            "1 tbsp lemon juice",
            "1 tsp dried oregano",
            "Salt and pepper"
        ],
        steps: [
            "Combine tomatoes, cucumber, onion, pepper, feta, and olives in a bowl.",
            "Whisk olive oil, lemon juice, oregano, salt, and pepper.",
            "Pour dressing over the salad and toss gently."
        ]
    }
];

if (typeof module !== "undefined") {
    module.exports = { RECIPES };
}
