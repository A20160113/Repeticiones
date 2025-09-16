document.writeln("<h1>CLASE 2: NUCLES EN JS</H1>")
document.writeln("FUNCION FOR <br>")

for (let i=1;i<=5;i++){
    document.writeln("Hola #"+i+"<br>")
}

document.writeln("<br>FUNCION FOR <br>")

document.writeln("JUAN 23 - 23 VECES <br>")
for (let i=1;i<=23;i++){
    document.writeln("Juan 23 #"+i+"<br>")
}
document.writeln("<br> Todos los números de 2 cifras <br>")
for (let i=1;i<=99;i=i+1){
    document.writeln(i)
}
document.writeln("<br><br> Número pares menores a 100 <br>")
for (let i=0;i<=98;i=i+2){
    document.writeln(i)
}
document.writeln("<br><br> Número impares menores a 100 <br>")
for (let i=1;i<=99;i=i+2){
    document.writeln(i)
}
document.writeln("<br><br> Número impares menores a 100 <br>")
for (let i=1;i<=50;i=i+1){
    if (i%2==0){
        document.writeln(i+"Par<br>") 
    }else{
        document.writeln(i+"Impar<br>")
    }
}
document.writeln("<br>EJERCICIO INTEGRADOR<br>")
document.writeln("10 PRIMEROS MÚLTIPLOS<br>")
let number = parseInt(prompt("Ingresa el número: "))
document. writeln("El número elegido es "+number+"<br>")
for (let i=0;i<=10;i=i+1){
    document.writeln(i*number)
}