(function () {
    const listEl = document.getElementById("recipe-list");
    const searchEl = document.getElementById("search");
    const categoryEl = document.getElementById("category-filter");
    const emptyEl = document.getElementById("empty-state");

    const categories = Array.from(new Set(RECIPES.map(r => r.category))).sort();
    for (const category of categories) {
        const opt = document.createElement("option");
        opt.value = category;
        opt.textContent = category;
        categoryEl.appendChild(opt);
    }

    function totalMinutes(recipe) {
        return recipe.prepMinutes + recipe.cookMinutes;
    }

    function renderCard(recipe) {
        const card = document.createElement("a");
        card.className = "recipe-card";
        card.href = `recipe.html?id=${encodeURIComponent(recipe.id)}`;

        const title = document.createElement("h2");
        title.textContent = recipe.title;
        card.appendChild(title);

        const meta = document.createElement("div");
        meta.className = "meta";
        meta.innerHTML = `
            <span>${recipe.category}</span>
            <span>${totalMinutes(recipe)} min</span>
            <span>${recipe.servings} servings</span>
        `;
        card.appendChild(meta);

        const desc = document.createElement("p");
        desc.className = "description";
        desc.textContent = recipe.description;
        card.appendChild(desc);

        return card;
    }

    function render() {
        const query = searchEl.value.trim().toLowerCase();
        const category = categoryEl.value;

        const filtered = RECIPES.filter(recipe => {
            const matchesCategory = !category || recipe.category === category;
            if (!matchesCategory) return false;
            if (!query) return true;
            const haystack = `${recipe.title} ${recipe.description} ${recipe.ingredients.join(" ")}`.toLowerCase();
            return haystack.includes(query);
        });

        listEl.innerHTML = "";
        for (const recipe of filtered) {
            listEl.appendChild(renderCard(recipe));
        }
        emptyEl.hidden = filtered.length > 0;
    }

    searchEl.addEventListener("input", render);
    categoryEl.addEventListener("change", render);
    render();
})();
