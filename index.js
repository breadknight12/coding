const canvas = document.getElementById("theCanvas");
const ctx = canvas.getContext("2d");
const width = canvas.width;
const height = canvas.height;

ctx.beginPath();
ctx.arc(width / 2, height / 2, 50, 0, 2 * Math.PI);
ctx.fillStyle = "red";
ctx.fill();
ctx.stroke();