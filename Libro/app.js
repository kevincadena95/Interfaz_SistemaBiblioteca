const API = 'http://localhost:8080/api/libros';

async function cargarLibros() {
    const response = await fetch(API);
    const datos = await response.json();

    document.getElementById('msg-lista').textContent =
        JSON.stringify(datos, null, 2);
}

async function buscarPorId() {
    const id = document.getElementById('buscar-id').value;

    const response = await fetch(`${API}/${id}`);
    const datos = await response.json();

    document.getElementById('msg-buscar').textContent =
        JSON.stringify(datos, null, 2);
}

async function crear() {
    const libro = {
        titulo: document.getElementById('titulo').value,
        isbn: document.getElementById('isbn').value,
        sinopsis: document.getElementById('sinopsis').value,
        autor: document.getElementById('autor').value,
        fechaPublicacion: document.getElementById('fechaPublicacion').value,
        precio: parseFloat(document.getElementById('precio').value),
        stock: parseInt(document.getElementById('stock').value)
    };

    const response = await fetch(API, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(libro)
    });

    const datos = await response.json();

    document.getElementById('msg-crear').textContent =
        JSON.stringify(datos, null, 2);
}

async function actualizar() {
    const id = document.getElementById('upd-id').value;

    const libro = {
        titulo: document.getElementById('upd-titulo').value,
        isbn: document.getElementById('upd-isbn').value,
        sinopsis: document.getElementById('upd-sinopsis').value,
        autor: document.getElementById('upd-autor').value,
        fechaPublicacion: document.getElementById('upd-fechaPublicacion').value,
        precio: parseFloat(document.getElementById('upd-precio').value),
        stock: parseInt(document.getElementById('upd-stock').value)
    };

    const response = await fetch(`${API}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(libro)
    });

    const datos = await response.json();

    document.getElementById('msg-actualizar').textContent =
        JSON.stringify(datos, null, 2);
}

async function eliminar() {
    const id = document.getElementById('eliminar-id').value;

    const response = await fetch(`${API}/${id}`, {
        method: 'DELETE'
    });

    const datos = await response.json();

    document.getElementById('msg-eliminar').textContent =
        JSON.stringify(datos, null, 2);
}