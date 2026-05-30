$(document).ready(function () {
    setTimeout(() =>{
        let meuElemento = $('#alert-simples');
        const alert = bootstrap.Alert.getOrCreateInstance(meuElemento);
        alert.close();
        
    },3000);
});