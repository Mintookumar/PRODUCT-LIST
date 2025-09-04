let openShopping = document.querySelector(".shopping");
let closeShopping = document.querySelector(".closeShopping");
let list = document.querySelector(".list");
let listCard = document.querySelector(".listCard");
let body = document.querySelector("body");
let total = document.querySelector(".total");
let quantity = document.querySelector(".quantity");

openShopping.addEventListener("click", () => {
  body.classList.add("active", "hide");
});

closeShopping.addEventListener("click", () => {
  body.classList.remove("active", "hide");
});

async function getData() {
  let response = await fetch("first.json");
  let products = await response.json();

  products.forEach((element) => {
    let newDiv = document.createElement("div");
    newDiv.classList.add("item");
    newDiv.innerHTML = `
     <img src="${element.image}"/ height = 100px>
     <div class="title">${element.name}</div>
    <div class="price">${element.price.toLocaleString()}</div>
     <button onclick="addToCard()">Add To Card</button>
    
     
    `;
    list.appendChild(newDiv);

    newDiv.addEventListener('click',()=>{
      let newDiv = document.createElement('li')
      newDiv.classList.add()
      newDiv.innerHTML = `
      <img src="${element.image}" height= 50px >
          <div>${element.name}</div>
        <div>$${element.price}</div>
        <div>
          <span><</span>
          <span>${quantity.innerHTML}</span>
          <span>></span>
        </div>
      

        
      `;

      listCard.appendChild(newDiv)
    })
  });
}

getData()

// let listCards = [];
// function initApp() {
//   products.forEach((value, key) => {
//     let newDiv = document.createElement("div");
//     newDiv.classList.add("item");
//     newDiv.innerHTML = `
//     <img src="${value.image}"/ height = 100px>
//     <div class="title">${value.name}</div>
//     <div class="price">${value.price.toLocaleString()}</div>
//     <button onclick="addToCard(${key})">Add To Card</button>

//     `;
//     list.appendChild(newDiv);
//   });
//
// initApp();

// function addToCard(key) {
//   if (listCards[key] == null) {
//     listCards[key] = products[key];
//     listCards[key].quantity = 1;
//   }
//   reloadCard();
// }

// function reloadCard() {
//   listCards.innerHTML = "";
//   let count = 0;
//   let totalPrice = 0;
//   listCards.forEach((value, key) => {
//     totalPrice = totalPrice + value.price;
//     count = count + value.quantity;

//     if (value != null) {
//       let newDiv = document.createElement("li");
//       newDiv.innerHTML = `
//         <img src="${value.image}" >
//          <div>$${value.price.toLocaleString()}</div>
//        <div>${value.quantity}</div>

//        <div>
//      <button onclick="changeQuantity(${key},${value.quantity - 1})">-</button>
//      <div class="count">${value.quantity}</div>
//      <button onclick="changeQuantity(${key},${value.quantity + 1})">+</button>
// </div>
//       `;
//       listCard.appendChild(newDiv);
//     }
//   });

//   total.innerText = "Total Price : $" + totalPrice.toLocaleString();
//   quantity.innerText = count;
// }

// function changeQuantity(key,quantity) {
//    if(quantity == 0){
//     delete listCards[key];
//    }else{
//     listCards[key].quantity = quantity;
//     listCards[key].price = quantity * products[key].price;
//    }
// reloadCard();

// }
