---
sidebar_position: 1
---

# Wprowadzenie do CompuTec KSeF

**CompuTec KSeF** integruje **SAP Business One** z **Krajowym Systemem e-Faktur (KSeF)**. Umożliwia wysyłanie faktur sprzedaży z SAP Business One do KSeF oraz pobieranie faktur wystawionych na Twoją firmę. Zadania w tle w **CompuTec AppEngine** mogą automatyzować te operacje.

## Jak przebiega wymiana faktur

### Faktury wychodzące

**SAP Business One > CompuTec KSeF > KSeF**

Proces zaczyna się od utworzenia obsługiwanego dokumentu w SAP Business One, na przykład faktury sprzedaży (A/R), korekty lub faktury zaliczkowej A/R.

1. CompuTec KSeF identyfikuje dokument do przetworzenia.
2. Generuje plik XML i sprawdza jego zgodność ze schematem KSeF.
3. Wysyła dokument do KSeF zgodnie z harmonogramem lub po ręcznym uruchomieniu wysyłki.
4. Sprawdza status dokumentu w KSeF i zapisuje wynik przetwarzania.
5. Po przyjęciu faktury przez KSeF zapisuje nadany jej numer KSeF i udostępnia kod QR do jej weryfikacji.

Funkcje związane z wysyłką do KSeF są dostępne również bezpośrednio z obsługiwanych dokumentów w SAP Business One.

### Faktury przychodzące

**KSeF > CompuTec KSeF > SAP Business One**

W zależności od ustawień kategorii CompuTec KSeF może wykonać następujące czynności:

1. Pobrać fakturę z KSeF.
2. Dopasować fakturę do kontrahenta w SAP Business One.
3. Ustalić typ i podtyp dokumentu zakupu.
4. Dopasować pozycje faktury do towarów w SAP Business One.
5. Dopasować fakturę do istniejących dokumentów bazowych.
6. Utworzyć wersję roboczą dokumentu zakupu w SAP Business One.
7. Monitorować przetwarzanie do momentu utworzenia końcowego dokumentu zakupu w SAP Business One.

## Praca z fakturami w CompuTec AppEngine Launchpad

Otwórz aplikację **CompuTec KSeF** w **CompuTec AppEngine Launchpad**. Dostępne widoki i operacje zależą od konfiguracji firmy oraz Twoich uprawnień w SAP Business One.

![alt text](media/launch1.png)

### Faktury Wyjściowe

W widoku **Faktury Wyjściowe** możesz sprawdzić, czy plik XML jest gotowy i jaki status ma faktura w KSeF. W szczegółach faktury znajdziesz status integracji, daty przetwarzania, numer KSeF, kod QR do weryfikacji, dane i wizualizację faktury, plik XML oraz historię sesji wysyłkowych. Z tego widoku możesz też ręcznie wysłać fakturę, gdy jest gotowa do wysyłki.

![alt text](media/lanuch2wyj.png)

### Faktury Wejściowe

W widoku **Faktury Wejściowe** możesz przeglądać faktury pobrane z KSeF, sprawdzać etap ich przetwarzania i kontynuować tworzenie dokumentów zakupu w SAP Business One.

![alt text](media/lanuch3wej.png)

### Sesje

Sesja wysyłkowa obejmuje jedną lub więcej faktur przekazanych do KSeF w ramach tej samej wysyłki. W widoku **Sesje** możesz sprawdzić status i wynik wysyłki oraz listę faktur w każdej sesji.

![alt text](media/lanuch4ses.png)

### Kategorie

W widoku **Kategorie** administrator lub konsultant określa, które faktury przychodzące CompuTec KSeF ma pobierać i jak ma je przetwarzać. Ustawienia kategorii obejmują filtry pobierania, reguły dopasowania kontrahentów i dokumentów bazowych, ustalanie typu dokumentu i towarów, mapowanie pól oraz tworzenie wersji roboczych.

![alt text](media/lanuch5.png)

## Konfiguracja CompuTec KSeF

Przed rozpoczęciem pracy administrator lub konsultant przygotowuje integrację dla odpowiedniej firmy w SAP Business One. 

Typowa konfiguracja obejmuje:

1. Zainstalowanie CompuTec KSeF.
2. Przygotowanie certyfikatów wymaganych przez wybrane funkcje.
3. Skonfigurowanie ustawień CompuTec KSeF Core w **CompuTec AppEngine Administration Panel**.
4. Skonfigurowanie zadań w tle w **CompuTec AppEngine Administration Panel**.
5. Utworzenie kategorii, jeśli firma będzie przetwarzać faktury przychodzące.
6. Przypisanie użytkownikom odpowiednich uprawnień w SAP Business One.

### CompuTec KSeF Core

W **CompuTec KSeF Core** administrator wybiera środowisko KSeF, metodę uwierzytelniania i schemat KSeF. Konfiguruje też generowanie i przechowywanie plików XML, certyfikaty oraz pobieranie faktur przychodzących.

### Uwierzytelnianie i tryb offline

CompuTec KSeF obsługuje uwierzytelnianie za pomocą certyfikatu lub tokenu dostępu. Certyfikaty można skonfigurować za pomocą obsługiwanych dostawców, w tym magazynu certyfikatów systemu Windows.

Jeśli firma korzysta z trybu offline, administrator konfiguruje certyfikat używany do generowania kodów QR w tym trybie. Certyfikat offline i certyfikat uwierzytelniający można skonfigurować osobno. Kody QR i informacje dostępne w szczegółach faktury zależą od trybu jej przetwarzania.

### Zadania w tle

Zadania w tle w CompuTec AppEngine mogą:

- Generować pliki XML po utworzeniu odpowiednich dokumentów w SAP Business One.
- Wysyłać faktury do KSeF zgodnie z harmonogramem.
- Wznawiać przerwane sesje wysyłkowe i ponawiać nieudane wysyłki.
- Pobierać faktury przychodzące zgodnie z harmonogramem.
- Monitorować przetwarzanie faktur przychodzących i powiązanych dokumentów w SAP Business One.

Wybrane operacje, takie jak wysyłka gotowej faktury, można również uruchomić ręcznie.

## Następne kroki

### Przewodnik administratora

Aby zainstalować aplikację, skorzystaj z [**Przewodnika instalacji CompuTec KSeF**](/docs/ksef/administrator-guide/installation/instalacja).

Aby przygotować integrację, przejdź do [**Konfiguracji CompuTec KSeF**](/i18n/pl/docusaurus-plugin-content-docs-ksef/current/administrator-guide/configuration/konfiguracja).

### Przewodnik użytkownika

W **Przewodniku użytkownika** znajdziesz instrukcje wysyłania faktur, pracy z fakturami przychodzącymi, sprawdzania wyników wysyłki, weryfikowania faktur za pomocą kodów QR oraz rozwiązywania problemów z przetwarzaniem.

Jeśli chcesz wysłać fakturę sprzedaży, przejdź do instrukcji [**Wysyłanie faktur wychodzących do KSeF**](/i18n/pl/docusaurus-plugin-content-docs-ksef/current/user-guide/outgoing-invoices/send-outgoing-inv).
