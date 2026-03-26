let btn = document.getElementById("theme-btn");

btn.onclick = function () {
    document.body.classList.toggle("dark-theme");
    document.body.classList.toggle("light-theme");
};

