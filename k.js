const {add, sub, xor, flip, ROTR, RSHIFT } = require('./src/maths.js');
const {toBinary, reverse} = require('./src/strings.js');

const hash = (input = '') => {
    data=(toBinary(input)).join('');
    // if data !multiple(256) add non random data
    x=0;
    while (data.length % 256 != 0) {
        data+=xor(data[x], data[data.length-1-x]); // instead of appending a 1 then a fuck load of zeros
        x++
    }
    // we need to replace the last few chars of this string with the length in binary
    append=toBinary(data.length).join('');
    data=data.slice(0,data.length-append.length)+append;

    // create blocks of 256 bits

    blocks=data.match(/.{1,256}/g);
    number=blocks.length;
    // expanded are going to be "expanded" blocks
    expanded=[]

    for (i=0;i<blocks.length;i++) {
        chunks=(blocks[i]).match(/.{1,16}/g); // goal: each chunk to be 256 instead of 16
        for (j=0;j<chunks.length;j++) {
            chunk=chunks[j];
                chunk+=ROTR(chunk, 5); // 32
                chunk+=reverse(chunk); // 64;
                chunk=ROTR(chunk, 3); // still 64 wanted to move shit
                chunk+=RSHIFT(flip(chunk), 16); //128
                chunk+=reverse(ROTR(chunk,7)); //128
                x=0;
                while (chunk.length<256) {
                    chunk+=xor(chunk[x], chunk[chunk.length-1-x]);
                    x++
                }
            expanded.push(chunk)
        }
    }

    expanded=expanded.join(''); // combined all "expanded" blocks

    // lossy compression

    blocks=expanded.match(/.{1,32}/g);
    while (blocks.length>32) {
        half1=[];
        half2=[];

        // fill each half
        for (i=0;i<blocks.length;i+=2) {
            half1.push(blocks[i]);
        }
        for(i=1;i<blocks.length;i+=2) {
            half2.push(blocks[i]);
        }

        // scramble half one based on data in half two
        blocks=[];
        for (i=0;i<half1.length;i++) {
            a=ROTR(half1[i], 3);
            b=RSHIFT(half2[i], 7);
            c=reverse(half2[i]);
            d=flip(half2[i])
            e=xor(half2[i],c);
            f=add(d,e);
            g=sub(f, b);
            done=xor(a,g);
            blocks.push(done);
        }
    }

    blocks=blocks.join('').match(/.{1,16}/g);
    buffer=[];
    backup=[];

    // buffer is a "message"
    // backup is that keypad

    for (i=0; i < blocks.length;i++) {
        buffer.push(blocks[i].slice(0,8));
        backup.push(ROTR(blocks[i].slice(8), (i%8)+1));
    }
    digest=[];
    for (i=0;i<buffer.length;i++) {
        segment=buffer[i];
        for(x=0;x<backup.length;x++) {
            // just a couple of steps to create
            // our digest of 512 chars
            a=ROTR(segment,5)
            b=RSHIFT(backup[x],4)
            segment=ROTR(xor(a,b), 7);
        }
        digest.push(segment);
    }
    str=(digest.map(byte => String.fromCharCode(parseInt(byte, 2)))).join('');
    hex=(digest.map(byte => (parseInt(byte, 2)).toString(16))).join('');
    return { digest: digest, hash: number+'k'+hex, string: str};
}

const time = (a) => {
    let start=Date.now();
    hex=k.hash(a);
    t=Date.now()-start;
    return [t, hex ];
}

module.exports.time=time;
module.exports.hash= hash;