const API = 'http://localhost:8080/api/editoriales';

async function cargarEditoriales() {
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
    const editorial = {
        nombre: document.getElementById('nombre').value,
        paisOrigen: document.getElementById('paisOrigen').value,
        direccion: document.getElementById('direccion').value,
        telefonoContacto: document.getElementById('telefonoContacto').value,
        correo: document.getElementById('correo').value,
        representante: document.getElementById('representante').value
    };

    const response = await fetch(API, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(editorial)
    });

    const datos = await response.json();

    document.getElementById('msg-crear').textContent =
        JSON.stringify(datos, null, 2);
}

async function actualizar() {
    const id = document.getElementById('upd-id').value;

    const editorial = {
        nombre: document.getElementById('upd-nombre').value,
        paisOrigen: document.getElementById('upd-paisOrigen').value,
        direccion: document.getElementById('upd-direccion').value,
        telefonoContacto: document.getElementById('upd-telefonoContacto').value,
        correo: document.getElementById('upd-correo').value,
        representante: document.getElementById('upd-representante').value
    };

    const response = await fetch(`${API}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(editorial)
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