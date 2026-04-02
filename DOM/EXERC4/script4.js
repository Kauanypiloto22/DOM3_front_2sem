var itensLista = document.getElementsByTagName("li");

document.getElementById("btnPrimeiroCurso").
addEventListener("click",function() {
  
    document.getElementById("inputPrimeiroCurso").
value = itensLista[0].textContent;

});

document.getElementById("bntSegundoCurso").
addEventListener("click", function() {
    
    document.getElementById("inputSegundoCurso").
value = itensLista[0].textContent;

});

document.getElementById("bntTerceiroCurso").
addEventListener("click", function() {
    
    document.getElementById("inputTerceiroCurso").
value = itensLista[0].textContent;

});

let primeiro = document.querySelector("li").textContent;

document.getElementById("resultado").value = primeiro;