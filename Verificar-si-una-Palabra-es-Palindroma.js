// Función que verifica si una palabra es palíndroma
function esPalindroma(palabra) {
    console.log(`\n--- Verificación de Palíndromo: "${palabra}" ---`);
    
    // Limpiar y normalizar la palabra (a minúsculas y sin espacios)
    const palabraLimpia = palabra.toLowerCase().replace(/ /g, '');
    
    // Lista (array de caracteres) de la palabra
    const caracteres = palabraLimpia.split('');
    const longitud = caracteres.length;
    
    // 1. Bucle for para comparar la primera mitad con la segunda
    for (let i = 0; i < longitud / 2; i++) {
        // 2. Bucle condicional (if)
        if (caracteres[i] !== caracteres[longitud - 1 - i]) {
            console.log(`Resultado: No es palíndroma. (Fallo en la posición ${i})`);
            
            // Ejemplo de tupla (simulada) de resultado negativo
            return ["No", palabra]; 
        }
    }
    
    console.log("Resultado: ✅ ¡Es palíndroma!");
    
    // Ejemplo de tupla (simulada) de resultado positivo
    return ["Si", palabra]; 
}

// Llamadas a la función
esPalindroma("oso");
esPalindroma("reconocer");
esPalindroma("programacion");

// Ejemplo de uso de diccionario (para el reporte final, por ejemplo)
const reporte = {
    palabra1: esPalindroma("radar"),
    palabra2: esPalindroma("computadora")
};
console.log("\nReporte de Palíndromos:");
console.log(reporte);