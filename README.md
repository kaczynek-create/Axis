# Axis 0.3 na GitHub Pages

1. Rozpakuj ZIP. Przenieś zawartość do głównego katalogu nowego repozytorium: `web/`, `tests/`, `.github/`, `.gitignore` i ten plik. Nie przesyłaj samego ZIP-a ani prywatnych kopii danych.
2. Jeśli `.github/` nie wgra się przez przeglądarkę, użyj **Add file → Create new file**. Jako nazwę wpisz `.github/workflows/pages.yml`, wklej zawartość tego pliku z paczki i zapisz na domyślnej gałęzi repozytorium.
3. Na GitHubie otwórz **Settings → Pages** i jako źródło wybierz **GitHub Actions**.
4. Przejdź do **Actions → Opublikuj Axis na GitHub Pages → Run workflow**. Publikacja w tej konfiguracji nie uruchamia się automatycznie.
5. Po udanym wdrożeniu znajdziesz adres aplikacji w **Settings → Pages**.

Instrukcja GitHub: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

Dane aplikacji zapisują się w przeglądarce i nie trafiają do repozytorium. Adres GitHub Pages ma osobny magazyn danych niż lokalna wersja Windows. Jeśli chcesz przenieść dane, wyeksportuj kopię z dotychczasowej aplikacji i zaimportuj ją na nowym adresie przez Ustawienia. Nie wgrywaj tej kopii na GitHub.

Kod aplikacji: `web/`. Testy obliczeń i zapisu: `node --test tests/model.test.mjs`.
