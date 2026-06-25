function convert(){
    let opc, val, tot;

    opc=parseInt(document.getElementById("opt1").value);
    val=parseFloat(document.getElementById("val1").value);
    switch(opc){
        case 1:
            tot=val/5.90;
            result.innerHTML=("Seu valor convertido é: €" + tot);
            break;
        case 2:
            tot=val/5.20;
            result.innerHTML=("Seu valor convertido é: US$" + tot);
            break;

            default:
                result.innerHTML="Opção inválida";
    } 
}