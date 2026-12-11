---
sidebar_position: 3
---

# Konfiguracja CompuTec KSeF Core

Skonfiguruj aplikację **CompuTec.KSeF.Core**, aby określić, w jaki sposób CompuTec KSeF łączy się z KSeF i przetwarza dokumenty.

Możesz skonfigurować środowisko KSeF, uwierzytelnianie, generowanie XML, ustawienia schematu, przechowywanie plików, certyfikaty oraz pobieranie dokumentów przychodzących.

## Przed rozpoczęciem

Zanim skonfigurujesz CompuTec KSeF Core:

- Zainstaluj aplikację CompuTec KSeF dla wybranej firmy.
- Skonfiguruj wymagane certyfikaty KSeF, jeśli używasz uwierzytelniania certyfikatem.
- Skopiuj odciski certyfikatów.
- Upewnij się, że masz dostęp do **CompuTec AppEngine Administration Panel**.

## Otwieranie konfiguracji CompuTec KSeF Core

Aby skonfigurować aplikację CompuTec KSeF Core w CompuTec AppEngine, wykonaj następujące kroki:

1. Zaloguj się do **Panelu Administracyjnego CompuTec AppEngine**.
2. Przejdź do **Pluginy** > **Pobrane**.
3. Znajdź **CompuTec.KSeF.Core** i kliknij **ikonę koła zębatego** obok niej.

    ![Panel administracyjny CompuTec AppEngine — lista pobranych wtyczek z zaznaczoną ikoną ustawień wiersza CompuTec.KSeF.Core.](media/core-config/ksefcore1.png)

    :::info[Warto wiedzieć]

    Jeśli **CompuTec.KSeF.Core** nie jest wyświetlana na liście **Pobrane**, upewnij się, że w filtrach wybrano **Business Logic**.

    :::

4. Wybierz firmę, którą chcesz skonfigurować, i kliknij **Ustawienia dodatkowe**.

    ![Okno wyboru firmy i przycisku Ustawienia dodatkowe dla wtyczki CompuTec.KSeF.Core.](media/core-config/ksefcore2.png)

5. W sekcji **CtkSefConfiguration** mozesz skonfigurować ogólne ustawienia CompuTec KSeF.

## Konfiguracja ogólnych ustawień KSeF

Tutaj możesz skonfigurować środowisko KSeF i metodę uwierzytelniania, określić sposób generowania i wysyłania plików XML faktur oraz wskazać, gdzie przechowywane są wygenerowane pliki.

    ![Sekcja CtkSefConfiguration z ustawieniami ogólnymi środowiska, uwierzytelniania i generowania XML.](media/core-config/ksefcore3.png)

Skonfiguruj następujące ustawienia:

### EndpointType

Wybierz środowisko KSeF:

- **Production** – Użyj tego środowiska do wysyłania rzeczywistych faktur do KSeF.
- **Demo** – Użyj tego środowiska do testowania konfiguracji. Wymaga uwierzytelnienia i działa jako piaskownica (sandbox). Zalecamy jego używanie podczas testowania konfiguracji KSeF.
- **Test** – Używaj tego otwartego środowiska testowego tylko wtedy, gdy jest to właściwe. Ma ograniczone restrykcje dostępu. Nie zalecamy używania w nim rzeczywistych danych firmy ani faktur, ponieważ może to doprowadzić do ujawnienia poufnych informacji.

:::warning[Ważne]
Nie używaj środowiska **Test** z rzeczywistymi danymi firmy ani faktur. Do testowania konfiguracji i procesów KSeF użyj środowiska **Demo**.
:::

### AuthType

Wybierz, w jaki sposób CompuTec KSeF uwierzytelnia się w KSeF:

- **Certificate** – Używa uwierzytelniania certyfikatem. Jest to zalecana metoda uwierzytelniania.
- **AccessToken** – Używa tokenu dostępu KSeF.

:::note[Info]  
Zalecamy uwierzytelnianie certyfikatem.
:::

### AuthStatusMaxRetryCount

Wprowadź maksymalną liczbę prób sprawdzenia przez CompuTec KSeF statusu uwierzytelnienia w KSeF.

:::note[Info]  
Zalecamy pozostawienie wartości domyślnej.
:::

### AuthStatusMaxWaitTimeSeconds

Wprowadź maksymalny czas (w sekundach), przez jaki CompuTec KSeF ma oczekiwać na status uwierzytelnienia w KSeF.

:::note[Info]
Zalecamy pozostawienie wartości domyślnej.
:::

### AccessToken

Jeśli w **AuthType** wybrano **AccessToken**, wprowadź token dostępu KSeF.

### BreakSendingAfterConsecutiveFailures

Wprowadź liczbę kolejnych błędów, po której CompuTec KSeF ma przerwać wysyłanie dokumentów do KSeF.

To ustawienie zapobiega dalszemu wysyłaniu dokumentów przez system w przypadku powtarzających się błędów.

:::note[Info]
Zalecamy pozostawienie wartości domyślnej.
:::

### GenerateOfflineCodeWhenInvoiceSendWithErrors

Wybierz, czy CompuTec KSeF ma generować kod QR offline, gdy faktury nie można wysłać do KSeF.

:::note[info]
Gdy opcja jest włączona, CompuTec KSeF traktuje fakturę jako dokument offline i generuje odpowiedni kod QR.
:::

## Konfiguracja generowania XML

Gdy CompuTec KSeF przetwarza fakturę, generuje plik XML zawierający dane faktury.

Skonfiguruj następujące ustawienia, aby określić, które dokumenty SAP Business One są przetwarzane i jakie dane są zawarte w wygenerowanym XML:

- **DocumentsToProcessViewName** – Określa, dla których dokumentów SAP Business One ma być generowany plik XML KSeF.
- **DocumentGeneratorProcedureName** – To ustawienie nie jest już używane i zostanie usunięte w przyszłej wersji.
- **DocumentGeneratorHeader** – Określa dane nagłówka faktury zawarte w XML.
- **DocumentGeneratorRows** – Określa dane wierszy faktury zawarte w XML.
- **DocumentGeneratorDPM** – Określa dane dotyczące zaliczek.
- **DocumentGeneratorAddDesc** – Określa dodatkowe opisy faktury.
- **DocumentGeneratorOrder** – Określa dane związane z zamówieniem dla faktur i faktur zaliczkowych.
- **DocumentGeneratorCorr** – Określa dane faktury korygującej, w tym korekty odnoszące się do wielu faktur podstawowych.
- **DocumentsToSendViewName** – Określa, które dokumenty mają być wysyłane do KSeF.

:::warning[ważne]  
Procedury generowania XML możesz dostosować w **SAP HANA Studio** lub **Microsoft SQL Server Management Studio**, w zależności od używanej bazy danych.

Jeśli musisz dostosować procedurę standardową, utwórz własną wersję i nadaj jej unikalną nazwę, na przykład dodając nazwę firmy jako sufiks. Nową nazwę procedury wprowadź w odpowiednim ustawieniu.

Nie modyfikuj procedur standardowych bezpośrednio. Aktualizacje aplikacji mogą nadpisać procedury standardowe i usunąć Twoje zmiany.
:::

## Konfiguracja ustawień firmy i schematu KSeF

### CompanyNip

Wprowadź NIP swojej firmy bez prefiksu PL, na przykład `1234567890`. To ustawienie jest wymagane i musi identyfikować firmę komunikującą się z KSeF.

### SystemCode

Wybierz wersję formularza KSeF.

- **FA3** – Wersja aktualna.
- **FA2** – Wersja używana w poprzedniej wersji KSeF.

### SchemaVersion

Określa wersję schematu KSeF.

### FormCodeValue

Określa kod formularza wymagany przez schemat KSeF.

### KSeFXmlSchema

Określa schemat XML używany dla faktur KSeF.

:::note[info]
Wartości **SystemCode**, **SchemaVersion**, **FormCodeValue** i **KSeFXmlSchema** zależą od aktualnych wymagań KSeF. Pozostaw wartości domyślne, chyba że potrzebujesz innego obsługiwanego schematu.
:::

### MaxBatchPartSize

Wprowadź maksymalny rozmiar pojedynczej części partii (batch).

CompuTec KSeF może wysyłać dokumenty do KSeF w partiach. To ustawienie określa maksymalny rozmiar każdej części.

### DbName

Wprowadź nazwę bazy danych firmy SAP Business One, jeśli chcesz ograniczyć tę konfigurację CompuTec KSeF do konkretnej bazy danych. Pozostaw to pole puste, jeśli konfiguracja nie ma być ograniczona do jednej bazy danych.

## Konfiguracja przechowywania plików

Skonfiguruj, gdzie CompuTec KSeF przechowuje wygenerowane pliki XML i obrazy kodów QR.

### KsefSucessInvoicesDirectoryPath

Wprowadź lokalizację, w której CompuTec KSeF ma przechowywać pliki XML pomyślnie przetworzonych faktur.

### KsefFailureInvoicesDirectoryPath

Wprowadź lokalizację, w której CompuTec KSeF ma przechowywać pliki XML faktur, których przetwarzanie lub walidacja zakończyły się niepowodzeniem.

### KsefImagesPath

Wprowadź lokalizację, w której CompuTec KSeF ma przechowywać wygenerowane obrazy kodów QR.

Kody QR można następnie wykorzystać na wydrukach faktur.

:::warning[ważne]
W środowisku firmowym używaj współdzielonych lokalizacji sieciowych, do których dostęp mają zarówno CompuTec AppEngine, jak i użytkownicy pracujący z KSeF.

Upewnij się, że konto, na którym działa CompuTec AppEngine, ma wymagane uprawnienia do tych lokalizacji.

CompuTec AppEngine musi mieć dostęp do skonfigurowanych katalogów i móc je utworzyć, jeśli jeszcze nie istnieją. Jeśli wymagany katalog jest niedostępny lub nie można go utworzyć, CompuTec KSeF nie może rozpocząć przetwarzania dokumentów.

Ścieżki takie jak `C:\temp\...` nadają się do lokalnych testów. W środowisku firmowym użyj odpowiednich współdzielonych lokalizacji sieciowych.
:::

### KeepXmlInSessionLog

Wybierz, czy CompuTec KSeF ma dodatkowo przechowywać wygenerowany XML w logu sesji.

:::note[info]
Zalecamy pozostawienie wartości domyślnej.
:::

### QrLabelPx

Określ rozmiar etykiety wygenerowanego kodu QR w pikselach.

:::note[info]
Pozostaw wartość domyślną, chyba że potrzebujesz innego rozmiaru kodu QR.
:::

## Konfiguracja uwierzytelniania certyfikatem

Jeśli używasz uwierzytelniania certyfikatem, musisz również skonfigurować certyfikaty używane przez CompuTec KSeF. Na karcie **Authorization** skonfiguruj certyfikat, którego CompuTec KSeF używa do uwierzytelniania w KSeF.

1. Otwórz kartę **Authentication**.

    ![Karta Authentication z ustawieniami dostawcy certyfikatu, odciskiem, lokalizacją magazynu i nazwą magazynu.](media/core-config/ksefcore4.png)

2. Skonfiguruj następujące ustawienia:

### CertificateProviderName

Wybierz, w jaki sposób CompuTec KSeF uzyskuje dostęp do certyfikatu:

- **File** – Używa certyfikatu zapisanego jako plik.
- **Base64** – Używa certyfikatu podanego jako wartość zakodowana w Base64.
- **WindowsCertStore** – Używa certyfikatu przechowywanego w Windows Certificate Store.

:::note[info]
Zalecamy **WindowsCertStore**.
:::

### CertificateThumbprint

Wprowadź odcisk certyfikatu uwierzytelniającego wielkimi literami.

### CertificateStoreLocation

Jeśli certyfikat został zainstalowany zgodnie z przewodnikiem konfiguracji certyfikatów, pozostaw wartość domyślną: `LocalMachine`.

### CertificateStoreName

Jeśli certyfikat został zainstalowany w magazynie certyfikatów **Personal**, pozostaw wartość domyślną: `My`.

Jeśli używasz innego magazynu certyfikatów, odpowiednio zmień wartość.

## Konfiguracja autoryzacji offline

Na karcie **OfflineAuthorization** skonfiguruj certyfikat używany do podpisywania kodów QR offline.

CompuTec KSeF używa tego certyfikatu, gdy faktura jest obsługiwana w trybie offline, na przykład gdy KSeF jest niedostępny lub faktury nie można wysłać online.

Skonfiguruj certyfikat offline, jeśli Twoja firma planuje korzystać z przetwarzania offline. Jeśli przetwarzanie offline nie jest używane, certyfikat ten nie jest wymagany.

1. Otwórz kartę **OfflineAuthorization**.

    ![Karta OfflineAuthorization z ustawieniami dostawcy certyfikatu, odcisku i magazynu certyfikatów offline.](media/core-config/ksefcore5.png)

2. Skonfiguruj **CertificateProviderName:** Wybierz, w jaki sposób dostarczany jest certyfikat offline: **File**, **Base64** lub **WindowsCertStore**.

    :::note[info]
    Zalecamy **WindowsCertStore**, tak jak w naszym przykładzie konfiguracji.
    :::

3. Wprowadź odcisk certyfikatu offline w polu **CertificateThumbprint:** Wprowadź odcisk **certyfikatu offline**, który zapisano wcześniej. Wprowadź wartość wielkimi literami.

    :::info[Note]  
    Upewnij się, że w tym miejscu wprowadzasz odcisk certyfikatu offline, a nie certyfikatu uwierzytelniającego skonfigurowanego na karcie **Authorization**.
    :::

4. Skonfiguruj **CertificateStoreLocation** i **CertificateStoreName**.

    :::note[info]  
    Jeśli postępowano zgodnie z przewodnikiem konfiguracji certyfikatów i używasz Windows Certificate Store, użyj:

    - **CertificateStoreLocation**: **LocalMachine**
    - **CertificateStoreName**: **My**
    :::

## Konfiguracja ustawień dokumentów przychodzących

Na karcie **IncomingSettings** skonfiguruj, w jaki sposób CompuTec KSeF pobiera dokumenty przychodzące z KSeF.

![Karta IncomingSettings z ustawieniami zapisywania pobranych XML i opóźnienia zadań pobierania dokumentów.](media/core-config/ksefcore6.png)

:::info[Warto wiedzieć]

Skonfiguruj tę sekcję, jeśli używasz CompuTec KSeF do **pobierania dokumentów przychodzących**.

:::

Skonfiguruj następujące ustawienia:

### SaveIncomingXmlDocument

Wybierz, czy CompuTec KSeF ma zapisywać na dysku pliki XML pobrane z KSeF.

:::note[info]

Wartość domyślna to **Nie**.

:::

### IncomingXmlDocumentPath

Jeśli w **SaveIncomingXmlDocument** wybrano **Tak**, wprowadź lokalizację, w której CompuTec KSeF ma przechowywać pobrane pliki XML.

### TaskDelaySeconds

Wprowadź opóźnienie (w sekundach) między żądaniami pobrania dokumentów przychodzących.

:::note[info]

Zalecamy wartość: `4`.

:::

## Konfiguracja filtrów dokumentów przychodzących

Na karcie **IncomingFilters** określ, które kategorie dokumentów KSeF ma pobierać CompuTec KSeF.

![Karta IncomingFilters z kategorią PURCHASE_SERVICE oraz ustawieniami Enabled i CategoryCode.](media/core-config/ksefcore7.png)

Główną kategorią przychodzących faktur zakupu jest `PURCHASE_SERVICE`. Obejmuje ona faktury zakupu wystawione na firmę, w których Twoja firma jest odbiorcą faktury.

Aby włączyć tę kategorię:

1. Otwórz kartę **IncomingFilters**.
2. Kliknij **+ Dodaj nowy wiersz**.
3. W polu **CategoryCode** wprowadź: `PURCHASE_SERVICE`.
4. Ustaw **Enabled** na **Tak**.

Możesz skonfigurować inne kategorie, jeśli Twój scenariusz wymaga pobierania dokumentów, w których Twoja firma pełni inną rolę.

:::info[Warto wiedzieć]

Jeśli nie używasz CompuTec KSeF do pobierania faktur przychodzących, nie włączaj żadnej kategorii przychodzącej. Na przykład jeśli faktury zakupu są importowane przez oddzielny system obiegu dokumentów, pozostaw kategorię nieskonfigurowaną lub ustaw **Enabled** na **No**.

:::

## Zapisywanie konfiguracji

Kliknij **Zapisz i Zamknij**.

## Rezultat

Aplikacja CompuTec KSeF Core jest skonfigurowana dla wybranej firmy.

CompuTec KSeF może korzystać ze skonfigurowanego środowiska, metody uwierzytelniania, logiki generowania XML, certyfikatów, lokalizacji plików i ustawień dokumentów przychodzących.

## Dodatkowe informacje

Przed rozpoczęciem wychodzącej sesji KSeF CompuTec KSeF weryfikuje wymaganą konfigurację, w tym ustawienia uwierzytelniania, ustawienia bazy danych i wymagane katalogi. Jeśli weryfikacja zakończy się niepowodzeniem, CompuTec KSeF nie rozpoczyna przetwarzania dokumentów.

Skonfiguruj wymagane zadania przetwarzania w tle CompuTec AppEngine, aby automatycznie generować i wysyłać pliki XML oraz, w razie potrzeby, pobierać i przetwarzać dokumenty przychodzące.

## Następne kroki

Po skonfigurowaniu CompuTec KSeF Core skonfiguruj zadania przetwarzania w tle CompuTec AppEngine wymagane do obsługi procesów KSeF w firmie.

Zadania przetwarzania w tle mogą automatycznie generować i wysyłać pliki XML faktur wychodzących oraz, w razie potrzeby, pobierać i przetwarzać dokumenty przychodzące.

Zobacz [**Konfiguracja przetwarzania w tle CompuTec KSeF**](/pl/docs/ksef/administrator-guide/configuration/background-processing).
