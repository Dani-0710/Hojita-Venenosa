let imgReliquias = {}
let objetos = [];
if (typeof pedidosAnteriormente === "undefined") {
  var pedidosAnteriormente = [];
}
let siguienteUid = 1;
let imgs = imgReliquias;

async function cargarReliquias() {

    imgReliquias= {

        aluxe: await Promise.all([
          loadImage ('assets/Aluxe1.png'),
          loadImage ('assets/Aluxe2.png'),
          loadImage ('assets/Aluxe3.png'),
          loadImage ('assets/Aluxe4.png'),
         loadImage ('assets/Aluxe5.png'),
         loadImage ('assets/Aluxe6.png'),
         loadImage ('assets/Aluxe7.png'),
         loadImage ('assets/Aluxe8.png'),
         loadImage ('assets/Aluxe9.png'),
         loadImage ('assets/Aluxe10.png'),
        ]),

         anillo: await Promise.all([
         loadImage ('assets/Anillo1.png'),
        loadImage ('assets/Anillo2.png'),
        loadImage ('assets/Anillo3.png'),
        loadImage ('assets/Anillo4.png'),
        loadImage ('assets/Anillo5.png'),
        loadImage ('assets/Anillo6.png'),
        loadImage ('assets/Anillo7.png'),
        loadImage ('assets/Anillo8.png'),
        loadImage ('assets/Anillo9.png'),
        loadImage ('assets/Anillo10.png'),

         ]),

         copa: await Promise.all([
            loadImage ('assets/Copa1.png'),
            loadImage ('assets/Copa2.png'),
            loadImage ('assets/Copa3.png'),
            loadImage ('assets/Copa4.png'),
            loadImage ('assets/Copa5.png'),
            loadImage ('assets/Copa6.png'),
            loadImage ('assets/Copa7.png'),
            loadImage ('assets/Copa8.png'),
            loadImage ('assets/Copa9.png'),
            loadImage ('assets/Copa10.png'),

         ]),
         
         corona: await Promise.all([
            loadImage ('assets/Corona1.png'),
            loadImage ('assets/Corona2.png'),
            loadImage ('assets/Corona3.png'),
            loadImage ('assets/Corona4.png'),
            loadImage ('assets/Corona5.png'),
            loadImage ('assets/Corona6.png'),
            loadImage ('assets/Corona7.png'),
            loadImage ('assets/Corona8.png'),
            loadImage ('assets/Corona9.png'),
            loadImage ('assets/Corona10.png'),

         ]),

         espejo: await Promise. all([
            loadImage ('assets/Espejo1.png'),
            loadImage ('assets/Espejo2.png'),
            loadImage ('assets/Espejo3.png'),
            loadImage ('assets/Espejo4.png'),
            loadImage ('assets/Espejo5.png'),
            loadImage ('assets/Espejo6.png'),
            loadImage ('assets/Espejo7.png'),
            loadImage ('assets/Espejo8.png'),
            loadImage ('assets/Espejo9.png'),
            loadImage ('assets/Espejo10.png'),

         ])

    }
    imgs = imgReliquias;
}

function crearReliquias(tipo, cantidad) {
  for (let i = 0; i < cantidad; i++) {
    objetos.push({
      uid: siguienteUid++,
      tipo: tipo,
      num: i + 1,
      x: random(width - 40),
      y: random(height / 2, height - 40),
      img: random(imgs[tipo]),
      activa: true
    });
  }
}

function nuevaNoche(cantidad) {
  reliquiasNoche = [];
  for (let o of objetos) {
    o.activa = false;
  }

  let disponibles = [...objetos];
  shuffle(disponibles, true);

  let total = Math.min(cantidad, disponibles.length);
  for (let i = 0; i < total; i++) {
    disponibles[i].activa = true;
    disponibles[i].x = random(width - 40);
    disponibles[i].y = random(height / 2, height - 40);
    reliquiasNoche.push(disponibles[i]);
  }
}

        // Solo dibuja las que están activas 
        function dibujarObjetos() { 
            for (let o of objetos) { 
                if (o.activa) { 
                    image(o.img, o.x, o.y, 40, 40); 
                } 
            } 
        }
        function idReliquia(obj) {
  if (!obj) return "";
  if (obj.uid !== undefined && obj.uid !== null) return String(obj.uid);
  let tipo = obj.tipo || obj.nombre || "";
  let num = obj.num ?? obj.numero ?? obj.indice ?? obj.index ?? "";
  return `${tipo}-${num}`;
}
function elegirReliquiaGuardia(candidatos) {
  if (!Array.isArray(candidatos) || candidatos.length === 0) return null;

  let disponibles = candidatos.filter(o => {
    let id = idReliquia(o);
    return id !== "" && !pedidosAnteriormente.includes(id);
  });

  // Si las 8 de esta noche ya habían sido pedidas en noches anteriores,
  // toma una de las 8 de esta noche para cumplir sí o sí con "una de las 8 de la noche"
  if (disponibles.length === 0) {
    disponibles = [...candidatos];
  }

  let elegida = random(disponibles);
  let idElegida = idReliquia(elegida);
  if (!pedidosAnteriormente.includes(idElegida)) {
    pedidosAnteriormente.push(idElegida);
  }
  return elegida;
}
    function dibujarReliquiaPedida() {
        if (!reliquiaPedida) return;

        let imgReliquia =
         reliquiaPedida.img || 
         reliquiaPedida.imagen || 
         reliquiaPedida.sprite;
        
         if(!imgReliquia) return;

        push();
        imageMode(CENTER);
        let x = width * 0.50;
        let y = height * 0.50;
        image(imgReliquia, x, y, 80, 100);
        pop();
    }
   function dibujarMochilaDia() {
  if (!Array.isArray(mochila) || mochila.length === 0) return;

  push();
  imageMode(CENTER);

  let tam = 65;
  let x = width - 90; 
  let inicioY = 120;
  let separacionY = 85;

  for (let i = 0; i < mochila.length; i++) {
    let item = mochila[i];
    let imgItem = item.img || item.imagen || item.sprite;
    let y = inicioY + i * separacionY;

    // Guardamos las coordenadas donde se dibujó para detectar el clic después
    item.uiX = x;
    item.uiY = y;
    item.uiTam = tam;

    if (imgItem) {
      image(imgItem, x, y, tam, tam);
    }
  }

  pop();
}

function intentarEntregarReliquia(mx, my) {
  if (!Array.isArray(mochila) || mochila.length === 0) return;
  if (!reliquiaPedida) return;

  let radioClic = 40;

  for (let item of mochila) {
    if (typeof item.uiX === "number" && typeof item.uiY === "number") {
      let d = dist(mx, my, item.uiX, item.uiY);
      if (d <= radioClic) {
        if (idReliquia(item) === idReliquia(reliquiaPedida)) {
          entregaCorrecta = true;
          tiempoEntrega = millis();
        } else {
          // Si le dio clic a otra reliquia que no pidió el guardia, pasa a GAME OVER
          juegoTerminado = true;
        }
        break;
      }
    }
  }
}