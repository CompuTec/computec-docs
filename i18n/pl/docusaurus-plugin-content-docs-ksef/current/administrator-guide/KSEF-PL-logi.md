---
sidebar_position: 3
---

# Logi CompuTec KSeF

CompuTec KSeF zapisuje informacje o błędach w kilku miejscach: w szczegółach sesji KSeF i faktury, w wykonaniach zadań przetwarzania w tle oraz w pliku logu CompuTec AppEngine na serwerze. Ten artykuł opisuje, gdzie znaleźć każde z tych źródeł i jakie informacje zawiera. Skorzystaj z niego, gdy przetwarzanie faktury, sesji lub zadania przetwarzania w tle nie kończy się, albo gdy dział wsparcia CompuTec poprosi Cię o logi.

:::info[Warto wiedzieć]

CompuTec KSeF nie ma osobnego pliku logu. Zapisuje wpisy w pliku logu **CompuTec AppEngine**, razem z innymi aplikacjami działającymi w tej samej instancji CompuTec AppEngine.

:::

## Zanim zaczniesz

Upewnij się, że:

- Aplikacja **CompuTec KSeF** jest zainstalowana i skonfigurowana. Zobacz: [Konfiguracja CompuTec KSeF](/docs/ksef/administrator-guide/configuration/).
- Aby otworzyć plik logu, możesz zalogować się na serwer, na którym działa **CompuTec AppEngine**, z uprawnieniem do odczytu plików w folderze `C:\ProgramData`.
- Aby sprawdzić zadania przetwarzania w tle i profile logowania, masz dostęp do narzędzia **Panel administracyjny CompuTec AppEngine**.

## Gdzie CompuTec KSeF zapisuje informacje

| Miejsce | Co tam znajdziesz | Kto zwykle to sprawdza |
| --- | --- | --- |
| Szczegóły sesji KSeF | Status i etap sesji oraz opis błędu zwrócony podczas wysyłki | Użytkownicy kluczowi, administratorzy |
| Szczegóły faktury wychodzącej | Status faktury i sesje, w których została wysłana | Użytkownicy kluczowi |
| Wykonania zadań przetwarzania w tle | Kiedy uruchomiono każde zadanie KSeF, czy zakończyło się i ile wystąpiło wyjątków | Administratorzy |
| Plik logu CompuTec AppEngine | Techniczne komunikaty o błędach z datą, godziną i komponentem CompuTec KSeF, który je zgłosił | Administratorzy, dział wsparcia CompuTec |
| Katalogi XML | Kopie plików XML wysłanych lub pobranych przez CompuTec KSeF | Administratorzy, dział wsparcia CompuTec |

Zacznij od szczegółów sesji i faktury. Otwórz plik logu, gdy nie wyjaśniają one problemu albo gdy problem nie dotyczy jednej faktury (na przykład faktury przychodzące w ogóle nie są pobierane).

## Sprawdzanie błędów w CompuTec KSeF

Aby sprawdzić informacje o błędzie dla faktury wychodzącej, wykonaj następujące kroki:

1. Zaloguj się do **CompuTec AppEngine Launchpad**.
2. Otwórz szczegóły faktury wychodzącej. Zobacz: [Wyświetlanie faktur wychodzących](/docs/ksef/user-guide/outgoing-invoices/view-outgoing-invo).
3. W sekcji **Historia sesji** znajdź sesję, w której wysłano fakturę.
4. Otwórz sesję i sprawdź pole **Opis błędu**. Zobacz: [Sesje KSeF – wyświetlanie szczegółów sesji](/docs/ksef/user-guide/view-ksef-sessions#wyświetlanie-szczegółów-sesji).

Zobaczysz informacje o błędzie, które CompuTec KSeF zapisał dla tej faktury i sesji.

## Wyszukiwanie pliku logu CompuTec AppEngine

CompuTec AppEngine tworzy jeden plik logu dziennie na serwerze, na którym działa. Domyślnie pliki są zapisywane w folderze:

```text
C:\ProgramData\CompuTec\AppEngine\Logs
```

Lokalizację określa sekcja `NLog` w pliku `App.config.json` jako wspólny folder danych aplikacji (`C:\ProgramData` w standardowej instalacji systemu Windows).

Aby znaleźć wpisy CompuTec KSeF w pliku logu, wykonaj następujące kroki:

1. Zaloguj się na serwer, na którym działa **CompuTec AppEngine**.
2. Otwórz **Eksplorator plików** i przejdź do folderu `C:\ProgramData\CompuTec\AppEngine\Logs`.

    :::note[Informacja]

    `C:\ProgramData` to folder ukryty. Jeśli go nie widzisz, wpisz pełną ścieżkę w pasku adresu **Eksploratora plików**. Możesz też otworzyć menu **Widok** i kliknąć **Pokaż** > **Ukryte elementy**.

      ![Eksplorator plików w systemie Windows 11 z otwartym menu Widok i zaznaczoną opcją Pokaż > Ukryte elementy, dzięki której widać folder ProgramData](installation/media/logs-sessions3.png)

    :::

3. Otwórz plik z dnia, w którym wystąpił problem. Nazwa pliku zawiera datę: `AppEngine-RRRR-MM-DD.log`, na przykład `AppEngine-2026-12-10.log`.

    ![Folder Logs CompuTec AppEngine w Eksploratorze plików z dziennymi plikami logu nazwanymi według daty](installation/media/01-ksef-logs-folder.png)

4. Wyszukaj w pliku tekst `KSeF`.

    Każdy wpis zaczyna się od jednego wiersza w formacie: data i godzina, poziom, komponent, który zgłosił wpis, oraz komunikat. Wiersze poniżej zawierają szczegóły techniczne dla działu wsparcia CompuTec. Przykład:

    ```text
    2026-12-10 09:13:27.0868|ERROR|CompuTec.KSeF.Core.Services.InputInvoices.KsefInputCommunicationService|Failed to process HWM invoices for QueryCode: PURCHASE_SERVICE|System.InvalidOperationException: Company NIP is not configured
    ```

    W tym przykładzie CompuTec KSeF nie mógł pobrać faktur przychodzących dla kategorii `PURCHASE_SERVICE`, ponieważ w konfiguracji **CompuTec.KSeF.Core** nie ustawiono pola **CompanyNip**.

Plik logu zawiera wpisy CompuTec KSeF z wybranego dnia.

:::note[Informacja]

Problemy, które wystąpią podczas instalacji CompuTec KSeF dla firmy, są zapisywane w osobnym pliku w tym samym folderze: `CompuTec.AppEngine.DatabaseSetup.RRRR-MM-DD.log`.

:::

## Sprawdzanie wykonań zadań przetwarzania w tle

CompuTec KSeF wysyła, pobiera i odzyskuje dokumenty za pomocą zadań przetwarzania w tle. Jeśli dokumenty w ogóle nie są przetwarzane, sprawdź, czy zadania są uruchamiane i czy zgłaszają wyjątki.

Aby sprawdzić wykonania zadania przetwarzania w tle CompuTec KSeF, wykonaj następujące kroki:

1. Zaloguj się do narzędzia **Panel administracyjny CompuTec AppEngine**.
2. Przejdź do **Statystyki zadań**.

    ![Strona Statystyki zadań w Panelu administracyjnym CompuTec AppEngine z listą statystyk zadań przetwarzania w tle](installation/media/logs-sessions4pl.png)

3. Wybierz statystykę zadania CompuTec KSeF dla swojej firmy, na przykład **CT Ksef Send Documents To KSeF**.
4. Sprawdź wartości **Liczba wykonań** i **Liczba wyjątków**.
5. Otwórz **Wykonania**, aby zobaczyć, kiedy zadanie zostało uruchomione i czy każde wykonanie się zakończyło.

Widzisz, czy zadanie jest uruchamiane i czy zgłasza wyjątki.

Jeśli **CompuTec AppEngine Launchpad** wyświetla tylko ogólny komunikat, na przykład że zadanie już nie istnieje, sprawdź wykonania zadania i plik logu, aby poznać rzeczywisty błąd.

Listę zadań CompuTec KSeF znajdziesz w artykule [Konfiguracja przetwarzania w tle CompuTec KSeF](/docs/ksef/administrator-guide/configuration/background-processing).
Więcej informacji o przypisaniach i wykonaniach zadań znajdziesz w artykule [Przetwarzanie w tle w CompuTec AppEngine](/docs/appengine/administrators-guide/configuration-and-administration/background-processing).

## Zachowywanie plików XML do analizy

Do analizy odrzuconej lub niepoprawnej faktury często potrzebny jest plik XML. Następujące ustawienia w konfiguracji **CompuTec.KSeF.Core** określają, gdzie CompuTec KSeF przechowuje pliki XML:

| Ustawienie | Co przechowuje |
| --- | --- |
| **KsefSuccessInvoicesDirectoryPath** | Pliki XML pomyślnie przetworzonych faktur wychodzących |
| **KsefFailureInvoicesDirectoryPath** | Pliki XML faktur wychodzących, których przetwarzanie lub walidacja zakończyły się niepowodzeniem |
| **KeepXmlInSessionLog** | Wygenerowany plik XML w logu sesji |
| **SaveIncomingXmlDocument** i **IncomingXmlDocumentPath** | Pliki XML faktur przychodzących pobranych z KSeF |

Szczegóły znajdziesz w artykule [Konfiguracja CompuTec KSeF Core – konfiguracja przechowywania plików](/docs/ksef/administrator-guide/configuration/config-core#konfiguracja-przechowywania-plików).

## Zapisywanie większej ilości szczegółów w pliku logu (opcjonalnie)

Domyślnie CompuTec AppEngine zapisuje w pliku logu tylko błędy. Jeśli błędy nie wyjaśniają problemu, możesz włączyć zapisywanie większej ilości szczegółów tylko dla CompuTec KSeF. Pozostałe aplikacje nadal będą zapisywać wyłącznie błędy.

Ustawienia logowania są zapisane w pliku `App.config.json` w folderze instalacyjnym CompuTec AppEngine, na przykład `C:\Program Files\CompuTec\AppEngine\App.config.json`. Sekcje `Logging` i `NLog` określają poziom logowania i lokalizację pliku logu.

:::warning[Ważne]

Zmiana pliku `App.config.json` wymaga uprawnień administratora na serwerze i ponownego uruchomienia usługi **CompuTec AppEngine**. Podczas ponownego uruchomienia połączeni użytkownicy zostaną rozłączeni. Przed zmianą zrób kopię pliku.

:::

Aby zapisywać wpisy CompuTec KSeF na poziomie debugowania, wykonaj następujące kroki:

1. Zaloguj się na serwer, na którym działa **CompuTec AppEngine**.
2. Zrób kopię pliku `App.config.json`.
3. Otwórz plik `App.config.json` w edytorze tekstu jako administrator.
4. W sekcji `Logging` > `LogLevel` dodaj wpis `CompuTec.KSeF`:

    ```json
    "LogLevel": {
      "Default": "Error",
      "CompuTec.KSeF": "Debug"
    }
    ```

5. W sekcji `NLog` > `rules` dodaj regułę dla CompuTec KSeF przed istniejącą regułą dla wszystkich loggerów (`"logger": "*"`):

    ```json
    "rules": [
      {
        "logger": "CompuTec.KSeF.*",
        "minLevel": "Debug",
        "writeTo": "logfile",
        "final": true
      },
      {
        "logger": "*",
        "minLevel": "Error",
        "writeTo": "logfile"
      }
    ]
    ```

    Ustawienie `final` sprawia, że wpisy CompuTec KSeF nie są zapisywane dwukrotnie.

6. Zapisz plik.
7. Uruchom ponownie usługę **CompuTec AppEngine**.
8. Odtwórz problem.
9. Otwórz plik logu z bieżącego dnia i wyszukaj tekst `KSeF`.

Plik logu zawiera wpisy CompuTec KSeF na poziomie debugowania, na przykład kolejne kroki pobierania faktur przychodzących.

Po zakończeniu analizy przywróć kopię pliku `App.config.json` i ponownie uruchom usługę **CompuTec AppEngine**.

## Przesyłanie logów do działu wsparcia CompuTec

Zgłaszając problem z CompuTec KSeF do działu wsparcia CompuTec, dołącz:

- wersję CompuTec KSeF widoczną w **Pluginy** > **Pobrane**,
- datę i przybliżoną godzinę wystąpienia problemu,
- numer KSeF lub numer dokumentu SAP Business One faktury, której dotyczy problem, jeśli problem dotyczy jednej faktury,
- opis błędu ze szczegółów sesji lub faktury,
- plik logu CompuTec AppEngine z tego dnia,
- plik XML faktury, której dotyczy problem, jeśli jest dostępny.

:::warning[Ważne]

Pliki logów i pliki XML mogą zawierać dane firmy i faktur, na przykład numery NIP i kwoty. Plik logu może też zawierać podmiot certyfikatu KSeF, który może obejmować imię i nazwisko osoby. Przesyłaj te pliki wyłącznie kanałem uzgodnionym z działem wsparcia CompuTec.

:::

## Następne kroki

Jeśli logi wskazują na znany problem, przyczyny i rozwiązania znajdziesz w artykule [Rozwiązywanie problemów z CompuTec KSeF](/docs/ksef/administrator-guide/troubleshooting).
