/**
  class ClassName {
    constructor(param1, param2) {
       this.property1 = param1;
       this.property2 = param2;
    }
  
    function() {
      console.log(this.property1, this.property2);
    }
  }
 */

class Vehicle {
    constructor(type, make, model, year, mileage = 0) {
        this.type = type;
        this.make = make;
        this.model = model;
        this.year = year;
        this.mileage = mileage;
    }

    drive(distance) {
        this.mileage += distance;
    }

    getDetails() {
        return `Vehicle Type: ${this.type}, Make: ${this.make}, Model: ${this.model}, Year: ${this.year}, Mileage: ${this.mileage}`;
    }

}

let car = new Vehicle('Car', 'Volkswagen', 'Passat', 2017, 20000);
let truck = new Vehicle('Truck', 'Toyota', 'Rav 4', 2025, 15382);
let van = new Vehicle('Van', 'Honda', 'Odyssey', 2020);

console.log(car.getDetails());
console.log(truck.getDetails());
console.log(van.getDetails());

car.drive(200);
truck.drive(50);
van.drive(75);

console.log(car.getDetails());
console.log(truck.getDetails());
console.log(van.getDetails());