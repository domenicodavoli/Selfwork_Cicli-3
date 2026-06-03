let numero;

do {
    numero = Number (prompt(`Inserire il numero corrispondente alla bevanda desiderata. 1 - Acqua. 2 - Coca Cola. 3 - Birra`))

    switch (numero) {
        case 1:
            console.log(`È stata selezionata l'acqua`);
            break;
        case 2:
            console.log(`È stata selezionata la Coca Cola`);
            break;
        case 3:
            console.log(`È stata selezionata la birra`);
            break;
        default:
            console.log(`Valore non trovato. Riprovare`);
    }
} while (numero < 1 || numero > 3 || isNaN(numero));