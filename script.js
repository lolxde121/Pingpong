const canvas = document.getElementById("pongCanvas");
const ctx = canvas.getContext('2d');
let circulo = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    radio: 10,
    dx: ((Math.random() - 0.5) * 10), // cambia la valocidad aleatroiamente entre el -5 y 5
    dy: ((Math.random() - 0.5) * 10) // cambia la valocidad aleatroiamente entre el -5 y 5
}

function dibujar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    ctx.fillStyle = "black";
    ctx.arc(circulo.x, circulo.y, circulo.radio, 0, Math.PI * 2);
    ctx.fill();
    requestAnimationFrame(dibujar);
}

function movimientoBall() {
    circulo.x += circulo.dx;
    circulo.y += circulo.dy;
    if(circulo.x + circulo.radio > canvas.width || circulo.x + radio < canvas.width ){
        circulo.dx *= -1;
    }
    requestAnimationFrame(movimientoBall);
}

movimientoBall();
dibujar();


