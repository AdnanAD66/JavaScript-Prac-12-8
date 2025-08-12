// Prototypes

Array.prototype.externalProperty = 'Adnan'

let myFruits = ['Apple', 'Mango', 'Strawberry']


for (const fruit in myFruits) {
    if (myFruits.hasOwnProperty(fruit)) {
        // console.log(myFruits[fruit]);
        
    }
    
}



let fruits = ['Apple', 'Mango', 'Strawberry', 'Banana']

// fruits.forEach( (cb, index, array) => {

//     console.log(cb, index, array);
    
// }

// )

// Custom ForEach

Array.prototype.customForEach = function (cb) {
    for (let i = 0; i < this.length; i++) {
        cb(this[i], i, this)
        
        
    }
    
}

fruits.customForEach(
    (cb, index, array ) => {
        console.log(cb, index, array);
        
    }
)