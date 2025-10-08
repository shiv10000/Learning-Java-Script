function createOrder(price){
    if(price>90){
        function makeOrder(price){
            return `Your order of rupees ${price} is done`;
        }
        return makeOrder(price);
    }
    else{
        return 'get out'
    }
}

let price = 100;
let send = createOrder(price);
console.log(send);