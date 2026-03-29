
const reverse = (str) => {
    return (str.toString()).split('').reverse().join('');
}

const toBinary = (str = '') => {
    return (str.toString()).split('').map(char => char.charCodeAt(0).toString(2));
}

module.exports.reverse = reverse;
module.exports.toBinary = toBinary;