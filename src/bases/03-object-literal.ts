//  04 -interface es tipo especifico, es solo un molde, cascaron.
interface Person {
    firstName: string;
    lastName: string;
    age: number;
    address: Address;
}

interface Address{
    postalCode: string;
    city: string
}

const persona : Person = {
    firstName:'Tony',
    lastName:'Flores',
    age:15,
    address:{
        postalCode: 'ABC123',
        city: 'New York',
    },
};


const ironman = {
    firstName:'Tony',
    lastName:'Flores',
    age:'15',
    address:{
        postalCode: 'ABC123',
        city: 'New York',
    },
};

console.log(persona)

//01 no se puede cambiar la const person pero si sus propiedades.
//02  no es recomendable porque esa apuntando a su espacio en memoria, cualquier cambio
//de spoderman se refleja en ironman porque esta ocupando su memoria de ironman.
/*const spiderman = ironman;
//se usa const spiderman = { ... ironman}; rompe la referencia
para las primeras propiedades
03 como recomendacion es usar estructuredClone ya que crea un clone
*/
/*
const spiderman = structuredClone(ironman)
spiderman.firstName = 'Peter';
spiderman.lastName = 'Parker';
spiderman.age = 22;

ironman.firstName = 'Peter';
ironman.lastName = 'Parker';

console.log(ironman, spiderman)*/