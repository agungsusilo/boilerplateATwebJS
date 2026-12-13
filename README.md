# Selenium WebDriver + Cucumber (Gherkin) + Allure Boilerplate

Boilerplate automation testing web menggunakan [selenium-webdriver](https://www.npmjs.com/package/selenium-webdriver) (Node.js), dengan pola **BDD (Gherkin + Cucumber.js)**, **Page Object Model (POM)**, dan report **Allure**.

## Fitur

- Test case ditulis dalam format **Gherkin** (`.feature`), dipisah dari implementasinya
- **Page Object Model**: locator terpisah dari page object, page object terpisah dari step definition
- Dukungan multi-browser: Chrome, Firefox, Edge (via `.env`)
- Mode headless
- Report **Allure** yang memuat: status eksekusi, step demi step, **execution log**, dan **screenshot otomatis saat gagal**
- Driver binary (chromedriver/geckodriver/msedgedriver) di-resolve otomatis oleh Selenium Manager — **tidak perlu install driver manual**

## Prasyarat

- Node.js 22, 24, atau >=26
- Browser yang mau dipakai (Chrome/Firefox/Edge) sudah terinstall di komputer

## Instalasi (Clone Repo Ini)

```bash
git clone https://github.com/agungsusilo/boilerplateATwebJS.git
cd boilerplateATwebJS
npm install
cp .env.example .env
```

`npm install` membaca `package.json` dan `package-lock.json` — **satu-satunya sumber daftar dependency di project ini**. `package-lock.json` mengunci versi persis tiap dependency (termasuk dependency-nya-dependency), jadi siapa pun yang clone repo ini lalu menjalankan `npm install` akan mendapat versi package yang sama persis, di komputer manapun. Tidak perlu (dan tidak ada) file `requirements.txt` — itu konvensi Python/pip, bukan Node.js/npm.

> Jangan hapus atau edit manual `package-lock.json`. Kalau perlu menambah/mengubah dependency, pakai `npm install <package>` atau `npm install <package>@<versi>`, lalu commit `package.json` **dan** `package-lock.json` bersamaan.

Sesuaikan isi `.env` sesuai kebutuhan:

```
BROWSER=chrome          # chrome | firefox | edge
HEADLESS=false          # true untuk jalan tanpa UI browser
BASE_URL=https://www.wikipedia.org
IMPLICIT_WAIT_MS=0
EXPLICIT_WAIT_MS=10000
SLOWMO_MS=0             # jeda (ms) tiap aksi (open/click/type), buat lihat prosesnya pelan-pelan
```

## Menjalankan Test

```bash
npm test                # pakai BROWSER dari .env (default chrome)
npm run test:chrome
npm run test:firefox
npm run test:edge
npm run test:headless   # mode headless, browser tetap dari .env
```

Hasil mentah Allure (`allure-results`) akan dibuat di `reports/allure-results/` setelah test selesai.

## Melihat Report Allure

```bash
npm run report           # generate report HTML + langsung buka di browser
npm run report:generate  # hanya generate HTML ke reports/allure-report/
npm run report:open      # buka report yang sudah di-generate
```

Report Allure menampilkan tiap scenario beserta step Gherkin-nya, **execution log** (urutan aksi: buka halaman, klik, isi input, dst — lihat di bagian "Set up/Tear down" pada test), dan **screenshot otomatis** yang ter-attach saat scenario gagal.

## Struktur Folder

```
config/
  config.js        # baca environment variable (.env)
cucumber.js         # konfigurasi Cucumber.js (paths, formatter Allure, dll)
test/
  *.feature          # test case dalam format Gherkin, satu file per fitur
stepDefinition/
  *.steps.js         # implementasi tiap baris Gherkin (Given/When/Then), satu file per fitur
locator/
  *Locator.js        # locator (By.id/By.css/By.name/By.xpath, dll), satu file per halaman
pages/
  BasePage.js        # method dasar: open, click, type, waitForElement, dll (satu-satunya file bukan page object)
  *Page.js            # page object per halaman, pakai locator dari folder locator/
drivers/
  driverFactory.js   # factory pembuat WebDriver per browser
support/
  world.js            # CustomWorld: auto-discover semua *Page.js di pages/ lalu daftarkan ke this.pages
  hooks.js            # Before/After: setup-teardown driver, attach log & screenshot ke Allure
utils/
  logger.js           # kumpulkan execution log tiap aksi, di-attach ke Allure di akhir scenario
reports/               # allure-results/ (mentah) & allure-report/ (HTML, auto-generated)
```

> `support/world.js` men-scan folder `pages/` secara otomatis saat di-load (nama file `XyzPage.js` jadi key `this.pages.xyz`) — jadi menambah page object baru **tidak perlu mengedit `world.js`**, cukup tambah file baru di `pages/`. Ini sengaja dibuat begini supaya branch dengan scenario tambahan (mis. `branch-asus`) tidak bikin merge conflict di `world.js` saat digabung ke `main`.

## Alur Kerja BDD di Boilerplate Ini

1. **Tulis skenario** di `test/*.feature` pakai bahasa natural (Gherkin).
2. **Mapping step** ke kode di `stepDefinition/*.steps.js` — tiap baris Given/When/Then dihubungkan ke method Page Object.
3. **Page Object** di `pages/` berisi aksi (click, type, submit, dll), memakai locator dari `locator/`, bukan locator inline.
4. **Locator** di `locator/*.js` — satu file per halaman, isinya `By.id(...)`, `By.css(...)`, `By.xpath(...)`, dll.
5. Driver & page object disiapkan otomatis tiap scenario lewat `support/hooks.js` (pakai `support/world.js`), termasuk attach log & screenshot kegagalan ke Allure.

## Menambah Halaman/Test Baru

1. Tambah file locator baru di `locator/`, misal `loginLocator.js`:

```js
const { By } = require('selenium-webdriver');

module.exports = {
  username: By.id('username'),
  password: By.id('password'),
  submit: By.css('button[type="submit"]'),
};
```

2. Tambah Page Object baru di `pages/`, extend `BasePage`, pakai locator di atas:

```js
const BasePage = require('./BasePage');
const locators = require('../locator/loginLocator');

class LoginPage extends BasePage {
  async open() {
    await super.open('/login');
  }

  async login(username, password) {
    await this.type(locators.username, username);
    await this.type(locators.password, password);
    await this.click(locators.submit);
  }
}

module.exports = LoginPage;
```

3. Tidak perlu mendaftarkan apa pun di `support/world.js` — file itu otomatis men-scan `pages/` dan mendaftarkan `LoginPage.js` sebagai `this.pages.login`.

4. Tulis skenario Gherkin di `test/login.feature`, lalu step definition-nya di `stepDefinition/login.steps.js` yang memanggil `this.pages.login`.

## Catatan

- Run pertama kali bisa lebih lambat karena Selenium Manager perlu mengunduh driver binary (chromedriver/geckodriver). Setelah itu, driver sudah tersimpan di cache (`~/.cache/selenium`) dan run selanjutnya jauh lebih cepat.
- Contoh test memakai `wikipedia.org` (`WikipediaPage.open()` membuka URL absolut, tidak bergantung pada `BASE_URL`). Dipilih karena ramah automation (tidak ada captcha/anti-bot untuk pencarian biasa) — situs search engine komersial (Google, Bing, Brave, dll.) umumnya memblokir atau menyamarkan hasil untuk traffic otomatis.
- `BASE_URL` di `.env` dipakai untuk halaman yang dibuka lewat path relatif (lihat `BasePage.open()`); isi sesuai target web yang ingin diotomasi kalau page object-mu memakai path relatif.
