// const affichage= document.querySelector('.affichage');
//    const btns= document.querySelectorAll('button');
//    const input= document.querySelectorAll('input');
//    const infoTxt= document.querySelector('.info-txt');

// const today= new Date();
// const nextWeek= new Date(today.getTime()+7 * 24 * 60 * 60 * 1000);

//    let day= ('0' + nextWeek.getDate()).slice(-2);
//    let month= (('0'+ (nextWeek.getMonth() +1)).slice(-2));
//    let year= nextWeek.getFullYear();
//    document.querySelector('input[name="cookieExpire"]').value=`${year}-${month}-${day}`;

  

//    btns.forEach(btn =>{
//         btn.addEventListener('click' ,actionBouton);
//    });

//    function actionBouton(e){
//     e.preventDefault();

//     const nom = document.querySelector('input[name="cookieName"]').value.trim();
//     const Valeur= document.querySelector('input[name="cookieValue"]').value;
//     let dateInput = document.querySelector('input[name="cookieExpire"]').valueAsDate;

//     if (!dateInput){
//         dateInput = new Date();
//         dateInput.setDate(dateInput.getDate()+7);
//     }

//     const action =e.target.dataset.cookie;

//     if (action=== "creer") {
//         creerCookie(nom,valeur,dateInput);
//     }else{
//         afficherCookie();
//     }
//    }

//    function creerCookie(nom,valeur,exp) {
//     if (!nom) {
//         infoTxt.innerText ="nom obligatoire";
//         return;
//     }

//     const data ={
//         valeur:valeur,
//         expire: exp.toISOString()
//     };

//     localStorage.setItem(nom, JSON.stringify(data));
//     infoTxt.innerText=`Elément "${nom}" créé`;
//     afficherCookie();
//    }

//    function afficherCookie(){
//         affichage.innerHTML= "";

//         if(localStorage.length===0){
//             infoTxt.innerText= 'La liste est vide';
//             return;
//         }

//         infoTxt.innerText = "Clique sur un element pour le supprimer";

//         for (let i =0;i< localStorage.length;i++){
//             const key= localStorage.key(i);
//             const data = JSON.parse(localStorage.getItem(key));
//             const dataExpire = new Date(data.expire);

//             const li = document.createElement('li');
//             li.textContent = `Nom : ${key} | Valeur :${data.valeur} | Expire le : ${dataExpire.toLocalDateString('fr-FR')}`;
//             affichage.appendChild(li);

//             li.addEventListener('click', () => {
//                 localStorage.removeItem(key);
//                 li.remove();
//             });
//         }
//    }

// //         let nvObj= {};
// //         input.forEach(input=>{
// //             let attrName= input.getAttribute('name');
// //             let attrValeur=
// //             attrName !== "cookieExpire" ? input.value : input.valueAsDate;
// //             nvObj[attrName]= attrValeur;

// //         })

// //         let description= e.target.getAttribute('data-cookie');

// //         if(description=== 'creer'){
// //             creerCookie(nvObj.cookieName,
// //                 nvObj.cookieValue, nvObj.cookieExpire)
// //         }else if(description=== "toutAfficher"){
// //             listeCookies();
// //         }
// //    }

// //    function creerCookie(name, value, exp){

// //     infoTxt.innerText= "";
// //     affichage.innerHTML= "";
// //     affichage.childNodes.forEach(child=>{
// //         child.remove();
// //     })

// //     let cookies= document.cookie.split(';');
// //     cookies.forEach(cookie =>{
// //         cookie= cookie.trim();

// //         let formatCookie= cookie.split('=');

// //         if(formatCookie[0] === encodeURIComponent(name)){
// //            dejaFait= true; 
// //         }

// //     })

// //     if(dejaFait){
// //         infoTxt.innerText= "Le nom est déja utilisé";
// //         dejaFait=false;
// //         return;
// //     }

// //     if(name.length=== 0){
// //         infoTxt.innerText= `Impossible de créer
// //         un cookie sans nom.`;
// //         return;
// //     }

// //     document.cookie= `${encodeURIComponent(name)}=\
// //     ${encodeURIComponent(value)};expire=${exp.toUTCString()}`;
// //     let info= document.createElement('li');
// //     info.innerText=`Cookie ${name} crée.`;
// //     affichage.appendChild(info);
// //     setTimeout(() => {
// //         info.remove();
// //     }, 1500);
// //    }

// //    function listeCookies(){
// //     let cookies = document.cookie.split(';');
// //     if(cookie.join()===''){
// //         infoTxt.innerText = 'La liste de cookies est vide';
// //         return;
// //     }
// //     affichage.innerText= "";

// //     cookies.forEach(cookie =>{

// //         cookie=cookie.trim();
// //         let formatCookie= cookie.split('=');

// //         infoTxt.innerText= 'cliquer sur le nom pour supprimer.';

// //         let item= document.createElement('li');
// //         item.innerText= `Nom :${decodeURIComponent(formatCookie[0])},\
// //         Valeur/ ${decodeURIComponent(formatCookie[1])}`;
// //         affichage.appendChild(item);

// //         item.addEventListener('click' , () => {
// //             document.cookie= `${formatCookie[0]}=; expires=${newDate(0)}`
// //                 item.innerText= `Cookie ${formatCookie[0]} supprimé.`;
// //                 setTimeout(()=> {
// //                     item.remove();
// //                 }, 1000);
// //             })
// //         })
// //     }

const affichage = document.querySelector('.affichage');
const btns = document.querySelectorAll('button');
const infoTxt = document.querySelector('.info-txt');

// Date par défaut : +7 jours
const today = new Date();
const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);

const day = ('0' + nextWeek.getDate()).slice(-2);
const month = ('0' + (nextWeek.getMonth() + 1)).slice(-2);
const year = nextWeek.getFullYear();

document.querySelector('input[name="cookieExpire"]').value = `${year}-${month}-${day}`;

// Événements boutons
btns.forEach(btn => {
    btn.addEventListener('click', actionBouton);
});

function actionBouton(e) {
    e.preventDefault();

    const nom = document.querySelector('input[name="cookieName"]').value.trim();
    const valeur = document.querySelector('input[name="cookieValue"]').value;
    let dateInput = document.querySelector('input[name="cookieExpire"]').valueAsDate;

    if (!dateInput) {
        dateInput = new Date();
        dateInput.setDate(dateInput.getDate() + 7);
    }

    const action = e.target.dataset.cookie;

    if (action === "creer") {
        creerCookie(nom, valeur, dateInput);
    } else {
        afficherCookie();
    }
}

function creerCookie(nom, valeur, exp) {
    if (!nom) {
        infoTxt.innerText = "Nom obligatoire";
        return;
    }

    const data = {
        valeur: valeur,
        expire: exp.toISOString()
    };

    localStorage.setItem(nom, JSON.stringify(data));
    infoTxt.innerText = `Élément "${nom}" créé`;
    afficherCookie();
}

function afficherCookie() {
    affichage.innerHTML = "";

    if (localStorage.length === 0) {
        infoTxt.innerText = "La liste est vide";
        return;
    }

    infoTxt.innerText = "Clique sur un élément pour le supprimer";

    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        const data = JSON.parse(localStorage.getItem(key));
        const dataExpire = new Date(data.expire);

        const li = document.createElement('li');
        li.textContent = `Nom : ${key} | Valeur : ${data.valeur} | Expire le : ${dataExpire.toLocaleDateString('fr-FR')}`;

        affichage.appendChild(li);

        li.addEventListener('click', () => {
            localStorage.removeItem(key);
            li.remove();
        });
    }
}
