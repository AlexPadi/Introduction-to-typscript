

export function whastMyType<T>(argument: T): T {
    return argument;
}

const rtaString = whastMyType<string>('Hola Mundo');
const rtaNumber= whastMyType<number>(100);
const rtaBoolean = whastMyType(true);
const rtaArray = whastMyType<number[]>([1, 2, 3, 4, 5]);

console.log(rtaString.toUpperCase());
console.log(rtaNumber.toFixed());
console.log(rtaBoolean);
console.log(rtaArray.join('-'));