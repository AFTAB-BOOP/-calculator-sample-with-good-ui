    var rslt = document.getElementById("input");

function calcu(number) {

    rslt.value += number;
} 



function calculat() {
    var final_nmbr = rslt.value;
    // alert(final_rslt);
    var  final_rslt = eval(final_nmbr);
    rslt.value = final_rslt;
}

function clr() {
    rslt.value = "";
}

function dle() {
    rslt.value = rslt.value.slice(0,-1)
}