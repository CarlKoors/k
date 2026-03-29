
const reverse = (str) => {
    return str.split('').reverse('').join('');
}

const setCharAt = (str, at, char) => {
    if ( Number(at) +1 > str.length) return str;
    if (Number(at) == 0) at=1
    return str.substring(0, at) + char + str.substring(at+1);
}

const ROTR = (str, amount) => {
    return str.substring(str.length-amount)+str.substring(0,str.length-amount);
}

const RSHIFT = (str, amount) => {
    return '0'.repeat(amount)+str.substring(str.length-amount);
}

const XOR = (chunk1, chunk2) => {
    chunk1=reverse(chunk1);
    chunk2=reverse(chunk2);
    output='';
    for (i=0;i<chunk1.length;i++) {
        if (chunk1[i]==chunk2[i]) {
            output+='0'
        } else {
            output+='1';
        }
    }
    return reverse(output);
}
module.exports.XOR = XOR;
module.exports.ROTR = ROTR;
module.exports.SHIFT = RSHIFT;
module.exports.setCharAt =setCharAt;
module.exports.reverse =reverse;




module.exports.add = (a, b) => {
    a=reverse(a);
    b=reverse(b);
    c='';
    length=a.length;
    if (length != b.length) return 'Both Values must be equal lengths';
    for (i=0;i<length;i++) {
        c+='' + Number(Number(a[i])+Number(b[i]));
    }
    c=c.split('').map(Number);
    for (i=0;i<c.length;i++) {
        if (c[i] > 1) {
            if(c[i]==2) c[i] = 0;
            if(c[i]==3) c[i] = 1;
            if(c[i+1] == undefined) c.push(0);
            c[i+1]+=1;
        }
    }
    return reverse(c.join(''));
}


//                          first     second
module.exports.subtract = (minuend, subtrahend) => {
    minuend=reverse(minuend);
    subtrahend=reverse(subtrahend);
    string='';
    if ( minuend.length != subtrahend.length) return 'Both values must be same length.';
    length = Number(minuend.length);
    for ( i=0 ; i <  length ; i++) {
        if ( Number(minuend[i]) > Number(subtrahend[i]) ) {
            string+='1';
        } else if ( minuend[i] == subtrahend[i] ) {
            string+='0';
        } else if ( Number(minuend[i]) < Number(subtrahend[i]) ) {
            string+='1';
            for ( x=0 ; x < length - i ; x++) {
                if ( Number(minuend[i+x]) == 1 ) {
                    for ( y=x ; y > 0 ; y--) {
                        minuend=setCharAt(minuend, i+y, '1'); 
                    }
                    minuend=setCharAt(minuend, i+x, '0');
                    x=length+99;
    }}}}
    return reverse(string);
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