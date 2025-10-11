let imageOne = document.querySelector("#image-1");
let imageTwo = document.querySelector("#image-2");
let imageThree = document.querySelector("#image-3");
let imageFour = document.querySelector("#image-4");
let imageFive = document.querySelector("#image-5");
let imageSix = document.querySelector("#image-6");
let imageSeven = document.querySelector("#image-7");
let imageEight = document.querySelector("#image-8");
let hpWarning = document.querySelector("#hp-warning");
let animalTitle = document.querySelector("#animal-title");
let animalDetail = document.querySelector("#animal-details");
let bg = document.querySelector("#bg");


hpWarning.addEventListener("click", function () {
    alert("Loud sounds may play! Make sure to keep your volume down!")
})

imageOne.addEventListener("mousedown", function () {
    imageOne.style.visibility = "hidden";
    imageTwo.style.visibility = "visible";
    document.getElementById("bark").play();
    animalTitle.textContent = `Dog`
    animalDetail.textContent = `Dogs are mammals, usually to be kept as pets, or work on farms or for the police. Some dogs are trained to be rescue dogs and join teams such as mountain rescue.`

    // alert ("bark!");
    console.log("hello");
})

imageThree.addEventListener("mousedown", function () {
    imageThree.style.visibility = "hidden";
    imageFour.style.visibility = "visible";
    document.getElementById("meow").play();
    animalTitle.textContent = `Cat`
    animalDetail.textContent = `Cats are small, carnivorous (meat eating) mammals. Cats have been domesticated (tamed) for nearly 10,000 years.`

    // alert ("bark!");
    console.log("hello");
})

imageFive.addEventListener("mousedown", function () {
    imageFive.style.visibility = "hidden";
    imageSix.style.visibility = "visible";
    document.getElementById("trumpet").play();
    animalTitle.textContent = `Elephant`
    animalDetail.textContent = `Elephants are the largest living land animals. They have long noses called trunks and large flapping ears.`

    // alert ("bark!");
    console.log("hello");
})

imageSeven.addEventListener("mousedown", function () {
    imageSeven.style.visibility = "hidden";
    imageEight.style.visibility = "visible";
    document.getElementById("fart").play();
    animalTitle.textContent = `Skunk`
    animalDetail.textContent = `A skunk is a mammal, usually black with a white stripe on its back and a fluffy tail. Its most special part is that it can shoot out a bad-smelling spray from under its tail; it does this to scare away things that could hurt it.`

    // alert ("bark!");
    console.log("hello");
})

bg.addEventListener("mouseup", function () {
    imageOne.style.visibility = "visible";
    imageTwo.style.visibility = "hidden";
    imageThree.style.visibility = "visible";
    imageFour.style.visibility = "hidden";
    imageFive.style.visibility = "visible";
    imageSix.style.visibility = "hidden";
    imageSeven.style.visibility = "visible";
    imageEight.style.visibility = "hidden";
})




