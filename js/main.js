let gifOne = document.querySelector("#gif-1");
let gifTwo = document.querySelector("#gif-2");
let hpWarning = document.querySelector("#hp-warning");

hpWarning.addEventListener("click", function () {
    alert("Loud sounds may play! Make sure to keep your volume down!")
})

gifOne.addEventListener("click", function () {
    gifOne.style.visibility = "hidden";
    gifTwo.style.visibility = "visible";
   

   setTimeout(function () {
    window.location.href = "/map/index.html";
   }, 3500);
});



