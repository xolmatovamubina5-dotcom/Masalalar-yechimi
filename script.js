function checkNumber(n) {
    if (n > 0) {
        return "Musbat";
    } else if (n < 0) {
        return "Manfiy";
    } else {
        return "0";
    }
}

console.log(checkNumber(5));   // Musbat bo‘lishi kerak
console.log(checkNumber(-3));  // Manfiy bo‘lishi kerak
console.log(checkNumber(0));   // 0 bo‘lishi kerak
