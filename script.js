class Nodo {
  constructor(dato) {
    this.dato = dato;
    this.ant = null;
    this.sig = null;
  }
}

class ListaDoblementeEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.cantidad = 0;
  }

  insertarInicio(dato) {
    const nuevo = new Nodo(dato);
    if (!this.cabeza) {
      this.cabeza = this.cola = nuevo;
    } else {
      nuevo.sig = this.cabeza;
      this.cabeza.ant = nuevo;
      this.cabeza = nuevo;
    }
    this.cantidad++;
  }

  insertarFinal(dato) {
    const nuevo = new Nodo(dato);
    if (!this.cola) {
      this.cabeza = this.cola = nuevo;
    } else {
      nuevo.ant = this.cola;
      this.cola.sig = nuevo;
      this.cola = nuevo;
    }
    this.cantidad++;
  }

  insertarPosicion(dato, pos) {
    if (pos < 0 || pos > this.cantidad) return false;
    if (pos === 0) { this.insertarInicio(dato); return true; }
    if (pos === this.cantidad) { this.insertarFinal(dato); return true; }

    let actual = this.cabeza;
    for (let i = 0; i < pos; i++) actual = actual.sig;

    const nuevo = new Nodo(dato);
    nuevo.ant = actual.ant;
    nuevo.sig = actual;
    actual.ant.sig = nuevo;
    actual.ant = nuevo;
    this.cantidad++;
    return true;
  }

  eliminarPrimero() {
    if (!this.cabeza) return false;
    if (this.cabeza === this.cola) this.cabeza = this.cola = null;
    else {
      this.cabeza = this.cabeza.sig;
      this.cabeza.ant = null;
    }
    this.cantidad--;
    return true;
  }

  eliminarUltimo() {
    if (!this.cola) return false;
    if (this.cabeza === this.cola) this.cabeza = this.cola = null;
    else {
      this.cola = this.cola.ant;
      this.cola.sig = null;
    }
    this.cantidad--;
    return true;
  }

  eliminarDato(dato) {
    let actual = this.cabeza;
    while (actual && actual.dato !== dato) actual = actual.sig;
    if (!actual) return false;

    if (actual === this.cabeza) return this.eliminarPrimero();
    if (actual === this.cola) return this.eliminarUltimo();

    actual.ant.sig = actual.sig;
    actual.sig.ant = actual.ant;
    this.cantidad--;
    return true;
  }

  buscar(dato) {
    let actual = this.cabeza, pos = 0;
    while (actual) {
      if (actual.dato === dato) return { dato: actual.dato, posicion: pos };
      actual = actual.sig;
      pos++;
    }
    return null;
  }

  actualizar(viejo, nuevo) {
    const encontrado = this.buscar(viejo);
    if (!encontrado) return false;
    let actual = this.cabeza;
    for (let i = 0; i < encontrado.posicion; i++) actual = actual.sig;
    actual.dato = nuevo;
    return true;
  }

  adelante() {
    const r = [];
    let actual = this.cabeza;
    while (actual) { r.push(actual.dato); actual = actual.sig; }
    return r;
  }

  atras() {
    const r = [];
    let actual = this.cola;
    while (actual) { r.push(actual.dato); actual = actual.ant; }
    return r;
  }
}

const lista = new ListaDoblementeEnlazada();
const $ = id => document.getElementById(id);

function dato() { return $("dato").value.trim(); }
function mensaje(texto) { $("mensaje").textContent = texto; }

function render() {
  $("cantidad").textContent = lista.cantidad;
  $("cabeza").textContent = lista.cabeza ? lista.cabeza.dato : "NULL";
  $("cola").textContent = lista.cola ? lista.cola.dato : "NULL";
  $("estado").textContent = lista.cantidad ? "Activa" : "Vacía";

  const area = $("lista");
  area.innerHTML = "";
  const inicio = document.createElement("span");
  inicio.className = "null";
  inicio.textContent = "NULL ← ";
  area.appendChild(inicio);

  let actual = lista.cabeza;
  while (actual) {
    const node = document.createElement("div");
    node.className = "node";
    const box = document.createElement("div");
    box.className = "node-box";
    box.textContent = actual.dato;
    node.appendChild(box);
    if (actual.sig) {
      const arrows = document.createElement("span");
      arrows.className = "arrows";
      arrows.textContent = " ⇄ ";
      node.appendChild(arrows);
    }
    area.appendChild(node);
    actual = actual.sig;
  }

  const fin = document.createElement("span");
  fin.className = "null";
  fin.textContent = " → NULL";
  area.appendChild(fin);
}

function insertarInicio() {
  const v = dato();
  if (!v) return mensaje("Ingresa un dato.");
  lista.insertarInicio(v); render(); mensaje(`Dato ${v} insertado al inicio.`);
  $("dato").value = "";
}
function insertarFinal() {
  const v = dato();
  if (!v) return mensaje("Ingresa un dato.");
  lista.insertarFinal(v); render(); mensaje(`Dato ${v} insertado al final.`);
  $("dato").value = "";
}
function insertarPosicion() {
  const v = dato(), p = Number($("posicion").value);
  if (!v || !Number.isInteger(p)) return mensaje("Ingresa dato y una posición válida.");
  if (!lista.insertarPosicion(v, p)) return mensaje("Posición fuera de rango.");
  render(); mensaje(`Dato ${v} insertado en la posición ${p}.`);
}
function eliminarPrimero() {
  if (!lista.eliminarPrimero()) return mensaje("La lista está vacía.");
  render(); mensaje("Primer elemento eliminado.");
}
function eliminarUltimo() {
  if (!lista.eliminarUltimo()) return mensaje("La lista está vacía.");
  render(); mensaje("Último elemento eliminado.");
}
function eliminarDato() {
  const v = dato();
  if (!v) return mensaje("Ingresa el dato que deseas eliminar.");
  if (!lista.eliminarDato(v)) return mensaje("Elemento no encontrado.");
  render(); mensaje(`Elemento ${v} eliminado correctamente.`);
}
function buscar() {
  const v = dato();
  if (!v) return mensaje("Ingresa un dato para buscar.");
  const r = lista.buscar(v);
  if (!r) return mensaje("Elemento no encontrado.");
  mensaje(`Elemento encontrado: ${r.dato}. Posición: ${r.posicion}.`);
}
function actualizar() {
  const viejo = dato(), nuevo = $("nuevoDato").value.trim();
  if (!viejo || !nuevo) return mensaje("Ingresa el dato actual y el nuevo dato.");
  if (!lista.actualizar(viejo, nuevo)) return mensaje("Elemento no encontrado.");
  render(); mensaje(`Elemento ${viejo} actualizado a ${nuevo}.`);
}
function recorrerAdelante() {
  const r = lista.adelante();
  $("resultado").textContent = r.length ? r.join(" → ") : "Lista vacía.";
  mensaje("Recorrido hacia adelante realizado.");
}
function recorrerAtras() {
  const r = lista.atras();
  $("resultado").textContent = r.length ? r.join(" → ") : "Lista vacía.";
  mensaje("Recorrido hacia atrás realizado.");
}
function limpiar() {
  while (lista.cantidad) lista.eliminarPrimero();
  $("resultado").textContent = "—";
  render(); mensaje("Lista limpiada.");
}
render();
