document.addEventListener("click", function () {

    const container = document.querySelector(".image-container");

    // Hide fires
    container.classList.add("hide-fires");

    // Bring them back after 2 seconds
    setTimeout(() => {
        container.classList.remove("hide-fires");
    }, 2000);

});
