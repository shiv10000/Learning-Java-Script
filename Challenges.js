let ing = ["Pakoda","Nasta","Chai","pakwan"];
let newing = []
for(let i = 0;i<ing.length;i++){
    if(ing[i]!=="Chai"){
      newing[i] = ing[i];
    }
    else{
        break;
    }
}
console.log(newing);
