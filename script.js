function iniciar() {
    var elementoCentro = document.querySelector(".contenedor .centro");
    elementoCentro.addEventListener("mousemove", girarGirasol);
}

const elementoPetalos = document.querySelector(".contenedor .petalosGrupo");
let girando = false;
let rotacionActual = 0; // acumula el ángulo total

function girarGirasol() {
    if (girando) return;
    girando = true;

    const rotacionAnterior = rotacionActual;
    rotacionActual += 45; // avanza un "puesto" (360 / 8 pétalos)

    const animacion = elementoPetalos.animate(
        [
            { transform: `rotate(${rotacionAnterior}deg)` },
            { transform: `rotate(${rotacionActual}deg)` }
        ],
        {
            duration: 400,
            iterations: 1,
            easing: "ease-in-out",
            fill: "forwards"
        }
    );

    animacion.onfinish = () => {
        elementoPetalos.style.transform = `rotate(${rotacionActual}deg)`;
        girando = false;
    };
}

window.addEventListener("load", iniciar);