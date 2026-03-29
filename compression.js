const { toBinary, reverse } = require('./src/strings.js');
const { ROTR } = require('./src/maths.js');

const main = (data) => {
  binaryArray = toBinary(data);
  newArray=[];
  for (i=0;i<binaryArray.length;i++) {
    block = binaryArray[i];
    data='0'.repeat(8-block.length)+block
    newArray.push(reverse(data));
  }

  return newArray;
}

// [digits;skips-length]

module.exports.main = main;