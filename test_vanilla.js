const crypto = require('crypto');

// Remplacez ces valeurs par vos vraies clés Vanilla Pay
const PUBLIC_KEY = "b240652f366a0a2d657152f5ec1c5ccff8e85b63a978d18b8f";
const PRIVATE_KEY = "c1059fe3bc237e9afd17e5762d4de44a5a80472cc953f388b7";

console.log("=== Diagnostic complet des clés ===");
console.log("Longueur de la clé publique:", PUBLIC_KEY.length);
console.log("Longueur de la clé privée:", PRIVATE_KEY.length);

// Fonction pour crypter en TripleDES
function encrypt3DES(data, key) {
    try {
        let des_iv = Buffer.from("0000000000000000", 'hex');
        let cipher = crypto.createCipheriv('des-ede3-cbc', Buffer.from(key.substr(0, 24)), des_iv);
        let encrypted = cipher.update(data);
        encrypted = Buffer.concat([encrypted, cipher.final()]);
        return encrypted.toString('hex');
    } catch (e) {
        console.error('Erreur cryptage:', e);
        throw e;
    }
}

// Fonction pour décrypter en TripleDES
function decrypt3DES(data, key) {
    try {
        let des_iv = Buffer.from("0000000000000000", 'hex');
        let encryptedText = Buffer.from(data, 'hex');
        let decipher = crypto.createDecipheriv('des-ede3-cbc', Buffer.from(key.substr(0, 24)), des_iv);
        let decrypted = decipher.update(encryptedText);
        decrypted = Buffer.concat([decrypted, decipher.final()]);
        return decrypted.toString();
    } catch (e) {
        console.error('Erreur décryptage:', e);
        throw e;
    }
}

// Données de test
const testData = {
    unitemonetaire: 'Ar',
    adresseip: '127.0.0.1',
    idpanier: 'TEST_001',
    montant: '1000',
    nom: 'Test User',
    email: 'test@example.com',
    reference: 'TEST_REF_001'
};

const jsonString = JSON.stringify(testData);

console.log('\n=== Test 1: Cryptage avec clé publique, décryptage avec clé privée ===');
try {
    const encrypted = encrypt3DES(jsonString, PUBLIC_KEY);
    const decrypted = decrypt3DES(encrypted, PRIVATE_KEY);
    console.log('✅ Succès!');
} catch (e) {
    console.log('❌ Échec:', e.message);
}

console.log('\n=== Test 2: Cryptage avec clé publique, décryptage avec clé publique ===');
try {
    const encrypted = encrypt3DES(jsonString, PUBLIC_KEY);
    const decrypted = decrypt3DES(encrypted, PUBLIC_KEY);
    console.log('✅ Succès!');
} catch (e) {
    console.log('❌ Échec:', e.message);
}

console.log('\n=== Test 3: Cryptage avec clé privée, décryptage avec clé privée ===');
try {
    const encrypted = encrypt3DES(jsonString, PRIVATE_KEY);
    const decrypted = decrypt3DES(encrypted, PRIVATE_KEY);
    console.log('✅ Succès!');
} catch (e) {
    console.log('❌ Échec:', e.message);
}

console.log('\n=== Test 4: Cryptage avec clé privée, décryptage avec clé publique ===');
try {
    const encrypted = encrypt3DES(jsonString, PRIVATE_KEY);
    const decrypted = decrypt3DES(encrypted, PUBLIC_KEY);
    console.log('✅ Succès!');
} catch (e) {
    console.log('❌ Échec:', e.message);
}