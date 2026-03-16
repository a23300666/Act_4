let focoEncendido = false;

function prende() {

    const foco = document.getElementById("img");
    const boton = document.getElementById("b");
    if (focoEncendido) {
        foco.src = "Fa.png";
        foco.style.background = "radial-gradient(circle, transparent,transparent)";
        boton.innerHTML = "¡Prendelo! <br>😁";
        focoEncendido = false;
    } else {
        foco.src = "Fp.png";
        foco.style.borderRadius = "50%";
        foco.style.background = "radial-gradient(circle, yellow,yellow, transparent,transparent)";
        boton.innerHTML = "¡Apagalo! <br>😢";
        focoEncendido = true;
    }

}