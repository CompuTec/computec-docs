---
sidebar_position: 1
---

# Wprowadzenie do CompuTec KSeF

**CompuTec KSeF** łączy SAP Business One z Krajowym Systemem e-Faktur (KSeF). Za pomocą aplikacji możesz wysyłać do KSeF faktury sprzedaży wystawione w SAP Business One. Możesz też pobierać z KSeF faktury wystawione na Twoją firmę i na ich podstawie przygotowywać dokumenty zakupu.

Wysyłkę i pobieranie faktur można zautomatyzować za pomocą zadań w tle w CompuTec AppEngine.

## Jak przebiega wymiana faktur

### Wysyłanie faktur sprzedaży do KSeF

W SAP Business One wystawiasz jeden z obsługiwanych dokumentów, na przykład fakturę sprzedaży (A/R), fakturę korygującą lub fakturę zaliczkową A/R. Następnie CompuTec KSeF przetwarza dokument w kilku etapach.

1. **Przygotowanie pliku XML.** Aplikacja rozpoznaje dokument przeznaczony do wysyłki, generuje plik XML i sprawdza jego zgodność ze schematem KSeF.
2. **Wysyłka.** Aplikacja wysyła fakturę zgodnie z harmonogramem. Gdy plik XML jest gotowy, możesz też ręcznie uruchomić wysyłkę.
3. **Sprawdzenie wyniku.** Aplikacja sprawdza status faktury w KSeF i zapisuje wynik przetwarzania. Gdy KSeF przyjmie fakturę, aplikacja zapisuje nadany jej numer KSeF i udostępnia kod QR do weryfikacji faktury.

Funkcje związane z wysyłką są również dostępne bezpośrednio w obsługiwanych dokumentach w SAP Business One.

### Pobieranie faktur z KSeF i przygotowywanie dokumentów zakupu

O tym, które faktury aplikacja pobiera z KSeF i jak je przetwarza, decydują ustawienia kategorii. W zależności od tych ustawień CompuTec KSeF może wykonać następujące czynności.

1. **Pobranie faktury.** Aplikacja pobiera z KSeF fakturę, która spełnia kryteria określone w kategorii.
2. **Rozpoznanie kontrahenta i rodzaju dokumentu.** Na podstawie danych z faktury aplikacja wyszukuje kontrahenta w SAP Business One oraz ustala typ i podtyp dokumentu zakupu.
3. **Dopasowanie danych.** Aplikacja dopasowuje pozycje faktury do towarów w SAP Business One, a fakturę do istniejących dokumentów bazowych.
4. **Przygotowanie dokumentu zakupu.** Aplikacja tworzy w SAP Business One dokument tymczasowy faktury zakupu. Następnie monitoruje przetwarzanie faktury do czasu utworzenia docelowego dokumentu zakupu.

## Praca z fakturami w CompuTec AppEngine Launchpad

W **CompuTec AppEngine Launchpad** otwórz aplikację **CompuTec KSeF**. Konfiguracja firmy i Twoje uprawnienia w SAP Business One określają, które widoki i funkcje są dla Ciebie dostępne.

![Aplikacja CompuTec KSeF w CompuTec AppEngine Launchpad](media/launch1.png)

### Jak sprawdzić, czy KSeF przyjął fakturę?

W widoku **Faktury Wyjściowe** sprawdzisz, czy plik XML jest gotowy do wysyłki i jaki status ma faktura w KSeF. Z tego widoku możesz też ręcznie wysłać przygotowaną fakturę.

Otwórz szczegóły faktury, aby sprawdzić status integracji, daty przetwarzania i historię sesji wysyłkowych. Możesz również wyświetlić dane i wizualizację faktury oraz plik XML.

Po przyjęciu faktury przez KSeF w jej szczegółach znajdziesz numer KSeF. Dostępność kodów QR i zakres wyświetlanych informacji zależą od trybu przetwarzania faktury.

![Widok Faktury Wyjściowe ze statusem przetwarzania faktur sprzedaży](media/lanuch2wyj.png)

### Gdzie znaleźć faktury pobrane z KSeF?

W widoku **Faktury Wejściowe** znajdziesz faktury wystawione na Twoją firmę i pobrane z KSeF. Dla każdej faktury możesz sprawdzić etap przetwarzania i kontynuować przygotowywanie dokumentu zakupu w SAP Business One.

![Widok Faktury Wejściowe z listą faktur pobranych z KSeF](media/lanuch3wej.png)

### Jak sprawdzić wynik całej wysyłki?

Sesja wysyłkowa obejmuje jedną lub więcej faktur przekazanych do KSeF w ramach tej samej wysyłki.

W widoku **Sesje** sprawdzisz status i wynik wysyłki. Wybierz sesję, aby zobaczyć listę objętych nią faktur.

![Widok Sesje z informacjami o wysyłkach faktur do KSeF](media/lanuch4ses.png)

### Gdzie ustawić reguły przetwarzania faktur przychodzących?

W widoku **Kategorie** administrator lub konsultant określa, które faktury aplikacja ma pobierać z KSeF. Dla każdej kategorii może też określić, jak aplikacja ma przetwarzać pobrane faktury.

- **Kontrahenci i towary** – jak wyszukiwać kontrahentów i dopasowywać pozycje faktury do towarów w SAP Business One.
- **Dokumenty zakupu** – jak ustalać typ i podtyp dokumentu oraz dopasowywać fakturę do dokumentów bazowych.
- **Pola dokumentu** – do których pól w SAP Business One przenosić dane z faktury.
- **Dokumenty tymczasowe** – kiedy tworzyć dokument tymczasowy faktury zakupu.

![Widok Kategorie z ustawieniami przetwarzania faktur przychodzących](media/lanuch5.png)

## Konfiguracja integracji dla firmy

Przed rozpoczęciem pracy administrator lub konsultant konfiguruje integrację dla wybranej firmy w SAP Business One.

1. [Zainstaluj aplikację CompuTec KSeF](administrator-guide/installation/plugin-installation).
2. Przygotuj certyfikaty wymagane przez funkcje, z których będzie korzystać firma.
3. W **Panelu administracyjnym CompuTec AppEngine** skonfiguruj **CompuTec KSeF Core**.
4. W tym samym panelu skonfiguruj zadania w tle dla operacji, które chcesz zautomatyzować.
5. Jeśli firma będzie pobierać faktury z KSeF, utwórz kategorie w aplikacji **CompuTec KSeF**.
6. Nadaj użytkownikom odpowiednie uprawnienia w SAP Business One.

### Ustawienia CompuTec KSeF Core

W **CompuTec KSeF Core** wybierz środowisko KSeF, metodę uwierzytelniania i schemat KSeF. Określ też, jak aplikacja ma generować i przechowywać pliki XML. W tym miejscu skonfigurujesz również certyfikaty i pobieranie faktur przychodzących.

### Uwierzytelnianie i tryb offline

Do uwierzytelniania w KSeF możesz użyć certyfikatu lub tokenu dostępu. Jeśli wybierzesz certyfikat, wskaż jednego z obsługiwanych dostawców certyfikatów, na przykład magazyn certyfikatów systemu Windows.

Jeśli firma korzysta z trybu offline, skonfiguruj certyfikat do generowania kodów QR w tym trybie. Możesz go skonfigurować niezależnie od certyfikatu do uwierzytelniania.

### Zadania w tle

W CompuTec AppEngine możesz zautomatyzować wybrane etapy obsługi faktur.

| Obszar | Co mogą robić zadania w tle |
| --- | --- |
| Przygotowanie faktur | Generować pliki XML po utworzeniu obsługiwanych dokumentów w SAP Business One. |
| Wysyłka do KSeF | Wysyłać faktury zgodnie z harmonogramem, wznawiać przerwane sesje i ponawiać nieudane wysyłki. |
| Pobieranie z KSeF | Pobierać faktury przychodzące zgodnie z harmonogramem. |
| Monitorowanie dokumentów zakupu | Śledzić przetwarzanie faktur przychodzących i powiązanych z nimi dokumentów w SAP Business One. |

## Następne kroki

- **Jeśli konfigurujesz integrację**, przejdź do instrukcji [Konfiguracja CompuTec KSeF](/pl/docs/ksef/administrator-guide/configuration/).
- **Jeśli chcesz wysłać fakturę sprzedaży**, przejdź do instrukcji [Wysyłanie faktur wychodzących do KSeF](user-guide/outgoing-invoices/send-outgoing-inv).

W **Przewodniku użytkownika** znajdziesz też instrukcje dotyczące obsługi faktur przychodzących, sprawdzania wyników wysyłki, weryfikacji faktur za pomocą kodów QR i rozwiązywania problemów z przetwarzaniem.
