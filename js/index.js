
let imgbox = document.getElementById("imgbox")
let qrimg = document.getElementById("qrimg")
let qrtext = document.getElementById("qrtext")
let generate = document.getElementById("generatebtn")


generate.addEventListener("click", ()=>{

    let qrtextval = qrtext.value

    if (qrtextval.trim() === ""){
        alert("Enter something");
        return;
    }

    console.log(qrimg.src);
    qrimg.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + qrtextval

    imgbox.classList.remove("hidden")
})


// function generateQr() {

//     let qrtextval = qrtext.value

//     if (qrtextval.trim() === ""){
//         alert("Enter something");
//         return;
//     }

//     console.log(qrimg.src);
//     qrimg.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + qrtextval

//     imgbox.classList.remove("hidden")

// }


// when starts to type imgbox will hide

qrtext.addEventListener("input", ()=>{
     if (qrtext.value.trim() === "") {
        imgbox.classList.add("hidden");
    }
})


// this works when user deletes the input field val
// setInterval(() => {
//         if(qrtext.value.trim() === ""){
//             imgbox.classList.add("hidden")
//         }
//     }, 1000);



