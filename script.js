let openShopping = document.querySelector(".shopping");
let closeShopping = document.querySelector(".closeShopping");
let list = document.querySelector(".list");

let body = document.querySelector("body");

openShopping.addEventListener("click", () => {
  body.classList.add("active", "hide");
});

closeShopping.addEventListener("click", () => {
  body.classList.remove("active", "hide");
});

function addtocard(id, name, price) {
  let card = JSON.parse(localStorage.getItem("card")) || [];
  let existing = card.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    card.push({ id, name, price, qty: 1 });
    increaseCount();
    caltotalAmount();
  }

  localStorage.setItem("card", JSON.stringify(card));

  displayCard();
}

function displayCard() {
  let card = JSON.parse(localStorage.getItem("card")) || [];
  let listCard = document.querySelector(".listCard");

  listCard.innerHTML = "";
  card.forEach((item) => {
    let newDiv = document.createElement("li");
    newDiv.innerHTML = `
    <div class="cardItem">
<div class="productName">${item.name}</div>
<div>$${item.price}</div>
<div>
<span>${item.qty}</span>
</div>
<button class="deletBtn" onclick="deletItemBtn(${item.id})">Delet</button>
</div>
<hr>
    `;
    listCard.appendChild(newDiv);
  });
}

let count = 0;
function increaseCount() {
  let quantity = document.querySelector(".quantity");
  count++;
  quantity.textContent = count;
}

function caltotalAmount() {
  let card = JSON.parse(localStorage.getItem("card")) || [];
  let totalAmount = card.reduce((sum, item) => sum + item.price * item.qty, 0);
  console.log(totalAmount);

  let total = document.querySelector(".total");

  total.textContent = `$${totalAmount}`;
}

function deletItemBtn(prodctId) {
  let card = JSON.parse(localStorage.getItem("card")) || [];
  card = card.filter((item) => item.id !== prodctId);
  localStorage.setItem("card", JSON.stringify(card));

  displayCard();
}

window.onload = function () {
  displayCard();
  caltotalAmount();
  increaseCount();
};

let clearBtn = document.querySelector(".clearBtn");
clearBtn.addEventListener("click", () => {
  localStorage.clear();
  alert("card was clear!");
  displayCard();
});
