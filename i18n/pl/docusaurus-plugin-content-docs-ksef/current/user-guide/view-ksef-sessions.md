---
sidebar_position: 3
---

# Sesje KSeF

Użyj **Sesje KSeF** w **CompuTec KSeF**, aby monitorować wysyłanie faktur wychodzących do KSeF.

Sesja zawiera jedną lub więcej faktur wychodzących wysłanych do KSeF w ramach tego samego procesu wysyłania. Sesje są tworzone, gdy faktury są wysyłane automatycznie lub gdy ręcznie wysyłasz fakturę.

Użyj informacji o sesji, aby:

- Sprawdzić, czy proces wysyłania zakończył się pomyślnie
- Zobaczyć, ile faktur zawierała sesja
- Sprawdzić, ile faktur zostało przetworzonych pomyślnie, a ile zakończyło się niepowodzeniem
- Przejrzeć faktury zawarte w sesji
- Zidentyfikować błędy, które wystąpiły podczas przetwarzania
- Monitorować sesję, która jest nadal przetwarzana
- Ponownie przetworzyć sesję, gdy ta akcja jest dostępna

:::info[note]

Zazwyczaj nie musisz samodzielnie tworzyć ani zarządzać sesjami. CompuTec KSeF tworzy je w ramach procesu wysyłania faktur wychodzących.

:::

## Wyświetlanie sesji KSeF

Aby wyświetlić sesje KSeF, wykonaj następujące kroki:

1. Zaloguj się do **CompuTec AppEngine Launchpad**.

2. Wybierz firmę i zaloguj się.

3. Otwórz **CompuTec KSeF**.

4. Wybierz **Sesje**.

5. Lista **Sesje** wyświetla sesje KSeF utworzone podczas wysyłania faktur wychodzących.

## Wyszukiwanie sesji

Użyj filtrów u góry strony **Sesje**, aby znaleźć sesje, które chcesz sprawdzić.  

Domyślnie sesje możesz filtrować według:

- **Referencja sesji**
- **Status sesji**

Aby dodać filtry dat lub zmienić wyświetlane filtry:

1. Kliknij **Adapt Filters**.

2. Wybierz filtry, które chcesz wyświetlać.

    Dostępne filtry to:
    - **Referencja sesji**
    - **Status sesji**
    - **Data od**
    - **Data do**

    :::note[Info]
    Filtry **Data od** i **Data do** są przydatne, gdy chcesz sprawdzić sesje utworzone lub przetworzone w określonym okresie.
    :::

3. Kliknij **Go**.

4. Lista **Sesje** wyświetla sesje spełniające kryteria filtrowania.

    :::note[info]

    Użyj **Wyczyść**, aby usunąć wprowadzone wartości filtrów i wyświetlić sesje bez zastosowanych kryteriów.

    :::

## Przegląd listy sesji

Lista sesji zapewnia przegląd każdego procesu wysyłania.

Użyj następujących informacji, aby monitorować sesję:

- **Referencja sesji**: Wyświetla numer referencyjny przypisany do sesji. Użyj tej wartości, aby zidentyfikować konkretną sesję KSeF.

- **Status sesji**: Pokazuje bieżący status i etap przetwarzania sesji. Użyj tej informacji, aby ustalić, czy sesja jest nadal przetwarzana, zakończyła się pomyślnie, czy wymaga uwagi.

- **Typ**: Pokazuje, w jaki sposób faktury w sesji zostały wysłane.
    Sesja może mieć typ:

        - **Interaktywna**: Faktury są wysyłane pojedynczo w ramach sesji. 
        - **Wsadowa**: Faktury są wysyłane jako partia (batch). 

- **Liczba dokumentów**: Pokazuje liczbę faktur zawartych w sesji.

- **Liczba pomyślnych**: Pokazuje, ile faktur w sesji zostało przetworzonych pomyślnie.

- **Liczba nieudanych**: Pokazuje, ile faktur w sesji nie zostało przetworzonych pomyślnie.

    :::info[note]

    Sesja może zawierać zarówno faktury przetworzone pomyślnie, jak i nieudane. Zanim zaczniesz analizować poszczególne faktury, sprawdź **Liczba pomyślnych** i **Liczba nieudanych**.

    :::

- **Data utworzenia**: Pokazuje, kiedy sesja została utworzona.

- **Data wykonania**: Pokazuje, kiedy sesja została przetworzona.

- **Data modyfikacji**: Pokazuje ostatnią aktywność w sesji.

- **Opis błędu**: Wyświetla informacje o błędzie, gdy sesja nie zakończy się pomyślnie. Może również wyświetlać informacje potwierdzające pomyślne przetworzenie.

## Wyświetlanie szczegółów sesji

Aby sprawdzić sesję, wykonaj następujące kroki:

1. Otwórz **Sesje**.

2. Znajdź sesję, którą chcesz sprawdzić.

3. Kliknij sesję, aby otworzyć jej szczegóły.

U góry strony możesz szybko sprawdzić:

- **Status**
- **Etap**
- **Typ**
- **Liczba faktur**
- Liczbę faktur **Pomyślne**
- Liczbę faktur **Nieudane**
- Czy **sesja została zamknięta**

CompuTec KSeF może również wyświetlić komunikat wskazujący bieżący wynik sesji.

W zależności od sesji komunikat może wskazywać, że:

- `Sesja zakończona pomyślnie – wszystkie faktury przetworzone`
- `Sesja zakończona z błędami. Przetwarzanie niektórych faktur nie powiodło się.`
- `Sesja jest aktualnie przetwarzana`
- `Wystąpił błąd`

## Statusy sesji

**Status sesji** pokazuje ogólny stan sesji KSeF.

Mogą pojawiać się następujące statusy:

- `Nowa`: Sesja została utworzona, a przetwarzanie nie zostało jeszcze zakończone.
- `Przetwarzanie`: Sesja jest aktualnie przetwarzana. Poczekaj na zakończenie przetwarzania, zanim zaczniesz badać poszczególne wyniki.
- `Zamknięta`: Sesja została zamknięta po stronie KSeF.
- `Przetworzona`: Sesja zakończyła się pomyślnie. Sprawdź liczbę przetworzonych faktur i listę faktur, aby potwierdzić wyniki.
- `Błąd`: Podczas przetwarzania sesji wystąpił błąd. Otwórz szczegóły sesji i sprawdź dostępne informacje o błędzie.
- `Błąd uwierzytelniania`: Uwierzytelnianie w KSeF nie powiodło się. Zazwyczaj wymaga to sprawdzenia przez administratora konfiguracji uwierzytelniania w KSeF.
- `Sesja niezamknięta`: Sesja nie została prawidłowo zamknięta w KSeF. Sesja może wymagać odzyskania lub ponownego przetworzenia.

:::info[note]

**Status sesji** opisuje ogólny wynik sesji wysyłania. Poszczególne faktury w tej samej sesji mogą mieć własne wyniki przetwarzania.

:::

## Etapy przetwarzania sesji

Oprócz statusu sesja ma **Etap**, który pokazuje, w którym miejscu procesu wysyłania się znajduje.

Mogą pojawiać się następujące etapy:

- `Utworzona`: Sesja została utworzona i przypisano do niej faktury.
- `Wysyłanie`: Faktury są wysyłane do KSeF.
- `Oczekiwanie na potwierdzenie KSeF`: Dokumenty zostały przesłane, a CompuTec KSeF oczekuje na potwierdzenie z KSeF.
- `Potwierdzona przez KSeF`: KSeF potwierdził sesję, a CompuTec KSeF pobiera wyniki przetwarzania.
- `Zakończona`: Przetwarzanie sesji zostało zakończone.
- `Błąd`: Błąd uniemożliwił normalne zakończenie sesji.

**Status** informuje o ogólnym stanie sesji, a **Etap** pomaga zrozumieć, w którym miejscu sesja się obecnie znajduje lub gdzie zatrzymało się przetwarzanie.

## Przegląd informacji o sesji

Szczegóły sesji zawierają dodatkowe informacje o procesie wysyłania.

### Informacje podstawowe

Użyj tej sekcji, aby sprawdzić ogólne informacje o sesji, w tym:
    - **Kod** sesji
    - **Nazwa** sesji
    - **Status** sesji
    - **Etap** przetwarzania
    - **Typ** sesji
    - **Status przetwarzania**
    - Czy **sesja została zamknięta**.

### Informacje o sesji

Użyj tej sekcji, aby sprawdzić informacje przypisane do sesji KSeF, w tym:
    - **Numer referencyjny sesji**
    - **Identyfikator korelacji**
    - **UPO KSeF**
    - **Invoice counts**

### Znaczniki czasu

Użyj tej sekcji, aby sprawdzić, kiedy miały miejsce poszczególne zdarzenia sesji.

W zależności od etapu przetwarzania dostępne daty mogą obejmować:

    - **Creation Date**
    - **Data wykonania**
    - **Data przesłania**
    - Ostatnia aktywność
    - Ważność sesji

Te znaczniki czasu mogą pomóc ustalić, kiedy sesja została wysłana i kiedy była ostatnio przetwarzana.

### Faktury

Użyj sekcji **Faktury**, aby sprawdzić faktury wychodzące zawarte w sesji.

Dla każdej faktury możesz sprawdzić informacje takie jak:

- **Numer referencyjny**
- **Typ bazowy**
- **Numer wewnętrzny bazowy**
- **Status integracji**
- **Status XML**
- **Numer KSeF**
- **Kod QR**, gdy jest dostępny
- **Status sesji**

Jest to szczególnie przydatne, gdy sesja zawiera wiele faktur, a niektóre z nich zakończyły się niepowodzeniem.

Na przykład jeśli **Liczba pomyślnych** wynosi `9`, a **Liczba nieudanych** wynosi `1`, użyj sekcji **Faktury**, aby zidentyfikować fakturę wymagającą uwagi.

:::info[note]

Wynik pojedynczej faktury może różnić się od ogólnych informacji o sesji. Gdy sesja zawiera nieudane faktury, sprawdź daną fakturę, zanim zdecydujesz, jakie działanie podjąć.

:::

## Monitorowanie aktywnej sesji

Jeśli sesja jest nadal przetwarzana, CompuTec KSeF może wyświetlać informacje o aktywnym procesie. Informacje o postępie pokazują, ile dokumentów zostało już przetworzonych.

Poczekaj na zakończenie aktywnego procesu, a następnie odśwież sesję, aby sprawdzić końcowy wynik.

## Ponowne przetwarzanie sesji

Jeśli przetwarzanie sesji zatrzyma się z powodu błędu, może być dostępna akcja **Przetwórz ponownie**.

Akcja jest dostępna dla sesji ze statusem:

- `Błąd`
- `Błąd uwierzytelniania`

Aby ponownie przetworzyć sesję, wykonaj następujące kroki:

1. Otwórz sesję, której dotyczy problem.
2. Sprawdź informacje o błędzie.
3. Upewnij się, że przyczyna problemu została usunięta.
4. Kliknij **Przetwórz ponownie**.
5. Monitoruj sesję do zakończenia przetwarzania.
6. Sprawdź końcowe wyniki faktur.

:::info[notes]

**CompuTec KSeF** może również **automatycznie** odzyskiwać przerwane sesje, gdy skonfigurowano odpowiednie zadania przetwarzania w tle. Możliwe, że nie będziesz musiał ręcznie ponownie przetwarzać sesji. [Dowiedz się więcej](/pl/docs/ksef/administrator-guide/configuration/background-processing)

Jeśli sesja ma status `Błąd uwierzytelniania`, skontaktuj się z administratorem, jeśli nie zarządzasz konfiguracją KSeF. Aby sesja mogła zostać pomyślnie przetworzona, może być konieczne sprawdzenie ustawień uwierzytelniania lub certyfikatów.

:::

## Wyszukiwanie sesji dla faktury

Do informacji o sesji możesz również przejść podczas przeglądania faktury wychodzącej.

1. Otwórz **Faktury wychodzące**.

2. Otwórz wymaganą fakturę.

3. Znajdź informacje o sesji w szczegółach faktury.

4. Otwórz powiązaną sesję, aby sprawdzić cały proces wysyłania.

5. Faktura zawiera również **Historia sesji**, która pozwala sprawdzić przypisania faktury do sesji. Jest to przydatne, gdy faktura była uwzględniona w więcej niż jednej próbie wysłania.

:::note[Info]
Więcej informacji znajdziesz w artykule [**Wyświetlanie faktur wychodzących**](/docs/ksef/user-guide/outgoing-invoices/view-outgoing-invo).
:::

## Rezultat

Możesz użyć informacji o **sesjach CompuTec KSeF**, aby monitorować proces wysyłania i ustalać, czy faktury zawarte w sesji zostały przetworzone pomyślnie.

Jeśli sesja zawiera błędy, użyj szczegółów sesji i listy faktur, aby zidentyfikować, które faktury wymagają uwagi.

## Następne kroki

Jeśli wszystkie faktury w sesji zostały przetworzone pomyślnie, nie są wymagane żadne dalsze działania.

Aby sprawdzić **informacje KSeF** przypisane do konkretnej faktury, w tym jej numer KSeF, kod QR, dokument XML i historię przetwarzania, zobacz [**Wyświetlanie faktur wychodzących**](/docs/ksef/user-guide/outgoing-invoices/view-outgoing-invo).

Jeśli sesja lub faktura zawiera błąd, przed ponowną próbą przetwarzania sprawdź dostępne informacje o błędzie.
