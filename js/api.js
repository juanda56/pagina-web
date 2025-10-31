// Datos de ejemplo para las recetas
let recipes = [
    {
        id: 1,
        title: "Pasta Carbonara",
        description: "Deliciosa pasta con salsa cremosa de huevo, queso y tocino.",
        ingredients: ["200g de espaguetis", "2 huevos", "100g de queso pecorino", "150g de panceta", "pimienta negra", "sal"],
        instructions: "1. Cocina la pasta al dente.\n2. Dora la panceta en una sartén.\n3. Bate los huevos con el queso.\n4. Mezcla todo y sirve caliente.",
        prepTime: "15 min",
        cookTime: "15 min",
        servings: 2,
        difficulty: "Media",
        image: "img/bg-img/r1.jpg"
    },
    {
        id: 2,
        title: "Ensalada César",
        description: "Clásica ensalada con lechuga, crutones, queso parmesano y aderezo César.",
        ingredients: ["1 lechuga romana", "50g de queso parmesano", "1 taza de crutones", "salsa César"],
        instructions: "1. Lava y corta la lechuga.\n2. Ralla el queso.\n3. Mezcla todo con la salsa.\n4. Añade los crutones por encima.",
        prepTime: "10 min",
        cookTime: "0 min",
        servings: 2,
        difficulty: "Fácil",
        image: "img/bg-img/r2.jpg"
    }
];

// Obtener todas las recetas
function getAllRecipes() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(recipes);
        }, 500); // Simulamos un pequeño retraso de red
    });
}

// Obtener una receta por ID
function getRecipeById(id) {
    return new Promise((resolve, reject) => {
        const recipe = recipes.find(r => r.id === parseInt(id));
        if (recipe) {
            resolve(recipe);
        } else {
            reject(new Error('Receta no encontrada'));
        }
    });
}

// Añadir una nueva receta
function addRecipe(newRecipe) {
    return new Promise((resolve) => {
        const id = recipes.length > 0 ? Math.max(...recipes.map(r => r.id)) + 1 : 1;
        const recipeWithId = { ...newRecipe, id };
        recipes.push(recipeWithId);
        resolve(recipeWithId);
    });
}

// Actualizar una receta existente
function updateRecipe(id, updatedRecipe) {
    return new Promise((resolve, reject) => {
        const index = recipes.findIndex(r => r.id === parseInt(id));
        if (index !== -1) {
            recipes[index] = { ...updatedRecipe, id: parseInt(id) };
            resolve(recipes[index]);
        } else {
            reject(new Error('Receta no encontrada'));
        }
    });
}

// Eliminar una receta
function deleteRecipe(id) {
    return new Promise((resolve, reject) => {
        const index = recipes.findIndex(r => r.id === parseInt(id));
        if (index !== -1) {
            const deletedRecipe = recipes.splice(index, 1);
            resolve(deletedRecipe[0]);
        } else {
            reject(new Error('Receta no encontrada'));
        }
    });
}

// Buscar recetas por término de búsqueda
function searchRecipes(term) {
    return new Promise((resolve) => {
        const searchTerm = term.toLowerCase();
        const results = recipes.filter(recipe => 
            recipe.title.toLowerCase().includes(searchTerm) ||
            recipe.description.toLowerCase().includes(searchTerm) ||
            recipe.ingredients.some(ing => ing.toLowerCase().includes(searchTerm))
        );
        resolve(results);
    });
}

// Exportar las funciones para su uso en otros archivos
window.recipeAPI = {
    getAllRecipes,
    getRecipeById,
    addRecipe,
    updateRecipe,
    deleteRecipe,
    searchRecipes
};
