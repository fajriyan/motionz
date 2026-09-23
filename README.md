# mtnz

<img src="https://raw.githubusercontent.com/fajriyan/mtnz-kit/main/public/favicon.png" style="width:100px">

mtnz adalah library TypeScript ringan untuk membuat animasi elemen DOM masuk
ke viewport menggunakan `IntersectionObserver`.

Preview Animasi : https://fajriyan.github.io/mtnz-kit

![Last Commit](https://img.shields.io/github/last-commit/fajriyan/mtnz-kit?label=last%20update)
![Stars](https://img.shields.io/github/stars/fajriyan/mtnz-kit?style=flat)
![Forks](https://img.shields.io/github/forks/fajriyan/mtnz-kit?style=flat)
![Watchers](https://img.shields.io/github/watchers/fajriyan/mtnz-kit?style=flat)
![Issues](https://img.shields.io/github/issues/fajriyan/mtnz-kit)
![Pull Requests](https://img.shields.io/github/issues-pr/fajriyan/mtnz-kit)
![Repo Size](https://img.shields.io/github/repo-size/fajriyan/mtnz-kit)
[![Sponsor](https://img.shields.io/badge/sponsor-%E2%9D%A4-red)](https://github.com/sponsors/fajriyan)

## Fitur

- Animasi otomatis ketika elemen muncul di viewport
- Registrasi animasi kustom
- Dukungan opsi global dan atribut `data-` pada elemen
- API sederhana: `init`, `refresh`, `destroy`, `register`
- 26+ animasi built-in

## Animasi Bawaan

**Fade**

- `fade`
- `fade-up`
- `fade-down`
- `fade-left`
- `fade-right`
- `fade-up-right`
- `fade-up-left`
- `fade-down-right`
- `fade-down-left`

**Flip**

- `flip-up`
- `flip-down`
- `flip-left`
- `flip-right`

**Slide**

- `slide-up`
- `slide-down`
- `slide-left`
- `slide-right`

**Zoom In**

- `zoom-in`
- `zoom-in-up`
- `zoom-in-down`
- `zoom-in-left`
- `zoom-in-right`

**Zoom Out**

- `zoom-out`
- `zoom-out-up`
- `zoom-out-down`
- `zoom-out-left`
- `zoom-out-right`

Gunakan melalui atribut `data-motion`:

```html
<div data-motion="fade-up">Naik</div>
<div data-motion="flip-left">Balik</div>
<div data-motion="zoom-in">Membesar</div>
```

## Instalasi

> Jika menggunakan npm

```bash
npm install mntz-kit
```

> Jika menggunakan Yarn

```bash
yarn add mntz-kit
```

## Penggunaan

### 1. Inisialisasi dasar

```ts
import mtnz from "mntz-kit";

mtnz.init();
```

### 2. Inisialisasi dengan opsi global

```ts
mtnz.init({
   once: true,
   offset: 50,
   duration: 800,
   delay: 100,
   easing: "ease-out",
});
```

### 3. Menggunakan atribut HTML

Gunakan atribut `data-mtnz` atau `data-motion` pada elemen untuk memicu
animasi.

```html
<div data-motion="fade">Halo dunia</div>
```

### 4. Opsi per-elemen

```html
<div
   data-motion="fade"
   data-motion-duration="1000"
   data-motion-delay="200"
   data-motion-easing="ease-in-out"
   data-motion-once="false"
>
   Animasi khusus
</div>
```

### 5. Animasi kustom

Mendaftarkan state awal animasi (transform & opacity). Transisi dan trigger
tetap dikelola library seperti animasi bawaan:

```ts
mtnz.register("slide", {
   opacity: 0,
   transform: "translateX(-24px)",
});

mtnz.init();
```

Lalu di HTML:

```html
<div data-motion="slide">Slide in</div>
```

## API

### `mtnz.init(options?)`

- `options`: `mtnzOptions`
- Mendaftarkan animasi `fade` sebagai default.
- Memulai observasi elemen dengan `data-mtnz` / `data-motion`.

### `mtnz.refresh()`

- Memuat ulang target elemen dan observer.

### `mtnz.destroy()`

- Menghentikan observer dan membersihkan state.

### `mtnz.register(name, animation)`

- `name`: nama animasi.
- `animation`: state awal `{ transform?, opacity? }` yang diterapkan sebelum
  elemen masuk viewport.

## Opsi `mtnzOptions`

| Opsi        | Tipe      | Default    | Keterangan                         |
| ----------- | --------- | ---------- | ---------------------------------- |
| `once`      | `boolean` | `true`     | Hanya animasi sekali per elemen    |
| `offset`    | `number`  | `0`        | Root margin vertikal untuk trigger |
| `duration`  | `number`  | `600`      | Durasi animasi dalam ms            |
| `delay`     | `number`  | `0`        | Delay animasi dalam ms             |
| `easing`    | `string`  | `ease-out` | Fungsi easing CSS                  |
| `animation` | `string`  | `fade`     | Nama animasi default               |

## Struktur Proyek

- `src/index.ts` — titik masuk library
- `src/core/mtnz.ts` — API publik
- `src/core/Engine.ts` — logika utama dan observer
- `src/core/Observer.ts` — wrapper IntersectionObserver
- `src/core/Parser.ts` — parsing atribut data
- `src/core/Registry.ts` — registry animasi
- `src/styles/mtnz.css` — state awal & transisi semua animasi bawaan

## Build

```bash
npm run build
```

## Pengujian

```bash
npm test
```

## CDN / Tanpa Install

### Import ESM langsung

Jika kamu ingin menggunakan mtnz tanpa instalasi npm, gunakan CDN modul ES
seperti berikut:

```html
<script type="module">
   import mtnz from "https://cdn.jsdelivr.net/npm/mntz-kit@0.x.x/dist/mtnz.es.js";

   mtnz.init();
</script>
```

> Ganti versi `0.x.x` dengan versi yang sesuai bila sudah dipublikasikan.

### Script tag UMD

Untuk penggunaan langsung tanpa `import`, gunakan bundle UMD dan akses variabel
global `mtnz`:

```html
<script src="https://cdn.jsdelivr.net/npm/mntz-kit@0.x.x/dist/mtnz.umd.js"></script>
<script>
   mtnz.init();
</script>
```

## Catatan

Jika menggunakan bundler modern, pastikan library diimport sebagai modul ES.
