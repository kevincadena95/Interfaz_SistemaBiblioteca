const API = 'http://localhost:8080/api/usuarios';

async function cargarUsuarios() {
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
    const usuario = {
        cedula: document.getElementById('cedula').value,
        nombreCompleto: document.getElementById('nombreCompleto').value,
        correo: document.getElementById('correo').value,
        telefono: document.getElementById('telefono').value,
        contrasenia: document.getElementById('contrasenia').value,
        fechaRegistro: document.getElementById('fechaRegistro').value
    };

    const response = await fetch(API, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(usuario)
    });

    const datos = await response.json();

    document.getElementById('msg-crear').textContent =
        JSON.stringify(datos, null, 2);
}

async function actualizar() {
    const id = document.getElementById('upd-id').value;

    const usuario = {
        cedula: document.getElementById('upd-cedula').value,
        nombreCompleto: document.getElementById('upd-nombreCompleto').value,
        correo: document.getElementById('upd-correo').value,
        telefono: document.getElementById('upd-telefono').value,
        contrasenia: document.getElementById('upd-contrasenia').value,
        fechaRegistro: document.getElementById('upd-fechaRegistro').value
    };

    const response = await fetch(`${API}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(usuario)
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