let arr = ["London","New york","Paris","paris","Berlin"];
let newCities = [];
for(let i = 0 ; i<arr.length;i++){
    if(arr[i]==="Paris" || arr[i]==="paris"){
        continue;
       
    }
    else{
        newCities.push(arr[i]);
    }
}
console.log(newCities );
