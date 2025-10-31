let datos = [];
let editando = -1;

function mostrarDatos() {
  const tabla = document.getElementById("listaNombres");
  tabla.innerHTML = "";
  datos.forEach((elemento, index) => {
    tabla.innerHTML += `
      <tr>
        <td>${index +1}</td>
        <td>${elemento.recetas}</td>
        <td>${elemento.cocineros}</td>
        <td>${elemento.categorias}</td>
        <td class="acciones">
          <button onclick="editarNombre(${index})">Editar</button>
          <button onclick="eliminarNombre(${index})">Eliminar</button>
        </td>
      </tr>
    `;
  });
}

function agregarNombre() {
    const inputRecetas = document.getElementById("recetas");
    const inputCocineros = document.getElementById("cocineros");
    const inputCategorias = document.getElementById("categorias");
    const recetas = inputRecetas.value.trim();
    const cocineros = inputCocineros.value.trim();
    const categorias = inputCategorias.value.trim();

    if(recetas === "" || cocineros === "" || categorias === "") {
        alert("no debe estar vacio")
        return;
    }

    const nuevoDato = {recetas, cocineros, categorias};

    if(editando === -1) {
        datos.push(nuevoDato);
    } else {
        datos[editando] = nuevoDato;
        editando = -1;
    }

    inputRecetas.value = "";
    inputCocineros.value = "";
    inputCategorias.value = "";
    mostrarDatos()
}

function editarNombre(index) {
    const inputRecetas = document.getElementById("recetas");
    const inputCocineros = document.getElementById("cocineros");
    const inputCategorias = document.getElementById("categorias");
    inputRecetas.value = datos[index].recetas;
    inputCocineros.value = datos[index].cocineros;
    inputCategorias.value = datos[index].categorias;
    editando = index;
}

function eliminarNombre(index) {
    if(confirm("deseas eliminar")) {
        datos.splice(index, 1);
        mostrarDatos();
    }
}