---
sidebar_position: 3
---

# Przygotowanie faktury przychodzącej do przetwarzania

Po pobraniu faktury z KSeF sprawdź i przygotuj informacje wymagane do utworzenia odpowiedniego dokumentu SAP Business One.

Możesz zweryfikować kontrahenta i typ dokumentu, przetworzyć i dostosować wiersze faktury oraz sprawdzić lub zmienić dopasowanie dokumentów bazowych przed utworzeniem dokumentu tymczasowego SAP Business One.

## Zanim zaczniesz

Zanim zaczniesz, upewnij się, że:

- Faktura jest dostępna w **CompuTec KSeF** > **Faktury przychodzące**. [Dowiedz się więcej](/docs/ksef/user-guide/incoming-invoices/work-with-incom-invo-list)

## Przygotowanie faktury przychodzącej do przetwarzania

### Sprawdzenie stanu przetwarzania

1. Otwórz **Faktury przychodzące**.
2. Znajdź fakturę, którą chcesz przetworzyć.

    ![Lista Faktury Wejściowe z jedną fakturą zaliczkową (ZAL) o statusie Otrzymano; niebieska strzałka wskazuje numer referencyjny i numer KSeF faktury](media/prep-process/wejsc1-pl.png)

3. Otwórz szczegóły faktury.

    ![Szczegóły Faktury Wejściowej KSeF ze Statusem Integracji Otrzymano, numerem KSeF, pustym polem Kod Kontrahenta, etapami przetwarzania i kartami faktury](media/prep-process/wejsc2-pl.png)

    :::note[info]
    W górnej części strony widoczne są bieżący **Status Integracji**, numer KSeF, kod przypisanego kontrahenta oraz etapy przetwarzania.

    W przypadku nowo pobranej faktury **Status Integracji** może mieć wartość **Otrzymano**. Na tym etapie informacje wymagane do dalszego przetwarzania mogą nadal wymagać ustalenia lub przypisania.
    :::

### Sprawdzenie faktury źródłowej

Przed przetworzeniem faktury możesz sprawdzić jej oryginalne dane KSeF i wizualizację dokumentu.

Użyj dostępnych kart faktury, aby porównać informacje pobrane przez CompuTec KSeF z fakturą źródłową.

Na przykład **Podgląd dok.** udostępnia czytelną reprezentację faktury KSeF, która może pomóc zweryfikować dane dostawcy, dokumentu, kwot i wierszy faktury.

![Szczegóły faktury przychodzącej z kartami Informacje o PH, Informacje o Dokumencie, Pozycje Faktury, Informacje KSeF, Przetwarzana Faktura, Podgląd dok. i Dokument XML; niebieska strzałka wskazuje kartę Podgląd dok.](media/prep-process/wejsc3-pl.png)

### Przypisanie lub utworzenie kontrahenta

CompuTec KSeF używa informacji o dostawcy z faktury KSeF, aby ustalić odpowiedniego kontrahenta w SAP Business One.

W sekcji **Informacje o PH** faktury możesz sprawdzić informacje o dostawcy, w tym **NIP**, **Nazwa**, **Kod Kontrahenta** oraz dane z części **Adres i Kontakt**.

Jeśli dostawca nie ma jeszcze przypisanego kodu kontrahenta:

1. Kliknij ikonę tworzenia kontrahenta obok **Kod Kontrahenta**.

    ![Sekcja Informacje o PH z pustym polem Kod Kontrahenta; niebieska strzałka wskazuje ikony obok tego pola](media/prep-process/wejsc4-pl.png)

2. W oknie **Wybierz serię partnera** wybierz wymaganą **Seria**. Jeśli wybierzesz **Ręcznie (podaj kod)**, wpisz **Kod partnera**. Kliknij **Utwórz**.

    ![Okno Wybierz serię partnera z polem Seria ustawionym na Ręcznie (podaj kod), polem Kod partnera i przyciskiem Utwórz](media/prep-process/wejsc5-pl.png)

3. CompuTec KSeF tworzy kontrahenta w SAP Business One i przypisuje jego **Kod Kontrahenta** do faktury przychodzącej.

4. Po przypisaniu kontrahenta kliknij jego **Kod Kontrahenta**, aby otworzyć dane podstawowe kontrahenta, gdy chcesz sprawdzić lub uzupełnić dodatkowe informacje.

    ![Sekcja Informacje o PH z przypisanym kodem kontrahenta V00005 wyświetlanym jako link; wskazuje go niebieska strzałka](media/prep-process/wejsc6-pl.png)

#### Zarządzanie numerami katalogowymi kontrahenta

W przypadku dokumentów towarowych numery katalogowe kontrahenta mogą służyć do powiązania informacji o towarach dostawcy z towarami SAP Business One.

Aby sprawdzić dostępne mapowania:

1. W sekcji **Informacje o PH** faktury kliknij **Kod Kontrahenta** kontrahenta.

    ![Sekcja Informacje o PH z kodem kontrahenta dostawcy wyświetlanym jako link](media/prep-process/wejsc6-pl.png)

2. W danych podstawowych kontrahenta w SAP Business One kliknij prawym przyciskiem myszy i wybierz **Numery katalogowe PH**.

    ![Okno Dane podstawowe Partnera Handlowego w SAP Business One z otwartym menu kontekstowym; niebieska strzałka wskazuje pozycję Numery katalogowe PH](media/prep-process/ksef-incom-19-pl.png)

3. Sprawdź numery katalogowe dostawcy i odpowiadające im kody towarów SAP Business One.

    ![Okno Numery katalogowe PH z indeksami towarów SAP Business One i odpowiadającymi im numerami katalogowymi dostawcy](media/prep-process/ksef-incom-20-pl.png)

4. W razie potrzeby dodaj brakujące mapowania.

5. Potwierdź aktualizację i wróć do ekranu aplikacji CompuTec KSeF.

6. Wróć do faktury przychodzącej i ponownie przetwórz lub sprawdź wiersze faktury.

### Sprawdzenie typu dokumentu KSeF

W sekcji **Informacje o Dokumencie** sprawdź, w jaki sposób przychodzący dokument KSeF zostanie przetworzony w SAP Business One:

- **Rodzaj dok. (KSeF)** – Pokazuje typ dokumentu otrzymany z KSeF. Na przykład VAT oznacza fakturę VAT, a KOR fakturę korygującą.
- **Typ Dokumentu (SAP)** – Pokazuje typ dokumentu SAP Business One ustalony dla faktury przychodzącej.
- **Podtyp Dokumentu** – Wskazuje, czy dokument zostanie przetworzony jako dokument towarowy (Item) czy usługowy (Service).

![Sekcja Informacje o Dokumencie z polami Typ Dokumentu (SAP), Podtyp Dokumentu i Rodzaj dok. (KSeF) oraz kwotami faktury](media/prep-process/wejsc7-pl.png)

W tej sekcji mogą być również wyświetlane dodatkowe informacje pobrane z faktury KSeF, w zależności od danych podanych na fakturze źródłowej. Mogą to być odwołania, informacje o dostawie, informacje o płatności i inne szczegóły dokumentu.

#### Typy dokumentów KSeF

Pole **Rodzaj dok. (KSeF)** określa typ faktury otrzymanej z KSeF.

CompuTec KSeF obsługuje następujące typy dokumentów przychodzących:

- **VAT** – Standardowa faktura VAT lub faktura rozliczeniowa. Obie są przetwarzane jako faktura zakupu (A/P invoice) w SAP Business One.
- **ZAL** – Faktura zaliczkowa. Opiera się na odpowiadającym jej żądaniu zaliczki (down payment request) w SAP Business One.
- **KOR** – Faktura korygująca. Odnosi się do istniejącej faktury, która jest korygowana.

:::info[note]
W przypadku faktury rozliczeniowej CompuTec KSeF nie przypisuje automatycznie powiązanej zaliczki, ponieważ nie można jej dopasować automatycznie.

Po utworzeniu dokumentu tymczasowego faktury zakupu otwórz go w SAP Business One i przypisz odpowiednią zaliczkę ręcznie.
:::

#### Zmiana typu lub podtypu dokumentu

Jeśli automatycznie ustalony typ lub podtyp dokumentu SAP Business One nie jest odpowiedni dla faktury:

1. Kliknij **Zmień Typ Dokumentu**.

    ![Pasek akcji faktury przychodzącej; niebieska strzałka wskazuje przycisk Zmień Typ Dokumentu](media/prep-process/wejsc8-pl.png)

2. Wybierz wymagane **Typ Dokumentu (SAP)** i **Podtyp Dokumentu**. Na przykład jeśli faktura została określona jako dokument usługowy, ale dotyczy zakupionych towarów, zmień **Podtyp Dokumentu** z **Usługa** na **Towar**.

    ![Okno Zmień typ dokumentu z polami Typ Dokumentu (SAP) i Podtyp Dokumentu oraz przyciskiem Zapisz Typ Dokumentu](media/prep-process/wejsc9-pl.png)

3. Kliknij **Zapisz Typ Dokumentu**.
4. W naszym przykładzie zmieniliśmy `Usługa` na `Towar`.

    ![Document Information section showing the changed Service to Item subtype](media/prep-process/ksef-incom-12zme.png)

    :::info[Note]

    Podtyp dokumentu wpływa na dalsze przetwarzanie pozycji faktury. Dokumenty towarowe wymagają dopasowania towarów SAP Business One, a dokumenty usługowe wymagają przypisania konta G/L.

    :::

### Sprawdzenie informacji o rachunku bankowym

W **Informacje o Dokumencie** możesz sprawdzić sekcję **Rachunek bankowy**.

Gdy ma to zastosowanie, sekcja ta wyświetla informacje o rachunku bankowym powiązanym z fakturą i kontrahentem.

![Sekcja Rachunek bankowy z polami Numer rachunku, SWIFT, Nazwa banku i Konto przypisane do PH z wartością Nie oraz przyciskiem Dodaj do PH](media/prep-process/wejsc10-pl.png)

Pole **Konto przypisane do PH** wskazuje, czy rachunek jest przypisany do kontrahenta. Jeśli nie jest, możesz go przypisać, klikając **Dodaj do PH**.

### Przetwarzanie faktury

Możesz przetworzyć fakturę przychodzącą za pomocą jednej z następujących akcji:

- **Procesuj** – Przetwarza fakturę i ustala wymagane dane SAP Business One. Użyj tej opcji, gdy chcesz sprawdzić lub zmienić wyniki przed utworzeniem dokumentu tymczasowego.
- **Procesuj (wymuś)** – Przetwarza fakturę i próbuje utworzyć dokument tymczasowy SAP Business One w ramach tej samej operacji. Użyj tej opcji dla faktur, które według Ciebie CompuTec KSeF powinien przetworzyć bez ręcznych zmian.

Aby CompuTec KSeF przetworzył fakturę, wykonaj następujące kroki:

1. Kliknij **Procesuj**.

    ![Pasek akcji faktury przychodzącej; niebieska strzałka wskazuje przycisk Procesuj](media/prep-process/wejsc11-pl.png)

2. Poczekaj na zakończenie etapów przetwarzania.

    ![Okno Przetwarzanie Faktury z ukończonymi etapami przetwarzania i przyciskiem Zamknij](media/prep-process/wejsc12-pl.png)

3. Sprawdź wynik przetwarzania.

    ![Szczegóły faktury po przetworzeniu ze Statusem Integracji Przetworzone, przypisanym kodem kontrahenta i przyciskiem Utwórz dok. tymcz.](media/prep-process/wejsc13-pl.png)

4. Kliknij **Zamknij**.

5. Wróć do **Pozycje Faktury** i sprawdź wartości przypisane do wierszy.

    ![Invoice Lines section showing assigned item codes or G/L accounts](media/prep-process/ksef-incom-21e.png)

### Poprawianie niedopasowanych lub błędnych danych

#### Ręczne przypisanie kodu towaru lub konta G/L

Jeśli wiersz nie został dopasowany automatycznie podczas przetwarzania lub chcesz zmienić przypisaną wartość:

1. Znajdź wymagany wiersz.

2. Kliknij ikonę wyboru w polu **Kod towaru / Konto**.

    ![Selection icon in the Item Code or Account field](media/prep-process/ksef-incom-14e.png)

3. Wybierz wymagany towar SAP Business One lub konto G/L.

    ![Dialog for selecting an SAP Business One item or G/L account](media/prep-process/ksef-incom-15e.png)

    :::note[info]
    Dostępny wybór zależy od podtypu dokumentu.
    :::

Gdy wiele wierszy faktury wymaga tej samej korekty, użyj dostępnych akcji na wierszach, aby w razie możliwości zaktualizować wymagane wiersze jednocześnie.

#### Sprawdzenie danych podstawowych towaru

Po przypisaniu kodu towaru możesz kliknąć ten kod, aby otworzyć odpowiednie dane podstawowe towaru w SAP Business One.

![SAP Business One item master data opened from an assigned item code](media/prep-process/ksef-incom-22e.png)

W razie potrzeby uzupełnij dodatkowe informacje identyfikacyjne używane do dopasowywania towarów. Na przykład możesz wprowadzić kod EAN w polu **Kod kreskowy** w danych podstawowych towaru.

![Item master data showing the Bar Code field](media/prep-process/ksef-incom-22b.png)

### Sprawdzenie wierszy faktury

1. W sekcji **Pozycje Faktury** faktury sprawdź informacje pobrane dla każdego wiersza faktury, w tym opis, ilość, ceny, informacje o podatku i inne dostępne dane wiersza.

2. Sprawdź **Kod towaru / Konto** i **Status wiersza**.

    :::info[note]

    Jeśli nie ustalono odpowiedniego **Kod towaru** lub **Konto G/L** SAP Business One, wiersz pozostaje oczekujący (pending).

    Wymaganą wartość możesz przypisać na jeden z następujących sposobów:

    - Kliknij **Procesuj**, aby CompuTec KSeF ustalił wartość automatycznie. Dla dokumentów `Towar` CompuTec KSeF próbuje dopasować **Kod towaru**. Dla dokumentów `Usługa` próbuje ustalić **Konto G/L**.
    - Przypisz **Kod towaru** lub **Konto G/L** ręcznie w polu **Kod towaru / Konto**.  
    - Możesz też ręcznie zmienić wartość przypisaną podczas automatycznego przetwarzania.
    :::

#### Dostosowanie wierszy faktury

Przed utworzeniem dokumentu tymczasowego SAP Business One możesz dostosować strukturę wierszy faktury przychodzącej.

Na przykład możesz podzielić wiersz faktury, gdy różne ilości z tego samego wiersza faktury KSeF muszą zostać dopasowane do różnych dokumentów bazowych SAP Business One.

![Invoice line split and matched with different base documents](media/prep-process/ksef-incom-47e.png)

Aby dostosować wiersze faktury, użyj dostępnych akcji w **Pozycje Faktury**, takich jak **Grupuj zaznaczone**, **Podziel zaznaczone** i **Edytuj wiersze**.

##### Podział wiersza faktury

Aby podzielić wiersz faktury:

1. W **Pozycje Faktury** zaznacz wiersz, który chcesz podzielić.

2. Kliknij **Podziel zaznaczone**.

   ![Select an invoice line and click Split selected](media/prep-process/ksef-incom-50e.png)

3. Określ liczbę wierszy, które chcesz utworzyć, i kliknij **Dalej**.

   ![Select the number of lines](media/prep-process/ksef-incom-51e.png)

   :::info[note]

   Podział wiersza usuwa jego dotychczasowe dopasowanie do dokumentu bazowego. Jeśli później cofniesz podział, poprzednie dopasowanie nie zostanie przywrócone i wiersz trzeba będzie dopasować ponownie.

   :::

4. Sprawdź powstałe wiersze i wprowadź **Ilość** dla każdego z nich. Upewnij się, że łączna ilość podzielonych wierszy odpowiada ilości oryginalnego wiersza faktury.

    ![Specify quantities for the split lines](media/prep-process/ksef-incom-52e.png)

    :::note[info]
    W razie potrzeby dostosuj **Cena jednostkowa**.
    :::

5. Kliknij **Podziel zaznaczone**, aby potwierdzić.

   Oryginalny wiersz jest w widoku standardowym zastępowany nowo utworzonymi wierszami. Kolumna **Rodzaj** wskazuje wiersz źródłowy, na przykład **Split from #2**.

    ![Invoice Lines showing the split lines](media/prep-process/ksef-incom-53e.png)

      :::info[note]
      Nowe wiersze mogą mieć status **Oczekujący** i wymagać przetworzenia oraz dopasowania do dokumentu bazowego, zanim będziesz mógł kontynuować.
      :::

6. Aby wyświetlić oryginalny wiersz razem z jego podzielonymi wierszami, kliknij **Pokaż zgrupowane/podzielone**.

   ![Show Grouped Split action](media/prep-process/ksef-incom-54e.png)

##### Cofnięcie podziału wiersza

Jeśli wiersz został podzielony nieprawidłowo, możesz przywrócić oryginalny wiersz.

1. Kliknij **Pokaż zgrupowane/podzielone**, aby wyświetlić oryginalny i podzielone wiersze.

2. Znajdź podzielone wiersze i kliknij ikonę cofnięcia podziału obok **Split from #...**.

   ![Undo a line split](media/prep-process/ksef-incom-55e.png)

Podzielone wiersze zostaną usunięte, a oryginalny wiersz faktury będzie ponownie dostępny do przetwarzania.

:::info[note]

Jeśli oryginalny wiersz był wcześniej dopasowany do dokumentu bazowego, cofnięcie podziału nie przywraca tego dopasowania. Dopasuj wiersz ponownie do wymaganego dokumentu bazowego.

:::

##### Grupowanie wierszy faktury

Możesz zgrupować wiele wierszy faktury przychodzącej, gdy mają być przetworzone jako jeden wiersz dokumentu SAP Business One.

1. W **Pozycje Faktury** zaznacz wiersze, które chcesz połączyć.

2. Kliknij **Grupuj zaznaczone**.

    ![Invoice Lines screen in the KSeF invoice details page, where two invoice lines are selected and the Group Selected toolbar action is highlighted by a large blue arrow. The toolbar also shows Dimensions / project, Split selected, Edit lines, and Show Grouped/Split; the table displays item codes A00001 and A00002 with quantities, prices, tax details, line statuses, and base document columns.](media/prep-process/ksef-incom-56e.png)

3. Sprawdź zgrupowany wiersz i potwierdź operację.

Użyj **Pokaż zgrupowane/podzielone**, aby sprawdzić oryginalne wiersze KSeF zawarte w zgrupowanym wierszu.

##### Edycja wierszy faktury

Kliknij **Edytuj wiersze**, gdy musisz dostosować edytowalne wartości w wierszach faktury przychodzącej przed kontynuowaniem przetwarzania.

![Invoice Lines tab in the KSeF invoice details screen. The toolbar shows Dimensions / project for all lines, Group Selected, Edit lines, and Show Grouped/Split; a large blue arrow points to Edit lines. Below, two selected invoice lines display item codes A00001 and A00002, descriptions, quantities, prices, tax details, line status, and base document columns.](media/prep-process/ksef-incom-57e.png)

Sprawdź zmiany przed utworzeniem dokumentu tymczasowego SAP Business One.

##### Przypisanie wymiarów lub projektu

Użyj **Wymiary / projekt dla wszystkich wierszy**, aby w razie potrzeby przypisać do wierszy faktury wymiary lub informacje o projekcie.

![Invoice Lines tab with the Dimensions / project for all lines action highlighted by a large blue arrow. The toolbar also shows Group Selected, Split selected, Edit lines, and Show Grouped/Split. Two selected invoice lines with item codes A00001 and A00002 are visible in the table, including quantities, prices, tax details, line status, and Dimensions / Project columns.](media/prep-process/ksef-incom-58e.png)

Możesz również użyć akcji dostępnej dla pojedynczego wiersza, aby zarządzać wymiarami lub informacjami o projekcie tylko dla tego wiersza.

### Dopasowanie dokumentów bazowych

CompuTec KSeF może dopasować fakturę przychodzącą do odpowiednich dokumentów bazowych w **SAP Business One**.

Typ dokumentu bazowego i informacje używane do dopasowania zależą od typu i podtypu faktury przychodzącej.

![KSeF Input Invoice Details screen on the Invoice Lines tab, showing two invoice lines with item codes, quantities, prices, tax amounts, and resolved base documents; a large blue arrow highlights the Base Document column in the invoice table](media/prep-process/ksef-incom-48e.png)

#### Jak działa dopasowywanie dokumentów bazowych

CompuTec KSeF wyszukuje dokumenty bazowe na podstawie typu faktury przychodzącej:

- **Faktura zaliczkowa** – Wyszukuje odpowiadające jej opłacone żądanie zaliczki (down payment request) w SAP Business One na podstawie kwoty faktury.
- **Faktura VAT – Towar** – Przeszukuje otwarte dokumenty Goods Receipt PO dostawcy, wykorzystując dostępne informacje, takie jak odwołanie do dokumentu, towar i ilość.
- **Faktura VAT – Usługa** – Przeszukuje otwarte zamówienia zakupu dostawcy, wykorzystując dostępne informacje z wierszy faktury, takie jak opis i wartość.
- **Faktura korygująca** – Używa numeru KSeF oryginalnej faktury, aby znaleźć i zweryfikować odpowiadającą jej fakturę zakupu A/P w SAP Business One.

:::info[note]

Jeśli CompuTec KSeF nie znajdzie automatycznie wymaganego dokumentu bazowego lub zaproponowane dopasowanie jest nieodpowiednie, możesz użyć **Dopasuj dokumenty bazowe**, aby wybrać dokument bazowy i dopasować wiersze faktury ręcznie.

:::

#### Ręczne dopasowanie dokumentów bazowych

Aby sprawdzić lub zmienić dopasowanie dokumentów bazowych:

1. Otwórz fakturę przychodzącą.

2. Kliknij **Dopasuj dokumenty bazowe** u góry strony.

    ![Incoming invoice page with the Match Base Documents button](media/prep-process/ksef-incom-27e.png)

3. W **Wybierz dokumenty bazowe** sprawdź dokumenty dostępne w sekcji **Kandydujące dokumenty bazowe**.

   :::info[note]
   Wyświetlane tutaj dokumenty zależą od typu i podtypu faktury przychodzącej.
   :::

4. Wybierz **dokument SAP Business One**, którego chcesz użyć jako dokumentu bazowego.

    ![Select Base Documents dialog showing candidate SAP Business One documents](media/prep-process/ksef-incom-28e.png)

   :::note[info]
   W razie potrzeby możesz użyć dostępnych filtrów i opcji wyszukiwania, aby znaleźć wymagany dokument.
   :::

5. Kliknij **Step 2**, aby przejść do dopasowania wierszy.

6. W **Dopasuj wiersze** sprawdź proponowane mapowania między **Wiersze dokumentu bazowego** a **Wiersze faktury przychodzącej**.

    ![Match Lines step showing base document lines and incoming invoice lines](media/prep-process/ksef-incom-29e.png)

   Lewa strona wyświetla wiersze wybranego dokumentu bazowego SAP Business One. Prawa strona wyświetla wiersze przychodzącej faktury KSeF i ich bieżące mapowania.

   :::info[note]
   Jedna faktura przychodząca może zawierać wiersze odpowiadające różnym wierszom dokumentów bazowych SAP Business One. Sprawdź proponowane mapowania wierszy i w razie potrzeby je dostosuj.
   :::

7. Jeśli proponowane mapowania są poprawne, kliknij **Zastosuj**.

8. Jeśli chcesz zmienić mapowanie, przeciągnij wymagany wiersz z **Wiersze dokumentu bazowego** po lewej stronie i upuść go na odpowiedni **Incoming Invoice Line** po prawej stronie.

9. Kliknij **Zastosuj**.

10. Wybrane dokumenty bazowe i mapowania wierszy zostają zastosowane do faktury przychodzącej.

#### Sprawdzenie dopasowanych dokumentów bazowych

Po zastosowaniu dopasowania wróć do **Pozycje Faktury**.

Kolumna **Dokument bazowy** wyświetla dokument SAP Business One dopasowany do każdego wiersza faktury.

![Invoice Lines section showing matched base documents](media/prep-process/ksef-incom-30e.png)

Sprawdź następujące informacje:

- **Kod towaru / Konto** – Towar lub konto G/L SAP Business One przypisane do wiersza faktury.
- **Dokument bazowy** – Dokument bazowy SAP Business One dopasowany do wiersza.
- **Status wiersza** – Wskazuje bieżący stan przetwarzania wiersza faktury.

Gdy wiersz został pomyślnie przetworzony i dopasowany, jego **Status wiersza** ma wartość **Rozwiązany**.

Wartość w **Dokument bazowy** jest linkiem do odpowiedniego dokumentu SAP Business One. Kliknij link, jeśli chcesz sprawdzić dokument źródłowy i zweryfikować dopasowanie.

:::info[note]

Przed kontynuowaniem sprawdź przypisania dokumentów bazowych, zwłaszcza jeśli ręcznie zmieniłeś automatycznie zaproponowane mapowania.

:::

### Rozwiązywanie problemów

#### Debugowanie przetwarzania faktury

Akcja **Debuguj Pipeline** jest przeznaczona dla administratorów, którzy muszą diagnozować problemy z przetwarzaniem faktur.

![Szczegóły przetworzonej faktury przychodzącej; niebieska strzałka wskazuje przycisk Debuguj Pipeline](media/prep-process/debug.png)

Udostępnia szczegółowe informacje o etapach przetwarzania i komunikatach związanych z tworzeniem dokumentu tymczasowego SAP Business One. Użyj tych informacji, aby ustalić etap, na którym przetwarzanie się nie powiodło, i sprawdzić powiązany komunikat.

:::info[note]

**Debuguj Pipeline** jest akcją diagnostyczną i nie jest wymagana podczas standardowego przetwarzania faktur przychodzących.

:::

#### Ponowne pobranie faktury z KSeF

Użyj **Pobierz na nowo z KSeF**, gdy musisz usunąć bieżące dane faktury z CompuTec KSeF i pobrać fakturę ponownie z KSeF.

:::warning[Important]
Ta akcja trwale usuwa lokalny rekord faktury i pobiera go z KSeF jako zupełnie nowy rekord. Wszystkie lokalne zmiany, w tym przypisana kategoria, edycje wierszy faktury oraz powiązania z dokumentem tymczasowym lub dokumentem docelowym, zostaną utracone i nie będzie można ich przywrócić.
:::

1. Kliknij **Pobierz na nowo z KSeF**.

    ![Szczegóły faktury przychodzącej; niebieska strzałka wskazuje przycisk Pobierz na nowo z KSeF](media/prep-process/pobierz-na-nowo.png)

    :::info[note]

    W przeciwieństwie do zresetowania faktury do statusu `Otrzymano`, ponowne pobranie zastępuje sam rekord lokalny. Użyj **Resetuj do Odebrana**, gdy chcesz tylko ponownie wykonać przetwarzanie, a **Pobierz na nowo z KSeF**, gdy rekord lokalny nie odpowiada już temu, czego potrzebujesz z KSeF.
    :::

2. Potwierdź akcję.

    ![Okno Pobierz fakturę na nowo z ostrzeżeniem, że lokalny rekord faktury zostanie trwale usunięty i pobrany z KSeF jako nowy rekord, oraz przyciskami OK i Anuluj](media/prep-process/pobierz-na-nowo2.png)

   CompuTec KSeF usuwa fakturę ze swojej bazy danych i pobiera ją ponownie z KSeF.

3. Poczekaj na pobranie faktury.

4. Otwórz fakturę i w razie potrzeby przetwórz ją ponownie.

## Rezultat

Faktura przychodząca jest przygotowana do utworzenia dokumentu tymczasowego SAP Business One.

Wymagane dane wierszy faktury są przypisane, a wszelkie odpowiednie dokumenty bazowe są dopasowane. Sprawdź fakturę i upewnij się, że wyniki przetwarzania są poprawne, zanim przejdziesz dalej.

Jeśli użyto **Procesuj (wymuś)** i przetwarzanie zakończyło się powodzeniem, CompuTec KSeF mógł już utworzyć dokument tymczasowy SAP Business One.

## Następny krok

Kolejne etapy przetwarzania opisano w [**Utworzenie dokumentu tymczasowego w SAP Business One**](/docs/ksef/user-guide/incoming-invoices/create-draft-inco).
