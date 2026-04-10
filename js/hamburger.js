var recipesContainer = document.getElementById("recipesContainer")
var allRecipes = [];

async function getHamburger(){
    var data = await fetch('https://forkify-api.jonas.io/api/v2/recipes?search=hamburger')
    var finalData = await data.json();
    allRecipes = finalData.data.recipes;
    displayRecipe();
}

function displayRecipe(){
    var cartona = ``;
    for (var i = 0; i < allRecipes.length; i++) {
        cartona += `<div class="Recipe">
                <img src="${allRecipes[i].image_url.replace("http://","https://")}">
                <h3>${allRecipes[i].title}</h3>
                <p>${allRecipes[i].publisher}</p>
            </div>`
    }
    recipesContainer.innerHTML = cartona;
}

getHamburger();