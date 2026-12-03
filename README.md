# React + TypeScript + Vite

## Konfigurasi Supabase

1. Buka Supabase dashboard proyek.
2. Masuk ke **SQL Editor**.
3. Jalankan seluruh isi file `supabase/schema.sql`.
4. Buka **Authentication → Providers → Email** dan aktifkan Email.
5. Untuk versi awal, matikan "Confirm email" agar nama dan PIN bisa digunakan langsung.
6. Jalankan aplikasi dengan `npm run dev`.

Jika pesan `email rate limit exceeded` muncul:

1. Hentikan percobaan login/sign-up beberapa menit.
2. Pastikan **Authentication → Providers → Email** sudah aktif.
3. Pastikan **Confirm email** dimatikan.
4. Jangan coba buat akun berulang untuk nama yang sama.
5. Jika Supabase masih membatasi pengiriman email, tunggu batas rate-limit reset atau gunakan SMTP khusus sebelum rilis publik.

### Memperbarui skema progres pelajaran

Jika skema Supabase sudah pernah dijalankan sebelumnya, jalankan perintah berikut di **SQL Editor** untuk menyimpan status bacaan, video, praktik, dan kuis:

```sql
alter table public.progress
add column if not exists lesson_progress jsonb not null default '{}';

drop policy if exists "Users can insert their own progress" on public.progress;
create policy "Users can insert their own progress"
on public.progress for insert
with check (auth.uid() = user_id);
```

Kebijakan insert diperlukan karena aplikasi menyinkronkan progres menggunakan `upsert`. Jika membuat database baru, kolom dan kebijakan ini sudah termasuk di `supabase/schema.sql`.

Konfigurasi client berada di `.env`:

```text
VITE_SUPABASE_URL=...
VITE_SUPABASE_PUBLISHABLE_KEY=...
```

Jangan menaruh `service_role` atau secret key di file ini. Kunci publishable/anon aman dipakai di browser.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
