function addition(a,b){
    return a+b;
}

function sub(a,b){
    return a-b;
}

function mul(a,b){
    return a*b;
}

function div(a,b){
    if(b==0){
        return;
    }else{
        return a/b;
    }
}

module.exports = { addition, sub, mul, div};    