const array = [
    { test: ['a', 'b', 'c', 'd'] },
    { test: ['a', 'b', 'c'] },
    { test: ['a', 'b', 'd'] },
    { test: ['a', 'c', 'd'] },
    { test: ['a', 'b'] },
    { test: ['a', 'c'] },
    { test: ['a', 'd'] },
    { test: ['a', 'b', 'k', 'e', 'e'] },
]



// output: [a,b,c,d,e,k]

let num = []

for (let i = 0; i < array.length; i++) {
    let massiv = array[i].test
for (let j = 0; j < massiv.length; j++) {
    if (!num.includes(massiv[j])) {
        num.push(massiv[j])
    }
    
}    
}

console.log(num);

