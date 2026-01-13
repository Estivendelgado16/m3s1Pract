const date = new Date();




const dateString = date.toString();

const day = dateString.slice(8,10);
const month = dateString.slice(4,7);
const year = dateString.slice(11,15);
const hour = dateString.slice(16,24);
console.log(date)


const days = {
    mon: "Lunes",
    tue: "Martes",
    wed: "Miercoles",
    thu: "Jueves",
    fri: "Viernes",
    sat: "Sabado",
    sun: "Domingo",
}


const months = {
    jan: "Enero",
    feb: "Febrero",
    mar: "Marzo",
    apr: "Abril",
    may: "Mayo",
    jun: "Junio",
    jul: "Julio",
    aug: "Agosto",
    sep: "Septiembre",
    oct: "Octubre",
    nov: "Noviembre",
    dec: "Diciembre",
}



export const getDay=()=>{
    return days[day.toLowerCase()]
}

export const getMonth=()=>{
    return months[month.toLowerCase()]
}

export const getHour=()=>{
    return hour
}