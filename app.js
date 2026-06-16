const text = document.getElementById("text");
const totalCount = document.getElementById("totalCount");
const remainingCount = document.getElementById("remainingCount");
const max = 20;

remainingCount.textContent = max;
text.addEventListener("input", () => {
    if (text.value.length > max) {
        text.value = text.value.substring(0, max);
    }
    const currentLength = text.value.length;
    totalCount.textContent = currentLength;
    remainingCount.textContent = max - currentLength;
});