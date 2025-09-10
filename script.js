const pResultado = document.getElementById('pResultado')
let operacionActual
let orden = 1
let num1
let num2
let resultadoMostrado = false
let memoria = null 

function MostrarCalculo(num, operacion)
{
    if (operacion == null) {
        if (resultadoMostrado) {
            pResultado.textContent = ""
            resultadoMostrado = false
        }
        pResultado.textContent += num
    }
    else {
        if (orden == 1) {
            num1 = Number(pResultado.textContent)
            orden = 2
        }
        pResultado.textContent = ""
        operacionActual = operacion
        resultadoMostrado = false
    }
}

function Resolver()
{
    if (orden == 2) {
        num2 = Number(pResultado.textContent)
        orden = 1
    }

    switch(operacionActual){
        case "sumar": 
            pResultado.textContent = num1 + num2;
            break;
        case "restar":
            pResultado.textContent = num1 - num2;
            break;
        case "mult":
            pResultado.textContent = num1 * num2;
            break;
        case "dividir":
            if (num2 === 0){
                pResultado.textContent = "NO SE PUEDE DIVIDIR POR 0"
                return
            }
            pResultado.textContent = num1 / num2;
            break;
        default:
            pResultado.textContent = "FALTA SELECCIONAR OPERACIÓN";
            return;
    }

    resultadoMostrado = true
}

function Borrar()
{
    if (resultadoMostrado) {
        pResultado.textContent = ""
        resultadoMostrado = false
        return
    }
    pResultado.textContent = pResultado.textContent.slice(0, -1)
}

function GuardarResultado()
{
    if (pResultado.textContent !== "") {
        memoria = Number(pResultado.textContent)
        resultadoMostrado = true 
    }
}

function IngresarResultado()
{
    if (memoria !== null) {
        if (resultadoMostrado) {
            pResultado.textContent = ""
            resultadoMostrado = false
        }
        pResultado.textContent += memoria
    }
}

