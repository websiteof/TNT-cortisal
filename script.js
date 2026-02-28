const imageInput = document.getElementById("imageInput");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
let img = new Image();

imageInput.addEventListener("change", e => {
  const reader = new FileReader();
  reader.onload = () => img.src = reader.result;
  reader.readAsDataURL(e.target.files[0]);
});

img.onload = () => {
  canvas.width = img.width;
  canvas.height = img.height;
  ctx.drawImage(img, 0, 0);
};

function analyze() {
  if (!img.src) {
    alert("Please upload a test strip image first.");
    return;
  }

  const control = sampleLine(canvas.height * 0.45);
  const test = sampleLine(canvas.height * 0.55);
  const ratio = (test / control).toFixed(2);

  let level = "";
  if (ratio < 0.4) level = "Very Low";
  else if (ratio < 0.7) level = "Low";
  else if (ratio < 1.0) level = "Normal";
  else if (ratio < 1.3) level = "High";
  else level = "Very High";

  document.getElementById("result").innerHTML =
    `T/C Ratio: <b>${ratio}</b><br>Cortisol Level: <span style="color:#c62828">${level}</span>`;
}

function sampleLine(y) {
  let sum = 0;
  let count = 0;

  for (let x = canvas.width * 0.25; x < canvas.width * 0.75; x += 5) {
    const p = ctx.getImageData(x, y, 1, 1).data;
    sum += (p[0] + p[1] + p[2]) / 3;
    count++;
  }
  return sum / count;
}
