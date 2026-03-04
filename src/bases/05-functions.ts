function greet (name: string){
    return `Hola ${name}`;
}

//funciones de flecha
//beneficios no cambia al que apunta el objeto this.
//enviar un callback es mas simple de leer una funcion de flecha
const greet2 = (name: string) => {
    return `Hola ${name}`;
}

const message = greet('Goku');
const message2 = greet('Vegeta');

//console.log(message, message2);

/*function getUser(){
    
    const user = {
        uid: 'ABC123',
        username: 'luis123456',
    };

    return `El usuario es ${JSON.stringify(user)}`;
    return {
        uid: 'ABC123',
        username: 'luis123456',
    }
}
*/

//ahora lo anterior pasarlo a funcion de flecha.
const getUser = () => {return {
        uid: 'ABC-123',
        username: 'EL_Papi123',
    }};

//de forma simplificada
//se coloca el parentesis  [()] que es un return 
//implicito
const getUser3 = () => ({
        uid: 'ABC-123',
        username: 'EL_Papi123',
});

console.log(getUser3())

//de forma simplificada

const greet3 = (name: string) => `Hola ${name}`;

console.log(greet3('Gohan'));

//callbacks

const myNumbers: number[] = [1,2,3,4,5];
myNumbers.forEach( (value) => {
    console.log({value});
})

myNumbers.forEach(console.log)
