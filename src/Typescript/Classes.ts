// Class : blueprint of obj

class Product{
    name:string;
   protected price: number;
    pId: number;
    inCart= false;
    isOrdered = false;

    constructor(name:string, price:number,pId: number){
        this.name = name;
        this.price = price;
        this.pId = pId;
    }

    addToCart():void{
        this.inCart = true
    }

    buyProduct(): string{
        if(this.inCart){
            return `product ${this.name} is ordered in ${this.price}`
        }else{
            return 'No product in cart'
        }
    }
}

var product = new Product('samsung', 10000, 101);
product.addToCart();
console.log(product.buyProduct());


// Access modifiers : control funs and properties
//1. Publlic - can access everywhere (default )
//2. Private - can access within class only not outside the class
//3. Protected - can access only in current class and child class 

class Order extends Product{
    constructor(){
        super('laptop', 1000,222)
    }
    getPrice(){
        return this.price;
    }
}

var order = new Order();
console.log(order.getPrice());

var product = new Product('samsung', 10000, 101);
// console.log(product.price); // cant access here
