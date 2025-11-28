export const caesarEncrypt = (text, key) => {
  let result = "";
  for (let i = 0; i < text.length; i++) {
    result += String.fromCharCode((text.charCodeAt(i) + key) % 256);
  }
  return result;
};

export const caesarDecrypt = (text, key) => {
  let result = "";
  for (let i = 0; i < text.length; i++) {
    result += String.fromCharCode((text.charCodeAt(i) - key) % 256);
  }
  return result;
};
