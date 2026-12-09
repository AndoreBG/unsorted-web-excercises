/*
4º Semestre de Jogos Digitais - Noturno, Primeira turma de 2024
André Bolandim Gorzoni, RA 0040962413010
Miguel Arcanjo Pellizzari Baldo, RA 0040962413035
Leonardo Trevisan, RA 0040962413049
*/

const numeroMax = 10;
let numerosFinal = "";

for (let i = 0; i < numeroMax; i++) {
    numerosFinal += (i + 1);

    numeroMax != i + 1 ?  numerosFinal += ", " : numerosFinal += "." // verifica se i != numeroMax, 
}                                                                   // tem que ser i + 1 para sempre olhar no próximo valor                                                                
                                                                   // já que quando i == numeroMax, sai do for()
console.log(numerosFinal);