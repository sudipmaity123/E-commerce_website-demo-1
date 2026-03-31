
// Select the element that contains all the slides (the container that moves left/right)
const track = document.querySelector(".slider-track")

// Select ALL images inside the slider track
// querySelectorAll returns a NodeList (similar to an array)
const slides = document.querySelectorAll(".slider-track img")

// Current slide index (which slide is visible)
let index = 0

// Get the width of the first slide image
// clientWidth gives the width of the element including padding but NOT border or margin
let width = slides[0].clientWidth


// Function that moves the slider
function moveSlide() {

    track.style.transform =
        "translateX(-" + (width * index) + "px)"

}



// Function to move to the next slide
function nextSlide() {

    // Increase slide index (go to next image)
    index++

    // Move the slider according to the new index
    moveSlide()


    // If we reach the last duplicated slide
    // (usually sliders duplicate first slide at the end for smooth looping)
    if (index === slides.length - 1) {

        // After 600 milliseconds
        setTimeout(() => {

            // Remove transition temporarily
            // This prevents animation when resetting to first slide
            track.style.transition = "none"

            // Reset index to first slide
            index = 0

            // Move instantly to first slide
            moveSlide()

        }, 600)


        // Small delay before restoring animation
        setTimeout(() => {

            // Re-enable transition animation
            track.style.transition = "transform 0.6s ease"

        }, 650)

    }

}



// Automatically run nextSlide every 5 seconds
// setInterval repeatedly executes a function
setInterval(nextSlide, 5000)



// Select the NEXT button element
const nextBtn = document.querySelector(".next")

// Select the PREVIOUS button element
const prevBtn = document.querySelector(".prev")


// Add click event listener to NEXT button
// When user clicks it, run nextSlide()
nextBtn.addEventListener("click", nextSlide)


// Add click event to PREVIOUS button
prevBtn.addEventListener("click", () => {

    if (index > 0) {

        index--

    } else {

        index = slides.length - 2
    }

    moveSlide()

})