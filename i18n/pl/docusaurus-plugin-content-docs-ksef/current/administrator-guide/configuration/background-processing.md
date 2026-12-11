---
sidebar_position: 4
---

# Konfiguracja przetwarzania w tle CompuTec KSeF

Użyj zadań przetwarzania w tle CompuTec AppEngine, aby zautomatyzować operacje CompuTec KSeF.

W zależności od włączonych zadań CompuTec AppEngine może generować pliki XML, wysyłać dokumenty do KSeF, ponawiać przerwane sesje, pobierać dokumenty przychodzące oraz monitorować ich przetwarzanie.

## Przed rozpoczęciem

Zanim skonfigurujesz przetwarzanie w tle:

- Skonfiguruj aplikację CompuTec KSeF Core.
- Upewnij się, że wymagana firma jest aktywna w CompuTec AppEngine.
- Upewnij się, że masz dostęp do **CompuTec AppEngine Administration Panel**.

## Wyszukiwanie zadań przetwarzania w tle KSeF

1. W **Panelu Administracyjnym CompuTec AppEngine** przejdź do **Przetwarzania w tle** > **Konfiguracja**.

    ![Panel administracyjny CompuTec AppEngine z otwartą sekcją Przetwarzanie w tle i pozycją Konfiguracja](media/backgr-process/backgr-ksef1.png)

2. W polu **Kod wtyczki** wpisz `ksef`.
3. Obok pola, z listy rozwijanej wybierz formułę **Zawierajacy**.
4. Kliknij **Start**.

    ![Formularz wyszukiwania z wpisanym kodem wtyczki ksef i przyciskiem Start](media/backgr-process/backgr-ksef2.png)

Lista wyświetla zadania przetwarzania w tle związane z KSeF.

![Lista zadań przetwarzania w tle powiązanych z KSeF](media/backgr-process/backgr-ksef3.png)

## Typy wyzwalaczy przetwarzania w tle

**Trigger Type** określa, w jaki sposób uruchamiane jest zadanie:

- **Event** – Uruchamia się w odpowiedzi na powiązane zdarzenie systemowe.
- **Time** – Uruchamia się automatycznie zgodnie ze skonfigurowanym harmonogramem.
- **Manual** – Uruchamia się, gdy administrator uruchomi je ręcznie.

## Konfiguracja zadań dokumentów wychodzących

Użyj poniższych zadań do generowania i wysyłania wychodzących dokumentów KSeF.

### ComputecKseF-GeneracjaXML

**Trigger Type:** Event

Generuje plik XML wymagany przez KSeF, gdy w SAP Business One zostanie utworzony odpowiedni dokument.

CompuTec KSeF generuje XML zgodnie z widokami i procedurami generowania XML skonfigurowanymi w aplikacji CompuTec KSeF Core.

:::note[info]
Zalecamy włączenie tego zadania.
:::

### Send Documents To KSeF (Cron)

**Trigger Type:** Time

Automatycznie wysyła do KSeF dokumenty z pomyślnie wygenerowanymi plikami XML zgodnie ze skonfigurowanym harmonogramem.

:::note[info]
Włącz to zadanie, jeśli chcesz wysyłać dokumenty automatycznie.
:::

### CT Ksef Send Documents To KSeF

**Trigger Type:** Manual

Wysyła dokumenty do KSeF ręcznie.

:::note[info]
Użyj tego zadania, gdy administrator musi ręcznie uruchomić proces wysyłania.

Zazwyczaj nie potrzebujesz tego zadania do regularnego przetwarzania, jeśli skonfigurowano **Send Documents To KSeF (Cron)**.
:::

### ComputecKseF-Re-GeneracjaXML

**Trigger Type:** Manual

Ręcznie ponownie generuje pliki XML.

:::note[info]
Użyj tego zadania, gdy plik XML nie został wygenerowany zgodnie z oczekiwaniami i musisz wygenerować go ponownie.
:::

## Konfiguracja zadań odzyskiwania

### CompuTec.Ksef ResurectSession

**Trigger Type:** Event

Wznawia przerwaną sesję KSeF od ostatniego etapu przetwarzania.

Użyj tego zadania, aby pomóc w przywróceniu przetwarzania po przerwie spowodowanej na przykład:

- Awarią połączenia internetowego.
- Niedostępnością KSeF.
- Przerwaniem pracy CompuTec AppEngine.

:::note[info]
Zalecamy włączenie tego zadania.
:::

### ComputecKseF-retrieving failed sending sessions

**Trigger Type:** Time

Okresowo ponawia przerwane lub nieudane sesje wysyłania do KSeF.

To zadanie używa wyrażenia cron Quartz. Na przykład: `0 0 17 1/1 * ? *` uruchamia zadanie codziennie o 17:00.

:::note[info]
Zalecamy włączenie tego zadania.
:::

## Konfiguracja zadań dokumentów przychodzących

Wykonaj tę sekcję, jeśli używasz CompuTec KSeF do pobierania dokumentów przychodzących.

### Get Documents From KSeF

**Trigger Type:** Manual

Ręcznie pobiera dokumenty przychodzące z KSeF.

:::note[info]
Użyj tego zadania, gdy administrator musi pobrać dokumenty bez oczekiwania na zaplanowany proces.
:::

### Get Documents from Ksef (recurrency)

**Trigger Type:** Time

Automatycznie pobiera dokumenty przychodzące z KSeF zgodnie ze skonfigurowanym harmonogramem.

:::note[info]
Włącz to zadanie, jeśli chcesz, aby CompuTec KSeF automatycznie pobierał dokumenty przychodzące.
:::

### KSeF Draft Document Detector

**Trigger Type:** Event

Monitoruje zmiany w dokumentach tymczasowych SAP Business One utworzonych z przychodzących dokumentów KSeF.

Gdy dokument tymczasowy ulegnie zmianie, zadanie w razie potrzeby aktualizuje powiązany dokument przychodzący.

:::note[info]
Zalecamy włączenie tego zadania, gdy przetwarzasz dokumenty przychodzące z KSeF.
:::

### KSeF Target Document Detector

**Trigger Type:** Event

Wykrywa, kiedy z dokumentu tymczasowego KSeF zostanie utworzony ostateczny dokument SAP Business One.

Zadanie aktualizuje powiązany dokument przychodzący, w tym jego status i powiązanie z ostatecznym dokumentem SAP Business One.

:::note[info]
Zalecamy włączenie tego zadania, gdy przetwarzasz dokumenty przychodzące z KSeF.
:::

### KSeF Target Document Scanner

**Trigger Type:** Time

Okresowo sprawdza, czy z dokumentów tymczasowych KSeF zostały utworzone ostateczne dokumenty SAP Business One.

To zadanie stanowi dodatkową kontrolę na wypadek, gdyby **KSeF Target Document Detector** nie wykrył dokumentu.

:::note[info]
Zalecamy włączenie tego zadania. W przykładowej konfiguracji uruchamia się ono co 30 minut.
:::

## Włączanie zadania przetwarzania w tle

Włącz dla firmy każde wymagane zadanie typu **Zdarzeniowe** i **Planowane**:

1. Kliknij nazwę zadania.

    ![Szczegóły wybranego zadania przetwarzania w tle](media/backgr-process/backgr-ksef4.png)

2. W **Przypisania** znajdź firmę.

3. Włącz **Włączony** dla firmy.

    ![Ustawienie Włączony dla firmy w sekcji Przypisania](media/backgr-process/backgr-ksef5.png)

4. Kliknij **Tak**, aby potwierdzić.

:::info[Warto wiedzieć]  
Nie musisz restartować CompuTec AppEngine po zmianie ustawień przetwarzania w tle. Zmiany we włączonych zadaniach i harmonogramach wchodzą w życie bez restartu usługi.
:::

## Zmiana harmonogramu zadania czasowego {#change-the-schedule-of-a-time-based-job}

Zadania czasowe używają **wyrażeń cron Quartz**.

Pole **Wyrażenie Cron** wyświetla harmonogram w czytelnej formie.

Aby zmienić harmonogram:

1. W **Przypisania** kliknij strzałkę obok firmy.

    ![Sekcja Przypisania z włączonym zadaniem dla firmy OEC Computers Poland i harmonogramem co 30 minut; strzałka wskazuje przycisk rozwijania wiersza](media/backgr-process/backgr-ksef6.png)

2. Kliknij na istniejące wyrażenie Cron.

    ![Wyrażenie Cron przypisane do firmy w tabeli Przypisania](media/backgr-process/backgr-ksef7.png)

3. W oknie **Ustaw wyrażenie Cron**, wprowadź wybrane wyrażenie Cron.

    ![Okno Ustaw wyrażenie Cron z polem wyrażenia i opcjonalnym opisem](media/backgr-process/backgr-ksef8.png)

4. Opcjonalnie wprowadź **Opis wyrażenia**.
5. Kliknij **OK**.

## Rezultat

Wymagane zadania przetwarzania w tle CompuTec KSeF są włączone dla firmy.

W zależności od skonfigurowanych zadań CompuTec AppEngine może automatycznie generować pliki XML, wysyłać dokumenty, odzyskiwać przerwane sesje, pobierać dokumenty przychodzące i monitorować ich przetwarzanie.

## Dodatkowe informacje

Jeśli używasz CompuTec KSeF wyłącznie do faktur wychodzących, nie musisz włączać zadań używanych wyłącznie do pobierania i przetwarzania dokumentów przychodzących.

## Następne kroki

Po skonfigurowaniu wymaganych zadań przetwarzania w tle:

- Jeśli używasz CompuTec KSeF do pobierania i przetwarzania dokumentów przychodzących, skonfiguruj kategorie dokumentów przychodzących. Zobacz [**Konfiguracja kategorii dokumentów przychodzących CompuTec KSeF**](/pl/docs/ksef/administrator-guide/configuration/config-doc-cat).
- Skonfiguruj wymagane autoryzacje SAP Business One dla użytkowników CompuTec KSeF. Zobacz **Konfiguracja autoryzacji SAP Business One dla CompuTec KSeF**.

:::info[Warto wiedzieć]

Jeśli używasz CompuTec KSeF wyłącznie do wysyłania faktur wychodzących, możesz pominąć kategorie dokumentów przychodzących i przejść do autoryzacji SAP Business One.

:::
