---
sidebar_position: 2
---

# Praca z listą faktur przychodzących

Użyj listy **Faktury przychodzące**, aby przeglądać faktury pobrane z KSeF i zarządzać nimi, zanim zostaną przetworzone w **CompuTec KSeF**.

Możesz odbierać nowe faktury, wyszukiwać konkretne dokumenty za pomocą filtrów, dostosowywać informacje wyświetlane na liście, zapisywać często używane widoki oraz wykonywać akcje na wybranych fakturach.

## Zanim zaczniesz

Zanim zaczniesz pracować z fakturami przychodzącymi, upewnij się, że:

- [CompuTec KSeF jest skonfigurowany](/docs/ksef/administrator-guide/configuration) do pobierania dokumentów przychodzących.
- Wymagana kategoria dokumentów przychodzących jest aktywna.
- Wymagane [zadania przetwarzania w tle](/pl/docs/ksef/administrator-guide/configuration/background-processing) dla dokumentów przychodzących są włączone.
- Masz wymagane [autoryzacje SAP Business One](/pl/docs/ksef/administrator-guide/configuration/config-sap-auth) dla przychodzących faktur KSeF.

:::info[note]

Sposób przetwarzania faktury przychodzącej zależy od konfiguracji CompuTec KSeF w Twojej firmie. Niektóre etapy przetwarzania mogą być wykonywane automatycznie, a inne mogą wymagać działania użytkownika.

:::

## Otwieranie faktur przychodzących

1. W SAP Business One przejdź do **Moduły** > **Zakup** > **Ksef - dokumenty przychodzące**.

    ![alt text](media/work-list/ksef-incom-1.png)

2. Otwórz **Faktury przychodzące**.

    ![alt text](media/work-list/ksef-incom-2.png)

3. Lista **Faktury przychodzące** wyświetla faktury pobrane z KSeF.

    ![alt text](media/work-list/ksef-incom-3.png)

Możesz teraz znaleźć fakturę, z którą chcesz pracować, lub pobrać nowe faktury z KSeF.

## Pobieranie nowych faktur

CompuTec KSeF pobiera faktury przychodzące zgodnie ze skonfigurowanymi ustawieniami przetwarzania w tle.

Jeśli oczekiwana faktura nie jest wyświetlana na liście, możesz ręcznie sprawdzić, czy są nowe faktury.

1. Otwórz **Faktury przychodzące**.

    ![alt text](media/work-list/inc-inv1.png)

2. Kliknij **Pobierz Faktury**.

    ![alt text](media/work-list/view-out-in2.png)

CompuTec KSeF sprawdza, kiedy faktury były ostatnio pobierane, i pobiera nowe faktury dostępne od tego czasu.

:::info[Note]

Na tym etapie pobrane faktury są przechowywane w CompuTec KSeF do dalszego przetwarzania.

Pobranie danych faktury z KSeF nie powoduje automatycznego utworzenia ani zaksięgowania dokumentu zakupu w SAP Business One. Samo pobranie nie tworzy dokumentu tymczasowego SAP Business One.

:::

## Wybieranie faktury

1. Znajdź fakturę, którą chcesz przetworzyć, na liście **Faktury przychodzące**.

    :::note[info]

    Lista dokumentów przychodzących jest automatycznie sortowana tak, że najnowsze dokumenty znajdują się na górze. Możesz użyć opcji **Sortuj**, aby zmienić kolejność sortowania.

    :::

2. (Opcjonalnie) Użyj dostępnych filtrów, aby znaleźć konkretny dokument. [Dowiedz się więcej](/docs/ksef/user-guide/incoming-invoices/work-with-incom-invo-list#filter-incoming-invoices)

3. Wybierz fakturę.

    ![alt text](media/work-list/wejsc1.png)

4. Otwierają się szczegóły faktury.

    ![alt text](media/work-list/wejsc2.png)

Możesz teraz sprawdzić i przetworzyć wybraną fakturę.

:::note[info]
Informacje o sprawdzaniu faktury i przygotowaniu jej do przetwarzania znajdziesz w [**Przygotowanie faktury przychodzącej do przetwarzania**](/docs/ksef/user-guide/incoming-invoices/prepare-for-process).
:::

## Filtrowanie faktur przychodzących {#filter-incoming-invoices}

Użyj filtrów nad listą **Faktury przychodzące**, aby znaleźć dokumenty, z którymi chcesz pracować.

![alt text](media/work-list/wejsc3.png)

Listę możesz filtrować według:

- **Numer Referencyjny** – Numer faktury nadany przez dostawcę.
- **Numer KSeF** – Unikalny numer faktury nadany przez KSeF.
- **Status Integracji** – Bieżący etap przetwarzania faktury.
- **NIP** – Numer identyfikacji podatkowej (NIP) dostawcy.
- **Typ dokumentu** – Typ dokumentu KSeF, na przykład **VAT**, **KOR**, **ZAL**, **ROZ**, **UPR**, **KOR_ZAL** lub **KOR_ROZ**.
- **Kategoria** – Kategoria przetwarzania przypisana do faktury, na przykład **PURCHASE_ITEMS** lub **PURCHASE_SERVICE**.
- **Nazwa Kontrahenta** – Nazwa kontrahenta (**Business Partner**) powiązanego z fakturą.
- **Zakres Dat Wystawienia** – Data faktury lub zakres dat.

Po wprowadzeniu lub wybraniu wymaganych wartości filtrów kliknij **Start**, aby je zastosować.

Kliknij **Wyczyść**, aby usunąć bieżące wartości filtrów.

### Statusy integracji

Możesz użyć **Status Integracji**, aby znaleźć faktury na określonym etapie przetwarzania.

Dostępne są następujące statusy:

- **Otrzymano** – Faktura została pobrana i jest dostępna w CompuTec KSeF. Nie utworzono jeszcze żadnego dokumentu SAP Business One.
- **Przetworzone** – Faktura została wstępnie przetworzona. CompuTec KSeF ustalił odpowiednie towary lub konta, a faktura może przejść do kolejnych etapów przetwarzania.
- **Dopasowana** – Faktura została dopasowana.
- **Błąd** – Podczas przetwarzania wystąpił błąd.
- **Anulowane** – Przetwarzanie faktury zostało anulowane.
- **Dok. tymczasowy** – W SAP Business One utworzono dokument tymczasowy, ale ostateczny dokument nie został jeszcze zaksięgowany.
- **Zakończone** – Ostateczny dokument utworzony na podstawie zaimportowanej faktury został zaksięgowany w SAP Business One.
- **Częściowo Przetworzone** – Część informacji o fakturze została pomyślnie dopasowana, ale pozostałe informacje wymagają ręcznego przetworzenia.

### Dostosowanie dostępnych filtrów

Możesz wybrać, które filtry są wyświetlane nad listą faktur.

1. Kliknij **Dostosuj filtry**.

2. Wybierz filtry, które chcesz wyświetlać.

3. Kliknij **OK**.

Dzięki temu możesz zachować tylko te filtry, które są przydatne w Twojej codziennej pracy.

## Wybór wyświetlanych kolumn

Listę **Faktury przychodzące** możesz dostosować, wybierając, które kolumny są widoczne.

1. Kliknij ikonę **Column Visibility** nad listą faktur.

    ![alt text](media/work-list/wejsc3-1.png)

2. W **Column Visibility** wybierz kolumny, które chcesz wyświetlać.

    ![alt text](media/work-list/wejsc4.png)

3. Kliknij **Accept**.

Lista zostanie zaktualizowana i wyświetli wybrane kolumny.

## Sortowanie faktur przychodzących

Lista faktur przychodzących domyślnie wyświetla najnowsze dokumenty na górze.

Możesz zmienić sortowanie, gdy chcesz uporządkować listę według innego pola.

1. Kliknij **Sortuj** nad listą faktur.

    ![alt text](media/work-list/view-inc-in3.png)

2. W **Sortuj według** wybierz pole, według którego chcesz sortować.

    ![alt text](media/work-list/wejsc5.png)

3. W **Sort order** wybierz **Rosnąco** lub **Malejąco**.

4. Kliknij **Akceptuj**.

Lista faktur jest wyświetlana zgodnie z wybranymi ustawieniami sortowania.

## Zapisywanie widoków i zarządzanie nimi

Jeśli regularnie pracujesz z tą samą grupą faktur przychodzących, możesz zapisać bieżącą konfigurację listy jako widok.

Na przykład możesz utworzyć widok **Otrzymane**, który wyświetla tylko faktury ze statusem integracji **Otrzymano**. Pozwala to skupić się na nowo pobranych fakturach, bez wyświetlania faktur, które przeszły już do statusów takich jak **Zakończone**.

### Zapisywanie widoku

Aby zapisać widok, wykonaj następujące kroki:

1. Skonfiguruj filtry, których chcesz użyć.

2. Kliknij **Start**, aby zastosować filtry.

3. Kliknij strzałkę obok nazwy bieżącego widoku, na przykład **Standard**.

    ![alt text](media/work-list/wejsc6.png)

4. Kliknij **Zapisz jako**.

5. Wprowadź nazwę widoku.

    ![alt text](media/work-list/wejsc7.png)

6. Aby ten widok był używany automatycznie po otwarciu listy, zaznacz **Ustaw jako domyślne**.

7. Kliknij **Zapisz**.

Jeśli ustawisz widok jako domyślny, CompuTec KSeF otwiera listę faktur przychodzących z użyciem tego widoku. Na przykład domyślny widok **Otrzymane** może wyświetlać faktury, które nadal wymagają przetworzenia, bez faktur, które osiągnęły już status **Zakończone**.

:::info[note]

Zapisany widok zmienia sposób wyświetlania listy faktur. Nie zmienia faktury, jej statusu integracji ani stanu przetwarzania.

:::

### Przełączanie między widokami

Aby wyświetlić listę z użyciem innego zapisanego widoku:

1. Kliknij strzałkę obok nazwy bieżącego widoku.
2. Wybierz wymagany widok.

    ![alt text](media/work-list/wejsc10.png)

Wybierz **Standard**, aby wrócić do widoku standardowego.

### Zarządzanie zapisanymi widokami

Aby zarządzać zapisanymi widokami:

1. Kliknij strzałkę obok nazwy bieżącego widoku.
2. Kliknij **Zarządzaj**.

    ![alt text](media/work-list/wejsc9.png)

3. Sprawdź lub zmodyfikuj dostępne widoki.

    ![alt text](media/work-list/wejsc8.png)

4. Zapisz zmiany.

Użyj zarządzania widokami, gdy chcesz zmienić zapisane widoki lub wybrać inny widok domyślny.

## Praca z wybranymi fakturami przychodzącymi

Na liście **Faktury przychodzące** możesz wybrać jedną lub więcej faktur i wykonać akcję na wybranych dokumentach.

![alt text](media/work-list/ksef-incom-4.png)

Po wybraniu co najmniej jednej faktury dostępne są następujące opcje:

- **Podgląd PDF** – Otwiera podgląd PDF wybranej faktury.
- **Przetwórz Zaznaczone** – Przetwarza wybrane faktury zgodnie ze skonfigurowanymi regułami przetwarzania dokumentów przychodzących.
- **Anuluj zaznaczone** – Anuluje dalsze przetwarzanie wybranych faktur. Użyj tej opcji dla faktur, które zostały już zaksięgowane w SAP Business One, zawierają błędne dane lub nie powinny być przetwarzane, ponieważ nie są rozpoznawane jako prawidłowe dokumenty biznesowe.  
    Po anulowaniu faktury jej **Status Integracji** zmienia się na `Anulowana`, co oznacza, że faktura nie jest przeznaczona do dalszego przetwarzania w CompuTec KSeF.
- **Oznacz jako zakończone** – Użyj tej opcji dla faktur, które nie wymagają dalszego przetwarzania w CompuTec KSeF. Pozwala to zakończyć ich proces przetwarzania bez tworzenia kolejnego dokumentu SAP Business One z poziomu CompuTec KSeF.
    Na przykład użyj tej opcji, gdy faktura została już ręcznie wprowadzona w SAP Business One poza CompuTec KSeF.

## Rezultat

Możesz użyć listy **Faktury przychodzące**, aby znajdować i porządkować faktury pobrane z KSeF oraz identyfikować dokumenty wymagające dalszego przetwarzania.

Po wybraniu faktury możesz otworzyć jej szczegóły i kontynuować przypisywanie kontrahenta, weryfikację dokumentu i przetwarzanie pozycji faktury.

## Następne kroki

Zobacz [**Przygotowanie faktury przychodzącej do przetwarzania**](/docs/ksef/user-guide/incoming-invoices/prepare-for-process), aby sprawdzić stan przetwarzania, przypisać kontrahenta i zweryfikować informacje o dokumencie.
