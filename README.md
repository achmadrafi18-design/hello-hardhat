# Bukti Setup: Remix IDE + Hardhat 3 (WSL2)

| | |
|---|---|
| Nama | **(isi)** |
| NIM | **(isi)** |

> Output di bawah berasal dari lingkungan Linux tempat proyek ini dibuat. **Butir bertanda 📸 wajib kamu ambil sendiri** di laptopmu (WSL dan Remix tidak bisa dijalankan dari sana). Ganti juga versi Node/npm dan `pwd` dengan output di laptopmu.

## 1. Nama dan NIM
Lihat tabel di atas.

## 2. 📸 `wsl --list --verbose`
Jalankan di PowerShell, lalu tempel screenshot. Harus terlihat `Ubuntu  Running  2`.

## 3. Versi Node.js dan npm
```
$ node --version
v22.23.5
$ npm --version
10.9.9
$ npx hardhat --version
3.25.0
```
(minimal Node v22.13.0)

## 4. `npx hardhat compile`
```
$ npx hardhat compile
Compiled 1 Solidity file with solc 0.8.39 (evm target: osaka)
```
(Counter.sol + Counter.t.sol sudah dikompilasi sebelumnya; output kompilasi pertama: `Compiled 2 Solidity files with solc 0.8.39`.)

## 5. `npx hardhat test`
```
Running Solidity tests
  contracts/Counter.t.sol:CounterTest
    ✔ test_InitialValue()
    ✔ test_IncByZero()
    ✔ testFuzz_Inc(uint8) (runs: 256)

Running node:test tests
  Counter
    ✔ Should emit the Increment event when calling the inc() function
    ✔ The sum of the Increment events should match the current value
  HelloBlockchain
    ✔ mempunyai pesan awal
    ✔ setMessage mengubah pesan dan emit MessageChanged
    ✔ menolak pesan kosong dan pesan lama tetap

8 passing (3 solidity, 5 nodejs)
```
Lengkap: `bukti/compile-test.txt`. `test/HelloBlockchain.ts` adalah test tambahan untuk contract yang dipindahkan dari Remix (bagian 9).

## 6. 📸 Contract berhasil di-deploy pada Remix VM
Ikuti panduan bagian 7.3–7.5 di https://app.remix.live. Isi `contracts/HelloBlockchain.sol` di repo ini sama persis dengan yang di panduan.

## 7. 📸 `setMessage()` dan nilai `message` terbaru
Screenshot pemanggilan `setMessage` (mis. "Halo dari Remix") dan getter `message` sesudahnya.

Pembanding dari Hardhat node lokal (bagian 10, `bukti/deploy-localhost.txt`):
```
$ npx hardhat ignition deploy ignition/modules/HelloBlockchain.ts --network localhost
[ HelloBlockchainModule ] successfully deployed 🚀
HelloBlockchainModule#HelloBlockchain - 0x5FbDB2315678afecb367f032d93F642f64180aa3

$ npx hardhat run scripts/read-message.ts --network localhost
message(): Halo dari Hardhat node lokal
```

## 8. Lokasi folder proyek (`pwd`)
```
/home/<username>/blockchain-lab/hello-hardhat
```
(Harus di bawah `/home/...`, bukan `/mnt/c/...`.)

## 9. Kendala dan penyelesaian
**Kendala:** `npx hardhat compile` gagal dengan `HHE905: Couldn't download compiler version list` karena jaringan tidak bisa menjangkau `binaries.soliditylang.org`.
**Penyelesaian:** memasang compiler WASM dari registry npm (`npm install solc@0.8.39` di folder terpisah), lalu menambahkan opsi `SOLC_PATH` di `hardhat.config.ts` yang mengisi field `path` compiler bila variabel itu diset:
```bash
export SOLC_PATH=~/solc-cache/v0839/node_modules/solc/soljson.js
npx hardhat compile
```
Tanpa `SOLC_PATH`, Hardhat mengunduh compiler seperti biasa.

> Jika di laptopmu kendalanya berbeda (mis. `nvm: command not found`, VS Code terbuka sebagai Windows, dll.), tulis kendalamu sendiri di sini.

## Checklist (panduan bagian 16)
- [ ] 📸 `wsl --list --verbose` → Ubuntu versi 2
- [ ] Proyek di `/home/<username>/...`
- [x] `node --version` ≥ v22.13.0
- [x] `npm --version` berhasil
- [ ] 📸 VS Code menunjukkan `WSL: Ubuntu`
- [x] `npx hardhat --help` berhasil
- [x] `npx hardhat compile` berhasil
- [x] `npx hardhat test` berhasil
- [ ] 📸 Remix mengompilasi `HelloBlockchain.sol`
- [ ] 📸 Contract di-deploy ke Remix VM
- [ ] 📸 `setMessage()` menghasilkan transaksi sukses
- [x] File `.sol` sudah dibackup di proyek Hardhat (`contracts/HelloBlockchain.sol`)
- [ ] (opsional) Integrasi Remix–Hardhat Provider

Tidak ada private key, seed phrase, atau token di repo ini. (Private key yang dicetak `npx hardhat node` adalah akun uji publik dan tidak disertakan.)
