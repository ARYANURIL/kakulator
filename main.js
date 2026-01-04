// function angka(angka) {
//     if (display.innerText == "0") {
//         display.innerText = angka;
//     } else {
//         display.innerText += angka;
//     }
// }

// function angka2(angka) {
//     if (display.innerText == "0") {
//         display.innerText = angka;
//     } else {
//         display.innerText += angka; 
//     }
// }

 let layar = document.getElementById ('display')
 function masukkanKeLayar(nilai) {
    if (layar.innerText === '0') {
        layar.innerText = nilai;
    } else {
        layar.innerText += nilai;
    }
 }

 function angka(n) {
    if (n === undefined) {
        layar.innerText = '0';
    } else {
        masukkanKeLayar(n);
    }
 }

 function angka2(n) {
    masukkanKeLayar(n);
 }

 function angka3(n) {
    masukkanKeLayar(n);
 }

 function nol() {
    masukkanKeLayar('0');
 } 

 function titik() {
    if (!layar.innerText.includes('.')) {
        layar.innerText += '.';
    }
 }

 function garismiring() {
    layar.innerText += '/';
 }

 function kali() {
    layar.innerText += '*';
 }

 function kurang() {
    layar.innerText += '-';
 }

 function tambah() {
    layar.innerText += '+'; 
 } 
 
 function DEL() {
    if (layar.innerText.length > 1) {
        layar.innerText = layar.innerText.slice (0, -1);
    } else {
        layar.innerText = '0';
    }
 }

 function sama_dengan() {
    try {
        layar.innerText = eval(layar.innerText);
    } catch (e) {
        layar.innerText = "Error"
    }
 }