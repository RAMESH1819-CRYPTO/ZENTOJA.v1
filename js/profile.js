const switches = document.querySelectorAll("input[type='checkbox']");

switches.forEach(item => {

    item.addEventListener("change", () => {

        console.log(item.parentElement.firstElementChild.textContent + " changed");

    });

});