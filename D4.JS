/* ESERCIZIO 1
 Scrivi una funzione di nome "area", che riceve due parametri (l1, l2) e calcola l'area del rettangolo associato.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
const area = function(I1, I2){
  return  I1 * I2
}
console.log(area(5, 9))

/* ESERCIZIO 2
 Scrivi una funzione di nome "crazySum", che riceve due numeri interi come parametri.
 La funzione deve ritornare la somma dei due parametri, ma se il valore dei due parametri è il medesimo deve invece tornare
 la loro somma moltiplicata per tre.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
const crazySum = function(a, b){
    if(a === b){
        return (a+ b) * 3
    }
    return a + b
}
console.log(crazySum(2, 2))
console.log(crazySum(2, 5))

/* ESERCIZIO 3
 Scrivi una funzione di nome "crazyDiff" che calcola la differenza assoluta tra un numero fornito come parametro e 19.
 Deve inoltre tornare la differenza assoluta moltiplicata per tre qualora il numero fornito sia maggiore di 19.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
const crazyDiff = function(n){
    const differenza = Math.abs (n - 19)
    if( n > 19 ){
        return differenza * 3 
    } return differenza
}
console.log(crazyDiff(19))
console.log(crazyDiff(20))
console.log(crazyDiff(50))

/* ESERCIZIO 4
 Scrivi una funzione di nome "boundary" che accetta un numero intero n come parametro, e ritorna true se n è compreso tra 20 e 100 (incluso) oppure
 se n è uguale a 400.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
const boundary = function(n){
    if( n >= 20 && n<= 100){
        return true
    } else if( n === 400){
        return false
    }
}
console.log(boundary(30))
console.log(boundary(400))


/* ESERCIZIO 5
 Scrivi una funzione di nome "epify" che accetta una stringa come parametro.
 La funzione deve aggiungere la parola "EPICODE" all'inizio della stringa fornita, ma se la stringa fornita comincia già con "EPICODE" allora deve
 ritornare la stringa originale senza alterarla.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
const epify = function(str){
    if(str.startsWith("EPICODE")){
        return str 
    } 
    return "EPICODE" + str
}
console.log(epify(" ciao"))
console.log(epify("EPICODE ciao"))

/* ESERCIZIO 6
 Scrivi una funzione di nome "check3and7" che accetta un numero positivo come parametro. La funzione deve controllare che il parametro sia un multiplo
 di 3 o di 7. (Suggerimento: usa l'operatore modulo)
*/

/* SCRIVI QUI LA TUA RISPOSTA */
const check3and7 = function(n){
    if( n % 3 === 0 || n % 7 === 0){
        return true
    }
    return false
}
console.log(check3and7(20))
console.log(check3and7(35))
console.log(check3and7(15))
console.log(check3and7(6))

/* ESERCIZIO 7
 Scrivi una funzione di nome "reverseString", il cui scopo è invertire una stringa fornita come parametro (es. "EPICODE" --> "EDOCIPE")
*/

/* SCRIVI QUI LA TUA RISPOSTA */
const reverseString = function(str){
    return str.split("").reverse().join("")
}
console.log(reverseString("EPICODE"))


/* ESERCIZIO 8
 Scrivi una funzione di nome "upperFirst", che riceve come parametro una stringa formata da diverse parole.
 La funzione deve rendere maiuscola la prima lettera di ogni parola contenuta nella stringa.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
const upperFirst = function(str){
    const parole = str.split("str")
    const result = []
   
    for( let i = 0; i < parole.length; i++){
        const parola = parole[i]
        const maiuscola = parola[0].toUpperCase() + parola.slice(1)
        result.push(maiuscola)
    } 
      return result.join(" ")
}
   console.log(upperFirst("ciao  come  state?"))
/* ESERCIZIO 9
 Scrivi una funzione di nome "cutString", che riceve come parametro una stringa. La funzione deve creare una nuova stringa senza il primo e l'ultimo carattere
 della stringa originale.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const cutString = function(str){
    return str.slice(1, -1)

}
console.log(cutString("ciao"))


/* ESERCIZIO 10
 Scrivi una funzione di nome "giveMeRandom", che accetta come parametro un numero n e ritorna un'array contenente n numeri casuali inclusi tra 0 e 10.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
 const giveMeRandom = function (n){
    const result = []
    for( let i = 0; i< n; i++){
        const numerocasuale = Math.floor(Math.random())*11
    } return result
 }
 console.log(giveMeRandom(9))
 console.log(giveMeRandom(5))