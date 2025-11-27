
export class Person {
    /*public name: string;
    private address: string;

    constructor(name: string, address: string = 'No address provided') {
        this.name = name;
        this.address = address;
    }*/
    // Read independecy injection 
    constructor( 
        public name: string,
        public lastName?: string, 
        private address: string = 'No address provided' // Syntax not allowed when 'erasableSyntaxOnly' is enabled
    ) {}
}

/*export class Hero extends Person {
    public alterEgo: string;
    public age: number;
    private realName: string;
    
    constructor(alterEgo: string, realName: string, age: number = 30, address: string = 'No address provided') {
        super(realName, address);
        this.alterEgo = alterEgo;
        this.realName = realName;
        this.age = age;
    }
}*/
//Composed class
export class Hero  {
    constructor(
        public alterEgo: string, 
        public realName: string, 
        public age: number = 30,
        public person: Person,
    ) {
        //this.person = new Person(realName);
    }
}

const tony = new Person('Tony', 'Stark','New York, USA');
const ironman = new Hero('Ironman', 'Tony Stark', 45, tony);
console.log(ironman);
//console.log(ironman.address); // Beside being private and exist an error, this will compile in the navigator too.
