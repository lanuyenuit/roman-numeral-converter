handleConvert = () => {
  const input = Number(document.getElementById('integer-input').value);
  const result = document.getElementById('result');
  result.textContent = toRoman(input);
  result.style.display = 'block';
}

toRoman = (num) => {
  if (num <0 || num > 3999) {
    return 'Input must be between 0 and 3999';
  }
  const pairs = [
    [1000, 'M'],
    [900, 'CM'],
    [500, 'D'],
    [400, 'CD'],
    [100, 'C'],
    [90, 'XC'],
    [50, 'L'],
    [40, 'XL'],
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],    
    [1, 'I']
  ];
  let result = "";
  
  for ( let [value, symbol] of pairs ) {
    while (num >= value) {
      result += symbol;
      num -= value;
    }
  }
  return result;
}