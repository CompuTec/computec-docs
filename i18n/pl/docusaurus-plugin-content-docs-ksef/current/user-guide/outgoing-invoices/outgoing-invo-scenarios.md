---
sidebar_position: 3
---

# Scenariusze dla faktur wychodzących

Ten artykuł opisuje szczególne scenariusze przygotowywania wychodzących dokumentów SAP Business One dla KSeF.

Standardowy proces tworzenia i wysyłania faktur wychodzących opisano w artykule [**Wysyłanie faktur wychodzących do KSeF**](/docs/ksef/user-guide/outgoing-invoices/send-outgoing-inv).

## Utworzenie faktury korygującej do wielu faktur

Gdy tworzysz fakturę korygującą, która dotyczy wielu faktur, podaj numery korygowanych faktur w polu definiowanym przez użytkownika (UDF) **KSEF-Upust za okres-numery fa.koryg.**.

1. W **SAP Business One** utwórz fakturę korygującą i wprowadź jej dane.

2. Wyświetl panel pól definiowanych przez użytkownika (UDF).

   :::info[Note]
   Jeśli panel nie jest widoczny, wybierz **Widok** > **Pola definiowane przez użytkownika**.

   ![SAP Business One UDF Fields panel with the user-defined field KSEF-Upust za okres-numery fa.koryg. highlighted in the menu, showing a list of fields in Polish with the menu command Pola definiowane przez użytkownika Ctrl+Shift+U and the invoice form on the right. The interface has a dark blue top bar, a navigation menu, and a large window with a left panel listing invoice-related fields and a right panel displaying document information. The overall tone is professional and functional.](media/out-scenarios/ksef-koryg0.png)

   :::

3. W panelu pól UDF po prawej stronie znajdź **KSEF-Upust za okres-numery fa.koryg.** i wpisz w nim numery faktur, których dotyczy korekta.

    ![alt text](media/out-scenarios/ksef-koryg1.png)

    :::info[note]

    Jeśli chcesz wprowadzić wiele numerów faktur, oddziel je przecinkami lub wpisz każdy numer faktury w nowym wierszu.

    ![SAP Business One invoice form showing the KSEF field KSEF - Upust za okres - numery fa. koryg. on the right side, with a list of invoice numbers 202300028, 202300029, 202300030, 202300031, 202300032, 202300033, and 202300034 in a beige panel. The left side shows a payment terms area and action buttons in the SAP interface, with a professional, functional business environment and a neutral tone.](media/out-scenarios/ksef-koryg2.png)

    :::

4. Uzupełnij pozostałe informacje o dokumencie i dodaj dokument.

CompuTec KSeF używa podanych numerów faktur podczas przygotowywania faktury korygującej dla KSeF.

## Następne kroki

Zobacz [**Wysyłanie faktur wychodzących do KSeF**](/docs/ksef/user-guide/outgoing-invoices/send-outgoing-inv), aby dowiedzieć się, jak wysłać dokument i monitorować jego przetwarzanie w KSeF.
