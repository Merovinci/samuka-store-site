const K = "Sk!9v#Q2";
const text = process.argv[2];
if (!text) throw new Error('Uso: npm run mask -- "texto a mascarar"');
const out = Buffer.from(Buffer.from(text).map((b, i) => b ^ K.charCodeAt(i % K.length))).toString("base64");
console.log(`unmask("${out}")`);
