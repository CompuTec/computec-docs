---
sidebar_position: 3
---

# Wyświetlanie faktur wychodzących

Użyj **Szczegóły faktury wychodzącej KSeF** w **CompuTec KSeF**, aby sprawdzić fakturę wychodzącą i informacje o jej przetwarzaniu w KSeF.

Na tej stronie możesz:

- Sprawdzić, czy faktura została pomyślnie przygotowana i przetworzona.
- Znaleźć oficjalny numer KSeF.
- Otworzyć fakturę w portalu KSeF.
- Zobaczyć kod QR do weryfikacji faktury.
- Sprawdzić, kiedy faktura została wygenerowana, przesłana i przetworzona.
- Sprawdzić sprzedawcę, nabywcę, wiersze faktury, VAT i sumy.
- Wygenerować wizualną reprezentację faktury.
- Wyświetlić lub pobrać dokument XML.
- Sprawdzić sesję KSeF powiązaną z fakturą.

Informacje dostępne na stronie zależą od bieżącego statusu przetwarzania faktury.

## Otwieranie szczegółów faktury w CompuTec KSeF

1. Zaloguj się do **CompuTec AppEngine Launchpad**.

    ![alt text](media/view-outgoing-invo/login1.png)

2. Wybierz firmę.

    ![alt text](media/view-outgoing-invo/login2.png)

3. Otwórz **CompuTec KSeF**.

4. Wybierz **Faktury wychodzące**.

    ![alt text](media/view-outgoing-invo/out-send1.png)

5. Wybierz fakturę, którą chcesz sprawdzić.

    ![alt text](media/view-outgoing-invo/out-send8.png)

6. Otwiera się strona **Szczegóły faktury wychodzącej KSeF**.

    ![alt text](media/view-outgoing-invo/out-send9.png)

:::note[info]
Szczegóły **CompuTec KSeF** dla faktury wychodzącej możesz również otworzyć bezpośrednio z powiązanego dokumentu **SAP Business One**.

1. Otwórz dokument wychodzący w **SAP Business One**.
2. Kliknij prawym przyciskiem myszy w dowolnym miejscu dokumentu.
3. Wybierz **Komunikacja KSeF**.

    ![SAP Business One sales invoice with the context menu open and Komunikacja KSeF selected; the invoice shows customer, document number, status, posting date, and KSeF user-defined fields including KSEF - Numer, KSEF - dokument wych., KSEF - dokument przych., KSEF - Błąd, KSEF - Status, KSEF - Plik XML, and KSEF - QR kod](media/view-outgoing-invo/ksef-out1.png)

4. Otwiera się strona **Szczegóły faktury wychodzącej KSeF** dla wybranego dokumentu SAP Business One.

    ![CompuTec KSeF Output Invoice Details screen in the General tab. The central invoice panel shows Integration Status Otwarty, XML Generation Status Sukces, and Offline Mode Nie, with buttons Generuj Kody Offline, Wyślij do KSeF, Odśwież, and Wstecz. The SAP Business One UDF panel on the right lists KSEF - Numer, KSEF - dokument wych., KSEF - dokument przych., KSEF - Błąd, KSEF - Status, KSEF - Plik XML, and KSEF - QR kod.](media/view-outgoing-invo/ksef-out2.png)

:::

## Sprawdzenie statusu faktury

Góra strony zapewnia szybki przegląd faktury i jej bieżącego stanu przetwarzania.

![alt text](media/view-outgoing-invo/out-send10.png)

Możesz zobaczyć:

- **Status integracji** – Pokazuje bieżący etap przetwarzania w KSeF. Na przykład **Sukces** oznacza, że KSeF pomyślnie przetworzył fakturę. [Dowiedz się więcej](/pl/docs/ksef/user-guide/outgoing-invoices/send-outgoing-inv#about-integration-status)
- **Status generowania XML** – Pokazuje, czy CompuTec KSeF pomyślnie wygenerował i zwalidował dokument XML.
- **Tryb offline** – Pokazuje, czy do faktury ma zastosowanie przetwarzanie offline.

Możesz również wybrać **Odśwież**, aby wyświetlić najnowsze informacje.

Niektóre informacje, takie jak numer KSeF i kod QR do weryfikacji, stają się dostępne dopiero po osiągnięciu przez fakturę odpowiedniego etapu przetwarzania.

:::info[note]
**Status generowania XML** i **Status integracji** oznaczają różne etapy przetwarzania faktury.

- **Status generowania XML** wskazuje, czy CompuTec KSeF pomyślnie przygotował i zwalidował dokument XML wymagany przez KSeF.
- **Status integracji** wskazuje postęp faktury podczas komunikacji z KSeF.

Pomyślnie wygenerowany dokument XML nie oznacza, że faktura została już zaakceptowana przez KSeF. Na przykład **Status generowania XML** może mieć wartość **Sukces**, gdy faktura nadal oczekuje na wysłanie lub przetworzenie przez KSeF.
:::

## Ogólne

Karta **Ogólne** zawiera główne informacje o przetwarzaniu faktury i jej danych w KSeF.

### Informacje podstawowe

Użyj **Informacje podstawowe**, aby zidentyfikować fakturę, jej źródłowy dokument SAP Business One oraz sesję KSeF użytą do jej przetworzenia.

![alt text](media/view-outgoing-invo/out-send11.png)

Sekcja zawiera:

- **Kod**: Identyfikuje rekord faktury w CompuTec KSeF.
- **Numer referencyjny**: Pokazuje numer referencyjny faktury.
- **Typ dokumentu bazowego**: Pokazuje typ źródłowego dokumentu SAP Business One.
- **Numer wewnętrzny dokumentu bazowego**: Pokazuje wewnętrzny numer pozycji źródłowego dokumentu SAP Business One.
- **Referencja sesji**: Identyfikuje sesję KSeF, w której przetworzono fakturę.
- **Identyfikator korelacji sesji**: Dodatkowy identyfikator sesji przetwarzania.
- **Opis błędu**: Wyświetla informacje o wyniku przetwarzania lub o błędzie, jeśli są dostępne.

Jeśli faktura nie została przetworzona pomyślnie, sprawdź **Opis błędu**, aby znaleźć informacje pomocne w ustaleniu problemu.

### Informacje KSeF

Sekcja **Informacje KSeF** zawiera informacje związane z przetwarzaniem faktury w KSeF.

![alt text](media/view-outgoing-invo/out-send12.png)

Po pomyślnym przetworzeniu znajdziesz tutaj:

- **Numer KSeF**: Oficjalny numer nadany fakturze przez KSeF.
- **Numer referencyjny KSeF**: Numer referencyjny nadany podczas przetwarzania w KSeF.
- **Skrót faktury (hash)**: Wartość używana do weryfikacji danych faktury.
- **Numer porządkowy**: Pokazuje numer kolejny faktury w sesji KSeF.
- **Data fakturowania KSeF**: Pokazuje datę fakturowania zapisaną podczas przetwarzania w KSeF.
- **Typ XML**: Pokazuje format XML użyty dla faktury, na przykład **FA3**.
- **Adres URL pobrania z KSeF**: Udostępnia link **Otwórz w portalu KSeF**. Kliknij go, gdy chcesz otworzyć fakturę w portalu KSeF.

### Kod QR I – weryfikacja faktury

Po pomyślnym przetworzeniu **Kod QR I – weryfikacja faktury** wyświetla kod QR używany do weryfikacji faktury w KSeF.

![alt text](media/view-outgoing-invo/out-send13.png)

Użytkownicy mogą zeskanować kod QR, aby uzyskać dostęp do informacji weryfikacyjnych faktury.

W przypadku faktur przetworzonych w trybie offline mogą być dostępne dodatkowe informacje o kodzie QR.

### Znaczniki czasu

Sekcja **Znaczniki czasu** pokazuje, kiedy miały miejsce główne etapy przetwarzania w KSeF.

![alt text](media/view-outgoing-invo/out-send14.png)

Możesz sprawdzić:

- **Data generowania XML**: Kiedy wygenerowano dokument XML.
- **Data wysłania**: Kiedy fakturę przesłano do KSeF.
- **Data przetwarzania**: Kiedy zakończono przetwarzanie w KSeF.

Te znaczniki czasu mogą pomóc w śledzeniu faktury podczas procesu wysyłania.

### Historia sesji

Sekcja **Historia sesji** pokazuje sesje KSeF powiązane z fakturą.

![alt text](media/view-outgoing-invo/out-send15.png)

Wybierz sesję, aby otworzyć jej szczegóły.

Wskaźnik **Najnowsza** oznacza najnowszą sesję powiązaną z fakturą.

:::note[info]
Te informacje są szczególnie przydatne, gdy musisz sprawdzić historię przetwarzania faktury, która została uwzględniona w więcej niż jednej sesji.
:::

## Przetwarzana faktura

Otwórz sekcję **Przetwarzana faktura**, aby sprawdzić informacje zawarte w fakturze w przystępnej formie.

### Informacje o sprzedawcy

Sekcja **Informacje o sprzedawcy** wyświetla informacje o sprzedawcy, takie jak nazwa sprzedawcy, NIP i dane kontaktowe.

![alt text](media/view-outgoing-invo/out-send16.png)

### Informacje o nabywcy

Sekcja **Informacje o nabywcy** wyświetla informacje o nabywcy zawarte w fakturze, takie jak nazwa nabywcy, NIP i adres.

![alt text](media/view-outgoing-invo/out-send17.png)

W zależności od danych faktury mogą być wyświetlane dodatkowe informacje o nabywcy.

### Pozycje faktury

Sekcja **Pozycje faktury** pokazuje poszczególne pozycje zawarte w fakturze.

![alt text](media/view-outgoing-invo/out-send18.png)

Dla każdego wiersza możesz sprawdzić informacje takie jak:

- Kod towaru lub konto.
- Opis.
- Ilość.
- Jednostka.
- Cena jednostkowa.
- Wartość netto.
- Stawka VAT.
- Kwota VAT.

Użyj tej sekcji, aby sprawdzić, jakie towary i kwoty zawiera faktura przygotowana dla KSeF.

### Podsumowanie i sumy faktury

Sekcja **Podsumowanie i sumy faktury** przedstawia podsumowanie finansowe faktury.

![alt text](media/view-outgoing-invo/out-send19.png)

**Podział VAT** pokazuje kwoty netto i VAT dla każdej stawki VAT uwzględnionej w fakturze.

Możesz również sprawdzić **Łączna kwota brutto**.

Wraz z wierszami faktury sekcja ta pozwala szybko zweryfikować informacje finansowe zawarte w fakturze.

## Podgląd dokumentu

Użyj **Podgląd dok.**, gdy chcesz zobaczyć fakturę jako sformatowany dokument, zamiast sprawdzać poszczególne pola.

![alt text](media/view-outgoing-invo/out-send20.png)

Kliknij **Wygeneruj podgląd dok.**, aby utworzyć reprezentację PDF w stylu Ministerstwa Finansów na podstawie XML faktury.

![alt text](media/view-outgoing-invo/out-send23.png)

Ten widok może być przydatny, gdy chcesz sprawdzić fakturę w znanym formacie dokumentu.

![alt text](media/view-outgoing-invo/out-send21.png)

:::info[note]

Wizualizacja jest generowana z XML faktury. Przedstawia informacje zawarte w XML, a nie oryginalny układ wydruku SAP Business One.

:::

## Dokument XML

W sekcji **Dokument XML** zobaczysz dokument XML wygenerowany dla KSeF.

![alt text](media/view-outgoing-invo/out-send22.png)

XML zawiera dane faktury w formacie używanym do przetwarzania w KSeF.

Możesz:

- Sprawdzić XML bezpośrednio na stronie.
- Kliknąć **Pobierz XML**, aby zapisać kopię dokumentu.

Większość użytkowników biznesowych może użyć **Przeanalizowana faktura** lub **Wizualizacja dok.**, aby sprawdzić informacje o fakturze bez pracy bezpośrednio z XML.

**Dokument XML** jest przydatny głównie wtedy, gdy trzeba sprawdzić rzeczywisty plik używany do przetwarzania w KSeF lub przekazać go do dalszej analizy.

## Co sprawdzić po pomyślnym przetworzeniu

Gdy faktura została pomyślnie przetworzona, możesz użyć tej strony, aby potwierdzić wynik.

Sprawdź, czy:

- **Status integracji** ma wartość **Sukces**.
- **Status generowania XML** ma wartość **Sukces**.
- Przypisano **Numer KSeF**.
- **Data fakturowania KSeF** jest dostępna.
- Kod QR do weryfikacji faktury jest dostępny.
- **Data wysłania** i **Data przetwarzania** są dostępne.

Możesz również wybrać **Otwórz w portalu KSeF**, aby otworzyć fakturę w KSeF.

## Co sprawdzić, jeśli przetwarzanie nie powiodło się

Jeśli faktura nie została przetworzona pomyślnie:

1. Sprawdź **Status integracji** i **Status generowania XML** u góry strony.
2. Sprawdź **Opis błędu** w sekcji **Informacje podstawowe**.
3. Otwórz **Przeanalizowana faktura**, aby sprawdzić dane faktury przygotowane dla KSeF.
4. Sprawdź **Historia sesji**, aby zapoznać się z historią wysyłania faktury.
5. W razie potrzeby otwórz **Dokument XML**, aby sprawdzić lub pobrać wygenerowany XML.

Dostępne informacje zależą od etapu, na którym wystąpił problem.

## Rezultat

Możesz użyć **Szczegóły faktury wychodzącej KSeF**, aby sprawdzić pełne informacje o przetwarzaniu dostępne dla faktury wychodzącej.

Strona gromadzi w jednym miejscu status faktury, informacje KSeF, kod QR do weryfikacji, daty przetwarzania, historię sesji, zawartość faktury, wizualizację dokumentu i dokument XML.

## Następne kroki

W zależności od wyniku dla faktury:

- Jeśli faktura została przetworzona pomyślnie, nie są wymagane żadne dalsze działania.
- Aby sprawdzić sesję KSeF użytą do przetworzenia faktury, wybierz sesję w **Historia sesji**. Zobacz **Wyświetlanie i monitorowanie sesji KSeF**.
- Jeśli faktura nie została przetworzona pomyślnie, użyj **Opis błędu**, **Przeanalizowana faktura**, **Historia sesji** oraz, w razie potrzeby, **Dokument XML**, aby zbadać problem.

:::note[info]

Więcej informacji o wysyłaniu i monitorowaniu faktur wychodzących znajdziesz w artykule [**Wysyłanie faktur wychodzących do KSeF**](/pl/docs/ksef/user-guide/outgoing-invoices/send-outgoing-inv).

:::
