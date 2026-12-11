---
sidebar_position: 6
---

# Konfiguracja autoryzacji SAP Business One dla CompuTec KSeF

Skonfiguruj autoryzacje SAP Business One, aby kontrolować, do których funkcji CompuTec KSeF użytkownicy mają dostęp.

Przypisuj autoryzacje zgodnie z zakresem obowiązków każdego użytkownika. Na przykład użytkownicy, którzy pracują wyłącznie z fakturami wychodzącymi, nie potrzebują dostępu do przetwarzania dokumentów przychodzących ani do konfiguracji administracyjnej.

## Przed rozpoczęciem

Zanim skonfigurujesz autoryzacje:

- Zainstaluj CompuTec KSeF dla wybranej firmy.
- Upewnij się, że masz uprawnienia do zarządzania autoryzacjami użytkowników SAP Business One.
- Ustal, którzy użytkownicy pracują z fakturami wychodzącymi, fakturami przychodzącymi lub administracją KSeF.

## Otwieranie autoryzacji KSeF

Aby otworzyć autoryzacje KSeF, wykonaj następujące kroki:

1. W **SAP Business One** przejdź do **Administracja** > **Inicjalizacja systemu** > **Uprawnienia** > **Ogólne uprawnienia**.

    ![alt text](media/config-sap-auth/ksef-auth1.png)

2. Wyszukaj `ksef`.

    ![alt text](media/config-sap-auth/ksef-auth2.png)

SAP Business One wyświetla autoryzacje związane z KSeF.

## Przypisanie autoryzacji analitycznej CompuTec KSeF

Przejdź do: **Uprawnienia użytkownika** > **CompuTec AppEngine** > **Analytics** > **CompuTec.KSeF**.

Przyznaj tę autoryzację użytkownikom, którzy potrzebują dostępu do analityki KSeF i funkcji KSeF dla dokumentów przychodzących.

:::note[info]

Użytkownicy przetwarzający przychodzące dokumenty KSeF wymagają tej autoryzacji.

:::

## Przypisanie autoryzacji aplikacji CompuTec KSeF

Przejdź do: **Uprawnienia użytkownika** > **CompuTec AppEngine** > **Plugins** > **CompuTec.KSeF**.

Przyznaj tę autoryzację użytkownikom pracującym z CompuTec KSeF.

## Przypisanie autoryzacji do faktur wychodzących

Przyznaj **KSeF Output Invoice** użytkownikom, którzy potrzebują dostępu do wychodzących faktur KSeF.

:::note[info]

Na przykład przypisz tę autoryzację użytkownikom odpowiedzialnym za wystawianie i wysyłanie faktur sprzedaży do KSeF.

:::

## Przypisanie autoryzacji do faktur przychodzących

Przyznaj **KSeF Input Invoice** użytkownikom, którzy potrzebują dostępu do przychodzących faktur KSeF.

:::note[info]

Na przykład przypisz tę autoryzację użytkownikom działu księgowości, którzy przetwarzają faktury otrzymane przez KSeF.

:::

## Przypisanie autoryzacji do administrowania kategoriami

Przyznaj **KSeF Category** administratorom, którzy zarządzają konfiguracją kategorii KSeF.

Użytkownicy końcowi zazwyczaj nie wymagają tej autoryzacji.

:::info[note]

Przypisuj autoryzacje KSeF zgodnie z zakresem obowiązków każdego użytkownika. Użytkownik pracujący wyłącznie z fakturami wychodzącymi nie potrzebuje dostępu do przetwarzania faktur przychodzących.

Ogranicz **KSeF Category** do administratorów, którzy muszą zarządzać konfiguracją.

:::

## Rezultat

Użytkownicy mają w SAP Business One dostęp do funkcji CompuTec KSeF wymaganych w ramach ich obowiązków.

## Dodatkowe informacje

Przeglądaj autoryzacje użytkowników, gdy zmieniają się ich obowiązki, aby mieć pewność, że użytkownicy mają dostęp wyłącznie do potrzebnych im funkcji CompuTec KSeF.

## Następne kroki

Po skonfigurowaniu autoryzacji SAP Business One wymagana konfiguracja CompuTec KSeF jest zakończona.

W zależności od procesu w Twojej firmie użytkownicy mogą teraz:

- Wysyłać faktury wychodzące do KSeF.
- Pobierać i przetwarzać dokumenty przychodzące z KSeF, jeśli skonfigurowano przetwarzanie dokumentów przychodzących.

Informacje o wysyłaniu faktur sprzedaży znajdziesz w [**Wysyłanie faktur wychodzących do KSeF**](/pl/docs/ksef/user-guide/outgoing-invoices/send-outgoing-inv).

Jeśli Twoja firma korzysta z przetwarzania dokumentów przychodzących, zapoznaj się z dokumentacją CompuTec KSeF dotyczącą pracy z fakturami przychodzącymi.
