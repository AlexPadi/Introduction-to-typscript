

export interface Product {
    description: string;
    price: number;
}

/*const phone: Product = {
    description: 'Nokia A1',
    price: 150.0,
};

const tablet: Product = {
    description: 'iPad Air',
    price: 350.0,
};*/


interface TaxCalculationOptions {
    tax:number;
    products: Product[];
}

// Destructuring in function parameters
//function taxCalculation({tax, products}:TaxCalculationOptions): [number, number] {
export function taxCalculation(options:TaxCalculationOptions): [number, number] {
    let total = 0;
    const { tax, products } = options;
    products.forEach( ({ price }) => {
        //desentructuring in function body
        total += price;
    });

    return [total, total * options.tax];
}

/*function taxCalculation(options:TaxCalculationOptions): number[] {
    let total = 0;
    
    options.products.forEach( product => {
        //desentructuring in function body
        total += product.price;
    });

    return [total, total * options.tax];
}

const shoppingCart = [phone, tablet];  
const tax = 0.15;
// Destructuring when calling a function
const [total, taxTotal] = taxCalculation({
    products: shoppingCart,
    tax: tax
});

const results = taxCalculation({
    products: shoppingCart,
    tax //: tax // ES6 feature when the key and value have the same name
});*/

//console.log('Total:', total);
//console.log('Tax:', taxTotal);

//export {};