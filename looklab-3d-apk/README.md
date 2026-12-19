# LookLab 3D — Сборка Android APK (Capacitor 8)

Готовый проект для превращения `looklab_3d.html` в автономный Android APK **без Android Studio**.

## Что уже адаптировано в `www/index.html`

1. **Оффлайн-режим 3D:** CDN заменен на локальный `./three.min.js` (скрипт `scripts/fetch-three.mjs` автоматически скачает Three.js r128 перед сборкой).
2. **Экспорт PNG и JSON в Android WebView:** вместо неработающего `<a download="blob:...">` подключён мост к `@capacitor/filesystem` и `@capacitor/share` — открывается системное меню Android «Поделиться / Сохранить».
3. **Кнопка/жест «Назад»:** через `@capacitor/app` закрывает открытые модальные окна, возвращает на вкладку «Образ» и лишь потом выходит из приложения.
4. **Безопасные отступы (Edge-to-Edge, Android 14–16):** подключён `var(--safe-area-inset-*, env(safe-area-inset-*))` и конфигурация `SystemBars` для Capacitor 8.4+.
5. **Импорт JSON:** расширен `accept=".json,application/json,text/plain"`, чтобы файловые менеджеры Android не скрывали бэкапы.
6. **Иконка приложения:** в `resources/android/` уже лежат готовые иконки всех плотностей (`mdpi`–`xxxhdpi`), которые скрипт автоматически копирует при сборке.

---

## Способ 1: Облачная сборка через GitHub Actions (без установки SDK и Java)

1. Создай новый репозиторий на GitHub (можно **Private**).
2. Распакуй содержимое этого архива в корень репозитория (включая скрытую папку `.github/` и файл `.gitignore`!).
3. Залей файлы в ветку `main` через VS Code или Git (либо перетащи через веб-интерфейс, но проверь, что `.github/workflows/build-apk.yml` загрузился).
4. Перейди во вкладку **Actions** → дождись завершения **Build Android APK** (обычно 3–5 минут). При необходимости можно запустить вручную кнопкой **Run workflow**.
5. Открой завершённый запуск → внизу в разделе **Artifacts** скачай `LookLab-3D-debug-apk`, распакуй и установи `app-debug.apk` на телефон (разрешив установку из неизвестных источников).

---

## Способ 2: Локальная сборка через терминал VS Code (Windows / Linux / macOS)

Требования:
- **Node.js 22+**
- **JDK 21** (например, Eclipse Temurin) и переменная `JAVA_HOME`
- **Android SDK Command-line Tools** (`ANDROID_HOME`, `platform-tools`, `platforms;android-36`, `build-tools;36.0.0`)

Команды в терминале VS Code из папки проекта:

```bash
npm install
npm run cap:init
npm run cap:sync
cd android
```

- Windows (PowerShell / CMD):
  ```powershell
  .\gradlew.bat assembleDebug
  ```
- Linux / macOS:
  ```bash
  chmod +x gradlew
  ./gradlew assembleDebug
  ```

Готовый файл появится по пути:
`android/app/build/outputs/apk/debug/app-debug.apk`

---

## Полезные советы

- **Как обновлять приложение:** редактируй `www/index.html` в VS Code (или Блокноте), затем пушь в GitHub — Action автоматически соберёт свежий APK.
- **Локальное сохранение фото:** все вещи и сжатые фото (320px JPEG) хранятся в `localStorage` внутри WebView и сохраняются между перезапусками, но удаляются при удалении приложения. Для переноса используй кнопку **Экспорт JSON**.
- **Подпись для Google Play:** данный workflow собирает отладочный (`debug`) APK, который идеально подходит для личной установки на телефон. Для публикации в стор потребуется keystore и `assembleRelease` / `bundleRelease`.
