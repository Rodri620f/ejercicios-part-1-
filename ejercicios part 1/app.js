// ejercicio 1: ¿cuàl es mayor ?
function cualEsMayor (a, b){
    return (a > b ) ? a : b;
    /*if (a > b){
        return a;
    }
    else{
        return b;
    }*/
}
let mayor = cualEsMayor(10 , 5);
console.log(mayor);

// ejercicio 2
function nombreResolucion(ancho , alto){
    if (ancho > 7680 && alto > 4320){
        return "8k";
    }

    else if (ancho > 3840 && alto > 2160){
        return "4k";
    }
    else if (ancho > 2560 && alto > 1440){
        return "WQHD";
    }
    else if (ancho >= 1920 && alto >= 1080){
        return "FHD";
    }
     else if (ancho >= 1280 && alto >= 720){
        return "HD";
     }
}