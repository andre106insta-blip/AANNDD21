
// Worker for Vanity Address generation
importScripts('https://cdn.jsdelivr.net/npm/bitcoinjs-lib@6.1.5/dist/bitcoinjs-lib.min.js');

let count = 0;
onmessage = function(e) {
    const prefix = e.data.prefix;
    const bitcoin = this.bitcoinjs;
    while (true) {
        const keyPair = bitcoin.ECPair.makeRandom();
        const { address } = bitcoin.payments.p2pkh({ pubkey: keyPair.publicKey });
        count++;
        if (address.startsWith(prefix)) {
            const wif = keyPair.toWIF();
            postMessage({ found: true, address: address, wif: wif });
            break;
        }
        if (count % 1000 === 0) {
            postMessage({ found: false, count: count });
        }
    }
};
