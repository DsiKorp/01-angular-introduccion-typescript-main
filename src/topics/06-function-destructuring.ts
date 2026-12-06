
export interface Product {
    description: string;
    price: number;
}

const phone: Product = {
    description: 'Nokia A1',
    price: 150.0
}

const tablet: Product = {
    description: 'iPad Air',
    price: 250.0
}



interface TaxCalculationOptions {
    tax: number;
    products: Product[];
}

//function taxCalculation( options: TaxCalculationOptions ): [number, number] {
export function taxCalculation({ tax, products }: TaxCalculationOptions ): [number, number] {
// export function taxCalculation(options: TaxCalculationOptions): [number, number] {

    //const { tax, products } = options;

    let total = 0;

    // products.forEach( (product) => {
    //     total += product.price;
    // });

    // Destructuring in the parameter of the arrow function
    products.forEach(({ price }) => {
        total += price;
    });

    return [total, total * tax];
}

const shoppingCart = [phone, tablet];
const tax = 0.15;

// Sin destructuring
// const result = taxCalculation( { products: shoppingCart, tax: tax } );
// const total = result[0];
// const taxTotal = result[1];

// Con destructuring []
const [ total, taxTotal ] = taxCalculation( { products: shoppingCart, tax: tax } );
console.log('Total', total );
console.log('Tax', taxTotal );
