let toggleBtn = document.getElementById("toggleBtn");

let heading = document.getElementById("heading");


toggleBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        heading.innerText = "Dark Mode";

        toggleBtn.innerText = "Light Mode";

    }

    else {

        heading.innerText = "Light Mode";

        toggleBtn.innerText = "Dark Mode";

    }

});