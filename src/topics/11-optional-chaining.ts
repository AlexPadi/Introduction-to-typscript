

export interface Passenger {
    name: string;
    children?: string[];
}

const passenger1: Passenger = {
    name: 'Alex'
};

const passenger2: Passenger = {
    name: 'Maru',
    children: ['Carolina', 'Elias']
};  

const printChildrenCount = (passenger: Passenger): void => {
    const count = passenger.children?.length || 0;
    //const count = passenger.children!.length; 
    // Usando non-null assertion operator, obliga a TS a asumir que children no es null o undefined
    console.log(`${passenger.name} has ${count} children.`);
};

printChildrenCount(passenger1);
printChildrenCount(passenger2);