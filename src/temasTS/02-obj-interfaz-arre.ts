interface Alumno {
    nombre: string;
    apellido: string;
    edad: number;
    email: string;
    nota?: number;
}

const alumno: Alumno = {
    nombre: "Juan",
    apellido: "Perez",
    edad: 20,
    email: "juan.perez@example.com",
    
};
console.table(alumno);

let mascotas: string[] = ["perro", "gato", "perico"];
mascotas[1]="nuevo gato";  
mascotas.push("leon");
console.log(mascotas);

let tem:(number|string)[]=[];

tem.push(11);
tem.push('once');