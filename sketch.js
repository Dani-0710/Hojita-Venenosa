let fondoNoche1,fondoNoche2,fondoDia1,fondoDia2;

let esNoche=false;
let inicioCiclo=0;
const DURACION=5000;
let entregaCorrecta = false
let mochila = [];
let pedidasAnteriormente = [];
let reliquiaPedida = null;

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

}


function draw() {

if(millis()-inicioCiclo>DURACION){
  esNoche=!esNoche;
  inicioCiclo=millis();
  if(esNoche) {
    mochila = [];
    reliquiaPedida = null;
    entregaCorrecta = false;
   nuevaNoche(8);
  }
}

if(esNoche){

  if(frameCount % 120<60) {
    image(fondoNoche1,0,0,width,height) // Fondo

  } else {
   image(fondoNoche2,0,0,width,height); // Fondo

  }

  dibujarObjetos();
  moverPersonaje();
  recogerObjetos();
  dibujarPersonaje(0,0);
} else {
  if (!reliquiaPedida) {
    reliquiaPedida = elegirReliquiaGuardia(objetos);
  }
  if (entregaCorrecta) {
    image(fondoDia2, 0, 0, width, height);
  } else {
  image(fondoDia1,0,0,width,height);
  dibujarReliquiaPedida();
  dibujarMochilaDia();
  }
}
}
function mousePressed() {
  if (!esNoche && !entregaCorrecta) {
    intentarEntregarReliquia(mouseX, mouseY);
  }
}