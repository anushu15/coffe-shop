/* ===================================
   CoffeeVerse AI - code.js
   Part 1
=================================== */

// ----------------------
// Dark Mode Toggle
// ----------------------

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        themeBtn.innerHTML = "☀️";
    }else{
        themeBtn.innerHTML = "🌙";
    }

});

// ----------------------
// Music Toggle
// ----------------------

let musicPlaying = false;

const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", () => {

    musicPlaying = !musicPlaying;

    if(musicPlaying){

        musicBtn.innerHTML = "🔊";

        alert("Background music feature enabled.\n(Add your own MP3 file later.)");

    }else{

        musicBtn.innerHTML = "🎵";

    }

});

// ----------------------
// AI Coffee Recommendation
// ----------------------

const recommendations = {

happy : "😊 Caramel Latte\n\nPerfect for celebrating your day!",

study : "📚 Espresso\n\nKeeps you focused while studying.",

sleepy : "😴 Double Espresso\n\nA strong energy boost.",

work : "💼 Americano\n\nGreat for long working hours.",

romantic : "❤️ Mocha\n\nSweet and perfect for the moment."

};

function recommend(mood){

document.getElementById("result").innerHTML =
recommendations[mood];

}

// ----------------------
// Shopping Cart
// ----------------------

let cart = [];

function addCart(name, price){

cart.push({
name,
price
});

displayCart();

}

function displayCart(){

const cartItems =
document.getElementById("cartItems");

const total =
document.getElementById("total");

cartItems.innerHTML = "";

let sum = 0;

cart.forEach((item,index)=>{

sum += item.price;

cartItems.innerHTML += `

<p>

${item.name}

- ₹${item.price}

<button onclick="removeItem(${index})">

❌

</button>

</p>

`;

});

if(cart.length===0){

cartItems.innerHTML = "No Items Added";

}

total.innerHTML = sum;

}

function removeItem(index){

cart.splice(index,1);

displayCart();

}
/* ===================================
   CoffeeVerse AI - code.js
   Part 2
=================================== */

// ----------------------
// Lucky Coffee Spin
// ----------------------

const luckyDrinks = [
    "☕ Espresso",
    "🥤 Cold Coffee",
    "🍮 Caramel Latte",
    "🍫 Mocha",
    "🥛 Vanilla Latte",
    "🎉 FREE Cappuccino"
];

function spinCoffee() {

    const random =
        Math.floor(Math.random() * luckyDrinks.length);

    document.getElementById("spinResult").innerHTML =
        luckyDrinks[random];

}

// ----------------------
// Reward Points
// ----------------------

let points = 0;

function claimReward() {

    points += 50;

    document.getElementById("points").innerHTML = points;

    if (points >= 500) {

        alert("🎉 Congratulations!\nYou unlocked a FREE Coffee!");

    }

}

// ----------------------
// Reservation Form
// ----------------------

const reserveForm =
document.getElementById("reserveForm");

reserveForm.addEventListener("submit", function(e){

    e.preventDefault();

    document.getElementById("reserveMsg").innerHTML =
    "✅ Your table has been reserved successfully!";

    reserveForm.reset();

});

// ----------------------
// Brew Countdown Timer
// ----------------------

let minutes = 5;
let seconds = 0;

const timer =
document.getElementById("timer");

setInterval(() => {

    if(seconds === 0){

        if(minutes === 0){

            timer.innerHTML = "Ready ☕";

            return;

        }

        minutes--;
        seconds = 59;

    }else{

        seconds--;

    }

    const min =
        String(minutes).padStart(2,"0");

    const sec =
        String(seconds).padStart(2,"0");

    timer.innerHTML = `${min}:${sec}`;

},1000);

// ----------------------
// Explore Button Scroll
// ----------------------

const exploreBtn =
document.getElementById("explore");

exploreBtn.addEventListener("click",()=>{

    document.getElementById("special")
    .scrollIntoView({
        behavior:"smooth"
    });

});

// ----------------------
// Welcome Message
// ----------------------

window.onload = () => {

    console.log("☕ Welcome to CoffeeVerse AI");

};