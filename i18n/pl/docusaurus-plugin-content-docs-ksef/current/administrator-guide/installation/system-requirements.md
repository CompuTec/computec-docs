---
sidebar_position: 1
---

# Wymagania systemowe

CompuTec KSeF działa w środowisku CompuTec AppEngine i łączy SAP Business One z Krajowym Systemem e-Faktur (KSeF). Przed instalacją aplikacji sprawdź wersje oprogramowania, wymagania sprzętowe i dostęp do usług. Przygotuj też certyfikat lub token do uwierzytelniania w KSeF.

## Oprogramowanie i sprzęt

| Składnik | Wymagania |
| --- | --- |
| CompuTec AppEngine | Wymagany jest składnik **CompuTec AppEngine AE Core w wersji 3.0.1.513 lub nowszej**. |
| SAP Business One | Sprawdź, czy używana wersja CompuTec AppEngine [obsługuje Twoją wersję SAP Business One](/docs/appengine/administrators-guide/requirements). |
| Baza danych | SAP HANA lub Microsoft SQL Server. |
| SAP Business One Service Layer | Usługa musi być uruchomiona i dostępna z serwera CompuTec AppEngine. |
| Przeglądarka internetowa | Aby otworzyć aplikację w CompuTec AppEngine Launchpad, użyj jednej z [obsługiwanych przeglądarek](/docs/appengine/administrators-guide/requirements). |
| Serwer i stacje robocze | Sprawdź [wymagania sprzętowe CompuTec AppEngine](/docs/appengine/administrators-guide/requirements). |

Zalecamy korzystanie z najnowszej wersji CompuTec AppEngine. [Pobierz pakiet instalacyjny](/docs/appengine/releases/appengine/download) i postępuj zgodnie z [instrukcją instalacji CompuTec AppEngine](/docs/appengine/administrators-guide/configuration-and-administration/installation).

CompuTec KSeF korzysta z usługi **SAP Business One Service Layer** do tworzenia dokumentów w SAP Business One. Na przykład na podstawie faktury pobranej z KSeF aplikacja może utworzyć dokument tymczasowy faktury zakupu.

## Połączenie z KSeF

Upewnij się, że serwer CompuTec AppEngine może nawiązywać połączenia wychodzące przez **HTTPS na porcie 443** z adresem wybranego środowiska KSeF.

| Środowisko KSeF | Adres API |
| --- | --- |
| Produkcyjne | `https://api.ksef.mf.gov.pl` |
| Demo | `https://api-demo.ksef.mf.gov.pl` |
| Testowe | `https://api-test.ksef.mf.gov.pl` |

## Uwierzytelnianie i tryb offline

Do uwierzytelniania w KSeF przygotuj **certyfikat uwierzytelniający KSeF** lub **token dostępu KSeF**.

Jeśli firma będzie korzystać z trybu offline, przygotuj również certyfikat do generowania kodów QR w tym trybie.

Szczegółowe instrukcje znajdziesz w artykule [Konfiguracja certyfikatów KSeF](/docs/ksef/administrator-guide/configuration/config-certs).

## Następny krok

Po sprawdzeniu wymagań przejdź do [instalacji aplikacji CompuTec KSeF](/docs/ksef/administrator-guide/installation/plugin-installation).
