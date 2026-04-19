//Scripts for different parts of the application!

//Script function for rolling a die when a "ROLL" button is clicked anywhere.
//Prompts the user to enter a total number for dice sides. Generates a random number inclusively.
document.addEventListener("DOMContentLoaded", () => {
    const rollBtn = document.querySelector(".rollBtn")

    // This will only run if there is a roll button. Reusable if more roll buttons are added.
    if (rollBtn) {
        rollBtn.addEventListener("click", () => {
            let userInput = prompt("Enter the total number of sides on the die you want to roll (e.g. 20 for a d20):")
            let sides = parseInt(userInput)

            if (!isNaN(sides) && sides > 0) {
                let roll = Math.floor(Math.random() * sides) + 1
                let rollResult = `You rolled a ${roll}!`
                alert(rollResult)
            } else {
                alert("Please enter a valid positive integer for the number of sides.")
            }

        })
    }

    // --- Script function for adding and subtracting health points in the LifeTracker feature --- //
    const mathButtons = document.querySelectorAll(".btnMath")

    // This will only run if there are plus and minus buttons. Reuasable if player count can be increased.
    if (mathButtons.length > 0) {
        mathButtons.forEach(button => {
            button.addEventListener("click", () => {
                const btn = event.currentTarget
                const playerId = btn.getAttribute("data-player")
                const changeValue = parseInt(btn.getAttribute("data-change"))
            
                const healthPoints = document.getElementById(playerId)
                
                let currentHP = parseInt(healthPoints.value)

                if (currentHP > 0) {
                    healthPoints.value = currentHP + changeValue
                } else if (currentHP < 0) {
                    alert("Health points cannot be negative. Please adjust the value to 0 or above.")
                    currentHP = 1
                    healthPoints.value = currentHP
                }else {
                    alert("GAME OVER! This player has been defeated.")
                }
            })
        })
    }
})