# Bukti Setup: Remix IDE + Hardhat 3 (WSL2)

| | |
|---|---|
| Nama | Achmad Rafi | Ferdian Dwi Fitama |
| NIM | 2313000018 | 2313000004 |

## 1. Nama dan NIM
Lihat tabel di atas.

## 2. `wsl --list --verbose`
Ubuntu terpasang dengan WSL versi 2.

![wsl --list --verbose dan versi Node/npm](bukti/screenshot/ss-npm-nvm-git.png)

## 3. Versi Node.js dan npm
```
$ node --version
v22.23.5
$ npm --version
10.9.9
```
Node.js dipasang melalui nvm (`command -v nvm` → `nvm`), memenuhi syarat minimal v22.13.0.

## 4. `npx hardhat compile`
```
Downloading solc 0.8.39
Downloading solc 0.8.39 (WASM build)

Compiled 3 Solidity files with solc 0.8.39 (evm target: osaka)
```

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
`test/HelloBlockchain.ts` adalah test untuk contract yang dipindahkan dari Remix.

## 6. Contract berhasil di-deploy pada Remix VM
`HelloBlockchain.sol` dikompilasi dengan pragma `^0.8.24` dan di-deploy ke Remix VM (Osaka).

![Deploy di Remix VM](bukti/screenshot/remix-ijo.png)

## 7. `setMessage()` dan nilai `message` terbaru
`setMessage("Halo dari Remix")` berhasil (transaksi bertanda centang hijau) dan `message` berubah menjadi `Halo dari Remix`. Percobaan `setMessage` dengan teks kosong ditolak dengan alasan `"empty message"` (revert), sesuai `require` di contract.

![setMessage dan message terbaru](bukti/screenshot/ss-remix.png)

## 8. Lokasi folder proyek
```
$ pwd
/home/rafi/blockchain-lab/hello-hardhat
```
![pwd](bukti/screenshot/ss-butir8.png)

VS Code terhubung ke WSL (`WSL: Ubuntu` di pojok kiri bawah):

![VS Code WSL: Ubuntu](bukti/screenshot/ss-wslubuntu-vscode.png)

## 9. Kendala dan penyelesaian
**Kendala:** saat menempel beberapa perintah sekaligus ke terminal Ubuntu, muncul karakter `^[[200~` di depan perintah sehingga muncul `mkdir: command not found`, dan baris-baris berikutnya terbaca sebagai jawaban untuk pertanyaan `unzip` ("replace ...?").

**Penyelesaian:** menempel perintah satu per satu, memeriksa awal baris sebelum menekan Enter, dan memindahkan folder yang sudah ada dengan `mv` sebelum mengekstrak ulang.

## Checklist
- [x] `wsl --list --verbose` menunjukkan Ubuntu versi 2
- [x] Proyek berada di `/home/rafi/...`, bukan `/mnt/c/...`
- [x] `node --version` ≥ v22.13.0
- [x] `npm --version` berhasil
- [x] VS Code menunjukkan `WSL: Ubuntu`
- [x] `npx hardhat --help` berhasil
- [x] `npx hardhat compile` berhasil
- [x] `npx hardhat test` berhasil
- [x] Remix dapat mengompilasi `HelloBlockchain.sol`
- [x] Contract dapat di-deploy ke Remix VM
- [x] `setMessage()` menghasilkan transaksi sukses
- [x] File `.sol` sudah dibackup di proyek Hardhat (`contracts/HelloBlockchain.sol`)
- [ ] Integrasi Remix–Hardhat Provider (opsional, tidak dikerjakan)

Tidak ada private key, seed phrase, atau token di repo ini.
