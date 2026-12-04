let fondoNoche1,fondoNoche2,fondoDia1,fondoDia2;

let esNoche=true;
let inicioCiclo=0;
const DURACION=5000;
let entregaCorrecta = false
let mochila = [];
let pedidasAnteriormente = [];
let reliquiaPedida = null;
let reliquiasNoche = [];
let juegoTerminado = false;
let tiempoEntrega = 0
let botonNoTengo = { x: 40, y: 510, w: 230, h: 45 };
let botonReiniciar = { x: 290, y: 510, w: 180, h: 45 };

async function setup() {
  createCanvas(800,600);

  iniciarPersonaje();

  fondoDia1 = await loadImage ('fondos/leyendo.jpeg')
  fondoDia2 = await loadImage ('fondos/apreton.jpeg')
  fondoNoche1 = await loadImage ('fondos/abiertos.png')
 fondoNoche2 = await loadImage ('fondos/cerrados.jpeg')

await cargarReliquias();

crearReliquias("aluxe",10);
crearReliquias("anillo",10);
crearReliquias("copa",10);
crearReliquias("corona",10);
crearReliquias("espejo",10);

inicioCiclo=millis();
nuevaNoche(8)

}


function draw() {
  if (!juegoTerminado) {
    if (esNoche && millis() - inicioCiclo > DURACION) {
      esNoche = false;
      inicioCiclo = millis();
      reliquiaPedida = elegirReliquiaGuardia(reliquiasNoche);
    }
  }

  if (juegoTerminado) {
    background(20);
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(36);
    text("GAME OVER", width / 2, height / 2 - 40);
    textSize(20);
    text("No tenías la reliquia que pidió el guardia.", width / 2, height / 2 + 10);

    fill(180, 50, 60);
    rect(width / 2 - 90, height / 2 + 60, 180, 45, 8);
    fill(255);
    textSize(18);
    text("Reiniciar", width / 2, height / 2 + 82);
  } else if (esNoche) {
    if (frameCount % 120 < 60) {
      image(fondoNoche1, 0, 0, width, height);
    } else {
      image(fondoNoche2, 0, 0, width, height);
    }

    dibujarObjetos();
    moverPersonaje();
    recogerObjetos();
    dibujarPersonaje(0, 0);
  } else {
    if (entregaCorrecta) {
      image(fondoDia2, 0, 0, width, height);
      if (millis() - tiempoEntrega > 2000) {
        mochila = [];
        reliquiaPedida = null;
        entregaCorrecta = false;
        esNoche = true;
        inicioCiclo = millis();
        nuevaNoche(8);
      }
    } else {
      image(fondoDia1, 0, 0, width, height);
      dibujarReliquiaPedida();
      dibujarMochilaDia();

      fill(140, 35, 45);
      rect(botonNoTengo.x, botonNoTengo.y, botonNoTengo.w, botonNoTengo.h, 8);
      fill(255);
      textAlign(CENTER, CENTER);
      textSize(16);
      text("No tengo la reliquia", botonNoTengo.x + botonNoTengo.w / 2, botonNoTengo.y + botonNoTengo.h / 2);
    }
  }
}
function mousePressed() {
  if (juegoTerminado) {
    let rx = width / 2 - 90;
    let ry = height / 2 + 60;
    if (mouseX >= rx && mouseX <= rx + 180 && mouseY >= ry && mouseY <= ry + 45) {
      mochila = [];
      pedidosAnteriormente = [];
      reliquiaPedida = null;
      entregaCorrecta = false;
      juegoTerminado = false;
      esNoche = true;
      inicioCiclo = millis();
      nuevaNoche(8);
    }
    return;
  }

  if (!esNoche && !entregaCorrecta) {
    if (
      mouseX >= botonNoTengo.x &&
      mouseX <= botonNoTengo.x + botonNoTengo.w &&
      mouseY >= botonNoTengo.y &&
      mouseY <= botonNoTengo.y + botonNoTengo.h
    ) {
      juegoTerminado = true;
      return;
    }

    intentarEntregarReliquia(mouseX, mouseY);
  }
}