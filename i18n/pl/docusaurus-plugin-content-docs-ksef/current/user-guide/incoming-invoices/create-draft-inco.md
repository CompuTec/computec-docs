---
sidebar_position: 4
---

# Utworzenie wersji roboczej w SAP Business One

Po sprawdzeniu i dopasowaniu danych faktury przychodzącej oraz dokumentów bazowych możesz utworzyć wersję roboczą dokumentu w **SAP Business One**.

Wersja robocza pozwala sprawdzić dokument przygotowany na podstawie przychodzącej faktury KSeF, zanim zostanie utworzony ostateczny dokument SAP Business One.

## Zanim zaczniesz

Zanim utworzysz wersję roboczą, upewnij się, że:

- Przypisano właściwego kontrahenta (Business Partner).
- Typ i podtyp dokumentu są poprawne.
- Przypisano wymagane **Item Codes** lub **G/L Accounts**.
- Wiersze faktury zostały przetworzone.
- Wymagane dokumenty bazowe zostały dopasowane.

## Tworzenie wersji roboczej

1. Otwórz fakturę przychodzącą.

2. Sprawdź informacje o fakturze i upewnij się, że wymagane dane zostały przetworzone i dopasowane.

3. Kliknij **Utwórz wersję roboczą**.

4. Poczekaj, aż CompuTec KSeF przetworzy dokument.

5. Po zakończeniu przetwarzania faktura przychodząca jest powiązana z wersją roboczą SAP Business One.

## Sprawdzanie wersji roboczej

Po utworzeniu wersji roboczej jego numer dokumentu jest dostępny w CompuTec KSeF.

1. Kliknij numer dokumentu wersji roboczej, aby otworzyć dokument w SAP Business One.

2. Sprawdź powstałą wersję roboczą faktury zakupu (A/P invoice).

   Zweryfikuj informacje istotne dla Twojej faktury, w tym:

   - Kontrahent (Business Partner)
   - Typ dokumentu
   - Kody towarów lub konta G/L
   - Ilości
   - Ceny i kwoty
   - Informacje o podatku
   - Dokumenty bazowe
   - Informacje KSeF

3. Jeśli informacje są poprawne, kontynuuj standardowy proces dokumentu SAP Business One.

:::info[note]

Wersja robocza jest tworzona na podstawie informacji przetworzonych w CompuTec KSeF, w tym przypisań towarów lub kont G/L oraz mapowań dokumentów bazowych, które zostały wcześniej sprawdzone.

:::

## Zmiana wersji roboczej

Jeśli musisz poprawić wersję roboczą SAP Business One utworzony na podstawie faktury przychodzącej, możesz:

- **Ponownie przetworzyć fakturę w CompuTec KSeF** – Zresetować fakturę, wprowadzić wymagane zmiany i utworzyć nową wersję roboczą.
- **Zmienić wersję roboczą ręcznie w SAP Business One** – Otworzyć istniejącą wersję roboczą i edytować ją bezpośrednio.

:::info[note]
Zmieniaj wersję roboczą tylko wtedy, gdy jest to konieczne. Jeśli to możliwe, zweryfikuj kontrahenta, typ dokumentu, wiersze faktury i dopasowanie dokumentów bazowych w CompuTec KSeF przed utworzeniem wersji roboczej.
:::

### Ponowne przetworzenie faktury i utworzenie nowej wersji roboczej

Jeśli wersja robocza wymaga zmiany, możesz zresetować fakturę przychodzącą i przetworzyć ją ponownie w CompuTec KSeF.

1. Kliknij **Resetuj do stanu Otrzymano**.

2. Potwierdź akcję.

3. Przetwórz fakturę ponownie:
    - Kliknij **Procesuj**, aby ponownie przetworzyć dane faktury.
    - Jeśli musisz zmienić przypisanie dokumentu bazowego, kliknij **Dopasuj dokumenty bazowe**.

4. Sprawdź przetworzoną fakturę i wprowadź wymagane zmiany.

5. Gdy dane faktury są poprawne, kliknij **Utwórz wersję roboczą**.

   CompuTec KSeF tworzy nową wersję roboczą SAP Business One z nowym numerem wersji roboczej.

    :::info[note]
    Poprzednia wersja robocza nie jest ponownie wykorzystywana. Jeśli nie jest już potrzebny, usuń starą wersję roboczą w SAP Business One.
    :::

### Ręczna zmiana istniejącej wersji roboczej

Użyj tej opcji, gdy chcesz zachować istniejącą wersję roboczą i wprowadzić zmiany bezpośrednio w SAP Business One.

1. Kliknij **numer dokumentu wersji roboczej** w CompuTec KSeF, aby otworzyć go w SAP Business One.

2. Sprawdź dokument i zidentyfikuj informacje, które wymagają zmiany.

3. Wprowadź wymagane zmiany w wersji roboczej SAP Business One. Na przykład kliknij **Kopiuj z** > **Zamówienie zakupu**.

4. Wybierz nowy dokument bazowy z listy i kliknij **Choose**.

5. Sprawdź zaktualizowany dokument i zapisz zmiany.

6. Aby zapisać numer swojej wersji roboczej, kliknij **Add a draft**.

7. Zamknij wersję roboczą i wróć do faktury przychodzącej w CompuTec KSeF.

8. Odczekaj kilka sekund, aż CompuTec KSeF przetworzy zaktualizowaną wersję roboczą, a następnie otwórz wersję roboczą ponownie.

   W wersji roboczej wyświetlane są zaktualizowane dane dokumentu i numer KSeF.

:::info[note]
Jeśli to możliwe, zweryfikuj kontrahenta, typ dokumentu, wiersze faktury i dopasowanie dokumentów bazowych w CompuTec KSeF przed utworzeniem wersji roboczej. Modyfikuj wersję roboczą SAP Business One tylko wtedy, gdy zmiany są wymagane.
:::

## Rezultat

Wersja robocza SAP Business One jest utworzona i może zostać sprawdzona oraz zaksięgowana przez księgowego.

Po zaksięgowaniu dokumentu w **SAP Business One** **CompuTec KSeF** automatycznie zmienia status odpowiedniej faktury przychodzącej na `Zakończona`. W CompuTec KSeF nie są wymagane żadne dodatkowe działania.
