---
sidebar_position: 1
---

# Konfiguracja CompuTec KSeF

Ten przewodnik przedstawia ogólny przegląd konfiguracji wymaganej do rozpoczęcia pracy z **CompuTec KSeF**.

Konfiguracja obejmuje:

- Instalację i konfigurację certyfikatów KSeF.
- Konfigurację aplikacji CompuTec KSeF Core w CompuTec AppEngine.
- Konfigurację zadań przetwarzania w tle.
- Konfigurację kategorii dokumentów przychodzących, jeśli pobierasz dokumenty z KSeF.
- Przypisanie wymaganych autoryzacji SAP Business One.

Po zakończeniu wymaganej konfiguracji CompuTec KSeF może generować i wysyłać faktury wychodzące do KSeF oraz, w razie potrzeby, pobierać i przetwarzać dokumenty przychodzące z KSeF.

## Zanim zaczniesz

Zanim rozpoczniesz, upewnij się, że:

- **CompuTec AppEngine** jest zainstalowany i skonfigurowany. [Dowiedz się więcej](https://learn.computec.one/docs/appengine/administrators-guide/configuration-and-administration/installation)
- Aplikacja **CompuTec KSeF** jest zainstalowana dla wymaganej firmy. [Dowiedz się więcej](/docs/ksef/administrator-guide/installation/plugin-installation)
- Masz dostęp administratora do **Panelu Administracyjnego CompuTec AppEngine**.
- Posiadasz wymagane certyfikaty KSeF oraz hasła do ich kluczy prywatnych.
- Masz uprawnienia administratora na maszynie z systemem Windows, na której zostaną zainstalowane certyfikaty.
- Masz wystarczające uprawnienia w SAP Business One do konfiguracji autoryzacji użytkowników.
- Skonfigurowano czas trwania sesji zgodnie z Twoim środowiskiem i zaleceniami SAP.

### Uwagi

- CompuTec KSeF wymaga wydłużonego czasu trwania sesji **Keycloak**. Jeśli sesja wygaśnie zbyt wcześnie, operacje KSeF mogą zostać przerwane. Szczegółowe instrukcje znajdziesz w [dokumentacji SAP Business One IAM/Keycloak](https://help.sap.com/docs/SAP_BUSINESS_ONE_IAM/548d6202b2b6491b824a488cfc447343/0de0a124d0934ba4b03b92a7160ea921.html).
- Przykłady konfiguracji w tej dokumentacji wykorzystują uwierzytelnianie certyfikatem oraz **Windows Certificate Store**.

## Konfiguracja certyfikatów KSeF

Zaimportuj wymagane certyfikaty do Windows Certificate Store, nadaj kontu używanemu przez CompuTec AppEngine dostęp do ich kluczy prywatnych i skopiuj ich odciski (thumbprint).

Odciski certyfikatów wykorzystasz podczas konfiguracji uwierzytelniania i przetwarzania offline we aplikacji CompuTec KSeF Core.

:::note[info]

Zobacz [**Konfiguracja certyfikatów KSeF dla CompuTec KSeF**](/pl/docs/ksef/administrator-guide/configuration/config-certs).

:::

## Konfiguracja CompuTec KSeF Core

Skonfiguruj aplikację CompuTec.KSeF.Core, aby określić:

- Środowisko KSeF.
- Uwierzytelnianie.
- Generowanie XML.
- Ustawienia schematu KSeF.
- Przechowywanie plików.
- Certyfikaty uwierzytelniania i offline.
- Pobieranie dokumentów przychodzących, jeśli jest wymagane.

:::note[info]

Zobacz [**Konfiguracja CompuTec KSeF Core**](/pl/docs/ksef/administrator-guide/configuration/config-core).

:::

## Konfiguracja przetwarzania w tle CompuTec KSeF

Włącz zadania przetwarzania w tle wymagane dla Twojego procesu KSeF.

W zależności od konfiguracji zadania te mogą:

- Generować pliki XML KSeF.
- Wysyłać dokumenty do KSeF.
- Ponawiać przerwane lub nieudane sesje.
- Pobierać dokumenty przychodzące.
- Monitorować przetwarzanie dokumentów przychodzących.

:::note[info]

Zobacz [**Konfiguracja przetwarzania w tle CompuTec KSeF**](/pl/docs/ksef/administrator-guide/configuration/background-processing).

:::

## Konfiguracja kategorii dokumentów przychodzących

Wykonaj tę konfigurację, jeśli używasz CompuTec KSeF do pobierania i przetwarzania dokumentów przychodzących z KSeF.

Kategorie dokumentów przychodzących określają, w jaki sposób dokumenty są pobierane, dopasowywane i konwertowane na wersje robocze (wersje robocze) w SAP Business One.

:::note[info]

Zobacz [**Konfiguracja kategorii dokumentów przychodzących CompuTec KSeF**](/pl/docs/ksef/administrator-guide/configuration/config-doc-cat).

:::

### Uwaga

Jeśli używasz CompuTec KSeF wyłącznie do wysyłania faktur wychodzących, nie musisz konfigurować kategorii dokumentów przychodzących.

## Konfiguracja autoryzacji SAP Business One

Przypisz wymagane autoryzacje KSeF zgodnie z zakresem obowiązków każdego użytkownika.

Na przykład użytkownicy mogą mieć dostęp do faktur wychodzących, faktur przychodzących lub konfiguracji administracyjnej.

:::note[info]

Zobacz [**Konfiguracja autoryzacji SAP Business One dla CompuTec KSeF**](/pl/docs/ksef/administrator-guide/configuration/config-sap-auth).

:::

## Rezultat

CompuTec KSeF jest skonfigurowany dla wybranej firmy.

W zależności od konfiguracji i włączonych zadań przetwarzania w tle użytkownicy mogą:

- Generować i wysyłać faktury wychodzące do KSeF.
- Pobierać i przetwarzać dokumenty przychodzące z KSeF.
- Korzystać z uwierzytelniania certyfikatem w komunikacji z KSeF.
- Generować wymagane kody QR na potrzeby przetwarzania offline.
- Korzystać z funkcji CompuTec KSeF zgodnie z przypisanymi autoryzacjami SAP Business One.

CompuTec AppEngine uruchamia skonfigurowane procesy KSeF zgodnie z włączonymi zadaniami przetwarzania w tle i ich harmonogramami.
