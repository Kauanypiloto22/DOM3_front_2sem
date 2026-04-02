var itensLista = document.getElementsByTagName("li");

document.getElementById("btnPrimeiro").
addEventListener("click",function() {
  
    document.getElementById("inputPrimeiro").
value = itensLista[0].textContent;

});

document.getElementById("bntSegundo").
addEventListener("click", function() {
    
    document.getElementById("inputSegundo").
value = itensLista[0].textContent;

});

document.getElementById("bntTerceiro").
addEventListener("click", function() {
    
    document.getElementById("inputTerceiro").
value = itensLista[0].textContent;

});

document.getElementById("bntQuarto").
addEventListener("click", function() {
    
    document.getElementById("inputQuarto").
value = itensLista[0].textContent;

});

let primeiro = document.querySelector("li").textContent;

document.getElementById("resultado").value = primeiro;