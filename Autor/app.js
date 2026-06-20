const API = 'http://localhost:8080/api/autores';

async function cargarAutores() {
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
    const autor = {
        nombre: document.getElementById('nombre').value,
        apellido: document.getElementById('apellido').value,
        nacionalidad: document.getElementById('nacionalidad').value,
        biografiaCorta: document.getElementById('biografiaCorta').value
    };

    const response = await fetch(API, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(autor)
    });

    const datos = await response.json();

    document.getElementById('msg-crear').textContent =
        JSON.stringify(datos, null, 2);
}

async function actualizar() {
    const id = document.getElementById('upd-id').value;

    const autor = {
        nombre: document.getElementById('upd-nombre').value,
        apellido: document.getElementById('upd-apellido').value,
        nacionalidad: document.getElementById('upd-nacionalidad').value,
        biografiaCorta: document.getElementById('upd-biografiaCorta').value
    };

    const response = await fetch(`${API}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(autor)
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