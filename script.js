const images = [
  "image/778985325_1053036100656921_7175325617065220346_n.jpg",
  "image/778985326_1053036093990255_597705755876018662_n.jpg",
  "image/778985342_1053036067323591_492768846551892279_n.jpg",
  "image/778985398_1053036057323592_7505181714202446776_n.jpg",
  "image/778985402_1053036220656909_6931432595657867376_n.jpg",
  "image/778985447_1053036160656915_7373450873673836922_n.jpg",
  "image/778985485_1053036177323580_8202649252821149802_n.jpg",
  "image/778985487_1053036023990262_4081024373243450836_n.jpg",
  "image/786320435_1053036207323577_354039803541433594_n.jpg",
  "image/786320450_1053036020656929_565417863740194040_n.jpg",
];

const captions = [
  "Mỗi khoảnh khắc đều đẹp khi có em ở đó",
  "Nụ cười em là điều làm mọi ngày trở nên tươi hơn",
  "Mong em luôn được yêu thương và tràn ngập hạnh phúc",
  "Giữ trọn niềm vui cùng những kỷ niệm đáng nhớ",
  "Từng ngày trôi qua đẹp hơn khi có em bên cạnh",
  "Chúc em luôn xinh đẹp, mạnh mẽ và bình an",
  "Mãi yêu thương em như có em ở trong tim",
  "Những khoảnh khắc đẹp nhất là khi ta cùng nhau",
  "Hạnh phúc nhỏ bé nhưng luôn làm ta thật bình yên",
  "Happy Birthday, em gái yêu thương!",
];

const slideImage = document.getElementById("slideImage");
const slideNumber = document.getElementById("slideNumber");
const slideCaption = document.getElementById("slideCaption");
const dotsContainer = document.getElementById("dots");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentIndex = 0;

function updateDots() {
  dotsContainer.innerHTML = "";

  images.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `dot${index === currentIndex ? " active" : ""}`;
    dot.setAttribute("aria-label", `Chuyển đến ảnh ${index + 1}`);
    dot.addEventListener("click", () => {
      currentIndex = index;
      renderSlide();
    });
    dotsContainer.appendChild(dot);
  });
}

function renderSlide() {
  slideImage.src = images[currentIndex];
  slideImage.alt = `Ảnh kỷ niệm ${currentIndex + 1}`;
  slideNumber.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;
  slideCaption.textContent = captions[currentIndex];
  updateDots();
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % images.length;
  renderSlide();
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  renderSlide();
}

prevBtn.addEventListener("click", prevSlide);
nextBtn.addEventListener("click", nextSlide);

renderSlide();
setInterval(nextSlide, 3500);
