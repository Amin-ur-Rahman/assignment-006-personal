const categoriesSection = document.getElementById("categories");
const cardSection = document.getElementById("card-section");
const cartBlock = document.getElementById("cart");
const spinner = document.getElementById("spinner");

// function to manage spinner

function spinManager(status) {
  if (status) {
    spinner.classList.remove("hidden");
    cardSection.classList.add("hidden");
  } else {
    cardSection.classList.remove("hidden");
    spinner.classList.add("hidden");
  }
}

// Dynamic part:
// creating a total price block for cart-section

let totalPrice = 0;

const totalPriceBlock = document.createElement("div");

totalPriceBlock.setAttribute(
  "class",
  "hidden flex justify-between items-center mb-5"
);
const total = document.createElement("h3");
total.setAttribute("class", "font-semibold");
total.innerHTML = `Total: `;

const calculatedPrice = document.createElement("p");
// calculatedPrice.innerHTML = `<i class="fa-solid fa-bangladeshi-taka-sign"></i> 0`;

// fetching all categories API
fetch("https://openapi.programming-hero.com/api/categories")
  .then((response) => response.json())
  .then((rawInfo) => {
    const allCategories = rawInfo.categories;
    // console.log(allCategories);
    loadCategories(allCategories);
  });

//   loading category list and printing on the UI

const loadCategories = (allCategories) => {
  const categoryUl = document.createElement("ul");
  categoryUl.setAttribute("class", "w-[300px] lg:w-[250px]");
  for (const category of allCategories) {
    // console.log(category.category_name);

    const categoryName = category.category_name;

    const newCategory = document.createElement("li");
    newCategory.setAttribute(
      "class",
      "category-btn hover:cursor-pointer hover:bg-green-200 rounded-sm p-2 mb-3 trans hover:underline"
    );

    newCategory.innerText = categoryName;
    categoryUl.appendChild(newCategory);
    // categoryUl.style.marginBlockEnd = "clamp(8px, 12px, 15px)";
    categoriesSection.append(categoryUl);

    // making function to remove active-bg
    const removeActiveBg = (newCategoryArr) => {
      newCategoryArr.forEach((catg) => {
        catg.classList.remove("active-bg");
      });
    };

    newCategory.addEventListener("click", (e) => {
      // loading animation, please decrease the network speed so that you may able to see it.
      // spinner.classList.remove("hidden");
      spinManager(true);
      const newCategoryArr = document.querySelectorAll(".category-btn");
      // const classListArr = Array.from(newCategory.classList);
      // console.log(newCategoryArr);
      removeActiveBg(newCategoryArr); //sending the array of newCategory to the function
      e.target.classList.add("active-bg");

      // fetching URL and loading plants by category
      const url = `https://openapi.programming-hero.com/api/category/${category.id}`;
      fetch(url)
        .then((response) => response.json())
        .then((rawInfo) => {
          const plantsOfCategory = rawInfo.plants;
          cardSection.innerHTML = "";

          plantsOfCategory.forEach((plant) => {
            const newCard = document.createElement("div");
            newCard.setAttribute(
              "class",
              "card max-w-[300px] h-max p-4 space-y-4 flex flex-col bg-white rounded-md custom-shadow"
            );

            const cardImgDiv = document.createElement("div");
            cardImgDiv.setAttribute("class", "h-[200px]");
            const cardImage = document.createElement("img");
            cardImage.setAttribute("src", `${plant.image}`);
            cardImage.setAttribute("alt", `${plant.name}`);
            cardImage.setAttribute(
              "class",
              "w-full max-w-sm max-h-[200px] object-cover rounded-md"
            );
            cardImgDiv.append(cardImage);

            const plantName = document.createElement("h3");
            plantName.setAttribute(
              "class",
              "card-name font-bold text-xl hover:cursor-pointer"
            );
            plantName.setAttribute("role", "button");
            plantName.innerText = plant.name;

            const plantDescription = document.createElement("p");
            plantDescription.setAttribute(
              "class",
              "lg:text-[0.85dvw] leading-5 text-gray-500 line-clamp-3"
            );
            plantDescription.innerText = plant.description;

            //   a div for category and price
            const PCdiv = document.createElement("div");
            PCdiv.setAttribute("class", "flex justify-between items-center");
            const plantCategory = document.createElement("p");
            plantCategory.setAttribute(
              "class",
              "bg-[#DCFCE7] text-green-700  font-semibold px-4 py-2 rounded-[18px] text-nowrap"
            );
            plantCategory.innerText = plant.category;
            const plantPrice = document.createElement("p");
            plantPrice.setAttribute("class", "plant-price font-semibold ");
            plantPrice.innerHTML = `<i class="fa-solid fa-bangladeshi-taka-sign"></i> ${plant.price}`;
            PCdiv.append(plantCategory);
            PCdiv.append(plantPrice);

            const cartButton = document.createElement("button");

            cartButton.setAttribute(
              "class",
              "cart-btn btn bg-green-600 rounded-[48px] text-green-700 border-none shadow-none text-center text-white"
            );

            cartButton.innerHTML = "Add To Cart";

            // appending everything to the card

            newCard.append(
              cardImgDiv,
              plantName,
              plantDescription,
              PCdiv,
              cartButton
            );

            cardSection.append(newCard);

            // creating a modal---------------------
            plantName.addEventListener("click", () => {
              const modal = document.createElement("div");
              // modal.setAttribute(
              //   "class",
              //   "card w-[clamp(300px,500px,700px)] p-4 space-y-4 bg-white rounded-md flex flex-col z-500"
              // );

              modal.setAttribute(
                "class",
                " fixed inset-0 flex items-center justify-center bg-[rgba(0,0,0,0.4)] z-50 "
              );

              const modalContent = document.createElement("div");
              modalContent.setAttribute(
                "class",
                " card p-4 space-y-4 bg-white rounded-md flex flex-col w-[320px] mx-auto lg:w-[500px]"
              );

              const modalTreeName = document.createElement("h2");
              modalTreeName.setAttribute("class", "font-bold");
              modalTreeName.innerText = plant.name;

              const modalImage = document.createElement("img");
              modalImage.setAttribute(
                "class",
                "w-full h-[clamp(200px,300px,400px)] object-cover rounded-md"
              );
              modalImage.setAttribute("src", `${plant.image}`);

              const modalCategory = document.createElement("p");
              modalCategory.innerHTML = `<span class="font-bold">Category:</span> &nbsp; ${plant.category}`;

              const modalPrice = document.createElement("p");
              modalPrice.innerHTML = `<span class="font-bold">Price:</span> &nbsp; <i class="fa-solid fa-bangladeshi-taka-sign"></i> ${plant.price}`;

              const modalDescription = document.createElement("p");
              modalDescription.innerHTML = `<span class="font-bold">Description:</span> &nbsp; ${plant.description}`;

              const closeButton = document.createElement("button");
              closeButton.setAttribute("type", "button");
              closeButton.setAttribute(
                "class",
                "self-end border border-gray-400 rounded-sm px-2 bg-gray-100 outline-none hover:cursor-pointer"
              );
              closeButton.innerHTML = "Close";

              modalContent.append(
                modalTreeName,
                modalImage,
                modalCategory,
                modalPrice,
                modalDescription,
                closeButton
              );
              modal.appendChild(modalContent);
              document.body.appendChild(modal);
              // modal.showModal();

              closeButton.addEventListener("click", () => {
                // modal.close();
                document.body.removeChild(modal);
              });
            });

            // cart section----------------cart section-------------->>

            cartButton.addEventListener("click", () => {
              const name = cartButton
                .closest(".card")
                .querySelector(".card-name").innerText;

              // adding alert message on click the add to cart butotn
              alert(`${name} has been added to you cart!`);

              const price = cartButton
                .closest(".card")
                .querySelector(".plant-price").innerText;

              const newBlock = document.createElement("div");
              newBlock.setAttribute(
                "class",
                "new-block flex justify-between items-center bg-[#F0FDF4] p-2 rounded-sm mb-2"
              );
              const infoBlock = document.createElement("div");

              const cartTitle = document.createElement("h3");
              cartTitle.setAttribute("class", "font-semibold");
              cartTitle.innerHTML = name;
              infoBlock.appendChild(cartTitle);

              const cartPrice = document.createElement("p");
              cartPrice.setAttribute("class", "cart-price");

              cartPrice.innerHTML = `<i class="fa-solid fa-bangladeshi-taka-sign"></i> ${price}`;
              infoBlock.appendChild(cartPrice);

              const clearButton = document.createElement("button");
              clearButton.setAttribute("class", "block");
              clearButton.innerHTML = `<i class="fa-solid fa-delete-left hover:cursor-pointer"></i>`;

              newBlock.appendChild(infoBlock);
              newBlock.appendChild(clearButton);
              cartBlock.append(newBlock);

              // calculating the price

              totalPrice += parseInt(price);
              // creating block to print the calculated price
              calculatedPrice.innerHTML = `<i class="fa-solid fa-bangladeshi-taka-sign"></i> ${totalPrice}`;
              totalPriceBlock.classList.remove("hidden");

              clearButton.addEventListener("click", () => {
                cartBlock.removeChild(clearButton.closest(".new-block"));
                let minusValue = clearButton
                  .closest(".new-block")
                  .querySelector(".cart-price").innerText;

                let numericValue = parseInt(minusValue);

                totalPrice -= numericValue;
                // console.log(`this is:${totalPrice - numericValue}`);
                calculatedPrice.innerHTML = `<i class="fa-solid fa-bangladeshi-taka-sign"></i> ${totalPrice}`;

                if (document.querySelectorAll(".new-block").length === 0) {
                  totalPriceBlock.classList.add("hidden");
                }
              });
            });
          });
          // spinner.classList.add("hidden");
          spinManager(false);
        });
    });
  }
};

// fetching all plants API
fetch("https://openapi.programming-hero.com/api/plants")
  .then((response) => response.json())
  .then((rawInfo) => {
    // console.log(rawInfo);
    const allPlants = rawInfo.plants;
    // console.log(allPlants);
    loadAllCards(allPlants);
  });

totalPriceBlock.appendChild(total);
totalPriceBlock.appendChild(calculatedPrice);

cartBlock.append(totalPriceBlock);
//   loading all plants info as card by default
const loadAllCards = (allPlants) => {
  allPlants.forEach((plant) => {
    const newCard = document.createElement("div");
    newCard.setAttribute(
      "class",
      "card max-w-[300px] h-max p-4 space-y-4 flex flex-col bg-white rounded-md custom-shadow"
    );

    const cardImgDiv = document.createElement("div");
    cardImgDiv.setAttribute("class", "h-[200px]");
    const cardImage = document.createElement("img");
    cardImage.setAttribute("src", `${plant.image}`);
    cardImage.setAttribute("alt", `${plant.name}`);
    cardImage.setAttribute(
      "class",
      "w-full max-w-sm max-h-[200px] object-cover rounded-md"
    );
    cardImgDiv.append(cardImage);

    const plantName = document.createElement("h3");
    plantName.setAttribute(
      "class",
      "card-name font-bold text-xl hover:cursor-pointer"
    );
    plantName.setAttribute("role", "button");
    plantName.innerText = plant.name;

    const plantDescription = document.createElement("p");
    plantDescription.setAttribute(
      "class",
      "lg:text-[0.85dvw] leading-5 text-gray-500 line-clamp-3"
    );
    plantDescription.innerText = plant.description;

    //   a div for category and price
    const PCdiv = document.createElement("div");
    PCdiv.setAttribute("class", "flex justify-between items-center");
    const plantCategory = document.createElement("p");
    plantCategory.setAttribute(
      "class",
      "bg-[#DCFCE7] text-green-700 font-semibold px-4 py-2 rounded-[18px] text-nowrap"
    );
    plantCategory.innerText = plant.category;
    const plantPrice = document.createElement("p");
    plantPrice.setAttribute("class", "plant-price font-semibold");
    plantPrice.innerHTML = `<i class="fa-solid fa-bangladeshi-taka-sign"></i> ${plant.price}`;
    PCdiv.append(plantCategory);
    PCdiv.append(plantPrice);

    const cartButton = document.createElement("button");

    cartButton.setAttribute(
      "class",
      "cart-btn btn bg-green-600 rounded-[48px] text-green-700 border-none shadow-none text-center text-white"
    );

    cartButton.innerHTML = "Add To Cart";

    // appending everything to the card

    newCard.append(cardImgDiv, plantName, plantDescription, PCdiv, cartButton);
    cardSection.append(newCard);

    // creating a modal---------------------
    plantName.addEventListener("click", () => {
      const modal = document.createElement("div");
      // modal.setAttribute(
      //   "class",
      //   "card w-[clamp(300px,500px,700px)] p-4 space-y-4 bg-white rounded-md flex flex-col z-500"
      // );

      modal.setAttribute(
        "class",
        " fixed inset-0 flex items-center justify-center bg-[rgba(0,0,0,0.4)] z-50 "
      );

      const modalContent = document.createElement("div");
      modalContent.setAttribute(
        "class",
        " card p-4 space-y-4 bg-white rounded-md flex flex-col w-[320px] mx-auto lg:w-[500px]"
      );

      const modalTreeName = document.createElement("h2");
      modalTreeName.setAttribute("class", "font-bold");
      modalTreeName.innerText = plant.name;

      const modalImage = document.createElement("img");
      modalImage.setAttribute(
        "class",
        "w-full h-[clamp(200px,300px,400px)] object-cover rounded-md"
      );
      modalImage.setAttribute("src", `${plant.image}`);

      const modalCategory = document.createElement("p");
      modalCategory.innerHTML = `<span class="font-bold">Category:</span> &nbsp; ${plant.category}`;

      const modalPrice = document.createElement("p");
      modalPrice.innerHTML = `<span class="font-bold">Price:</span> &nbsp; <i class="fa-solid fa-bangladeshi-taka-sign"></i> ${plant.price}`;

      const modalDescription = document.createElement("p");
      modalDescription.innerHTML = `<span class="font-bold">Description:</span> &nbsp; ${plant.description}`;

      const closeButton = document.createElement("button");
      closeButton.setAttribute("type", "button");
      closeButton.setAttribute(
        "class",
        "self-end border border-gray-400 rounded-sm px-2 bg-gray-100 outline-none hover:cursor-pointer"
      );
      closeButton.innerHTML = "Close";

      modalContent.append(
        modalTreeName,
        modalImage,
        modalCategory,
        modalPrice,
        modalDescription,
        closeButton
      );
      modal.appendChild(modalContent);
      document.body.appendChild(modal);
      // modal.showModal();

      closeButton.addEventListener("click", () => {
        // modal.close();
        document.body.removeChild(modal);
      });
    });

    // cart section----------------cart section-------------->>

    cartButton.addEventListener("click", () => {
      const name = cartButton
        .closest(".card")
        .querySelector(".card-name").innerText;

      // adding alert message on click the add to cart butotn
      alert(`${name} has been added to you cart!`);

      const price = cartButton
        .closest(".card")
        .querySelector(".plant-price").innerText;

      const newBlock = document.createElement("div");
      newBlock.setAttribute(
        "class",
        "new-block flex justify-between items-center bg-[#F0FDF4] p-2 rounded-sm mb-2"
      );
      const infoBlock = document.createElement("div");

      const cartTitle = document.createElement("h3");
      cartTitle.setAttribute("class", "font-semibold");
      cartTitle.innerHTML = name;
      infoBlock.appendChild(cartTitle);

      const cartPrice = document.createElement("p");
      cartPrice.setAttribute("class", "cart-price");
      cartPrice.innerHTML = `<i class="fa-solid fa-bangladeshi-taka-sign"></i> ${price}`;
      infoBlock.appendChild(cartPrice);

      const clearButton = document.createElement("button");
      clearButton.setAttribute("class", "block");
      clearButton.innerHTML = `<i class="fa-solid fa-delete-left hover:cursor-pointer"></i>`;

      newBlock.appendChild(infoBlock);
      newBlock.appendChild(clearButton);
      cartBlock.append(newBlock);

      // calculating the price
      totalPrice += parseInt(price);
      // creating block to print the calculated price
      calculatedPrice.innerHTML = `<i class="fa-solid fa-bangladeshi-taka-sign"></i> ${totalPrice}`;
      totalPriceBlock.classList.remove("hidden");

      clearButton.addEventListener("click", () => {
        cartBlock.removeChild(clearButton.closest(".new-block"));
        let minusValue = clearButton
          .closest(".new-block")
          .querySelector(".cart-price").innerText;

        let numericValue = parseInt(minusValue);

        totalPrice -= numericValue;
        // console.log(`this is:${totalPrice - numericValue}`);
        calculatedPrice.innerHTML = `<i class="fa-solid fa-bangladeshi-taka-sign"></i> ${totalPrice}`;

        if (document.querySelectorAll(".new-block").length === 0) {
          totalPriceBlock.classList.add("hidden");
        }
      });
    });
  });
};

// personal customization

const donate = document.getElementById("donate-button");
donate.addEventListener("click", () => {
  const value = document.querySelector(".select");
  const name = document.querySelector(".kimi-no-nawa");
  const mail = document.querySelector(".email");
  // console.log(name, mail);
  if (
    value === "Number of Trees" ||
    name.value.length === 0 ||
    mail.value.length === 0
  )
    return;
  alert(
    `name: ${name.value} \n Email-adress: ${mail.value} \n Donated: ${value.value} `
  );
  name.value = "";
  mail.value = "";
  value.value = "";
});
