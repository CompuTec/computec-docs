---
sidebar_position: 4
---

# Utworzenie dokumentu tymczasowego w SAP Business One

Po sprawdzeniu i dopasowaniu danych faktury przychodzącej oraz dokumentów bazowych możesz utworzyć dokument tymczasowy w **SAP Business One**.

Dokument tymczasowy pozwala sprawdzić dokument przygotowany na podstawie przychodzącej faktury KSeF, zanim zostanie utworzony ostateczny dokument SAP Business One.

## Zanim zaczniesz

Zanim utworzysz dokument tymczasowy, upewnij się, że:

- Przypisano właściwego kontrahenta.
- Typ i podtyp dokumentu są poprawne.
- Przypisano wymagane kody towarów lub konta G/L.
- Wiersze faktury zostały przetworzone.
- Wymagane dokumenty bazowe zostały dopasowane.

## Tworzenie dokumentu tymczasowego

1. Otwórz fakturę przychodzącą.

2. Sprawdź informacje o fakturze i upewnij się, że wymagane dane zostały przetworzone i dopasowane.

3. Kliknij **Utwórz dok. tymcz.**

    ![Szczegóły przetworzonej faktury przychodzącej; niebieska strzałka wskazuje przycisk Utwórz dok. tymcz.](media/create-draft/create-incom-draft1.png)

4. Poczekaj, aż CompuTec KSeF przetworzy dokument.

    ![Okno Tworzenie dok. tymcz. z postępem tworzenia dokumentu tymczasowego w SAP Business One](media/create-draft/create-incom-draft2.png)

5. Po zakończeniu przetwarzania faktura przychodząca jest powiązana z dokumentem tymczasowym SAP Business One. Jego numer jest widoczny w polu **Dok. wstępny** w sekcji **Informacje o Dokumencie**.

    ![Sekcja Informacje o Dokumencie z polem Dok. wstępny; niebieska strzałka wskazuje numer powiązanego dokumentu tymczasowego SAP Business One](media/create-draft/create-incom-draft3.png)

## Sprawdzanie dokumentu tymczasowego

Po utworzeniu dokumentu tymczasowego jego numer jest dostępny w CompuTec KSeF w polu **Dok. wstępny**.

1. Kliknij numer w polu **Dok. wstępny**, aby otworzyć dokument w SAP Business One.

    ![Sekcja Informacje o Dokumencie z polem Dok. wstępny; niebieska strzałka wskazuje numer powiązanego dokumentu tymczasowego SAP Business One](media/create-draft/create-incom-draft3.png)

2. Sprawdź powstały dokument tymczasowy **Faktura zakupu**.

    ![Dokument tymczasowy faktury zakupu w SAP Business One z danymi dostawcy, wierszami towarów i numerem KSeF w polach UDF](media/create-draft/ksef-incom-32-2.png)

   Zweryfikuj informacje istotne dla Twojej faktury, w tym:

   - Dostawca
   - Typ dokumentu
   - Kody towarów lub konta G/L
   - Ilości
   - Ceny i kwoty
   - Informacje o podatku
   - Dokumenty bazowe
   - Informacje KSeF

3. Jeśli informacje są poprawne, kontynuuj standardowy proces dokumentu SAP Business One.

:::info[note]

Dokument tymczasowy jest tworzony na podstawie informacji przetworzonych w CompuTec KSeF, w tym przypisań towarów lub kont G/L oraz mapowań dokumentów bazowych, które zostały wcześniej sprawdzone.

:::

## Zmiana dokumentu tymczasowego

Jeśli musisz poprawić dokument tymczasowy SAP Business One utworzony na podstawie faktury przychodzącej, możesz:

- **Ponownie przetworzyć fakturę w CompuTec KSeF** – Zresetować fakturę, wprowadzić wymagane zmiany i utworzyć nowy dokument tymczasowy.
- **Zmienić dokument tymczasowy ręcznie w SAP Business One** – Otworzyć istniejący dokument tymczasowy i edytować go bezpośrednio.

:::info[note]
Zmieniaj dokument tymczasowy tylko wtedy, gdy jest to konieczne. Jeśli to możliwe, zweryfikuj kontrahenta, typ dokumentu, wiersze faktury i dopasowanie dokumentów bazowych w CompuTec KSeF przed utworzeniem dokumentu tymczasowego.
:::

### Ponowne przetworzenie faktury i utworzenie nowego dokumentu tymczasowego

Jeśli dokument tymczasowy wymaga zmiany, możesz zresetować fakturę przychodzącą i przetworzyć ją ponownie w CompuTec KSeF.

1. Kliknij **Resetuj do Odebrana**.

    ![Pasek akcji faktury przychodzącej; niebieska strzałka wskazuje przycisk Resetuj do Odebrana](media/create-draft/create-incom-draft4.png)

2. W oknie **Resetuj Fakturę** kliknij **OK**.

    ![Okno Resetuj Fakturę z ostrzeżeniem, że faktura wróci do statusu Odebrana, a kod kontrahenta, typ dokumentu, przypisania linii i kategoria zostaną wyczyszczone](media/create-draft/create-incom-draft5.png)

3. Przetwórz fakturę ponownie:
    - Kliknij **Procesuj**, aby ponownie przetworzyć dane faktury.
    - Jeśli musisz zmienić przypisanie dokumentu bazowego, kliknij **Dopasuj dokumenty bazowe**.

    ![Szczegóły faktury przychodzącej o statusie Otrzymano; niebieska strzałka wskazuje przycisk Procesuj](media/create-draft/create-incom-draft6.png)

4. Sprawdź przetworzoną fakturę i wprowadź wymagane zmiany.

5. Gdy dane faktury są poprawne, kliknij **Utwórz dok. tymcz.**

    ![Szczegóły przetworzonej faktury przychodzącej; niebieska strzałka wskazuje przycisk Utwórz dok. tymcz.](media/create-draft/create-incom-draft7.png)

   CompuTec KSeF tworzy nowy dokument tymczasowy SAP Business One z nowym numerem.

    :::info[note]
    Poprzedni dokument tymczasowy nie jest ponownie wykorzystywany. Jeśli nie jest już potrzebny, usuń go w SAP Business One.
    :::

### Ręczna zmiana istniejącego dokumentu tymczasowego

Użyj tej opcji, gdy chcesz zachować istniejący dokument tymczasowy i wprowadzić zmiany bezpośrednio w SAP Business One.

1. Kliknij numer w polu **Dok. wstępny** w CompuTec KSeF, aby otworzyć dokument w SAP Business One.

    ![Sekcja Informacje o Dokumencie z polem Dok. wstępny; niebieska strzałka wskazuje numer powiązanego dokumentu tymczasowego SAP Business One](media/create-draft/create-incom-draft3.png)

2. Sprawdź dokument i zidentyfikuj informacje, które wymagają zmiany.

    ![Dokument tymczasowy faktury zakupu w SAP Business One z danymi dostawcy, wierszami towarów i numerem KSeF w polach UDF](media/create-draft/ksef-incom-32-2.png)

3. Wprowadź wymagane zmiany w dokumencie tymczasowym SAP Business One. Na przykład kliknij **Kopiuj z** > **Dokument Pz**.

    ![Dokument tymczasowy w SAP Business One z rozwiniętym menu Kopiuj z; niebieska strzałka wskazuje pozycję Dokument Pz](media/create-draft/ksef-incom-34.png)

4. W oknie **Lista: Dokument Pz** wybierz nowy dokument bazowy i kliknij **Wybierz**.

    ![Okno Lista: Dokument Pz z listą dokumentów Pz dostawcy i przyciskiem Wybierz](media/create-draft/ksef-incom-35.png)

5. W oknie **Kreator tworzenia dokumentów** wybierz sposób kopiowania danych i kliknij **Koniec**.

    ![Okno Kreator tworzenia dokumentów z opcjami kursu walutowego i kopiowania danych; niebieska strzałka wskazuje przycisk Koniec](media/create-draft/ksef-incom-37.png)

6. Sprawdź zaktualizowany dokument i kliknij **Dodaj dok. tymcz.**, aby zapisać zmiany w dokumencie tymczasowym.

    ![Dolna część dokumentu tymczasowego w SAP Business One z uwagą o dokumencie bazowym; niebieska strzałka wskazuje przycisk Dodaj dok. tymcz.](media/create-draft/ksef-incom-38.png)

7. Zamknij dokument tymczasowy i wróć do faktury przychodzącej w CompuTec KSeF.

8. Odczekaj kilka sekund, aż CompuTec KSeF przetworzy zaktualizowany dokument tymczasowy, a następnie otwórz go ponownie.

   W dokumencie tymczasowym wyświetlane są zaktualizowane dane dokumentu i numer KSeF.

    ![Dokument tymczasowy faktury zakupu w SAP Business One; niebieska strzałka wskazuje pole UDF KSEF - Numer z numerem KSeF](media/create-draft/ksef-incom-39.png)

:::info[note]
Jeśli to możliwe, zweryfikuj kontrahenta, typ dokumentu, wiersze faktury i dopasowanie dokumentów bazowych w CompuTec KSeF przed utworzeniem dokumentu tymczasowego. Modyfikuj dokument tymczasowy SAP Business One tylko wtedy, gdy zmiany są wymagane.
:::

## Rezultat

Dokument tymczasowy SAP Business One jest utworzony i może zostać sprawdzony oraz zaksięgowany przez księgowego.

Po zaksięgowaniu dokumentu w **SAP Business One** **CompuTec KSeF** automatycznie zmienia status odpowiedniej faktury przychodzącej na `Zakończona`. W CompuTec KSeF nie są wymagane żadne dodatkowe działania.
