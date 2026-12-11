---
sidebar_position: 1
---

# Wymagania systemowe

**CompuTec KSeF** łączy SAP Business One z Krajowym Systemem e-Faktur (KSeF). Działa jako aplikacja w środowisku **CompuTec AppEngine**.

W tej sekcji opisano wymagania systemowe potrzebne do poprawnego działania CompuTec KSeF.

## Wymagania dotyczące oprogramowania

### SAP Business One

- **Wersja**: wersja SAP Business One obsługiwana przez używaną wersję CompuTec AppEngine. Szczegóły znajdziesz w artykule [**Wymagania CompuTec AppEngine**](/docs/appengine/administrators-guide/requirements).
- **Baza danych**: SAP HANA lub Microsoft SQL Server.
- **Service Layer**: SAP Business One Service Layer musi być uruchomiony i dostępny z serwera CompuTec AppEngine. CompuTec KSeF korzysta z niego do tworzenia dokumentów SAP Business One, na przykład dokumentów tymczasowych faktur przychodzących.

### CompuTec AppEngine

- **Wersja**: CompuTec AppEngine z AE Core w wersji 3.0.1.513 lub wyższej. Zalecamy instalację najnowszej wersji. Pobierz oficjalny pakiet z sekcji [**Pobieranie**](/docs/appengine/releases/appengine/download), a następnie postępuj zgodnie z [**instrukcją instalacji CompuTec AppEngine**](/docs/appengine/administrators-guide/configuration-and-administration/installation).

### Przeglądarki internetowe

CompuTec KSeF otwiera się w **CompuTec AppEngine Launchpad**. Używaj przeglądarki obsługiwanej przez CompuTec AppEngine. Szczegóły znajdziesz w artykule [**Wymagania CompuTec AppEngine**](/docs/appengine/administrators-guide/requirements).

## Wymagania sprzętowe

Wymagania sprzętowe dla serwera i klientów znajdziesz w artykule [**Wymagania CompuTec AppEngine**](/docs/appengine/administrators-guide/requirements).

## Wymagania sieciowe i bezpieczeństwa

### Wychodzące połączenia sieciowe

Serwer CompuTec AppEngine musi mieć możliwość połączenia przez HTTPS (port 443) z używanym środowiskiem KSeF:

| Środowisko KSeF | Adres |
| --- | --- |
| Produkcyjne | `https://api.ksef.mf.gov.pl` |
| Demo | `https://api-demo.ksef.mf.gov.pl` |
| Testowe | `https://api-test.ksef.mf.gov.pl` |

### Certyfikaty

- Certyfikat uwierzytelniający KSeF lub token dostępu KSeF. Zobacz [**Konfiguracja certyfikatów KSeF**](/docs/ksef/administrator-guide/configuration/config-certs).
- Certyfikat do obsługi trybu offline (jeśli jest wymagany).

## Następne kroki

Aby zainstalować CompuTec KSeF, przejdź do artykułu [**Instalacja Aplikacji CompuTec KSeF**](/docs/ksef/administrator-guide/installation/plugin-installation).
