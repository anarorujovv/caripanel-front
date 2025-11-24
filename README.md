# CariPanel - React PWA

Bu layihə, ticarət sistemi üçün yaradılmış mobil yönümlü bir "Progressive Web Application" (PWA) -dır. Tətbiq React.js ilə qurulmuş, sadə, təmiz və junior developerlər üçün anlaşılan bir kod arxitekturasına sahibdir.

## Texnologiyalar

- **Framework**: React.js (Vite ilə)
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Routing**: React Router
- **Icons**: Tabler Icons
- **PWA**: `vite-plugin-pwa`

## Başlanğıc

Layihəni lokal maşında işə salmaq üçün aşağıdakı addımları izləyin:

### 1. Klonlama və Asılılıqların Quraşdırılması

```bash
# Layihəni klonlayın (əgər hələ etməmisinizsə)
git clone <repository_url>
cd <project_directory>

# NPM asılılıqlarını quraşdırın
npm install
```

### 2. `.env` Faylının Yaradılması

Layihənin kök qovluğunda `.env` adlı bir fayl yaradın. Bu fayl API-nin `baseUrl`-unu saxlamaq üçün istifadə olunur. Faylın içərisinə aşağıdakı dəyişəni əlavə edin:

```
VITE_API_BASE_URL=http://localhost:3000
```
**Qeyd:** `http://localhost:3000` adresini öz backend API adresinizlə əvəz edin.

### 3. Development Server-in Başladılması

```bash
npm run dev
```

Bu əmri icra etdikdən sonra tətbiq lokal development server-də işə düşəcək. Adətən `http://localhost:5173` ünvanında aktiv olur.

## Layihə Arxitekturası

Layihə aşağıdakı qovluq strukturuna malikdir:

- **/public**: Statik fayllar (PWA ikonları, `favicon` və s.)
- **/src**: Əsas tətbiq kodu
  - **/api**: Axios konfiqurasiyası və API ilə bağlı bütün məntiq.
  - **/components**: Təkrar istifadə oluna bilən komponentlər.
    - **/ui**: Button, Input, Card kimi sadə UI komponentləri.
  - **/contexts**: React Context-lər (məsələn, `AuthContext`).
  - **/hooks**: Custom React hook-ları (`useFetch` kimi).
  - **/layout**: Səhifə quruluşunu təyin edən komponentlər (`MainLayout`).
  - **/pages**: Hər bir səhifə üçün ayrıca komponentlər.
- `App.jsx`: Əsas routing məntiqi.
- `main.jsx`: React tətbiqinin giriş nöqtəsi.

## PWA Xüsusiyyətləri

Tətbiq PWA olaraq qurulub, bu da o deməkdir ki:
- Mobil cihazlara "install" edilə bilər.
- Offline rejimdə işləmə qabiliyyətinə malikdir (cache strategiyası ilə).
- `manifest.json` və service worker fayllarına sahibdir.
