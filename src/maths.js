
const ROTR = (str, amount) => {
    return (str.toString()).slice(str.length-amount)+(str.toString()).slice(0,str.length-amount);
}

const RSHIFT = (str, amount) => {
    return '0'.repeat(amount)+(str.toString()).slice(str.length-amount);
}

const flip = (str) => {
    return (str.toString()).split('').map(char => ~(char) +2 ).join('');
}

const xor = (a, b) => {
    return (a.toString()).split('').map((char, i) => char ^ b[i]).join('');
}

const add = (a, b, modulus) => {
    a=parseInt(a,2);
    b=parseInt(b,2);
    buffer='1'.repeat(modulus);
    buffer=parseInt(buffer, 2);
    c=(a+b);
    if(buffer<c) c=(c-buffer).toString(2);
    while (c.length<modulus) c='0'+c;
    return c;
}

const sub = (a, b) => {
    length=a.length;
    if(b.length>length) length=b.length;
    a=parseInt(a,2);
    b=parseInt(b,2);
    c=(a-b);
    while (c.length) c='0'+c;
    return c;
}
module.exports.majority = (a, b, c) => {
    string='';

    for ( i=0 ; i < a.length ; i++ ) {
        zeros=0;
        ones=0;
        if (a[i]==1) ones+=1;
        if (b[i]==1) ones+=1;
        if (c[i]==1) ones+=1;
        if (a[i]==0) zeros+=1;
        if (b[i]==0) zeros+=1;
        if (c[i]==0) zeros+=1;
        if (ones>zeros) string+='1';
        if (zeros>ones) string+='0';
    }
    return string;
}


module.exports.sigmaZero = (a) => {
    r1 = ROTR(a, 2);
    r2 = ROTR(a, 13);
    r3 = ROTR(a, 22);
    return XOR(XOR(r1, r2), r3);
}

module.exports.sigmaOne = (e) => {
    r1 = ROTR(e, 6);
    r2 = ROTR(e, 11);
    r3 = ROTR(e, 25);
    return XOR(XOR(r1, r2), r3);
}



module.exports.xor = xor;
module.exports.ROTR = ROTR;
module.exports.RSHIFT = RSHIFT;
module.exports.flip = flip;
module.exports.add = add;
module.exports.sub = sub;