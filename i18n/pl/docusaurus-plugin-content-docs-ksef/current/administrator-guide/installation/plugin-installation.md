---
sidebar_position: 2
---

# Instalacja Aplikacji CompuTec KSeF

Aplikacja **CompuTec KSeF** działa w **CompuTec AppEngine** i musi zostać zainstalowana oraz aktywowana dla każdej firmy **SAP Business One**, która będzie korzystać z integracji z KSeF.

Aplikację instalujesz na stronie **Plugins** w **CompuTec AppEngine Administration Panel**.

Konfiguracja składa się z trzech kroków:

1. **Pobranie aplikacji CompuTec KSeF** – Dodaje wymaganą wersję aplikacji do repozytorium CompuTec AppEngine.
2. **Instalacja aplikacji CompuTec KSeF dla firmy** – Przypisuje aplikację do wybranej firmy SAP Business One i wprowadza wymagane zmiany w bazie danych.
3. **Aktywacja aplikacji CompuTec KSeF w instancji CompuTec AppEngine** – Przypisuje aplikację do instancji i udostępnia funkcje KSeF w czasie działania.

:::info[Warto wiedzieć]
W jednej instancji **CompuTec AppEngine** może być jednocześnie aktywna tylko jedna wersja **aplikacji CompuTec KSeF**.
:::

## Przed rozpoczęciem

Zanim zaczniesz, upewnij się, że:

- **CompuTec AppEngine** jest zainstalowany i aktywowany. [Dowiedz się więcej](/docs/appengine/administrators-guide/configuration-and-administration/installation)
- Masz dostęp do **CompuTec Administration Panel**.
- Co najmniej jedna instancja **CompuTec AppEngine** jest skonfigurowana i aktywna. [Dowiedz się więcej](/docs/appengine/administrators-guide/configuration-and-administration/installation#step-5-activate-a-company-in-computec-appengine).
- Wyłącz cały kod niestandardowy w procedurach składowanych ``SP_TransactionNotification`` i ``SP_PostTransactionNotice`` przed instalacją wtyczek. Po pomyślnym zakończeniu instalacji możesz ponownie włączyć swój kod niestandardowy.

## Instalacja i aktywacja CompuTec KSeF

Aby zainstalować i aktywować **CompuTec KSeF**, wykonaj następujące kroki:

1. Zaloguj się do **Panelu Administracyjnego CompuTec AppEngine**.

    ![Panel administracyjny CompuTec AppEngine po zalogowaniu.](media/install1.png)

2. Przejdź do **Pluginy** > **Sklep**.

    ![Strona Pluginy w Panelu Administracyjnym CompuTec AppEngine z otwartą kartą Sklep. Widoczne są karty Pobrane, Wydania i Sklep oraz filtry typów wtyczek i pole wyszukiwania.](media/install2.png)

3. Znajdź aplikację **CompuTec.KSeF** i kliknij **Pobierz...** obok nazwy aplikacji na liście, aby zainstalować najnowszą wersję aplikacji wraz ze wszystkimi potrzebnymi komponentami.

    ![Lista aplikacji w sklepie CompuTec AppEngine z aplikacją CompuTec.KSeF i opcją pobrania.](media/install3.png)

    :::note[info]
    (opcjonalnie) Aby zainstalować inną wersję aplikacji:

    - Kliknij nazwę aplikacji lub strzałkę obok numeru wersji i kliknij **Znajdź inną wersję**.
    - Zobaczysz szczegóły aplikacji ze wszystkimi dostępnymi wersjami. [Dowiedz się więcej](/docs/appengine/plugins-user-guide/overview#plugin-versions)
    - Znajdź wersję, którą chcesz zainstalować, i kliknij **Pobierz**.
    :::

4. Kliknij **Pobierz i Zainstaluj**.

    ![Okno pobierania i instalacji aplikacji CompuTec.KSeF.](media/install4.png)

5. Wybierz firmę, dla której chcesz zainstalować aplikację i klikinij **Accept**.

    ![Okno wyboru firmy SAP Business One, dla której ma zostać zainstalowana aplikacja.](media/install5.png)

6. Wybierz **AppEngine** do instalacji i kliknij **Accept**.

    ![Okno wyboru instancji CompuTec AppEngine do instalacji aplikacji.](media/install6.png)

7. Sprawdź szczegóły instalacji i kliknij **Instaluj**.

    ![Podsumowanie szczegółów instalacji aplikacji CompuTec.KSeF.](media/install7.png)

8. Kliknij **OK**, aby potwierdzić instalację aplikacji.

9. Możesz teraz śledzić postęp instalacji. Po zakończeniu instalacji kliknij **Zamknij**.

    ![Okno postępu instalacji aplikacji CompuTec.KSeF po jej zakończeniu.](media/install8.png)

10. Kliknij **Tak**, aby zrestartować **CompuTec AppEngine**.

11. Po zakończeniu restartu kliknij **OK**.

12. Gotowe! Aplikacja jest teraz zainstalowana i gotowa do użycia.

:::info[Warto wiedzieć]

Nie musisz ręcznie zarządzać zależnościami aplikacji **CompuTec KSeF**. Podczas instalacji **CompuTec AppEngine** automatycznie:

- Instaluje wszystkie wymagane aplikacji i komponenty.
- Wybiera zgodne wersje.
- Dodaje wszelkie brakujące zależności.

Nie jest wymagana dodatkowa konfiguracja zależności.
:::

## Po instalacji

Po pomyślnej instalacji i aktywacji aplikacji **CompuTec KSeF**:

- Aplikacja pojawia się na karcie **Pobrane**.
- Aplikacja jest przypisana do wybranej firmy **SAP Business One**.
- Aplikacja jest aktywna w wybranej instancji **CompuTec AppEngine**.
- **CompuTec KSeF** jest dostępny w **CompuTec AppEngine Launchpad**.

## Następne kroki

Po zainstalowaniu i aktywowaniu CompuTec KSeF skonfiguruj go dla wybranej firmy SAP Business One.

Zobacz [**Konfiguracja CompuTec KSeF**](../configuration/configuration.md), aby poznać pełny proces konfiguracji, w tym certyfikaty, CompuTec KSeF Core, przetwarzanie w tle, kategorie dokumentów przychodzących (jeśli są wymagane) oraz autoryzacje SAP Business One.

:::info[Warto wiedzieć]

Informacje o nowych funkcjach, ulepszeniach, poprawkach i innych zmianach w **CompuTec KSeF** znajdziesz w [Informacjach o wydaniu CompuTec KSeF](../../releases/release-notes).

:::
