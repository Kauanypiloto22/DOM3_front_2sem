document.getElementsByClassName("btnAviso").addEventListener("click", function() {

    var texto = document.getElementsByClassName("aviso");

    document.getElementsByClassName("inputAviso").value = texto.textContent;

});