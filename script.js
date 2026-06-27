const btn = document.getElementById("btn");
const colorText = document.getElementById("color-text");

btn.addEventListener("click", () => {
    const randomColor = `#${Math.floor(Math.random() * 0xFFFFFF)
                        .toString(16)
                        .padStart(6, "0")}`;
    document.body.style.backgroundColor = randomColor;
    colorText.innerText = randomColor;
});