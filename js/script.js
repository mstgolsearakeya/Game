let playerOneNameInput = document.getElementById("playerOneNameInput")
let playerOneNameBtn = document.getElementById("playerOneNameBtn");
let playerOneNameError = document.getElementById("playerOneNameError")
let playerOneNumInput = document.getElementById("playerOneNumInput")
let playerOneNumBtn = document.getElementById("playerOneNumBtn");
let playerOneNumError = document.getElementById("playerOneNumError")
let playerTwoNameInput = document.getElementById("playerTwoNameInput")
let playerOTwoNameBtn = document.getElementById("playerOTwoNameBtn");
let playerTWoNameError = document.getElementById("playerTWoNameError")
let playerTwoNumInput = document.getElementById("playerTwoNumInput")
let playerTwoNumBtn = document.getElementById("playerTwoNumBtn");
let playerTwoNumError = document.getElementById("playerTwoNumError")

playerOneNameBtn.addEventListener("click", () => {
    let inputValue = playerOneNameInput.value;

    if (inputValue === "") {
        playerOneNameError.removeAttribute("hidden");
    } else {
        playerOneNameError.setAttribute("hidden", true);
        playerOneName.setAttribute("hidden", true)
        playerOneNumber.removeAttribute("hidden")
        playerOneNumHeading.innerText = playerOneNameInput.value;

    }

});

playerOneNumBtn.addEventListener("click", () => {
    let inputvalue = playerOneNumInput.value

    if (inputvalue === "") {
        playerOneNumError.removeAttribute("hidden")
    }
    else {
        playerOneNumError.setAttribute("hidden", true)
        playerOneNumber.setAttribute("hidden", true)
        playerTwoName.removeAttribute("hidden")
    }

})


playerTwoNameBtn.addEventListener("click", () => {
    let inputValue = playerTwoNameInput.value

    if (inputValue === "") {
        playerTwoNameError.removeAttribute("hidden")
    }
    else {
        playerTwoNameError.setAttribute("hidden", true)
        playerTwoName.setAttribute("hidden", true)
        playerTwoNumber.removeAttribute("hidden")
        playerTwoNumHeading.innerText = playerTwoNameInput.value


    }

})


//player two num part

playerTwoNumBtn.addEventListener("click", () => {
    let inputValue = playerTwoNumInput.value

    if (inputValue === "") {
        playerTwoNumError.removeAttribute("hidden")
    }
    else {
        playerTwoNumError.setAttribute("hidden", true)
        playerTwoNumber.setAttribute("hidden", true)
            result.removeAttribute("hidden")
    }
})
    
    
