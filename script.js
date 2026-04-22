// Array para almacenar alumnos
let alumnos = [];

// Función para crear un alumno
function crearAlumno(nombre, edad, notas) {
    return {
        nombre: nombre,
        edad: edad,
        notas: notas
    };
}

// Función para calcular promedio usando reduce
function calcularPromedio(notas) {
    if (notas.length === 0) return 0;
    return notas.reduce((suma, nota) => suma + nota, 0) / notas.length;
}

// Función para obtener condición
function obtenerCondicion(promedio) {
    return promedio >= 6 ? 'Aprobado' : 'Desaprobado';
}

// Función para validar datos
function validarDatos(nombre, edad, notasStr) {
    let errores = [];
    if (!nombre.trim()) errores.push('Nombre no puede estar vacío.');
    if (edad <= 0) errores.push('Edad debe ser mayor a cero.');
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
        const condicion = obtenerCondicion(calcularPromedio(alumno.notas));
        li.className = condicion.toLowerCase();
        
        // Usar for...in para recorrer propiedades
        let texto = '';
        for (const prop in alumno) {
            if (prop === 'notas') {
                texto += `${prop}: ${alumno[prop].join(', ')}; `;
            } else {
                texto += `${prop}: ${alumno[prop]}; `;
            }
        }
        texto += `Promedio: ${calcularPromedio(alumno.notas).toFixed(2)}; Condición: ${obtenerCondicion(calcularPromedio(alumno.notas))}`;
        
        li.textContent = texto;
        
        // Botón para eliminar
        const btnEliminar = document.createElement('button');
        btnEliminar.textContent = 'Eliminar';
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
        
        // Mejor alumno usando reduce
        const mejor = alumnos.reduce((mejor, actual) => 
            calcularPromedio(actual.notas) > calcularPromedio(mejor.notas) ? actual : mejor
        );
        document.getElementById('mejor-alumno').textContent = `Mejor alumno: ${mejor.nombre} (${calcularPromedio(mejor.notas).toFixed(2)})`;
        
        // Verificar si todos aprobaron usando every
        const todosAprobaron = alumnos.every(a => obtenerCondicion(calcularPromedio(a.notas)) === 'Aprobado');
        document.getElementById('todos-aprobaron').textContent = `¿Todos aprobaron? ${todosAprobaron ? 'Sí' : 'No'}`;
        
        // Verificar si hay desaprobados usando some
        const hayDesaprobados = alumnos.some(a => obtenerCondicion(calcularPromedio(a.notas)) === 'Desaprobado');
        document.getElementById('hay-desaprobados').textContent = `¿Hay desaprobados? ${hayDesaprobados ? 'Sí' : 'No'}`;
    } else {
        document.getElementById('promedio-general').textContent = 'Promedio general: 0';
        document.getElementById('mejor-alumno').textContent = 'Mejor alumno: Ninguno';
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
        renderizarAlumnos();
        renderizarEstadisticas();
    }
}

// Función para ordenar alumnos por promedio
function ordenarPorPromedio() {
    alumnos.sort((a, b) => calcularPromedio(b.notas) - calcularPromedio(a.notas));
    renderizarAlumnos();
}

// Event listener para el formulario
document.getElementById('formulario-alumno').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nombre = document.getElementById('nombre').value;
    const edad = parseInt(document.getElementById('edad').value);
    const notasStr = document.getElementById('notas').value;
    
    const { errores, notas } = validarDatos(nombre, edad, notasStr);
    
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
    
    // Crear alumno y agregar
    const alumno = crearAlumno(nombre, edad, notas);
    alumnos.push(alumno);
    
    // Limpiar formulario
    this.reset();
    
    // Renderizar
    renderizarAlumnos();
    renderizarEstadisticas();
});

// Inicializar
renderizarAlumnos();
renderizarEstadisticas();

// Event listeners para botones
document.getElementById('btn-ordenar').addEventListener('click', ordenarPorPromedio);
document.getElementById('btn-filtrar').addEventListener('click', () => {
    // Para simplificar, filtrar temporalmente
    const aprobados = alumnos.filter(a => obtenerCondicion(calcularPromedio(a.notas)) === 'Aprobado');
    // Reemplazar lista temporalmente
    const lista = document.getElementById('lista-alumnos');
    lista.innerHTML = '';
    for (const alumno of aprobados) {
        const li = document.createElement('li');
        const condicion = obtenerCondicion(calcularPromedio(alumno.notas));
        li.className = condicion.toLowerCase();
        li.textContent = `${alumno.nombre} - Promedio: ${calcularPromedio(alumno.notas).toFixed(2)} - ${obtenerCondicion(calcularPromedio(alumno.notas))}`;
        lista.appendChild(li);
    }
});
document.getElementById('btn-mostrar-todos').addEventListener('click', renderizarAlumnos);
