---
sidebar_position: 1
---

# Wysyłanie faktur wychodzących do KSeF

## Przegląd

Użyj **CompuTec KSeF**, aby wysyłać wychodzące faktury **SAP Business One** do **Krajowego Systemu e-Faktur (KSeF)**.

Gdy w SAP Business One utworzysz obsługiwany dokument wychodzący, CompuTec KSeF przygotowuje go dla KSeF, generując i walidując wymagany plik XML. Fakturę można następnie wysłać:

- Automatycznie, zgodnie ze skonfigurowanym harmonogramem wysyłania.
- Ręcznie z CompuTec KSeF.
- Ręcznie z powiązanego dokumentu SAP Business One.

Po pomyślnym przetworzeniu faktury przez KSeF CompuTec KSeF zapisuje nadany numer KSeF i udostępnia kod QR do weryfikacji faktury.

### Jak działa przetwarzanie faktur wychodzących

Typowa faktura wychodząca przechodzi następujący proces:

**Faktura SAP Business One > generowanie i walidacja XML > wysłanie do KSeF > przetwarzanie w KSeF > pomyślnie przetworzona faktura KSeF**

1. Tworzysz obsługiwany dokument wychodzący w SAP Business One.
2. CompuTec KSeF generuje i waliduje wymagany plik XML.
3. Faktura jest wysyłana do KSeF automatycznie lub ręcznie.
4. KSeF przetwarza fakturę.
5. Po pomyślnym przetworzeniu CompuTec KSeF zapisuje numer KSeF i udostępnia informacje do weryfikacji faktury.

Proces możesz monitorować z poziomu dokumentu **SAP Business One** lub z listy **Faktury wychodzące** w **CompuTec KSeF**.

## Zanim zaczniesz

Zanim zaczniesz wysyłać faktury wychodzące, upewnij się, że:

- **CompuTec AppEngine** jest zainstalowany i skonfigurowany. [Dowiedz się więcej](/docs/appengine/administrators-guide/configuration-and-administration/installation)
- Aplikacja CompuTec KSeF jest zainstalowana. [Dowiedz się więcej](/pl/docs/ksef/administrator-guide/installation/plugin-installation)
- CompuTec KSeF jest skonfigurowany dla Twojej firmy. [Dowiedz się więcej](/pl/docs/docs/ksef/administrator-guide/configuration)
- Masz dostęp do **Faktury wychodzące** w CompuTec KSeF. [Dowiedz się więcej](/pl/docs/ksef/administrator-guide/configuration/config-sap-auth)
- Utworzono obsługiwany dokument wychodzący w SAP Business One.

CompuTec KSeF obsługuje dokumenty wychodzące, takie jak faktury sprzedaży (A/R invoices), korekty i faktury zaliczkowe sprzedaży (A/R down payment invoices).

## Otwieranie faktur wychodzących

Aby otworzyć faktury wychodzące, wykonaj następujące kroki:

1. Zaloguj się do **CompuTec AppEngine Launchpad**.

2. Wybierz firmę.

3. Otwórz **CompuTec KSeF**.

4. Wybierz **Faktury wychodzące**.

5. Lista **Faktury wychodzące** wyświetla faktury wychodzące i ich bieżący status przetwarzania w KSeF.

:::info[note]

Informacje o danych dostępnych dla faktury wychodzącej znajdziesz w artykule **Wyświetlanie faktur wychodzących**.

:::

## Automatyczne wysyłanie faktur

Jeśli skonfigurowano automatyczne wysyłanie, nie musisz wysyłać każdej faktury ręcznie.

1. Utwórz wymagany dokument wychodzący w **SAP Business One**.
2. **CompuTec KSeF** generuje i waliduje **plik XML**.
3. Skonfigurowane **zadanie przetwarzania w tle** wysyła faktury gotowe dla KSeF zgodnie ze swoim harmonogramem. [Dowiedz się więcej](/pl/docs/ksef/administrator-guide/configuration/background-processing)
4. **CompuTec KSeF** aktualizuje fakturę w miarę przechodzenia przez kolejne etapy przetwarzania w KSeF.

:::info[note]

Harmonogram automatycznego wysyłania konfiguruje w CompuTec AppEngine administrator lub konsultant. Częstotliwość wysyłania zależy od konfiguracji w Twojej firmie. [Dowiedz się więcej](/pl/docs/ksef/administrator-guide/configuration/background-processing#change-the-schedule-of-a-time-based-job)

:::

## Ręczne wysyłanie faktury we aplikacji CompuTec KSeF

Użyj ręcznego wysyłania, gdy chcesz wysłać pojedynczą fakturę bez oczekiwania na proces automatycznego wysyłania.

1. We **aplikacji CompuTec KSeF** otwórz **Faktury wychodzące**.

2. Kliknij fakturę, aby otworzyć jej szczegóły.

3. Upewnij się, że:

   - **Status integracji** ma wartość **Otwarty**.
   - **Status generowania XML** ma wartość **Sukces**.

4. Kliknij **Wyślij do KSeF**.

5. CompuTec KSeF rozpoczyna proces wysyłania.

6. Gdy CompuTec KSeF zakończy wysyłanie faktury, w **Status integracji** zobaczysz **Sukces**.

7. Możesz teraz wrócić do **Faktury wychodzące**.
8. Kliknij **Odśwież**, aby wyświetlić najnowsze informacje.

## Wysyłanie faktury z SAP Business One

Do komunikacji CompuTec KSeF możesz też przejść bezpośrednio z powiązanego dokumentu SAP Business One.

Aby wysłać fakturę z SAP Business One, wykonaj następujące kroki:

1. Otwórz lub utwórz fakturę wychodzącą w **SAP Business One**.

   :::info[note]

   Upewnij się, że po prawej stronie wyświetlany jest panel pól definiowanych przez użytkownika (UDF). Jeśli panel nie jest widoczny, wybierz **Widok** > **Pola definiowane przez użytkownika**.

   :::

2. Sprawdź status KSeF w panelu pól UDF.

    Dla dokumentu, który podlega standardowo skonfigurowanemu zachowaniu wysyłania, status początkowy to **NO – Domyślne**.

   Podczas przetwarzania w KSeF w **SAP Business One** mogą pojawiać się następujące statusy:

      - **ND - Nie dotyczy**: Dokument nie jest przeznaczony do wysłania do KSeF.
      - **NO - Domyślne**: Dokument podlega domyślnemu zachowaniu wysyłania określonemu w konfiguracji firmy. To, czy dokument zostanie wysłany, zależy od tej konfiguracji.
      - **FO - Wymuś wysłanie**: Wymusza wysłanie dokumentu do KSeF niezależnie od domyślnie skonfigurowanego zachowania.
      - **XE - Błąd generowania**: Generowanie XML nie powiodło się, na przykład z powodu nieprawidłowych lub niekompletnych danych dokumentu.
      - **XO - XML wygenerowane**: Plik XML został wygenerowany pomyślnie, a dokument oczekuje na wysłanie.
      - **SE - Błąd przesyłania**: Wystąpił błąd podczas wysyłania dokumentu do KSeF.
      - **SO - Przesłane do KSeF**: Dokument został pomyślnie wysłany do KSeF.  

3. Dodaj dokument w SAP Business One.

   :::info[note]

   Generowanie XML działa asynchronicznie po zapisaniu dokumentu SAP Business One. Dlatego odpowiedni rekord może nie pojawić się od razu w **Faktury wychodzące**, a status KSeF w SAP Business One może zostać zaktualizowany po krótkiej chwili.

   Odśwież dokument lub **Faktury wychodzące**, aby wyświetlić najnowsze informacje o przetwarzaniu.

   :::

4. Odświeżaj dokument, aż status zmieni się na **XO – XML wygenerowane**.

5. Faktura jest teraz gotowa do wysłania do KSeF.

6. Kliknij prawym przyciskiem myszy w dowolnym miejscu faktury i wybierz **Komunikacja KSeF**.

7. Wybierz **Wyślij do KSeF**.

8. Poczekaj na zakończenie procesu wysyłania.

9. Gdy **Status integracji** pokazuje **Sukces**, zamknij okno.

10. Odśwież dokument SAP Business One i sprawdź jego status KSeF.

    Po pomyślnym zakończeniu operacji powinien być widoczny status **SO - Przesłane do KSeF**.

## Informacje o statusie integracji {#about-integration-status}

Pole **Status integracji** w CompuTec KSeF pozwala monitorować postęp faktury podczas przetwarzania w KSeF.

Główny przebieg przetwarzania to: **Otwarty** > **Przetwarzanie** > **Wysłana** > **Sukces**.

Przetwarzanie może również zakończyć się statusem **Błąd** lub **Błąd odbioru**.

:::info[note]
**Status KSeF** wyświetlany w **polu UDF SAP Business One** oraz **Status integracji** wyświetlany w **CompuTec KSeF** dostarczają informacji z różnych części procesu przetwarzania:  
      - Użyj **statusu KSeF w SAP Business One**, aby szybko sprawdzić stan przetwarzania dokumentu w KSeF z poziomu dokumentu źródłowego.
      - Użyj **Status integracji** w **CompuTec KSeF**, gdy chcesz bardziej szczegółowo monitorować proces przetwarzania w KSeF.
:::

### Otwarty

Faktura jest gotowa do przetwarzania.

### Przetwarzanie

CompuTec KSeF przetwarza fakturę.

Poczekaj na zakończenie przetwarzania, zanim podejmiesz dalsze działania.

### Wysłana

Faktura została przesłana i oczekuje na potwierdzenie z KSeF.

### Sukces

KSeF pomyślnie przetworzył fakturę.

CompuTec KSeF zapisuje numer KSeF i udostępnia kod QR do weryfikacji faktury.

### Błąd

Proces wysyłania nie powiódł się.

Status ten może wystąpić z powodu tymczasowego problemu z komunikacją lub przetwarzaniem. W zależności od skonfigurowanego przetwarzania w tle CompuTec KSeF może ponawiać nieudane sesje. Możesz również ponownie spróbować wysłać fakturę ręcznie.

### Błąd odbioru

KSeF odrzucił fakturę.

Sprawdź **Opis błędu** w szczegółach faktury, aby zidentyfikować problem. Popraw odpowiednie dane w SAP Business One i postępuj zgodnie z procedurą obowiązującą w Twojej firmie dotyczącą wystawiania faktury korygującej.

## Rezultat

Faktura wychodząca została przesłana do KSeF.

Po pomyślnym przetworzeniu faktury przez KSeF:

- **Status integracji** zmienia się na **Sukces**.
- KSeF nadaje fakturze numer KSeF.
- CompuTec KSeF zapisuje informacje o przetwarzaniu w KSeF.
- Kod QR do weryfikacji faktury staje się dostępny.

## Dodatkowe informacje

CompuTec KSeF grupuje faktury wychodzące w sesje KSeF podczas procesu wysyłania. Informacje o sesji dostępne dla faktury pozwalają sprawdzić historię jej przetwarzania.

Jeśli faktura istnieje w SAP Business One, ale nie pojawia się od razu w **Faktury wychodzące**, generowanie XML może być jeszcze w toku. Generowanie XML działa asynchronicznie po zapisaniu dokumentu SAP Business One.

## Następne kroki

Po pomyślnym przetworzeniu faktury przez KSeF możesz w CompuTec KSeF sprawdzić jej informacje KSeF, dane faktury, kod QR, daty przetwarzania i historię sesji. [Dowiedz się więcej](/pl/docs/ksef/user-guide/outgoing-invoices/view-outgoing-invo).
