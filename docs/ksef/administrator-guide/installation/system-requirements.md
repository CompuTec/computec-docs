---
sidebar_position: 1
---

# System Requirements

**CompuTec KSeF** connects SAP Business One with the Polish National e-Invoice System (KSeF). It runs as a plugin on **CompuTec AppEngine**.

This section describes the system requirements needed for CompuTec KSeF to run correctly.

## Software requirements

### SAP Business One

- **Version**: The SAP Business One version supported by your CompuTec AppEngine version. For details, see [**CompuTec AppEngine requirements**](/docs/appengine/administrators-guide/requirements).
- **Database**: SAP HANA or Microsoft SQL Server.
- **Service Layer**: The SAP Business One Service Layer must be running and available from the CompuTec AppEngine server. CompuTec KSeF uses it to create SAP Business One documents, for example drafts of incoming invoices.

### CompuTec AppEngine

- **Version**: CompuTec AppEngine with AE Core 3.0.1.501 or higher. We recommend installing the latest version. Download the official release package from the [**Download**](/docs/appengine/releases/appengine/download) section, then follow the [**CompuTec AppEngine installation guide**](/docs/appengine/administrators-guide/configuration-and-administration/installation).

### Web browsers

CompuTec KSeF opens in the **CompuTec AppEngine Launchpad**. Use a browser supported by CompuTec AppEngine. For details, see [**CompuTec AppEngine requirements**](/docs/appengine/administrators-guide/requirements).

## Hardware requirements

For server and client hardware requirements, see [**CompuTec AppEngine requirements**](/docs/appengine/administrators-guide/requirements).

## Network and security requirements

### Outbound access

The CompuTec AppEngine server must be able to connect over HTTPS (port 443) to the KSeF environment that you use:

| KSeF environment | Address |
| --- | --- |
| Production | `https://api.ksef.mf.gov.pl` |
| Demo | `https://api-demo.ksef.mf.gov.pl` |
| Test | `https://api-test.ksef.mf.gov.pl` |

### Certificates

- A KSeF authentication certificate or a KSeF access token. See [**Configure KSeF Certificates**](/docs/ksef/administrator-guide/configuration/config-certs).
- An offline certificate, if you use offline mode.

## Next steps

See [**Install CompuTec KSeF Plugin**](/docs/ksef/administrator-guide/installation/plugin-installation) to install CompuTec KSeF.
