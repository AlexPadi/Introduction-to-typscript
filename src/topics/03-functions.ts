
function addNumbers(a: number, b: number){
    return a + b;
}

const addNumberArrow = (a: number, b : number) => {
    return `La suma: ${a + b}`;
    }

function multiply( firstNumber: number, secondNumber?: number, base: number = 2): number {
    return (firstNumber * base);
}   

/*
const result1: number = addNumbers(5, 10);
const result2: string = addNumberArrow(5, 10);
const multiplyResult: number = multiply(5);

console.log(`The result is: ${result1}`);
console.log(`Enviar como objeto: `);
console.log({result1, result2, multiplyResult});
*/

interface Character {
    name: string;
    hp: number;
    showHp: () => void;
}

const heal = (character: Character, amount: number) => {
    character.hp += amount;
}

const link: Character = {
    name: 'Link',
    hp: 100,
    showHp() {
        console.log(`Puntos de vida: ${this.hp}`);  
    }
}

heal(link, 20);
link.showHp();

export{};