let a = parseInt(prompt("Sonni kiriting, biz uni juft yoki toqligini bilib beramiz:"))

while (isNaN(a)) {
    a = parseInt(prompt("Noto'g'ri kiritdingiz, sonni boshidan kiriting:"))
}

if (a % 2 === 0) {
    alert(a + ": Juft son.")
} 

else {
    alert(a + ": Toq son.")
}


alert("Keyingi vazifaga o'tish uchun OK kompanentasini bosing.")


let son = parseInt(prompt("Sonni kiriting:"))

while (isNaN(son)) {
    son = parseInt(prompt("Noto'g'ri kiritdingiz, sonni boshidan kiriting:"))
}

let daraja = parseInt(prompt("Darajani kiriting:"))

while (isNaN(daraja)) {
    daraja = parseInt(prompt("Noto'g'ri kiritdingiz, darajani boshidan kiriting:"))
}

let box = 1;

for (let i = 0; i < (daraja); i++) {
    box *= son;
}

if (daraja < 0) {
    box = 1 / natija;
}

alert(`${son} ning ${daraja}-darajasi: ${box}`);