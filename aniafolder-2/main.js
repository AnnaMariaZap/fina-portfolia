// 1. MENU ON PHONES
const menuButton = document.querySelector("#menu-button");
const menu = document.querySelector("nav");

menuButton.addEventListener("click", function () {
  menu.classList.toggle("open");
});

// 2. CLOSE THE MOBILE MENU AFTER CHOOSING A PAGE
menu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    menu.classList.remove("open");
  });
});

// 3. DARK AND LIGHT VERSION
const themeButton = document.querySelector("#theme-button");

// check what the visitor chose last time
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light");
  themeButton.textContent = "Dark";
}

themeButton.addEventListener("click", function () {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    themeButton.textContent = "Dark";
    localStorage.setItem("theme", "light");
  } else {
    themeButton.textContent = "Light";
    localStorage.setItem("theme", "dark");
  }
});

// 4. OPEN AND CLOSE A BIG PHOTO (only on project pages)
const bigPhoto = document.querySelector("#big-photo");

if (bigPhoto) {
  const bigImage = bigPhoto.querySelector("img");
  const closeButton = bigPhoto.querySelector("button");
  const links = Array.from(document.querySelectorAll(".photos a"));
  let currentPhotoIndex = 0;

  function showPhoto(index) {
    const image = links[index].querySelector("img");
    bigImage.src = links[index].href;
    bigImage.alt = image.alt;
  }

  links.forEach(function (link, index) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      currentPhotoIndex = index;
      showPhoto(currentPhotoIndex);
      bigPhoto.showModal();
    });
  });

  closeButton.addEventListener("click", function () {
    bigPhoto.close();
  });

  bigPhoto.addEventListener("click", function (event) {
    if (event.target === bigPhoto) {
      bigPhoto.close();
    }
  });

  // 5. MOVE BETWEEN PHOTOS WITH THE ARROW KEYS
  document.addEventListener("keydown", function (event) {
    if (!bigPhoto.open || links.length < 2) {
      return;
    }

    if (event.key === "ArrowRight") {
      currentPhotoIndex = (currentPhotoIndex + 1) % links.length;
      showPhoto(currentPhotoIndex);
    } else if (event.key === "ArrowLeft") {
      currentPhotoIndex = (currentPhotoIndex - 1 + links.length) % links.length;
      showPhoto(currentPhotoIndex);
    }
  });
}
