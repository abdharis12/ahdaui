# Product Requirements Document (PRD): Custom Headless UI Kit

## 1. Vision & Objective
Membangun library komponen UI internal (Internal Design System) yang "Style-Agnostic" secara logika tetapi memiliki "Signature Look" yang konsisten. Komponen ini harus bisa dipindahkan antar proyek Laravel (Inertia.js) & React dengan perubahan minimal pada konfigurasi warna primary.

## 2. Core Principles
* **Zero 'any' Policy:** 100% Type Safe menggunakan TypeScript.
* **Stability First:** Hanya menggunakan React Hooks stabil (`useState`, `useMemo`, `useCallback`, `useContext`, `useId`).
* **Accessibility (A11y):** Mendukung navigasi keyboard dan atribut ARIA.
* **Performance:** Meminimalkan re-render pada komponen berat seperti Table dan Search.
* **Security:** Proteksi bawaan terhadap XSS dan integrasi validasi CSRF/Inertia Error Bag.

## 3. Tech Stack Requirements
- **Framework:** React 19 (Frontend) & Laravel 12 (Backend/Inertia).
- **Styling:** Tailwind CSS (menggunakan CSS Variables untuk theming).
- **State Logic:** React Context API atau `useReducer` untuk komponen kompleks.
- **Form Handling:** Terintegrasi dengan `useForm` dari `@inertiajs/react`.

---

## 4. Functional Specifications

### A. Theming System (The "Signature" Part)
Sistem harus menggunakan variabel CSS agar warna `primary` bisa diubah secara instan di file `app.css` atau `tailwind.config.js`.

| Feature | Requirement |
| :--- | :--- |
| **Dynamic Colors** | Mendukung `primary`, `secondary`, `success`, `danger`, `warning`. |
| **Dark Mode** | Support native Tailwind `dark:` classes. |
| **Radius Control** | Variabel untuk menentukan kebulatan sudut (Rounded-sm, md, lg, full). |

### B. Component Breakdown

#### 1. Form & Inputs
- **BaseInput:** Handle error state dari Laravel secara otomatis.
- **Search:** Debounced input (300ms) untuk optimasi query database.
- **Filter:** Dropdown multi-select yang sinkron dengan URL query string.

#### 2. Data Display
- **Smart Table:** - Responsive dengan `overflow-x-auto`.
    - Server-side sorting & pagination header.
    - Render cell menggunakan *Render Props* untuk fleksibilitas.
- **Card:** Kontainer dengan padding konsisten, hover effect, dan shadow-sm.

#### 3. Navigation & Actions
- **Button:** 4 ukuran (xs, sm, md, lg) dan 4 varian (solid, outline, ghost, link).
- **Loading State:** Integrasi dengan `processing` state dari Inertia.

---

## 5. Security & Best Practices

1.  **Sanitization:** Semua props yang merender teks harus terproteksi. Gunakan library `dompurify` jika harus merender HTML dari database (seperti isi pengumuman).
2.  **Stable Hooks:** Hindari penggunaan `useEffect` yang berlebihan untuk sinkronisasi state; gunakan *event handlers* atau *derived state*.
3.  **Strict Props:** Gunakan `Discriminated Unions` di TypeScript untuk props yang saling bergantung.
4.  **Inertia Integration:** Komponen Input harus memiliki prop `error` yang langsung menerima pesan dari `$page.props.errors`.

---

## 6. Development Roadmap

### Phase 1: Foundation (Theming & Utilities)
- Setup `tailwind.config.js` dengan CSS Variables.
- Setup `clsx` dan `tailwind-merge` untuk penggabungan class yang aman.

### Phase 2: Form Elements (Inputs & Buttons)
- Membuat komponen atom: Button, Input, Checkbox, Select.
- Integrasi logic validasi error Laravel.

### Phase 3: Complex UI (Table & Modals)
- Membangun logic Table yang bisa menerima data dari Laravel Resource.
- Membuat Modal menggunakan React Portal agar tidak terganggu oleh `z-index` parent.

### Phase 4: Refinement
- Menambahkan animasi transisi halus menggunakan CSS Transitions (bukan library berat).
- Final Testing untuk responsivitas di Mobile (Android/iOS).

---

## 7. Acceptance Criteria
- [ ] Lolos `tsc --noEmit` (Tidak ada error TypeScript).
- [ ] Berfungsi penuh di Chrome, Firefox, dan Safari (Mobile).
- [ ] Warna primary berubah di seluruh aplikasi hanya dengan mengganti 1 variabel CSS.
- [ ] Dokumentasi penggunaan (Contoh Copy-Paste) tersedia untuk setiap komponen.
