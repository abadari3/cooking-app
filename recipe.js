(function () {
    const detailEl = document.getElementById("recipe-detail");
    const notFoundEl = document.getElementById("not-found");

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const recipe = RECIPES.find(r => r.id === id);

    if (!recipe) {
        detailEl.hidden = true;
        notFoundEl.hidden = false;
        document.title = "Recipe not found - Cookbook";
        return;
    }

    document.title = `${recipe.title} - Cookbook`;

    const title = document.createElement("h2");
    title.textContent = recipe.title;
    detailEl.appendChild(title);

    const meta = document.createElement("div");
    meta.className = "meta";
    meta.innerHTML = `
        <span>${recipe.category}</span>
        <span>Prep: ${recipe.prepMinutes} min</span>
        <span>Cook: ${recipe.cookMinutes} min</span>
        <span>${recipe.servings} servings</span>
    `;
    detailEl.appendChild(meta);

    const desc = document.createElement("p");
    desc.className = "description";
    desc.textContent = recipe.description;
    detailEl.appendChild(desc);

    const ingredientsHeading = document.createElement("h3");
    ingredientsHeading.textContent = "Ingredients";
    detailEl.appendChild(ingredientsHeading);

    const ingredientsList = document.createElement("ul");
    for (const ingredient of recipe.ingredients) {
        const li = document.createElement("li");
        li.textContent = ingredient;
        ingredientsList.appendChild(li);
    }
    detailEl.appendChild(ingredientsList);

    const stepsHeading = document.createElement("h3");
    stepsHeading.textContent = "Steps";
    detailEl.appendChild(stepsHeading);

    const stepsList = document.createElement("ol");
    for (const step of recipe.steps) {
        const li = document.createElement("li");
        li.textContent = step;
        stepsList.appendChild(li);
    }
    detailEl.appendChild(stepsList);
})();
