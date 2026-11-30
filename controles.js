function moverPersonaje() {
    if (keyIsDown(LEFT_ARROW)) {
        personaje.x -= personaje.rapidez;
    }
    if (keyIsDown(RIGHT_ARROW)) {
        personaje.x += personaje.rapidez;
    }
    if (keyIsDown(UP_ARROW)) {
        personaje.y -= personaje.rapidez;
    }
    if (keyIsDown(DOWN_ARROW)) {
        personaje.y += personaje.rapidez;
    }

    personaje.x = constrain(personaje.x, personaje.margenX, width - personaje.margenX);
    personaje.y = constrain(personaje.y, personaje.margenYArriba, height - personaje.margenYAbajo);
}

function recogerObjetos() {
    const MAX_MOCHILA = 5;
    let radioAgarre = 55;

    if (mochila.length >= MAX_MOCHILA) {
        return;
    }

    for (let o of objetos) {
        if (o.activa) {
            let distancia = dist(personaje.x, personaje.y, o.x, o.y);
            if (distancia < radioAgarre) {
                o.activa = false;
                mochila.push(o);
            }
        }
    }
}