# Ringkasan Command Terminal (Step by Step)

Catatan langkah-langkah menjalankan boilerplate Selenium + Cucumber (Gherkin) + Allure ini dari nol.

## 1. Masuk ke folder project

```bash
cd /Users/triagungsusilo/automationJS/boilerplateATwebJS
```

## 2. Install dependencies

```bash
npm install
```

Ini akan menginstall `selenium-webdriver`, `@cucumber/cucumber`, `@cucumber/messages`, `allure-cucumberjs`, `allure-js-commons`, `allure`, `chai`, `dotenv`, dan `cross-env`.

## 3. Buat file `.env` dari contoh

```bash
cp .env.example .env
```

Lalu isi/sesuaikan `.env` kalau perlu (browser, headless, base url, dll).

## 4. Jalankan test (default: Chrome, dari `.env`)

```bash
npm test
```

## 5. Jalankan test dengan browser tertentu

```bash
npm run test:chrome
npm run test:firefox
npm run test:edge
```

## 6. Jalankan test dalam mode headless (tanpa UI browser)

```bash
npm run test:headless
```

Bisa juga dikombinasikan manual, contoh jalankan Chrome + headless langsung lewat env var:

```bash
HEADLESS=true npm run test:chrome
```

## 7. Lihat hasil report Allure

Hasil mentah Allure otomatis dibuat di `reports/allure-results/` setelah test selesai. Generate dan buka report HTML-nya:

```bash
npm run report            # generate + langsung buka di browser
```

Atau terpisah:

```bash
npm run report:generate   # generate HTML ke reports/allure-report/
npm run report:open       # buka report yang sudah di-generate
```

Report ini memuat status tiap scenario, step Gherkin-nya, **execution log** (lihat di bagian Set up/Tear down pada test), dan **screenshot otomatis** kalau ada scenario yang gagal.

## 8. Menambah test case baru

1. Tulis skenario di `test/<nama>.feature` (format Gherkin).
2. Tulis locator halaman di `locator/<nama>Locator.js`.
3. Tulis Page Object di `pages/<Nama>Page.js`, extend `BasePage`, pakai locator di atas.
4. Daftarkan page object baru di `support/world.js` (method `initPages()`).
5. Tulis step definition di `stepDefinition/<nama>.steps.js` yang memanggil `this.pages.<nama>`.

## 9. (Opsional) Update dependency

```bash
npm outdated       # cek versi yang bisa diupdate
npm update          # update sesuai semver di package.json
```

## 10. Git

Project ini sudah berupa git repository dengan remote (`agungsusilo/boilerplateATwebJS`). Cek status sebelum commit:

```bash
git status
git add <file-yang-relevan>
git commit -m "pesan commit"
```
