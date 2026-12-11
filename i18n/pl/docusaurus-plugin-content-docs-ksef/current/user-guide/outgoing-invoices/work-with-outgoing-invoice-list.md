---
sidebar_position: 2
---

# Praca z listą faktur wychodzących

Lista **Faktury Wyjściowe** w **CompuTec KSeF** pokazuje dokumenty wychodzące, które CompuTec KSeF przygotowuje i wysyła do KSeF. Na liście możesz wyszukiwać faktury, sprawdzać ich status i otwierać szczegóły faktury.

## Zanim zaczniesz

Zanim zaczniesz, upewnij się, że:

- **CompuTec KSeF** jest zainstalowany i skonfigurowany dla firmy. [Dowiedz się więcej](/docs/ksef/administrator-guide/configuration)
- Masz uprawnienie do faktur wychodzących. [Dowiedz się więcej](/docs/ksef/administrator-guide/configuration/config-sap-auth)

## Otwieranie faktur wychodzących

Aby otworzyć faktury wychodzące, wykonaj następujące kroki:

1. Zaloguj się do **CompuTec AppEngine Launchpad**.
2. Wybierz firmę.
3. Otwórz **CompuTec KSeF**.
4. Wybierz **Faktury Wyjściowe**.
5. Otworzy się lista **Faktury Wyjściowe**. Pole **Elementy** w nagłówku pokazuje liczbę faktur na liście.

   ![Lista Faktury Wyjściowe z filtrami Numer Referencyjny, Numer KSeF, Status Integracji i Status Generowania XML, przyciskami Odśwież i Eksportuj oraz tabelą faktur](./media/output-list/01-ksef-outgoing-list-pl.png)

Aby ponownie wczytać listę, kliknij **Odśwież**.

## Filtrowanie faktur wychodzących

Listę możesz filtrować według:

- **Numer Referencyjny** – numer referencyjny faktury.
- **Numer KSeF** – numer nadany przez KSeF.
- **Status Integracji** – etap wysyłania faktury do KSeF.
- **Status Generowania XML** – wynik generowania pliku XML: **Otwarty**, **Sukces** lub **Błąd**.

Kliknij **Dostosuj filtry**, aby wyświetlić dodatkowe filtry:

- **Tryb Offline** – czy faktura została przetworzona w trybie offline.
- **Data Wysłania Od** i **Data Wysłania Do** – zakres dat wysłania.

![Okno Dostosuj filtry dla listy faktur wychodzących z dodatkowymi filtrami Tryb Offline, Data Wysłania Od i Data Wysłania Do](./media/output-list/02-ksef-outgoing-adapt-filters0pl.png)

Aby przefiltrować listę, wykonaj następujące kroki:

1. Wprowadź lub wybierz wartości filtrów.
2. Kliknij **Start**.

Aby usunąć wartości filtrów, kliknij **Wyczyść**.

### Statusy integracji

**Status Integracji** może mieć następujące wartości: **Otwarty**, **Przetwarzanie**, **Wysłany**, **Sukces**, **Błąd**, **Otrzymano Błąd** i **Anulowany**. Opis statusów znajdziesz w sekcji [**Informacje o statusie integracji**](/docs/ksef/user-guide/outgoing-invoices/send-outgoing-inv#about-integration-status).

## Przegląd listy faktur wychodzących

Lista zawiera następujące kolumny:

| Kolumna | Opis |
| --- | --- |
| **Numer Referencyjny** | Numer referencyjny i wewnętrzny kod faktury. |
| **Numer KSeF** | Numer nadany przez KSeF po pomyślnym przetworzeniu. |
| **Status Integracji** | Etap wysyłania faktury do KSeF. |
| **Status XML** | Wynik generowania pliku XML. |
| **Offline** | Czy faktura została przetworzona w trybie offline. |
| **Data Wysłania** | Data i godzina wysłania. |
| **Dokument Bazowy** | Dokument SAP Business One, z którego utworzono fakturę, w postaci typu obiektu i wewnętrznego numeru dokumentu (DocEntry). Na przykład `13 - 836` to faktura sprzedaży z DocEntry 836. |

Aby otworzyć szczegóły faktury, kliknij jej wiersz. Więcej informacji znajdziesz w artykule [**Wyświetlanie faktur wychodzących**](/docs/ksef/user-guide/outgoing-invoices/view-outgoing-invo).

:::info

Przycisk **Eksportuj** jest widoczny na liście, ale eksport faktur wychodzących nie jest jeszcze dostępny. Po jego kliknięciu CompuTec KSeF wyświetla komunikat *Funkcja eksportu nie jest jeszcze zaimplementowana*.

:::

## Rezultat

Możesz wyszukiwać faktury wychodzące, filtrować je i sprawdzać ich status.

## Następne kroki

Aby sprawdzić szczegóły faktury, przejdź do artykułu [**Wyświetlanie faktur wychodzących**](/docs/ksef/user-guide/outgoing-invoices/view-outgoing-invo).
