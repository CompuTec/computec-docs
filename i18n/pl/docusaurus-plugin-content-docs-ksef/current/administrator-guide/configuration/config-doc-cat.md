---
sidebar_position: 5
---

# Konfiguracja kategorii dokumentów przychodzących CompuTec KSeF

Skonfiguruj kategorie dokumentów przychodzących, aby określić, w jaki sposób CompuTec KSeF pobiera, dopasowuje i przetwarza dokumenty pobrane z KSeF.

Użyj ustawień kategorii, aby kontrolować filtry pobierania, dopasowywanie kontrahentów, tworzenie dokumentów tymczasowych, ustalanie dokumentów i towarów, dopasowywanie dokumentów bazowych oraz mapowania pól.

Konfiguruj te kategorie tylko wtedy, gdy Twoja firma używa CompuTec KSeF do przetwarzania dokumentów przychodzących.

## Przed rozpoczęciem

Zanim skonfigurujesz kategorie dokumentów przychodzących:

- Skonfiguruj pobieranie dokumentów przychodzących w aplikacji CompuTec KSeF Core.
- Włącz wymagane zadania przetwarzania w tle dla dokumentów przychodzących.
- Upewnij się, że masz autoryzację do zarządzania kategoriami KSeF w SAP Business One.

## Otwieranie kategorii dokumentów przychodzących

1. W SAP Business One przejdź do **Moduły** > **Zakup** > **Ksef - dokumenty przychodzące**.

    ![alt text](media/doc-categ-config/doc-cat1.png)

2. Zaloguj sie do **Launchpada CompuTec KSeF**.

    ![alt text](media/doc-categ-config/doc-cat2.png)

3. Otwórz **Kategorie**.

    ![alt text](media/doc-categ-config/doc-cat3.png)

4. Kliknij kategorię, którą chcesz skonfigurować.

    ![alt text](media/doc-categ-config/doc-cat4.png)

5. Kliknij **Edytuj**.

    ![alt text](media/doc-categ-config/doc-cat5.png)

## Konfiguracja informacji podstawowych

Użyj **Informacje podstawowe**, aby określić ogólne ustawienia przetwarzania dla kategorii.

![alt text](media/doc-categ-config/doc-cat6.png)

### Kod

Wyświetla unikalny kod kategorii.

:::note[info]

Przykład: `PURCHASE_SERVICE`.

:::

### Opis

Wprowadź opis, który pomoże użytkownikom zidentyfikować kategorię.

### Aktywna

Wybierz **Tak**, aby włączyć kategorię.

### Typ kontrahenta

Wybierz typ kontrahenta (Business Partner) SAP Business One używany dla dokumentów w tej kategorii.

:::note[info]

Dla faktur zakupu wybierz **Dostawca**.

:::

### Autom. tworzenie kontrahenta

Wybierz, czy CompuTec KSeF ma automatycznie tworzyć kontrahenta, gdy nie może dopasować przychodzącego dokumentu KSeF do istniejącego kontrahenta.

:::note[info]

Zalecamy **Nie**, aby użytkownicy mogli sprawdzić nowych kontrahentów przed ich utworzeniem.

:::

### Domyślny kod banku

Wprowadź domyślny kod banku używany podczas przetwarzania dokumentów w tej kategorii.

### Domyślny typ dokumentu

Wybierz domyślny typ dokumentu SAP Business One.

:::note[info]

Dla `PURCHASE_SERVICE` wybierz **Faktura**.

:::

### Domyślny podtyp dokumentu

Wybierz domyślny podtyp dokumentu.

:::note[info]

Dla `PURCHASE_SERVICE` wybierz **Usługa**.

:::

### Wymagaj wszystkich wierszy

Wybierz, czy wszystkie wiersze przychodzącego dokumentu KSeF muszą zostać pomyślnie dopasowane, zanim CompuTec KSeF będzie mógł przetworzyć dokument.

:::note[info]

Wartość domyślna to **Nie**.

:::

### Zezwalaj na częściowy dokument tymczasowy

Wybierz, czy CompuTec KSeF może utworzyć dokument tymczasowy, gdy można przetworzyć tylko część przychodzącego dokumentu.

:::note[info]

Użyj **Nie**, gdy dokument SAP Business One ma odzwierciedlać kompletną fakturę KSeF.

:::

### Ręczne tworzenie dokumentu tymczasowego

Wybierz **Tak**, jeśli użytkownicy mają sprawdzić przychodzący dokument przed ręcznym utworzeniem jego dokumentu tymczasowego w SAP Business One.

Zapobiega to automatycznemu tworzeniu dokumentu tymczasowego przez CompuTec KSeF, zanim przychodzący dokument zostanie sprawdzony.

## Konfiguracja filtra pobierania dokumentów przychodzących

Użyj **Filtr pobierania dokumentów przychodzących**, aby określić, które dokumenty CompuTec KSeF pobiera z KSeF i w jaki sposób ustala zakres pobierania.

![alt text](media/doc-categ-config/doc-cat7.png)

### Użyj HWM (przyrostowo)

Wybierz **Tak**, aby używać pobierania przyrostowego.

CompuTec KSeF śledzi ostatni przetworzony punkt i pobiera dokumenty, które nie zostały jeszcze pobrane.

:::note[info]

Zalecamy to ustawienie przy regularnym przetwarzaniu KSeF.

:::

### Typ daty

Wybierz datę KSeF, której CompuTec KSeF ma używać do filtrowania dokumentów.

:::note[info]

Przy regularnym przetwarzaniu zalecamy **Trwałe przechowywanie**.

:::

### Data od

Wprowadź początek okresu pobierania.

:::note[info]

Użyj tego pola na przykład wtedy, gdy starsze dokumenty KSeF zostały już przetworzone ręcznie i nie powinny być pobierane ponownie.

Jeśli pozostawisz to pole puste, domyślnie używana jest bieżąca data.

:::

### Data do

Wprowadź koniec okresu pobierania.

:::note[info]

Przy bieżącym przetwarzaniu pozostaw to pole puste.

:::

### Kryteria filtrowania

Użyj **Kryteria filtrowania**, aby dodatkowo ograniczyć, które dokumenty KSeF pobiera CompuTec KSeF.

Dostępne kryteria obejmują:

- Subject Type
- Form Type
- Seller NIP
- Identyfikację nabywcy (Buyer)
- Self Invoicing
- Invoice Types

:::note[info]

W przypadku faktur zakupu, w których Twoja firma jest nabywcą, ustaw **Typ podmiotu** na **Podmiot 2 (nabywca)**.

:::

:::info[Warto wiedzieć]

Stosuj dodatkowe kryteria filtrowania tylko wtedy, gdy musisz ograniczyć, które dokumenty KSeF są pobierane. W przeciwnym razie zachowaj wartości domyślne.

:::

## Konfiguracja ustawień przetwarzania

Użyj **Ustawienia przetwarzania**, aby określić, w jaki sposób CompuTec KSeF grupuje, dopasowuje i konwertuje pobrane dokumenty na dokumenty tymczasowe SAP Business One.

![alt text](media/doc-categ-config/doc-cat8.png)

### Przetwarzaj według CardCode

Wybierz **Tak**, aby przetwarzać pobrane dokumenty osobno dla każdego dopasowanego kontrahenta.

### Zezwalaj na częściową ilość bazową

Wybierz, czy CompuTec KSeF może przetworzyć dokument, gdy ilość na fakturze przychodzącej różni się od ilości dostępnej na dopasowanym dokumencie bazowym.

:::note[info]
Na przykład jeśli dokument bazowy zawiera ilość 100, a faktura przychodząca 50, wybierz **Tak**, aby umożliwić przetworzenie częściowej ilości.
:::

### Tryb tworzenia dokumentu tymczasowego

Wybierz, w jaki sposób CompuTec KSeF tworzy dokumenty tymczasowe SAP Business One.

:::note[info]
W przykładowej konfiguracji używany jest **SqlProcessor**. Pozwala on procedurom SQL przygotować dane dokumentu wymagane do utworzenia dokumentu tymczasowego.
:::

### Procedura SQL: Nagłówek

Wybierz procedurę SQL, która przygotowuje dane nagłówka dokumentu tymczasowego.

### Procedura SQL: Wiersze

Wybierz procedurę SQL, która przygotowuje dane wierszy dokumentu tymczasowego.

### Post-procesory

Użyj skonfigurowanych post-procesorów, aby wykonywać dodatkowe przetwarzanie na różnych etapach, takich jak po pobraniu dokumentu, po dopasowaniu kontrahenta i po przetworzeniu wierszy dokumentu.

:::warning[Important]
Pozostaw domyślne procedury SQL i post-procesory, chyba że Twoje wdrożenie wymaga niestandardowego przetwarzania.

Jeśli musisz dostosować procedurę standardową, utwórz jej kopię o unikalnej nazwie i użyj tej procedury w konfiguracji.

Nie modyfikuj procedur standardowych bezpośrednio. Aktualizacje aplikacji mogą nadpisać Twoje zmiany.
:::

## Konfiguracja ustalania kontrahenta

Użyj **Reguły ustalania CardCode**, aby określić, w jaki sposób CompuTec KSeF dopasowuje przychodzący dokument do istniejącego kontrahenta SAP Business One.

![alt text](media/doc-categ-config/doc-cat9.png)

Możesz włączyć dopasowywanie na podstawie:

- **NIP** – Dopasowuje NIP dostawcy do pola SAP Business One skonfigurowanego w **Pole NIP**. W przykładzie używane jest `LicTradNum`.
- **Nazwa** – Dopasowuje nazwę dostawcy do skonfigurowanego pola SAP Business One. W przykładzie używane jest `CardName`.
- **E-mail** – Dopasowuje kontrahenta po adresie e-mail.
- **REGON** – Dopasowuje po numerze REGON.
- **KRS** – Dopasowuje po numerze KRS.
- **Procedura niestandardowa** – Używa niestandardowej logiki ustalania kontrahenta.
- **Pola niestandardowe** – Używa pól niestandardowych do dopasowywania.

:::note[info]
W przykładowej konfiguracji włączone jest dopasowywanie po **NIP** i **Nazwa**.
:::

## Konfiguracja ustalania typu dokumentu

Użyj **Reguły Określania Typu Dokumentu**, aby określić, jakiego typu i podtypu dokumentu SAP Business One CompuTec KSeF ma użyć dla dokumentu przychodzącego.

![alt text](media/doc-categ-config/doc-cat10.png)

Reguła może zawierać:

- Kolejność
- Pole źródłowe
- Operator
- Wartość
- Wynikowy typ dokumentu
- Wynikowy podtyp dokumentu
- Opcjonalną procedurę niestandardową
- Komentarz
- Czy reguła jest aktywna

CompuTec KSeF ocenia reguły zgodnie z ich kolejnością (**Kolejność**).

Włącz tylko te reguły, które są wymagane w Twoim scenariuszu przetwarzania dokumentów.

## Konfiguracja określania kodu artykułu

Użyj **Reguły Określania Kodu Artykułu**, aby określić, w jaki sposób CompuTec KSeF dopasowuje wiersze faktury przychodzącej do kodów towarów SAP Business One.

![alt text](media/doc-categ-config/doc-cat11.png)

Możesz użyć różnych metod dopasowywania, takich jak EAN, i w razie potrzeby skonfigurować zapasowy kod towaru.

:::info[Warto wiedzieć]

Skonfiguruj reguły ustalania dokumentów i towarów zgodnie z danymi SAP Business One i procesem biznesowym Twojej firmy.

:::

## Konfiguracja dopasowywania dokumentów bazowych

Użyj **Konfiguracja Dokumentu Bazowego**, aby określić, w jaki sposób CompuTec KSeF dopasowuje faktury przychodzące do istniejących dokumentów bazowych SAP Business One.

![alt text](media/doc-categ-config/doc-cat12.png)

Dla każdej reguły możesz określić:

- Typ dokumentu docelowego
- Typ dokumentu bazowego
- Metodę dopasowania
- Dozwolony zakres dat
- Wymagania dotyczące ilości
- Priorytet
- Komentarz
- Czy reguła jest aktywna

:::note[info]

Na przykład **Dopasuj Po: Document Number** nakazuje CompuTec KSeF użycie numeru dokumentu podczas wyszukiwania odpowiadającego dokumentu bazowego.

:::

## Konfiguracja mapowań pól

Użyj **Mapowania Pól**, gdy CompuTec KSeF ma przenieść dane z przychodzącego dokumentu KSeF do określonych pól SAP Business One.

![alt text](media/doc-categ-config/doc-cat13.png)

Mapowanie może określać:

- Typ źródła
- Ścieżkę źródła
- Tabelę docelową
- Typ pola docelowego
- Pole docelowe
- Transformację
- Wartość domyślną
- Warunek
- Komentarz
- Czy reguła jest aktywna

:::info[Warto wiedzieć]

Reguły dokumentów bazowych i mapowania pól zależą od wdrożenia. Dodawaj je lub zmieniaj tylko wtedy, gdy wymaga tego Twój scenariusz przetwarzania dokumentów.

:::

## Zapisywanie kategorii

1. Sprawdź ustawienia kategorii.
2. Kliknij **Zapisz**.

    ![alt text](media/doc-categ-config/doc-cat14.png)

## Rezultat

Kategoria dokumentów przychodzących jest skonfigurowana.

CompuTec KSeF może używać ustawień kategorii do pobierania i przetwarzania dokumentów przychodzących, w tym do dopasowywania kontrahentów, tworzenia dokumentów tymczasowych, ustalania dokumentów i towarów oraz dopasowywania dokumentów bazowych.

:::info[Warto wiedzieć]

Używaj konfiguracji domyślnej, o ile spełnia ona Twoje wymagania biznesowe.

Wprowadzaj niestandardowe procedury SQL, logikę dopasowywania lub mapowania pól tylko wtedy, gdy wymaga tego Twoje wdrożenie.

:::

## Następne kroki

Po skonfigurowaniu kategorii dokumentów przychodzących skonfiguruj wymagane autoryzacje SAP Business One dla użytkowników CompuTec KSeF.

Przypisz dostęp zgodnie z zakresem obowiązków każdego użytkownika, takim jak praca z fakturami przychodzącymi, fakturami wychodzącymi lub konfiguracją administracyjną.

Zobacz [**Konfiguracja autoryzacji SAP Business One dla CompuTec KSeF**](/pl/docs/ksef/administrator-guide/configuration/config-sap-auth).
