import './style.css';

// Descomenta la línea del tema que quieras ver

//import './topics/01-basic-types';
//simport './topics/02-object-interface';
//import './topics/03-functions';
//import './topics/04-homework-types';
//import './topics/05-basic-destructuring';
//import './topics/06-function-destructuring';
//import './topics/07-import-export'
//import './topics/08-classes';
//import './topics/09-generics';
//import './topics/10-decorators';
//import './topics/11-optional-chaining';


const app = document.querySelector<HTMLDivElement>('#app')!;

app.innerHTML = `
  <h1>Hola Mundo!</h1>
  <p>Esta es la introducción a TypeScript.</p>
  `;

console.log('Hola Mundo!');