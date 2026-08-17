const products = [

    {name:"White Onion Flakes / Kibbled", category:"onion", hsn:"07122000"},
    {name:"White Onion Chopped", category:"onion", hsn:"07122000"},
    {name:"White Onion Minced", category:"onion", hsn:"07122000"},
    {name:"White Onion Granules", category:"onion", hsn:"07122000"},
    {name:"White Onion Powder", category:"powders", hsn:"07122000"},

    {name:"Onion Powder Roasted", category:"powders", hsn:"07122000"},
    {name:"Toasted Onion Minced", category:"onion", hsn:"07122000"},

    {name:"Red Onion Flakes / Kibbled", category:"onion", hsn:"07122000"},
    {name:"Red Onion Chopped", category:"onion", hsn:"07122000"},
    {name:"Red Onion Minced", category:"onion", hsn:"07122000"},
    {name:"Red Onion Granules", category:"onion", hsn:"07122000"},
    {name:"Red Onion Powder", category:"powders", hsn:"07122000"},

    {name:"Pink Onion Flakes / Kibbled", category:"onion", hsn:"07122000"},
    {name:"Pink Onion Chopped", category:"onion", hsn:"07122000"},
    {name:"Pink Onion Minced", category:"onion", hsn:"07122000"},
    {name:"Pink Onion Granules", category:"onion", hsn:"07122000"},
    {name:"Pink Onion Powder", category:"powders", hsn:"07122000"},

    {name:"Crispy Fried Onion Flakes", category:"onion", hsn:"20081993"},

    {name:"Dried Garlic", category:"garlic", hsn:"07129040"},
    {name:"Garlic Flakes", category:"garlic", hsn:"07129030"},
    {name:"Garlic Chopped", category:"garlic", hsn:"07129030"},
    {name:"Garlic Minced", category:"garlic", hsn:"07129030"},
    {name:"Garlic Granules", category:"garlic", hsn:"07129030"},
    {name:"Garlic Powder", category:"powders", hsn:"07129020"},
    {name:"Garlic Powder Roasted", category:"powders", hsn:"07129020"},

    {name:"Ginger Flakes", category:"spices", hsn:"09101120"},
    {name:"Ginger Powder", category:"powders", hsn:"09101120"},

    {name:"Carrot Flakes", category:"vegetables", hsn:"07129090"},
    {name:"Carrot Powder", category:"powders", hsn:"07129090"},
    {name:"Cabbage Flakes", category:"vegetables", hsn:"07129090"},
    {name:"Ring Beans Flakes", category:"vegetables", hsn:"07133190"},

    {name:"Parsley Flakes (Rubbed 1MM)", category:"spices", hsn:"12119099"},
    {name:"Dehydrated Parsley Bits", category:"spices", hsn:"12119099"},

    {name:"Other Vegetables Dehydrated Dried", category:"vegetables", hsn:"07129090"},
    {name:"Potatoes Dried (Cubes, Granules)", category:"vegetables", hsn:"07129060"},

    {name:"Dried Turmeric", category:"spices", hsn:"09103020"},
    {name:"Turmeric Powder", category:"powders", hsn:"09103030"},

    {name:"Tamarind Dried", category:"spices", hsn:"08134010"},
    {name:"Fenugreek Seed", category:"spices", hsn:"09109912"},
    {name:"Ajwain Seed", category:"spices", hsn:"09109914"},
    {name:"Other Spices Seed NES", category:"spices", hsn:"09109919"},

    {name:"Fenugreek Powder", category:"powders", hsn:"09109924"},

    {name:"Printed Promotional Material", category:"other", hsn:"49011020"},
    {name:"Packing Material", category:"other", hsn:"4819"},

    {name:"Green Chilli Powder", category:"powders", hsn:"09042211"},
    {name:"Amchur Powder", category:"powders", hsn:"11063030"},
    {name:"Methi Bits", category:"spices", hsn:"09109912"},
    {name:"Methi Powder", category:"powders", hsn:"09109924"},
    {name:"Oregano Powder", category:"powders", hsn:"07129050"},
    {name:"Moringa Leaf Powder", category:"powders", hsn:"12119029"},
    {name:"Corn Starch Powder", category:"powders", hsn:"11081200"},

    {name:"Tomato Paste, Ketchup, Sauces", category:"other", hsn:"21032000"},
    {name:"Potato", category:"vegetables", hsn:"20049000 / 07101000 / 11052000 / 20052000"},

    {name:"Dehydrated Mushroom", category:"vegetables", hsn:"07123900"},
    {name:"Dehydrated Capsicum (Cut / Powder)", category:"vegetables", hsn:"07129090"},
    {name:"Dehydrated Spring Onion", category:"onion", hsn:"07122000"}

];


const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");


function displayProducts(list) {

    productGrid.innerHTML = "";

    if (list.length === 0) {

        productGrid.innerHTML = `
            <div style="grid-column:1/-1;text-align:center;padding:60px;">
                <h3>No products found</h3>
                <p>Try another search.</p>
            </div>
        `;

        return;
    }


    list.forEach((product, index) => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `

            <span class="product-number">
                ${String(index + 1).padStart(2, "0")}
            </span>

            <h3>
                ${product.name}
            </h3>

            <p>
                HSN CODE: ${product.hsn}
            </p>

        `;

        productGrid.appendChild(card);

    });

}


function filterProducts() {

    const searchTerm =
        searchInput.value.toLowerCase();

    const category =
        categoryFilter.value;


    const filtered =
        products.filter(product => {

            const matchesSearch =
                product.name
                .toLowerCase()
                .includes(searchTerm);


            const matchesCategory =
                category === "all" ||
                product.category === category;


            return matchesSearch && matchesCategory;

        });


    displayProducts(filtered);

}


searchInput.addEventListener(
    "input",
    filterProducts
);

categoryFilter.addEventListener(
    "change",
    filterProducts
);


displayProducts(products);