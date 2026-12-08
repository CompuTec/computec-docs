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

   :::

3. W panelu pól UDF po prawej stronie znajdź **KSEF-Upust za okres-numery fa.koryg.** i wpisz w nim numery faktur, których dotyczy korekta.

    :::info[note]

    Jeśli chcesz wprowadzić wiele numerów faktur, oddziel je przecinkami lub wpisz każdy numer faktury w nowym wierszu.

    :::

4. Uzupełnij pozostałe informacje o dokumencie i dodaj dokument.

CompuTec KSeF używa podanych numerów faktur podczas przygotowywania faktury korygującej dla KSeF.

## Następne kroki

Zobacz [**Wysyłanie faktur wychodzących do KSeF**](/docs/ksef/user-guide/outgoing-invoices/send-outgoing-inv), aby dowiedzieć się, jak wysłać dokument i monitorować jego przetwarzanie w KSeF.
