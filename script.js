// document.getElementById = find thing in HTML by id name
// cartCount = Cart(0) number at top
const cartCount = document.getElementById('cartCount');

// querySelectorAll('.card button') = find ALL Add to Cart buttons inside cards only, not Search button
const buttons = document.querySelectorAll('.card button');

let cart = JSON.parse(localStorage.getItem('cart')) || [];
cartCount.textContent = 'Cart(' + cart.length + ')';

buttons.forEach(function(button) {
  button.addEventListener('click', function() {
    let card = button.parentElement;
    let name = card.querySelector('h3').textContent;
    let price = card.querySelector('p').textContent;
    let size = card.querySelector('.size').value;
let colour = card.querySelector('.colour').value;
let image = card.querySelector('img').src;
if (size === '') {
  alert('Please choose size');
  return;
}
    let found = cart.find(function(item) { return item.name == name; });
if (found) {
  found.qty = found.qty + 1;
} else {
  cart.push({name: name, price: price, size: size, colour: colour, image: image, qty: 1});
}
button.textContent = 'Added ✓';
setTimeout(function() { button.textContent = 'Add to Cart'; }, 1500);
    localStorage.setItem('cart', JSON.stringify(cart));
    cartCount.textContent = 'Cart(' + cart.length + ')';
  });
});
// searchInput = typing box where customer types dress
let searchInput = document.getElementById("searchInput");

// searchBtn = yellow Search button
let searchBtn = document.getElementById("searchBtn");

// function = instructions we can run again and again
// searchClothes = name of instructions
function searchClothes() {
  // .value = words typed in box
  // .toLowerCase() = make letters small, so Dress = dress
  let word = searchInput.value.toLowerCase();

  // querySelectorAll(".card") = find ALL 30 clothes boxes
  let cards = document.querySelectorAll(".card");

  // forEach = check every card one by one
  cards.forEach(function(card) {
    // card.querySelector("h3") = find clothes name inside this card
    // .textContent = words of name
    // .toLowerCase() = make name small letters
    let name = card.querySelector("h3").textContent.toLowerCase();

    // if = check. includes(word) = does name have typed word inside?
    if (name.includes(word)) {
      // style.display = "" = show this card
      card.style.display = "";
    } else {
      // else = if not. "none" = hide this card
      card.style.display = "none";
    }
  });
}

// when Search button is pressed, run searchClothes
searchBtn.addEventListener("click", searchClothes);

// when typing letter by letter, also run searchClothes
searchInput.addEventListener("input", searchClothes);
// menuBtn = ☰ button
let menuBtn = document.getElementById("menuBtn");

// menu = box with 3 page links
let menu = document.getElementById("menu");

// when ☰ button is pressed
menuBtn.addEventListener("click", function() {
  // classList.toggle("show") = if menu hidden, show it. If showing, hide it
  menu.classList.toggle("show");
});