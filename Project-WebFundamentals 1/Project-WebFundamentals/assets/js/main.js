

window.addEventListener("scroll", () => {
  const header = document.querySelector(".Header");
  if (window.scrollY > 100) {
    header.classList.add("header-scrolled");
  } else {
    header.classList.remove("header-scrolled");
  }
  
});
 
let slideIndex = 1;
 
function plusSlides(n) {
  showSlides((slideIndex += n));
}
 
function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("slide");
  if (slides.length === 0) return;
  if (n > slides.length) {
    slideIndex = 1;
  }
  if (n < 1) {
    slideIndex = slides.length;
  }
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slides[slideIndex - 1].style.display = "block";
}
 
document.addEventListener("DOMContentLoaded", function () {
  const themeToggle = document.getElementById('theme-toggle');
  const body = document.body;

  // Check for saved theme in local storage
  if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      body.classList.toggle('dark-mode');

      // Save theme to local storage
      if (body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
      } else {
        localStorage.removeItem('theme');
      }
    });
  }
  const slides = document.getElementsByClassName("slide");
  if (slides.length > 0) {
    showSlides(slideIndex);
  }
 
  const prevButton = document.querySelector(".prev");
  const nextButton = document.querySelector(".next");
 
  if (prevButton && nextButton) {
    prevButton.addEventListener("click", () => {
      plusSlides(-1);
    });
 
    nextButton.addEventListener("click", () => {
      plusSlides(1);
    });
  }
 
  const accordionBtns = document.querySelectorAll(".accordion-button");
 
  accordionBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const isActive = this.classList.contains("active");
 
      accordionBtns.forEach((otherBtn) => {
        otherBtn.classList.remove("active");
        const otherContent = otherBtn.nextElementSibling;
        if (otherContent) {
          otherContent.style.maxHeight = null;
        }
      });
 
      if (!isActive) {
        this.classList.add("active");
        const content = this.nextElementSibling;
        if (content) {
          content.style.maxHeight = content.scrollHeight + "px";
        }
      }
    });
  });
 
  const myButtons = document.querySelectorAll(".myButton");
  const midSecshin5 = document.querySelector(".mid-secshin5");
 
  const contentData = {
    Appartment: `
      <div class="left-mid-secshin5">
        <ul>
          <li>Total Flat Space <span>250 m2</span></li>
          <li>Floor number<span>26th</span></li>
          <li>Number of rooms<span>5</span></li>
          <li>Parking Available <span>Yes</span></li>
          <li>Payment Process <span>Bank</span></li>
        </ul>
      </div>
      <div class="mid-mid-secshin5">
        <img src="assets/images/deal-03.jpg" alt="deal-03" />
      </div>
      <div class="right-mid-secshin5">
        <h4>Detail Info About Appartment</h4>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, do eiusmod
          tempor pack incididunt ut labore et dolore magna aliqua quised ipsum
          suspendisse.
        </p>
        <a id="Schedule1" class="text-decoration" href="#">
          Schedule a visit</a
        >
      </div>
    `,
    "Villa House": `
      <div class="left-mid-secshin5">
        <ul>
          <li>Total Flat Space <span>350 m2</span></li>
          <li>Floor number<span>16th</span></li>
          <li>Number of rooms<span>6</span></li>
          <li>Parking Available <span>Yes</span></li>
          <li>Payment Process <span>Bank</span></li>
        </ul>
      </div>
      <div class="mid-mid-secshin5">
        <img src="assets/images/deal-01.jpg" alt="deal-01" />
      </div>
      <div class="right-mid-secshin5">
        <h4>Detail Info About Villa House</h4>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, do eiusmod
          tempor pack incididunt ut labore et dolore magna aliqua quised ipsum
          suspendisse.
        </p>
        <a id="Schedule1" class="text-decoration" href="#">
          Schedule a visit</a
        >
      </div>
    `,
    Penthouse: `
      <div class="left-mid-secshin5">
        <ul>
          <li>Total Flat Space <span>450 m2</span></li>
          <li>Floor number<span>36th</span></li>
          <li>Number of rooms<span>8</span></li>
          <li>Parking Available <span>Yes</span></li>
          <li>Payment Process <span>Bank</span></li>
        </ul>
      </div>
      <div class="mid-mid-secshin5">
        <img src="assets/images/deal-02.jpg" alt="deal-02" />
      </div>
      <div class="right-mid-secshin5">
        <h4>Detail Info About Penthouse</h4>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, do eiusmod
          tempor pack incididunt ut labore et dolore magna aliqua quised ipsum
          suspendisse.
        </p>
        <a id="Schedule1" class="text-decoration" href="#">
          Schedule a visit</a
        >
      </div>
    `,
  };
 
  myButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const contentType = button.textContent.trim();
      if (contentData[contentType]) {
        midSecshin5.innerHTML = contentData[contentType];
      }
    });
  });
});



// الزر الاسود مع البرتقالي
let ICON = document.querySelector(".icon-scheduale img");
let TEXT = document.querySelector(".text-scheduale");
let scheduale = document.querySelector("#schedule");

scheduale.addEventListener("mouseover", function () {
    ICON.style.filter = "brightness(0) saturate(100%) invert(36%) sepia(85%) saturate(1900%) hue-rotate(350deg)";
    TEXT.style.color = "#f35525";
});

scheduale.addEventListener("mouseout", function () {
    ICON.style.filter = "";
    TEXT.style.color = "";
}); 
// الزر الاسود مع البرتقالي



const myApp = document.getElementById("myApp");
const myApp1 = document.getElementById("myApp1");
const myApp2 = document.getElementById("myApp2");

myApp.addEventListener("click",() =>{
  myApp.style.backgroundColor = "#f35525"
})

myApp1.addEventListener("click",() =>{
  myApp1.style.backgroundColor = "#f35525"
})

myApp2.addEventListener("click",() =>{
  myApp2.style.backgroundColor = "#f35525"
})



  