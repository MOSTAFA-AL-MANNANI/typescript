class Person{

    constructor(public name:string,public age:number){
    }
    greet():string{
        return `Hello, my name is ${this.name} and I am ${this.age} years old`;
    }
}

class Car{

    constructor(public brand:string,public model:string,public year:number){
    }
    getinfo():string{
        return `This car is a ${this.year} ${this.brand} ${this.model}`;
    }
}

class ElectricCar extends Car{
    constructor(brand:string,model:string,year:number,public batteryLevel:number){
        super(brand,model,year);
    }
}
let person1:Person=new Person("Mostafa",22);
console.log(person1.greet());
let car1:Car=new Car("Toyota","Camry",2020);
console.log(car1.getinfo());
let electricCar1:ElectricCar=new ElectricCar("Tesla","Model 3",2021,85);
console.log(electricCar1.getinfo());
console.log(`Battery level: ${electricCar1.batteryLevel}%`);