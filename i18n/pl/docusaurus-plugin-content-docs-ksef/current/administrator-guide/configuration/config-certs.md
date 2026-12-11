---
sidebar_position: 2
---

# Konfiguracja certyfikatów KSeF

**CompuTec KSeF** może używać certyfikatów do uwierzytelniania w KSeF oraz do obsługi faktur w trybie offline.

Zaimportuj wymagane certyfikaty do **Windows Certificate Store**, nadaj kontu używanemu przez **CompuTec AppEngine** dostęp do ich kluczy prywatnych i skopiuj odciski (thumbprint) certyfikatów.

Odciski wykorzystasz później podczas konfiguracji aplikacji **CompuTec KSeF Core**.

## Przed rozpoczęciem

Zanim skonfigurujesz certyfikaty:

- Uzyskaj wymagane certyfikaty KSeF.
- Uzyskaj hasło do klucza prywatnego każdego certyfikatu.
- Upewnij się, że masz uprawnienia administratora na maszynie z systemem Windows, na której zainstalujesz certyfikaty.
- Ustal, na jakim koncie działa CompuTec AppEngine.

:::info[Warto wiedzieć]

W przykładach konfiguracji w tym przewodniku używamy **Windows Certificate Store**.

:::

## Import certyfikatu KSeF

Aby zaimportować certyfikat, wykonaj następujące kroki:

1. Otwórz **Manage computer certificates** jako administrator.

    ![Wyniki wyszukiwania w systemie Windows z zaznaczoną opcją Manage computer certificates.](media/ksef-config-1.png)

2. Wybierz magazyn certyfikatów, w którym chcesz zainstalować certyfikat. W naszym przykładzie wybieramy **Personal**.

    ![Okno certyfikatów komputera z wybranym magazynem Personal.](media/cert-config/ksef-config-2.png)

3. Kliknij prawym przyciskiem myszy wewnątrz wybranego magazynu i wybierz **All Tasks** > **Import...**.

    ![Menu kontekstowe magazynu certyfikatów z opcją All Tasks i Import.](media/cert-config/ksef-config-3.png)

4. W **Certificate Import Wizard** kliknij **Next**.

    ![Ekran powitalny kreatora importu certyfikatu z przyciskiem Next.](media/cert-config/ksef-config-4.png)

5. Kliknij **Browse...** i wybierz plik certyfikatu, który chcesz zaimportować.

    ![Kreator importu certyfikatu z przyciskiem Browse do wyboru pliku.](media/cert-config/ksef-config-5.png)

   :::info[Warto wiedzieć]
   Jeśli Twój certyfikat nie jest wyświetlany, zmień filtr typu pliku na **All Files**.

    ![Okno wyboru pliku certyfikatu z filtrem typu pliku ustawionym na All Files.](media/cert-config/ksef-config-6.png)

   :::

6. Kliknij **Next**.

    ![Kreator importu z wybranym plikiem certyfikatu i przyciskiem Next.](media/cert-config/ksef-config-7.png)

7. Wprowadź hasło do klucza prywatnego certyfikatu.

8. Zaznacz **Mark this key as exportable** i upewnij się, że opcja **Include all extended properties** jest zaznaczona.

    ![Ustawienia importu certyfikatu z polem hasła i zaznaczoną opcją eksportowania klucza.](media/cert-config/ksef-config-8.png)

9. Kliknij **Next**.

10. Upewnij się, że wybrano właściwy magazyn certyfikatów (w naszym przykładzie jest to `Personal`) i kliknij **Next**.

    ![Wybór magazynu docelowego Personal w kreatorze importu certyfikatu.](media/cert-config/ksef-config-9.png)

11. Sprawdź ustawienia importu i kliknij **Finish**.

    ![Podsumowanie ustawień importu certyfikatu przed jego zakończeniem.](media/cert-config/ksef-config-10.png)

12. Powtórz te kroki dla każdego certyfikatu KSeF, który chcesz zaimportować.

## Nadanie CompuTec AppEngine dostępu do klucza prywatnego

Po zaimportowaniu certyfikatów nadaj kontu używanemu przez **CompuTec AppEngine** dostęp do ich kluczy prywatnych.

Aby ustawić uprawnienia, wykonaj następujące kroki:

1. W **Manage computer certificates** kliknij certyfikat prawym przyciskiem myszy i wybierz **All Tasks** > **Manage Private Keys...**.

    ![Menu certyfikatu z opcją All Tasks i poleceniem Manage Private Keys.](media/cert-config/ksef-config-12.png)

2. Kliknij **Add...**.

    ![Okno uprawnień klucza prywatnego z przyciskiem Add.](media/cert-config/ksef-config-13.png)

3. Wprowadź użytkownika, komputer, konto usługi lub grupę, które wymagają dostępu do certyfikatu, i kliknij **OK**.

    ![Okno wyboru użytkownika lub grupy, którym zostanie przyznany dostęp do klucza prywatnego.](media/cert-config/ksef-config-14.png)

4. Upewnij się, że przyznano wymagane uprawnienia.
5. Kliknij **Apply**, a następnie **OK**.

    ![Okno uprawnień klucza prywatnego z ustawionymi uprawnieniami i przyciskami Apply oraz OK.](media/cert-config/ksef-config-15.png)

6. Powtórz te kroki dla każdego certyfikatu KSeF.

    :::warning[ważne]

    Upewnij się, że nadajesz uprawnienia kontu, na którym działa CompuTec AppEngine.

    :::

## Kopiowanie odcisku certyfikatu

Skopiuj odcisk (thumbprint) certyfikatu, aby użyć go podczas konfiguracji uwierzytelniania certyfikatem w CompuTec KSeF.

Aby skopiować odcisk, wykonaj następujące kroki:

1. Kliknij dwukrotnie certyfikat, aby go otworzyć.
2. Przejdź na kartę **Details**.

    ![Okno właściwości certyfikatu z otwartą kartą Details.](media/cert-config/ksef-config-16.png)

3. Znajdź i zaznacz **Thumbprint**.

    ![Szczegóły certyfikatu z zaznaczoną właściwością Thumbprint.](media/cert-config/ksef-config-17.png)

4. Zaznacz wartość odcisku i naciśnij **Ctrl+C**, aby ją skopiować.

    ![Wartość odcisku certyfikatu zaznaczona w oknie szczegółów.](media/cert-config/ksef-config-18.png)

5. Zamień wszystkie litery w odcisku na wielkie. Możesz na przykład wkleić wartość do Microsoft Excel i użyć funkcji `=UPPER()`.

    ![Arkusz Microsoft Excel z odciskiem certyfikatu zapisanym wielkimi literami.](media/cert-config/ksef-config-19.png)

6. Zapisz odcisk zapisany wielkimi literami. Wprowadzisz go w polu **CertificateThumbprint** podczas konfiguracji aplikacji.
7. Powtórz te kroki dla każdego certyfikatu.

## Rezultat

Certyfikaty KSeF są zainstalowane w Windows Certificate Store, a konto używane przez CompuTec AppEngine ma dostęp do ich kluczy prywatnych.

Masz również odciski certyfikatów wymagane do konfiguracji uwierzytelniania i przetwarzania offline w CompuTec KSeF.

## Dodatkowe informacje

CompuTec KSeF może używać oddzielnych certyfikatów do:

- Uwierzytelniania w KSeF.
- Przetwarzania offline i generowania kodów QR offline.
- Upewnij się, że podczas konfiguracji aplikacji **CompuTec KSeF Core** używasz właściwego odcisku certyfikatu dla każdego z tych celów.

## Następne kroki

Po skonfigurowaniu certyfikatów skonfiguruj aplikację **CompuTec KSeF Core**.

Podczas konfiguracji użyj skopiowanych odcisków certyfikatów, aby skonfigurować uwierzytelnianie certyfikatem oraz, w razie potrzeby, przetwarzanie offline.

Zobacz [**Konfiguracja CompuTec KSeF Core**](/pl/docs/ksef/administrator-guide/configuration/config-core).
