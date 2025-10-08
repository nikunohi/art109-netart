let imageOne = document.querySelector("#image-1");
let imageTwo = document.querySelector("#image-2");
let imageThree = document.querySelector("#image-3")
let imageFour = document.querySelector("#image-4")
let bg= document.querySelector("#bg");




imageOne.addEventListener("mousedown", function () {
    imageOne.style.visibility = "hidden";
    imageTwo.style.visibility = "visible";
    document.getElementById("bark").play();

    // alert ("bark!");
    console.log("hello");
})

imageThree.addEventListener("mousedown", function () {
    imageThree.style.visibility = "hidden";
    imageFour.style.visibility = "visible";
    document.getElementById("meow").play();

    // alert ("bark!");
    console.log("hello");
})

bg.addEventListener("mouseup", function(){
    imageOne.style.visibility = "visible";
    imageTwo.style.visibility = "hidden";
    imageThree.style.visibility = "visible";
    imageFour.style.visibility = "hidden";
})