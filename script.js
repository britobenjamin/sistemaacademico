// Lista de alumnos inicial por defecto
const LISTA_INICIAL = [
    { nombre: 'ALBA', asistencia: 75, notas: [8, 4, 8] },
    { nombre: 'ALCORTA', asistencia: 70, notas: [0, 7, 9] },
    { nombre: 'BIRT', asistencia: 80, notas: [7, 0, 8] },
    { nombre: 'BUSTOS', asistencia: 85, notas: [6, 5, 6] },
    { nombre: 'BENJA', asistencia: 75, notas: [7, 5, 7] },
    { nombre: 'CORDOBA', asistencia: 75, notas: [9, 9, 9] },
    { nombre: 'CORREA', asistencia: 75, notas: [10, 5, 10] },
    { nombre: 'DIEZ', asistencia: 50, notas: [10, 10, 10] },
    { nombre: 'DUARTE', asistencia: 80, notas: [7, 10, 6] },
    { nombre: 'FERNANDEZ', asistencia: 70, notas: [7, 7, 7] },
    { nombre: 'FIGUEROA', asistencia: 80, notas: [8, 6, 8] },
    { nombre: 'ABAD', asistencia: 75, notas: [7, 6, 9] },
    { nombre: 'CUTY', asistencia: 70, notas: [6, 6, 6] },
    { nombre: 'GUTIERREZ', asistencia: 75, notas: [7, 5, 8] },
    { nombre: 'RAMIREZ', asistencia: 90, notas: [7, 8, 9] },
    { nombre: 'GONZALEZ', asistencia: 60, notas: [4, 5, 6] },
    { nombre: 'LOPEZ', asistencia: 85, notas: [10, 9, 8] },
    { nombre: 'MARTINEZ', asistencia: 75, notas: [6, 6, 7] },
    { nombre: 'RODRIGUEZ', asistencia: 40, notas: [2, 3, 4] },
    { nombre: 'PEREZ', asistencia: 95, notas: [9, 9, 10] },
    { nombre: 'SANCHEZ', asistencia: 80, notas: [8, 7, 8] },
    { nombre: 'ROMERO', asistencia: 70, notas: [5, 6, 5] },
    { nombre: 'GARCIA', asistencia: 100, notas: [10, 10, 10] },
    { nombre: 'SOSA', asistencia: 65, notas: [4, 7, 2] },
    { nombre: 'RUIZ', asistencia: 75, notas: [8, 8, 8] },
    { nombre: 'ALONSO', asistencia: 85, notas: [9, 6, 7] },
    { nombre: 'TORRES', asistencia: 90, notas: [7, 7, 7] },
    { nombre: 'ACOSTA', asistencia: 55, notas: [3, 4, 5] },
    { nombre: 'FLORES', asistencia: 80, notas: [6, 8, 9] },
    { nombre: 'MORALES', asistencia: 75, notas: [7, 7, 8] },
    { nombre: 'VAZQUEZ', asistencia: 85, notas: [9, 8, 10] },
    { nombre: 'CASTRO', asistencia: 70, notas: [5, 5, 6] },
    { nombre: 'SUAREZ', asistencia: 95, notas: [10, 9, 9] },
    { nombre: 'MENDOZA', asistencia: 60, notas: [4, 4, 5] },
    { nombre: 'SILVA', asistencia: 80, notas: [8, 7, 6] },
    { nombre: 'ORTIZ', asistencia: 75, notas: [6, 9, 7] },
    { nombre: 'CABRERA', asistencia: 90, notas: [9, 9, 8] },
    { nombre: 'MORA', asistencia: 50, notas: [2, 2, 3] },
    { nombre: 'ROJAS', asistencia: 85, notas: [7, 8, 7] },
    { nombre: 'VIDAL', asistencia: 70, notas: [6, 5, 4] },
    { nombre: 'PARRA', asistencia: 100, notas: [10, 9, 10] },
    { nombre: 'BRAVO', asistencia: 75, notas: [8, 7, 9] },
    { nombre: 'VERA', asistencia: 80, notas: [6, 6, 6] },
    { nombre: 'PAREDES', asistencia: 90, notas: [7, 9, 8] }
];

// Cargar alumnos desde LocalStorage o usar la lista inicial si no hay datos guardados
let alumnos = JSON.parse(localStorage.getItem('alumnos_db')) || LISTA_INICIAL;

// Función para persistir los datos en la "base de datos" local
function guardarEnLocalStorage() {
    localStorage.setItem('alumnos_db', JSON.stringify(alumnos));
}

// Función para crear un alumno
function crearAlumno(nombre, asistencia, notas) {
    return {
        nombre: nombre,
        asistencia: asistencia,
        notas: notas
    };
}

// Función para calcular promedio usando reduce
function calcularPromedio(notas) {
    if (notas.length === 0) return 0;
    return notas.reduce((suma, nota) => suma + nota, 0) / notas.length;
}

// Función para obtener condición
function obtenerCondicion(promedio, asistencia) {
    return (promedio >= 6 && asistencia >= 75) ? 'Aprobado' : 'Desaprobado';
}

// Función para validar datos
function validarDatos(nombre, asistencia, notasStr) {
    let errores = [];
    if (!nombre.trim()) errores.push('Nombre no puede estar vacío.');
    if (asistencia < 0 || asistencia > 100) errores.push('La asistencia debe estar entre 0 y 100.');
    let notas = notasStr.split(',').map(n => parseFloat(n.trim())).filter(n => !isNaN(n));
    if (notas.length === 0) errores.push('Debe ingresar al menos una nota válida.');
    return { errores, notas };
}

// Función para renderizar la lista de alumnos
function renderizarAlumnos() {
    const lista = document.getElementById('lista-alumnos');
    lista.innerHTML = '';
    
    // Usar for...of para recorrer alumnos
    for (const alumno of alumnos) {
        const li = document.createElement('li');
        const promedio = calcularPromedio(alumno.notas);
        const condicion = obtenerCondicion(promedio, alumno.asistencia);
        
        li.className = condicion.toLowerCase();
        
        // Estructura de tarjeta más visual
        li.innerHTML = `
            <div class="alumno-card">
                <div class="alumno-main-info">
                    <span class="alumno-nombre">${alumno.nombre}</span>
                    <span class="badge ${condicion.toLowerCase()}">${condicion}</span>
                </div>
                <div class="alumno-stats-grid">
                    <div class="stat"><strong>Promedio</strong> <span>${promedio.toFixed(2)}</span></div>
                    <div class="stat"><strong>Asistencia</strong> <span>${alumno.asistencia}%</span></div>
                    <div class="stat">
                        <strong>Notas</strong> 
                        <div class="notas-container">
                            ${alumno.notas.map(n => `<span class="nota-tag">${n}</span>`).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Botón para eliminar
        const btnEliminar = document.createElement('button');
        btnEliminar.innerHTML = '🗑️';
        btnEliminar.title = 'Eliminar alumno';
        btnEliminar.className = 'btn-delete';
        btnEliminar.onclick = () => eliminarAlumno(alumno.nombre);
        li.appendChild(btnEliminar);
        
        lista.appendChild(li);
    }
}

// Función para renderizar estadísticas
function renderizarEstadisticas() {
    const total = alumnos.length;
    document.getElementById('total-alumnos').textContent = `Total de alumnos: ${total}`;
    
    if (total > 0) {
        // Calcular promedio general usando reduce
        const promedios = alumnos.map(a => calcularPromedio(a.notas));
        const promedioGeneral = promedios.reduce((suma, p) => suma + p, 0) / total;
        document.getElementById('promedio-general').textContent = `Promedio general: ${promedioGeneral.toFixed(2)}`;
        
        // Ordenar alumnos por promedio de forma descendente
        const alumnosOrdenadosPorPromedio = [...alumnos].sort((a, b) => 
            calcularPromedio(b.notas) - calcularPromedio(a.notas)
        );

        // Mejor alumno
        const mejor = alumnosOrdenadosPorPromedio[0];
        document.getElementById('mejor-alumno').textContent = `${mejor.nombre} (${calcularPromedio(mejor.notas).toFixed(2)})`;

        // Segundo mejor alumno
        if (alumnosOrdenadosPorPromedio.length >= 2) {
            const segundoMejor = alumnosOrdenadosPorPromedio[1];
            document.getElementById('segundo-mejor-alumno').textContent = `${segundoMejor.nombre} (${calcularPromedio(segundoMejor.notas).toFixed(2)})`;
        } else {
            document.getElementById('segundo-mejor-alumno').textContent = 'No hay segundo mejor alumno';
        }
        
        // Verificar si todos aprobaron usando every
        const todosAprobaron = alumnos.every(a => obtenerCondicion(calcularPromedio(a.notas), a.asistencia) === 'Aprobado');
        document.getElementById('todos-aprobaron').textContent = `¿Todos aprobaron? ${todosAprobaron ? 'Sí' : 'No'}`;
        
        // Verificar si hay desaprobados usando some
        const hayDesaprobados = alumnos.some(a => obtenerCondicion(calcularPromedio(a.notas), a.asistencia) === 'Desaprobado');
        document.getElementById('hay-desaprobados').textContent = `¿Hay desaprobados? ${hayDesaprobados ? 'Sí' : 'No'}`;
    } else {
        document.getElementById('promedio-general').textContent = 'Promedio general: 0';
        document.getElementById('mejor-alumno').textContent = 'Mejor alumno: Ninguno';
        document.getElementById('segundo-mejor-alumno').textContent = 'Segundo mejor alumno: Ninguno';
        document.getElementById('todos-aprobaron').textContent = '¿Todos aprobaron? No';
        document.getElementById('hay-desaprobados').textContent = '¿Hay desaprobados? No';
    }
}

// Función para eliminar alumno
function eliminarAlumno(nombre) {
    // Usar find para buscar índice
    const index = alumnos.findIndex(a => a.nombre === nombre);
    if (index !== -1) {
        alumnos.splice(index, 1);
        guardarEnLocalStorage();
        renderizarAlumnos();
        renderizarEstadisticas();
    }
}

// Función para ordenar alumnos por promedio
function ordenarPorPromedio() {
    alumnos.sort((a, b) => calcularPromedio(b.notas) - calcularPromedio(a.notas));
    renderizarAlumnos();
}

// Función para ordenar alumnos por nombre (Alfabéticamente)
function ordenarAlfabetico() {
    alumnos.sort((a, b) => a.nombre.localeCompare(b.nombre));
    renderizarAlumnos();
}

// Event listener para el formulario
document.getElementById('formulario-alumno').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nombre = document.getElementById('nombre').value;
    const asistencia = parseInt(document.getElementById('asistencia').value);
    const notasStr = document.getElementById('notas').value;
    
    const { errores, notas } = validarDatos(nombre, asistencia, notasStr);
    
    const erroresDiv = document.getElementById('errores');
    erroresDiv.innerHTML = '';
    
    if (errores.length > 0) {
        errores.forEach(error => {
            const p = document.createElement('p');
            p.textContent = error;
            p.style.color = 'red';
            erroresDiv.appendChild(p);
        });
        return;
    }
    
    // Crear alumno y agregar al inicio para que sea visible inmediatamente
    const alumno = crearAlumno(nombre, asistencia, notas);
    alumnos.unshift(alumno);
    guardarEnLocalStorage();

    // Limpiar formulario
    this.reset();

    // Renderizar y volver al tope de la lista
    renderizarAlumnos();
    document.getElementById('lista-alumnos').scrollTop = 0;
    renderizarEstadisticas();
});

// Inicializar
renderizarAlumnos();
renderizarEstadisticas();

// Event listeners para botones
document.getElementById('btn-ordenar').addEventListener('click', ordenarPorPromedio);
document.getElementById('btn-ordenar-alfa').addEventListener('click', ordenarAlfabetico);
document.getElementById('btn-filtrar').addEventListener('click', () => {
    // Para simplificar, filtrar temporalmente
    const listaAprobados = alumnos.filter(a => obtenerCondicion(calcularPromedio(a.notas), a.asistencia) === 'Aprobado');
    
    // Reemplazar lista temporalmente
    const lista = document.getElementById('lista-alumnos');
    lista.innerHTML = '';
    for (const alumno of listaAprobados) {
        const li = document.createElement('li');
        const promedio = calcularPromedio(alumno.notas);
        const condicion = 'Aprobado';
        li.className = condicion.toLowerCase();
        li.innerHTML = `
            <div class="alumno-card">
                <div class="alumno-main-info">
                    <span class="alumno-nombre">${alumno.nombre}</span>
                    <span class="badge aprobado">Aprobado</span>
                </div>
                <div class="alumno-stats-grid">
                    <div class="stat"><strong>Promedio</strong> <span>${promedio.toFixed(2)}</span></div>
                    <div class="stat"><strong>Asistencia</strong> <span>${alumno.asistencia}%</span></div>
                    <div class="stat">
                        <strong>Notas</strong> 
                        <div class="notas-container">
                            ${alumno.notas.map(n => `<span class="nota-tag">${n}</span>`).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
        lista.appendChild(li);
    }
});
document.getElementById('btn-mostrar-todos').addEventListener('click', () => {
    document.getElementById('buscador').value = '';
    renderizarAlumnos();
});

document.getElementById('buscador').addEventListener('input', function () {
    const query = this.value.trim().toLowerCase();
    const filtrados = query
        ? alumnos.filter(a => a.nombre.toLowerCase().includes(query))
        : alumnos;

    const lista = document.getElementById('lista-alumnos');
    lista.innerHTML = '';
    for (const alumno of filtrados) {
        const li = document.createElement('li');
        const promedio = calcularPromedio(alumno.notas);
        const condicion = obtenerCondicion(promedio, alumno.asistencia);
        li.className = condicion.toLowerCase();
        li.innerHTML = `
            <div class="alumno-card">
                <div class="alumno-main-info">
                    <span class="alumno-nombre">${alumno.nombre}</span>
                    <span class="badge ${condicion.toLowerCase()}">${condicion}</span>
                </div>
                <div class="alumno-stats-grid">
                    <div class="stat"><strong>Promedio</strong> <span>${promedio.toFixed(2)}</span></div>
                    <div class="stat"><strong>Asistencia</strong> <span>${alumno.asistencia}%</span></div>
                    <div class="stat">
                        <strong>Notas</strong>
                        <div class="notas-container">
                            ${alumno.notas.map(n => `<span class="nota-tag">${n}</span>`).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
        const btnEliminar = document.createElement('button');
        btnEliminar.innerHTML = '🗑️';
        btnEliminar.title = 'Eliminar alumno';
        btnEliminar.className = 'btn-delete';
        btnEliminar.onclick = () => {
            eliminarAlumno(alumno.nombre);
            this.dispatchEvent(new Event('input'));
        };
        li.appendChild(btnEliminar);
        lista.appendChild(li);
    }
});
