var num1 = prompt ("ingresa el numero 1")
var num2 = prompt ("ingresa el numero 2")

var resta = num1-num2;

if (resta > 0){
    console.log("es mayor a 0")
    let imparPar = resta % 2;
    
    if (imparPar==0){
        console.log("es Par")
    }else{
        console.log("es impar")
    }

} else{
    console.log("es menor o igual a cero")
}