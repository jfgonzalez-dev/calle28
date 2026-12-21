/*TODO el  script*/
const DIAS_SEMANA = ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'];
const hoy = new Date();
const FESTIVOS = {
    '2026-01-01': 'Año Nuevo',
    '2026-01-06': 'Epifanía del Señor',
    '2026-04-02': 'Jueves Santo',
    '2026-04-03': 'Viernes Santo',
    '2026-05-01': 'Fiesta del Trabajo',
    '2026-08-15': 'Asunción de la Virgen',
    '2026-10-12': 'Fiesta Nacional de España',
    '2026-11-01': 'Todos los Santos',
    '2026-12-06': 'Día de la Constitución',
    '2026-12-08': 'Inmaculada Concepción',
    '2026-12-25': 'Navidad'
};


function crearCalendario(anio, mes, contenedor) {
    const primerDia = new Date(anio, mes, 1);
    const diasDelMes = new Date(anio, mes + 1, 0).getDate();
    const diasMesAnterior = new Date(anio, mes, 0).getDate();

    // Desplazamiento para que la semana empiece en lunes (lunes = 0, domingo = 6)
    const desplazamiento = (primerDia.getDay() + 6) % 7;

    const nombreMes = primerDia.toLocaleDateString('es-ES', { month: 'long' });

    let celdas = '';

    // Cabecera con los días de la semana
    DIAS_SEMANA.forEach((dia, i) => {
        const clase = i >= 5 ? 'cabecera finde' : 'cabecera';
        celdas += `<li class="${clase}">${dia}</li>`;
    });

    // Dias del mes anterior para rellenar el hueco inicial
    for (let i = desplazamiento; i > 0; i--) {
        celdas += `<li class="otro-mes">${diasMesAnterior - i + 1}</li>`;
    }

    // Dias del mes actual
    for (let dia = 1; dia <= diasDelMes; dia++) {
    const fecha = new Date(anio, mes, dia);
    const diaSemana = (fecha.getDay() + 6) % 7;
    const clases = [];

    if (diaSemana >= 5) clases.push('finde');

    const esHoy = dia === hoy.getDate()
        && mes === hoy.getMonth()
        && anio === hoy.getFullYear();
    if (esHoy) clases.push('hoy');

    // Clave con formato AAAA-MM-DD para buscar en FESTIVOS
    const clave = `${anio}-${String(mes + 1).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
    const nombreFestivo = FESTIVOS[clave];

    let atributos = '';
    if (nombreFestivo) {
        clases.push('festivo');
        atributos = `data-festivo="${nombreFestivo}"`;
    }

    celdas += `<li class="${clases.join(' ')}" ${atributos}>${dia}</li>`;
}

    // Dias del mes siguiente para completar la ultima semana
    const totalCeldas = desplazamiento + diasDelMes;
    const restantes = (7 - (totalCeldas % 7)) % 7;
    for (let i = 1; i <= restantes; i++) {
        celdas += `<li class="otro-mes">${i}</li>`;
    }

    contenedor.innerHTML = `
        <div class="cal-card">
            <h2>${nombreMes} ${anio}</h2>
            <ul class="cal-grid">${celdas}</ul>
        </div>`;
}

// Mostrar el mes actual
crearCalendario(hoy.getFullYear(), hoy.getMonth(), document.getElementById('calendar'));
