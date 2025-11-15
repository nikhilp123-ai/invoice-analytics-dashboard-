export const rawInvoiceData = [{
  "_id": "19f79fd4-382e-4e00-9782-dab154fa6fec",
  "name": "Gutschrift-Nr.-1234 (1).pdf",
  "filePath": "https://flowbitprod.blob.core.windows.net/flowbitprod/19f79fd4-382e-4e00-9782-dab154fa6fec-Gutschrift-Nr.-1234%20(1).pdf",
  "fileSize": {
    "$numberLong": "2339"
  },
  "fileType": "application/pdf",
  "status": "processed",
  "organizationId": "cmeiu8m6q000ioeb459o69620",
  "departmentId": "cmejyxunk0007jp04ovm062u8",
  "createdAt": {
    "$date": "2025-11-04T12:52:19.781Z"
  },
  "updatedAt": {
    "$date": "2025-11-06T07:37:48.881Z"
  },
  "metadata": {
    "docId": "19f79fd4-382e-4e00-9782-dab154fa6fec",
    "userId": "cmeoiwj10000cjp04od3rrgou",
    "organizationId": "cmeiu8m6q000ioeb459o69620",
    "departmentId": "cmejyxunk0007jp04ovm062u8",
    "templateId": "cmek7a7o40001jo04o2punn5l",
    "templateName": "Invoice",
    "title": "Gutschrift-Nr.-1234 (1).pdf",
    "description": "",
    "uploadedAt": "2025-11-04T12:52:19.708Z",
    "originalFileName": "Gutschrift-Nr.-1234 (1).pdf",
    "uploadedBy": "cmeoiwj10000cjp04od3rrgou",
    "aiResponseBaseUrl": "https://flowbit-idp-p3xv.vercel.app/api/encrypt/ai_response"
  },
  "isValidatedByHuman": true,
  "uploadedById": "cmeoiwj10000cjp04od3rrgou",
  "extractedData": {
    "llmData": {
      "invoice": {
        "id": "609fc7d7-91ff-4f1c-83e2-52b7e3792104",
        "path": "invoice",
        "value": {
          "invoiceId": {
            "value": "1234",
            "id": "d010fb81-7f8b-47f0-98a1-52d4bf9e3c1b",
            "path": "invoice.invoiceId",
            "confidence": "0.83"
          },
          "invoiceDate": {
            "value": "2025-11-04",
            "id": "50fc2175-59d3-4bbb-9023-0854141741ae",
            "path": "invoice.invoiceDate",
            "confidence": "0.95"
          },
          "deliveryDate": {
            "value": "2015-01-31",
            "id": "605dcd65-6eb4-40da-bebb-a92424a8bb71",
            "path": "invoice.deliveryDate",
            "confidence": "0.93"
          }
        }
      },
      "vendor": {
        "id": "e6d9606a-8b4f-4970-beb3-44c9046e36b9",
        "path": "vendor",
        "value": {
          "vendorName": {
            "value": "Musterfirma Müller",
            "id": "2b827651-3109-48a1-a622-deae7303cddc",
            "path": "vendor.vendorName",
            "confidence": "0.96"
          },
          "vendorPartyNumber": {
            "value": "1234567890",
            "id": "a5342ead-0895-4cc9-b787-079b62555272",
            "path": "vendor.vendorPartyNumber",
            "confidence": "0.0"
          },
          "vendorAddress": {
            "value": "Ringstraße 12, 12345 Testdorf, DE",
            "id": "ad1b9c34-b24f-4847-b186-cb4c2f975dc8",
            "path": "vendor.vendorAddress",
            "confidence": "0.92"
          },
          "vendorTaxId": {
            "value": "DE819830389",
            "id": "34d9df32-7af6-4562-9711-4f991e3bbaa6",
            "path": "vendor.vendorTaxId",
            "confidence": "0.89"
          }
        }
      },
      "payment": {
        "id": "4dade767-4fd6-4f95-9bd3-d385cb01a31e",
        "path": "payment",
        "value": {
          "dueDate": {
            "value": "",
            "id": "504f0d55-f16b-4981-b788-00a9a1276e06",
            "path": "payment.dueDate",
            "confidence": "0.0"
          },
          "paymentTerms": {
            "value": "",
            "id": "c927a353-87d6-40ec-8baf-a4864ee29441",
            "path": "payment.paymentTerms",
            "confidence": "0.0"
          },
          "bankAccountNumber": {
            "value": "DE05 1882 0000 0000 1928",
            "id": "57eb7238-7fc5-4387-b4d4-60af78675b49",
            "path": "payment.bankAccountNumber",
            "confidence": "0.88"
          },
          "BIC": {
            "value": "",
            "id": "da4b4de7-6577-4515-934e-b47e8fc21b2d",
            "path": "payment.BIC",
            "confidence": "0.0"
          },
          "accountName": {
            "value": "",
            "id": "b2cdf6b4-9ec7-4e2a-84c2-2807e3757aaa",
            "path": "payment.accountName",
            "confidence": "0.0"
          },
          "netDays": {
            "value": 0,
            "id": "78a0f425-6afe-445b-af81-4f3a51cda843",
            "path": "payment.netDays",
            "confidence": "0.0"
          },
          "discountPercentage": {
            "value": "",
            "id": "d77bc91e-4611-4857-9b4d-5b40af739904",
            "path": "payment.discountPercentage",
            "confidence": "0.0"
          },
          "discountDays": {
            "value": 0,
            "id": "6ef970be-2f89-43b0-b8f5-4eac0c83b04e",
            "path": "payment.discountDays",
            "confidence": "0.0"
          },
          "discountDueDate": {
            "value": "",
            "id": "46c26ac0-bc5b-4af4-b261-17af3ee481d3",
            "path": "payment.discountDueDate",
            "confidence": "0.0"
          },
          "discountedTotal": {
            "value": "",
            "id": "acebd0a7-ae2b-403c-b029-e9bf80cc0265",
            "path": "payment.discountedTotal",
            "confidence": "0.0"
          }
        }
      },
      "summary": {
        "id": "ad7b65b8-6f57-4274-a8c3-87dd6a67a597",
        "path": "summary",
        "value": {
          "documentType": {
            "value": "",
            "id": "964ac7b8-b58e-4112-a54a-a4e26a8adf50",
            "path": "summary.documentType",
            "confidence": "0.0"
          },
          "subTotal": {
            "value": -301.5,
            "id": "7649f5d9-bdee-484f-b82c-c5f1402c3ccd",
            "path": "summary.subTotal",
            "confidence": "0.87"
          },
          "totalTax": {
            "value": -57.29,
            "id": "80de2877-f17c-4e09-85ad-7313385082fa",
            "path": "summary.totalTax",
            "confidence": "0.69"
          },
          "invoiceTotal": {
            "value": -358.79,
            "id": "ce177fcf-f55f-46fc-a515-e720418c227d",
            "path": "summary.invoiceTotal",
            "confidence": "0.55"
          },
          "currencySymbol": {
            "value": "",
            "id": "e179f0db-ef36-47b3-8e7f-24bbc99d89c1",
            "path": "summary.currencySymbol",
            "confidence": "0.0"
          }
        }
      },
      "customer": {
        "id": "4471c461-5cff-4efe-ba82-04903fc33818",
        "path": "customer",
        "value": {
          "customerName": {
            "value": "Max Mustermann",
            "id": "9b545cc1-9cfd-4434-9aa9-feb4991f38d3",
            "path": "customer.customerName",
            "confidence": "0.94"
          },
          "customerAddress": {
            "value": "Musterstr. 12, Musterhausen",
            "id": "86082cf5-5ce0-4705-bc11-32cdb6490d29",
            "path": "customer.customerAddress",
            "confidence": "0.69"
          }
        }
      },
      "lineItems": {
        "id": "43f8d523-8e1b-4edf-854b-5ac2262d05d3",
        "path": "lineItems",
        "value": {
          "items": {
            "id": "generated_lineItems_item",
            "path": "lineItems.items",
            "value": [
              {
                "srNo": {
                  "value": 1,
                  "id": "4b662633-b1a9-4ea6-b0a9-cc863f0b05cd",
                  "path": "lineItems.items.0.srNo",
                  "confidence": "1.00"
                },
                "description": {
                  "value": "Beispieldienstleistung",
                  "id": "9839627f-edd6-4e09-a26d-e4146946abba",
                  "path": "lineItems.items.0.description",
                  "confidence": "0.89"
                },
                "quantity": {
                  "value": 2.5,
                  "id": "55c2a752-863b-40c1-b413-a80317208e28",
                  "path": "lineItems.items.0.quantity",
                  "confidence": "0.92"
                },
                "unitPrice": {
                  "value": -69,
                  "id": "f02c7f43-41d4-41ce-930d-9f75190f6a6b",
                  "path": "lineItems.items.0.unitPrice",
                  "confidence": "0.78"
                },
                "totalPrice": {
                  "value": -172.5,
                  "id": "8aa750cf-235d-4d97-b3b8-ac5ae68861f4",
                  "path": "lineItems.items.0.totalPrice",
                  "confidence": "0.89"
                },
                "Sachkonto": {
                  "value": "4400",
                  "id": "4d09faa3-78cd-410c-a24e-2519b1999ddc",
                  "path": "lineItems.items.0.Sachkonto",
                  "confidence": "1.00"
                },
                "BUSchluessel": {
                  "value": "9",
                  "id": "3d1f1a53-d3ba-4606-a46e-8ab91bd51f4e",
                  "path": "lineItems.items.0.BUSchluessel",
                  "confidence": "1.00"
                }
              },
              {
                "srNo": {
                  "value": 2,
                  "id": "4b662633-b1a9-4ea6-b0a9-cc863f0b05cd",
                  "path": "lineItems.items.1.srNo",
                  "confidence": "1.00"
                },
                "description": {
                  "value": "Beispielprodukt",
                  "id": "9839627f-edd6-4e09-a26d-e4146946abba",
                  "path": "lineItems.items.1.description",
                  "confidence": "0.90"
                },
                "quantity": {
                  "value": 1,
                  "id": "55c2a752-863b-40c1-b413-a80317208e28",
                  "path": "lineItems.items.1.quantity",
                  "confidence": "0.97"
                },
                "unitPrice": {
                  "value": -129,
                  "id": "f02c7f43-41d4-41ce-930d-9f75190f6a6b",
                  "path": "lineItems.items.1.unitPrice",
                  "confidence": "0.95"
                },
                "totalPrice": {
                  "value": -129,
                  "id": "8aa750cf-235d-4d97-b3b8-ac5ae68861f4",
                  "path": "lineItems.items.1.totalPrice",
                  "confidence": "0.95"
                },
                "Sachkonto": {
                  "value": "4400",
                  "id": "4d09faa3-78cd-410c-a24e-2519b1999ddc",
                  "path": "lineItems.items.1.Sachkonto",
                  "confidence": "1.00"
                },
                "BUSchluessel": {
                  "value": "9",
                  "id": "3d1f1a53-d3ba-4606-a46e-8ab91bd51f4e",
                  "path": "lineItems.items.1.BUSchluessel",
                  "confidence": "1.00"
                }
              }
            ]
          }
        }
      }
    },
    "savedAt": "2025-11-06T07:37:48.873Z",
    "savedBy": "shahsoham93@gmail.com",
    "isEdited": true,
    "lastValidatedAt": "2025-11-06T07:37:48.873Z",
    "validatedBy": "shahsoham93@gmail.com"
  },
  "processedAt": {
    "$date": "2025-11-04T12:52:37.810Z"
  },
  "validatedData": {
    "lastValidatedAt": "2025-11-06T07:37:48.873Z",
    "validatedBy": "shahsoham93@gmail.com",
    "status": "validated"
  },
  "analyticsId": "f4a5-45a7-b12a-8d3b5c7e1f09"
},
{
  "_id": "1ec0699e-770f-4749-a5c1-681cc56b5b3b",
  "name": "Gutschrift-Nr.-1234.pdf",
  "filePath": "https://flowbitprod.blob.core.windows.net/flowbitprod/1ec0699e-770f-4749-a5c1-681cc56b5b3b-Gutschrift-Nr.-1234.pdf",
  "fileSize": {
    "$numberLong": "2338"
  },
  "fileType": "application/pdf",
  "status": "processed",
  "organizationId": "cmeiu8m6q000ioeb459o69620",
  "departmentId": "cmejyxunk0007jp04ovm062u8",
  "createdAt": {
    "$date": "2025-11-04T12:44:43.010Z"
  },
  "updatedAt": {
    "$date": "2025-11-04T12:45:29.307Z"
  },
  "metadata": {
    "docId": "1ec0699e-770f-4749-a5c1-681cc56b5b3b",
    "userId": "cmeoiwj10000cjp04od3rrgou",
    "organizationId": "cmeiu8m6q000ioeb459o69620",
    "departmentId": "cmejyxunk0007jp04ovm062u8",
    "templateId": "cmek7a7o40001jo04o2punn5l",
    "templateName": "Invoice",
    "title": "Gutschrift-Nr.-1234.pdf",
    "description": "",
    "uploadedAt": "2025-11-04T12:44:42.933Z",
    "originalFileName": "Gutschrift-Nr.-1234.pdf",
    "uploadedBy": "cmeoiwj10000cjp04od3rrgou",
    "aiResponseBaseUrl": "https://flowbit-idp-p3xv.vercel.app/api/encrypt/ai_response"
  },
  "isValidatedByHuman": false,
  "uploadedById": "cmeoiwj10000cjp04od3rrgou",
  "extractedData": {
    "llmData": {
      "invoice": {
        "id": "609fc7d7-91ff-4f1c-83e2-52b7e3792104",
        "path": "invoice",
        "value": {
          "invoiceId": {
            "value": "1234",
            "id": "d010fb81-7f8b-47f0-98a1-52d4bf9e3c1b",
            "path": "invoice.invoiceId",
            "confidence": "0.83",
            "source": "D(1,1.6687,4.0176,1.9563,4.0180,1.9558,4.1521,1.6681,4.1521)",
            "error": null
          },
          "invoiceDate": {
            "value": "2025-11-04",
            "id": "50fc2175-59d3-4bbb-9023-0854141741ae",
            "path": "invoice.invoiceDate",
            "confidence": "0.95",
            "source": "D(1,6.8109,4.0186,7.4478,4.0168,7.4478,4.1519,6.8105,4.1521)",
            "error": null
          },
          "deliveryDate": {
            "value": "2015-01-31",
            "id": "605dcd65-6eb4-40da-bebb-a92424a8bb71",
            "path": "invoice.deliveryDate",
            "confidence": "0.93",
            "source": "D(1,1.7787,6.2200,2.4141,6.2157,2.4141,6.3581,1.7782,6.3622)",
            "error": null
          }
        }
      },
      "vendor": {
        "id": "e6d9606a-8b4f-4970-beb3-44c9046e36b9",
        "path": "vendor",
        "value": {
          "vendorName": {
            "value": "Musterfirma Müller",
            "id": "2b827651-3109-48a1-a622-deae7303cddc",
            "path": "vendor.vendorName",
            "confidence": "0.95",
            "source": "D(1,0.8242,0.7190,3.8240,0.7214,3.8238,1.0269,0.8240,1.0245)",
            "error": null
          },
          "vendorAddress": {
            "value": "Ringstraße 12, 12345 Testdorf, DE",
            "id": "ad1b9c34-b24f-4847-b186-cb4c2f975dc8",
            "path": "vendor.vendorAddress",
            "confidence": "0.91",
            "source": "D(1,6.6843,1.3004,7.4877,1.2967,7.4883,1.4372,6.6849,1.4409);D(1,6.6406,1.4513,7.4936,1.4524,7.4934,1.5862,6.6404,1.5851)",
            "error": null
          },
          "vendorTaxId": {
            "value": "DE8198303",
            "id": "34d9df32-7af6-4562-9711-4f991e3bbaa6",
            "path": "vendor.vendorTaxId",
            "confidence": "0.90",
            "source": "D(1,3.6034,10.4365,4.1947,10.4349,4.1947,10.5506,3.6033,10.5509)",
            "error": null
          }
        }
      },
      "customer": {
        "id": "4471c461-5cff-4efe-ba82-04903fc33818",
        "path": "customer",
        "value": {
          "customerName": {
            "value": "Max Mustermann",
            "id": "9b545cc1-9cfd-4434-9aa9-feb4991f38d3",
            "path": "customer.customerName",
            "confidence": "0.90",
            "source": "D(1,0.8213,2.4849,1.7984,2.4904,1.7977,2.6227,0.8206,2.6171)",
            "error": null
          },
          "customerAddress": {
            "value": "Musterstr. 12, Musterhausen, DE",
            "id": "86082cf5-5ce0-4705-bc11-32cdb6490d29",
            "path": "customer.customerAddress",
            "confidence": "0.69",
            "source": "D(1,0.8213,2.6418,1.5638,2.6422,1.5637,2.7713,0.8212,2.7709);D(1,0.8216,2.8027,1.6265,2.8052,1.6265,2.9315,0.8213,2.9301)",
            "error": null
          }
        }
      },
      "payment": {
        "id": "4dade767-4fd6-4f95-9bd3-d385cb01a31e",
        "path": "payment",
        "value": {
          "bankAccountNumber": {
            "value": "DE05 1882 0000 0000 1928",
            "id": "57eb7238-7fc5-4387-b4d4-60af78675b49",
            "path": "payment.bankAccountNumber",
            "confidence": "0.88",
            "source": "D(1,5.6732,10.5955,7.0711,10.5915,7.0714,10.7117,5.6735,10.7157)",
            "error": null
          },
          "dueDate": null,
          "netDays": null,
          "discountPercentage": 0,
          "discountDays": null,
          "discountDueDate": null,
          "discountedTotal": -301.5
        }
      },
      "summary": {
        "id": "ad7b65b8-6f57-4274-a8c3-87dd6a67a597",
        "path": "summary",
        "value": {
          "subTotal": {
            "value": -301.5,
            "id": "7649f5d9-bdee-484f-b82c-c5f1402c3ccd",
            "path": "summary.subTotal",
            "confidence": "0.87",
            "source": "D(1,6.8684,5.7502,7.4135,5.7485,7.4139,5.8843,6.8688,5.8860)",
            "error": null
          },
          "totalTax": {
            "value": -57.29,
            "id": "80de2877-f17c-4e09-85ad-7313385082fa",
            "path": "summary.totalTax",
            "confidence": "0.69",
            "source": "D(1,6.9398,5.9109,7.4078,5.9105,7.4079,6.0415,6.9399,6.0419)",
            "error": null
          },
          "invoiceTotal": {
            "value": -358.79,
            "id": "ce177fcf-f55f-46fc-a515-e720418c227d",
            "path": "summary.invoiceTotal",
            "confidence": "0.46",
            "source": "D(1,6.8702,6.0647,7.4135,6.0632,7.4139,6.1984,6.8706,6.2000)",
            "error": null
          },
          "documentType": "creditNote",
          "currencySymbol": "€"
        }
      },
      "lineItems": {
        "id": "43f8d523-8e1b-4edf-854b-5ac2262d05d3",
        "path": "lineItems",
        "value": {
          "items": {
            "id": "43f8d523-8e1b-4edf-854b-5ac2262d05d3",
            "path": "lineItems.items",
            "value": [
              {
                "srNo": {
                  "value": 1,
                  "path": "lineItems.items.0.srNo",
                  "confidence": "1.00",
                  "source": null,
                  "error": null
                },
                "description": {
                  "value": "Beispieldienstleistung",
                  "path": "lineItems.items.0.description",
                  "confidence": "0.89",
                  "source": "D(1,1.2519,5.0164,2.3342,5.0188,2.3342,5.1502,1.2516,5.1472)",
                  "error": null
                },
                "quantity": {
                  "value": 2.5,
                  "path": "lineItems.items.0.quantity",
                  "confidence": "0.92",
                  "source": "D(1,5.8286,5.0213,5.9901,5.0202,5.9900,5.1381,5.8287,5.1388)",
                  "error": null
                },
                "unitPrice": {
                  "value": -69,
                  "path": "lineItems.items.0.unitPrice",
                  "confidence": "0.73",
                  "source": "D(1,5.2994,5.0207,5.6082,5.0205,5.6080,5.1381,5.2994,5.1388)",
                  "error": null
                },
                "totalPrice": {
                  "value": -172.5,
                  "path": "lineItems.items.0.totalPrice",
                  "confidence": "0.90",
                  "source": "D(1,6.9274,5.0202,7.2996,5.0192,7.2989,5.1388,6.9270,5.1387)",
                  "error": null
                },
                "Sachkonto": {
                  "value": "4400",
                  "path": "lineItems.items.0.Sachkonto",
                  "confidence": "1.00",
                  "source": null,
                  "error": null
                },
                "BUSchluessel": {
                  "value": "9",
                  "path": "lineItems.items.0.BUSchluessel",
                  "confidence": "1.00",
                  "source": null,
                  "error": null
                },
                "vatRate": {
                  "value": 19,
                  "path": "lineItems.items.0.vatRate",
                  "confidence": "0.00",
                  "source": null,
                  "error": null
                },
                "vatAmount": {
                  "value": -34.59,
                  "path": "lineItems.items.0.vatAmount",
                  "confidence": "0.00",
                  "source": null,
                  "error": null
                }
              },
              {
                "srNo": {
                  "value": 2,
                  "path": "lineItems.items.1.srNo",
                  "confidence": "1.00",
                  "source": null,
                  "error": null
                },
                "description": {
                  "value": "Beispielprodukt",
                  "path": "lineItems.items.1.description",
                  "confidence": "0.90",
                  "source": "D(1,1.2524,5.1937,2.0295,5.1935,2.0292,5.3240,1.2526,5.3264)",
                  "error": null
                },
                "quantity": {
                  "value": 1,
                  "path": "lineItems.items.1.quantity",
                  "confidence": "0.97",
                  "source": "D(1,5.9544,5.1955,5.9978,5.1968,5.9981,5.3118,5.9548,5.3116)",
                  "error": null
                },
                "unitPrice": {
                  "value": -129,
                  "path": "lineItems.items.1.unitPrice",
                  "confidence": "0.95",
                  "source": "D(1,5.2328,5.1957,5.6094,5.1965,5.6091,5.3147,5.2324,5.3149)",
                  "error": null
                },
                "totalPrice": {
                  "value": -129,
                  "path": "lineItems.items.1.totalPrice",
                  "confidence": "0.95",
                  "source": "D(1,6.9258,5.1958,7.3005,5.1947,7.3000,5.3156,6.9254,5.3156)",
                  "error": null
                },
                "Sachkonto": {
                  "value": "3400",
                  "path": "lineItems.items.1.Sachkonto",
                  "confidence": "1.00",
                  "source": null,
                  "error": null
                },
                "BUSchluessel": {
                  "value": "9",
                  "path": "lineItems.items.1.BUSchluessel",
                  "confidence": "1.00",
                  "source": null,
                  "error": null
                },
                "vatRate": {
                  "value": 19,
                  "path": "lineItems.items.1.vatRate",
                  "confidence": "0.00",
                  "source": null,
                  "error": null
                },
                "vatAmount": {
                  "value": -22.7,
                  "path": "lineItems.items.1.vatAmount",
                  "confidence": "0.00",
                  "source": null,
                  "error": null
                }
              }
            ]
          }
        }
      }
    }
  },
  "processedAt": {
    "$date": "2025-11-04T12:45:29.276Z"
  },
  "analyticsId": "a1b2-c3d4-e5f6-g7h8i9j0k1l2"
},
{
  "_id": "f6b39ed5-9f84-43f0-9988-4e471f55440b",
  "name": "download (1).pdf",
  "filePath": "https://flowbitprod.blob.core.windows.net/flowbitprod/f6b39ed5-9f84-43f0-9988-4e471f55440b-download%20(1).pdf",
  "fileSize": {
    "$numberLong": "29736"
  },
  "fileType": "application/pdf",
  "status": "processed",
  "organizationId": "cmeiu8m6q000ioeb459o69620",
  "departmentId": "cmejyxunk0007jp04ovm062u8",
  "createdAt": {
    "$date": "2025-11-04T09:03:31.701Z"
  },
  "updatedAt": {
    "$date": "2025-11-06T09:07:39.882Z"
  },
  "metadata": {
    "docId": "f6b39ed5-9f84-43f0-9988-4e471f55440b",
    "userId": "cmeoiwj10000cjp04od3rrgou",
    "organizationId": "cmeiu8m6q000ioeb459o69620",
    "departmentId": "cmejyxunk0007jp04ovm062u8",
    "templateId": "cmek7a7o40001jo04o2punn5l",
    "templateName": "Invoice",
    "title": "download (1).pdf",
    "description": "",
    "uploadedAt": "2025-11-04T09:03:31.611Z",
    "originalFileName": "download (1).pdf",
    "uploadedBy": "cmeoiwj10000cjp04od3rrgou",
    "aiResponseBaseUrl": "https://flowbit-idp-p3xv.vercel.app/api/encrypt/ai_response"
  },
  "isValidatedByHuman": true,
  "uploadedById": "cmeoiwj10000cjp04od3rrgou",
  "extractedData": {
    "llmData": {
      "summary": "Null metadata test"
    },
    "savedAt": "2025-11-06T09:07:39.877Z",
    "savedBy": "flowbitai_orgadmin@yopmail.com",
    "isEdited": true,
    "lastValidatedAt": "2025-11-06T09:07:39.877Z",
    "validatedBy": "flowbitai_orgadmin@yopmail.com"
  },
  "processedAt": {
    "$date": "2025-11-04T09:58:01.956Z"
  },
  "validatedData": {
    "lastValidatedAt": "2025-11-06T09:07:39.877Z",
    "validatedBy": "flowbitai_orgadmin@yopmail.com",
    "status": "validated"
  },
  "analyticsId": "b2e3-4f5g-h6i7-j8k9l0m1n2o3"
},
{
  "_id": "6503745b-3b0a-46b2-a975-fd7d2f38a701",
  "name": "rechnungsvorlage-kleinunternehmer-word.pdf",
  "filePath": "https://flowbitprod.blob.core.windows.net/flowbitprod/6503745b-3b0a-46b2-a975-fd7d2f38a701-rechnungsvorlage-kleinunternehmer-word.pdf",
  "fileSize": {
    "$numberLong": "74736"
  },
  "fileType": "application/pdf",
  "status": "processed",
  "organizationId": "cmeiu8m6q000ioeb459o69620",
  "departmentId": "cmejyxunk0007jp04ovm062u8",
  "createdAt": {
    "$date": "2025-11-03T21:10:05.695Z"
  },
  "updatedAt": {
    "$date": "2025-11-03T21:10:23.982Z"
  },
  "metadata": {
    "docId": "6503745b-3b0a-46b2-a975-fd7d2f38a701",
    "userId": "cmeoiwj10000cjp04od3rrgou",
    "organizationId": "cmeiu8m6q000ioeb459o69620",
    "departmentId": "cmejyxunk0007jp04ovm062u8",
    "templateId": "cmek7a7o40001jo04o2punn5l",
    "templateName": "Invoice",
    "title": "rechnungsvorlage-kleinunternehmer-word.pdf",
    "description": "",
    "uploadedAt": "2025-11-03T21:10:05.616Z",
    "originalFileName": "rechnungsvorlage-kleinunternehmer-word.pdf",
    "uploadedBy": "cmeoiwj10000cjp04od3rrgou",
    "aiResponseBaseUrl": "https://flowbit-idp-p3xv.vercel.app/api/encrypt/ai_response"
  },
  "isValidatedByHuman": false,
  "uploadedById": "cmeoiwj10000cjp04od3rrgou",
  "extractedData": {
    "llmData": {
      "invoice": {
        "id": "609fc7d7-91ff-4f1c-83e2-52b7e3792104",
        "path": "invoice",
        "value": {
          "invoiceId": {
            "value": "RE-1001",
            "id": "d010fb81-7f8b-47f0-98a1-52d4bf9e3c1b",
            "path": "invoice.invoiceId",
            "confidence": "0.97",
            "source": "D(1,6.6851,2.9340,7.2131,2.9303,7.2131,3.0858,6.6851,3.0892)",
            "error": null
          },
          "invoiceDate": {
            "value": "2024-03-01",
            "id": "50fc2175-59d3-4bbb-9023-0854141741ae",
            "path": "invoice.invoiceDate",
            "confidence": "0.97",
            "source": "D(1,6.5179,2.7487,7.2245,2.7449,7.2245,2.8967,6.5178,2.8975)",
            "error": null
          }
        }
      },
      "vendor": {
        "id": "e6d9606a-8b4f-4970-beb3-44c9046e36b9",
        "path": "vendor",
        "value": {
          "vendorName": {
            "value": "belegFuchs",
            "id": "2b827651-3109-48a1-a622-deae7303cddc",
            "path": "vendor.vendorName",
            "confidence": "0.89",
            "source": "D(1,0.9518,10.7671,1.4792,10.7678,1.4792,10.8836,0.9517,10.8825)",
            "error": null
          },
          "vendorAddress": {
            "value": "Musterstraße 5, 53757 Sankt Augustin",
            "id": "ad1b9c34-b24f-4847-b186-cb4c2f975dc8",
            "path": "vendor.vendorAddress",
            "confidence": "0.87",
            "source": "D(1,0.9541,10.9017,1.6790,10.9011,1.6791,11.0127,0.9542,11.0133);D(1,0.9547,11.0383,1.9691,11.0426,1.9686,11.1587,0.9542,11.1544)",
            "error": null
          },
          "vendorTaxId": {
            "value": "DE123456789",
            "id": "34d9df32-7af6-4562-9711-4f991e3bbaa6",
            "path": "vendor.vendorTaxId",
            "confidence": "0.95",
            "source": "D(1,6.5992,10.7662,7.2359,10.7637,7.2359,10.8762,6.5993,10.8766)",
            "error": null
          }
        }
      },
      "customer": {
        "id": "4471c461-5cff-4efe-ba82-04903fc33818",
        "path": "customer",
        "value": {
          "customerName": {
            "value": "Muster GmbH",
            "id": "9b545cc1-9cfd-4434-9aa9-feb4991f38d3",
            "path": "customer.customerName",
            "confidence": "0.69",
            "source": "D(1,1.0534,2.1841,1.9480,2.1869,1.9475,2.3425,1.0529,2.3397)",
            "error": null
          },
          "customerAddress": {
            "value": "Musterstraße 12a, 53757 Sankt Augustin",
            "id": "86082cf5-5ce0-4705-bc11-32cdb6490d29",
            "path": "customer.customerAddress",
            "confidence": "0.81",
            "source": "D(1,1.0544,2.3748,2.1760,2.3753,2.1759,2.5284,1.0543,2.5279);D(1,1.0516,2.5593,2.4166,2.5661,2.4158,2.7244,1.0508,2.7176)",
            "error": null
          }
        }
      },
      "payment": {
        "id": "4dade767-4fd6-4f95-9bd3-d385cb01a31e",
        "path": "payment",
        "value": {
          "bankAccountNumber": {
            "value": "DE1234123412341234",
            "id": "57eb7238-7fc5-4387-b4d4-60af78675b49",
            "path": "payment.bankAccountNumber",
            "confidence": "0.68",
            "source": "D(1,3.9897,10.8973,5.1025,10.8973,5.1025,11.0122,3.9897,11.0122)",
            "error": null
          },
          "dueDate": null,
          "netDays": null,
          "discountPercentage": 0,
          "discountDays": null,
          "discountDueDate": null,
          "discountedTotal": 19.99
        }
      },
      "summary": {
        "id": "ad7b65b8-6f57-4274-a8c3-87dd6a67a597",
        "path": "summary",
        "value": {
          "subTotal": {
            "value": 19.99,
            "id": "7649f5d9-bdee-484f-b82c-c5f1402c3ccd",
            "path": "summary.subTotal",
            "confidence": "0.95",
            "source": "D(1,6.8148,6.9660,7.2922,6.9658,7.2923,7.1148,6.8149,7.1151)",
            "error": null
          },
          "invoiceTotal": {
            "value": 19.99,
            "id": "ce177fcf-f55f-46fc-a515-e720418c227d",
            "path": "summary.invoiceTotal",
            "confidence": "0.96",
            "source": "D(1,6.8146,5.7976,7.2873,5.7973,7.2874,5.9500,6.8147,5.9503)",
            "error": null
          },
          "totalTax": {
            "value": 0,
            "id": "80de2877-f17c-4e09-85ad-7313385082fa",
            "path": "summary.totalTax",
            "confidence": "1.00",
            "source": null,
            "error": null
          },
          "documentType": "invoice",
          "currencySymbol": "€"
        }
      },
      "lineItems": {
        "id": "43f8d523-8e1b-4edf-854b-5ac2262d05d3",
        "path": "lineItems",
        "value": {
          "items": {
            "id": "43f8d523-8e1b-4edf-854b-5ac2262d05d3",
            "path": "lineItems.items",
            "value": [
              {
                "srNo": {
                  "value": 1,
                  "path": "lineItems.items.0.srNo",
                  "confidence": "1.00",
                  "source": null,
                  "error": null
                },
                "description": {
                  "value": "belegFuchs Premium",
                  "path": "lineItems.items.0.description",
                  "confidence": "0.86",
                  "source": "D(1,3.0404,5.7904,4.3582,5.7956,4.3575,5.9637,3.0397,5.9585)",
                  "error": null
                },
                "quantity": {
                  "value": 1,
                  "path": "lineItems.items.0.quantity",
                  "confidence": "0.97",
                  "source": "D(1,1.7210,5.8043,1.8104,5.8053,1.8104,5.9349,1.7206,5.9348)",
                  "error": null
                },
                "unitPrice": {
                  "value": 19.99,
                  "path": "lineItems.items.0.unitPrice",
                  "confidence": "0.89",
                  "source": "D(1,5.8255,5.7973,6.2993,5.7973,6.2993,5.9534,5.8255,5.9534)",
                  "error": null
                },
                "totalPrice": {
                  "value": 19.99,
                  "path": "lineItems.items.0.totalPrice",
                  "confidence": "0.91",
                  "source": "D(1,6.8146,5.7976,7.2873,5.7973,7.2874,5.9500,6.8147,5.9503)",
                  "error": null
                },
                "Sachkonto": {
                  "value": 4925,
                  "path": "lineItems.items.0.Sachkonto",
                  "confidence": "1.00",
                  "source": null,
                  "error": null
                },
                "BUSchluessel": {
                  "value": 0,
                  "path": "lineItems.items.0.BUSchluessel",
                  "confidence": "1.00",
                  "source": null,
                  "error": null
                },
                "vatRate": {
                  "value": 0,
                  "path": "lineItems.items.0.vatRate",
                  "confidence": "0.00",
                  "source": null,
                  "error": null
                },
                "vatAmount": {
                  "value": 0,
                  "path": "lineItems.items.0.vatAmount",
                  "confidence": "0.00",
                  "source": null,
                  "error": null
                }
              }
            ]
          }
        }
      }
    }
  },
  "processedAt": {
    "$date": "2025-11-03T21:10:23.976Z"
  },
  "analyticsId": "f4a5-45a7-b12a-8d3b5c7e1f09"
},
{
  "_id": "776aaaf0-bc4f-41fe-876d-08ac7f1029ca",
  "name": "rechnungsvorlage-de-hubsch-750px.pdf",
  "filePath": "https://flowbitprod.blob.core.windows.net/flowbitprod/776aaaf0-bc4f-41fe-876d-08ac7f1029ca-rechnungsvorlage-de-hubsch-750px.pdf",
  "fileSize": {
    "$numberLong": "32004"
  },
  "fileType": "application/pdf",
  "status": "processed",
  "organizationId": "cmeiu8m6q000ioeb459o69620",
  "departmentId": "cmejyxunk0007jp04ovm062u8",
  "createdAt": {
    "$date": "2025-11-03T16:59:11.791Z"
  },
  "updatedAt": {
    "$date": "2025-11-03T18:54:37.862Z"
  },
  "metadata": {
    "docId": "776aaaf0-bc4f-41fe-876d-08ac7f1029ca",
    "userId": "cmeoiwj10000cjp04od3rrgou",
    "organizationId": "cmeiu8m6q000ioeb459o69620",
    "departmentId": "cmejyxunk0007jp04ovm062u8",
    "templateId": "cmek7a7o40001jo04o2punn5l",
    "templateName": "Invoice",
    "title": "rechnungsvorlage-de-hubsch-750px.pdf",
    "description": "",
    "uploadedAt": "2025-11-03T16:59:11.716Z",
    "originalFileName": "rechnungsvorlage-de-hubsch-750px.pdf",
    "uploadedBy": "cmeoiwj10000cjp04od3rrgou",
    "aiResponseBaseUrl": "https://flowbit-idp-p3xv.vercel.app/api/encrypt/ai_response"
  },
  "isValidatedByHuman": false,
  "uploadedById": "cmeoiwj10000cjp04od3rrgou",
  "extractedData": {
    "llmData": {
      "invoice": {
        "id": "609fc7d7-91ff-4f1c-83e2-52b7e3792104",
        "path": "invoice",
        "value": {
          "invoiceId": {
            "value": "DE-001",
            "id": "d010fb81-7f8b-47f0-98a1-52d4bf9e3c1b",
            "path": "invoice.invoiceId",
            "confidence": "0.97",
            "source": "D(1,7.1922,2.0998,7.6699,2.0968,7.6699,2.2484,7.1919,2.2465)",
            "error": null
          },
          "invoiceDate": {
            "value": "2024-01-01",
            "id": "50fc2175-59d3-4bbb-9023-0854141741ae",
            "path": "invoice.invoiceDate",
            "confidence": "1.00",
            "source": "D(1,6.9696,2.3850,7.6814,2.3848,7.6814,2.5353,6.9695,2.5353)",
            "error": null
          },
          "deliveryDate": {
            "value": "2024-01-28",
            "id": "605dcd65-6eb4-40da-bebb-a92424a8bb71",
            "path": "invoice.deliveryDate",
            "confidence": "0.94",
            "source": "D(1,6.9649,3.2492,7.6814,3.2494,7.6814,3.3997,6.9649,3.4004)",
            "error": null
          }
        }
      },
      "vendor": {
        "id": "e6d9606a-8b4f-4970-beb3-44c9046e36b9",
        "path": "vendor",
        "value": {
          "vendorName": {
            "value": "Auto Teile Europa GmbH",
            "id": "2b827651-3109-48a1-a622-deae7303cddc",
            "path": "vendor.vendorName",
            "confidence": "0.98",
            "source": "D(1,0.5921,1.4077,2.2132,1.4082,2.2131,1.5865,0.5920,1.5860)",
            "error": null
          },
          "vendorAddress": {
            "value": "Schillingbrücke 58 | 10243 Berlin, Germany",
            "id": "ad1b9c34-b24f-4847-b186-cb4c2f975dc8",
            "path": "vendor.vendorAddress",
            "confidence": "0.89",
            "source": "D(1,2.3600,1.4082,5.1932,1.4126,5.1929,1.5931,2.3597,1.5887)",
            "error": null
          },
          "vendorTaxId": {
            "value": "DE123456789",
            "id": "34d9df32-7af6-4562-9711-4f991e3bbaa6",
            "path": "vendor.vendorTaxId",
            "confidence": "0.88",
            "source": "D(1,4.9311,10.6794,5.8310,10.6806,5.8310,10.8371,4.9308,10.8361)",
            "error": null
          }
        }
      },
      "customer": {
        "id": "4471c461-5cff-4efe-ba82-04903fc33818",
        "path": "customer",
        "value": {
          "customerName": {
            "value": "Stefanie Johan Schmidt",
            "id": "9b545cc1-9cfd-4434-9aa9-feb4991f38d3",
            "path": "customer.customerName",
            "confidence": "0.90",
            "source": "D(1,0.5941,2.3380,2.0845,2.3368,2.0846,2.4949,0.5942,2.4961)",
            "error": null
          },
          "customerAddress": {
            "value": "Genterstrasse 46\n66909 Berlin",
            "id": "86082cf5-5ce0-4705-bc11-32cdb6490d29",
            "path": "customer.customerAddress",
            "confidence": "0.61",
            "source": "D(1,0.5978,2.5457,1.6791,2.5461,1.6790,2.6956,0.5977,2.6952);D(1,0.5942,2.7434,1.3937,2.7446,1.3935,2.8963,0.5940,2.8951)",
            "error": null
          }
        }
      },
      "payment": {
        "id": "4dade767-4fd6-4f95-9bd3-d385cb01a31e",
        "path": "payment",
        "value": {
          "dueDate": {
            "value": "2024-01-15",
            "id": "504f0d55-f16b-4981-b788-00a9a1276e06",
            "path": "payment.dueDate",
            "confidence": "0.88",
            "source": "D(1,6.9782,2.9599,7.6814,2.9587,7.6814,3.1071,6.9786,3.1089)",
            "error": null
          },
          "paymentTerms": {
            "value": "Bitte überweisen Sie den Betrag innerhalb von zwei\nWochen auf das angegebene Bankkonto.",
            "id": "c927a353-87d6-40ec-8baf-a4864ee29441",
            "path": "payment.paymentTerms",
            "confidence": "0.61",
            "source": "D(1,4.2697,8.2819,7.4645,8.2848,7.4643,8.4579,4.2695,8.4550);D(1,4.2640,8.5256,6.8365,8.5309,6.8361,8.7070,4.2636,8.7017)",
            "error": null
          },
          "bankAccountNumber": {
            "value": "DE91 1234 5678",
            "id": "57eb7238-7fc5-4387-b4d4-60af78675b49",
            "path": "payment.bankAccountNumber",
            "confidence": "0.88",
            "source": "D(1,4.6982,9.8575,5.7513,9.8596,5.7510,10.0178,4.6979,10.0157)",
            "error": null
          },
          "netDays": 14,
          "discountPercentage": 0,
          "discountDays": null,
          "discountDueDate": null,
          "discountedTotal": 618.8
        }
      },
      "summary": {
        "id": "ad7b65b8-6f57-4274-a8c3-87dd6a67a597",
        "path": "summary",
        "value": {
          "subTotal": {
            "value": 520,
            "id": "7649f5d9-bdee-484f-b82c-c5f1402c3ccd",
            "path": "summary.subTotal",
            "confidence": "0.95",
            "source": "D(1,7.1195,5.1180,7.5614,5.1194,7.5614,5.2705,7.1196,5.2705)",
            "error": null
          },
          "totalTax": {
            "value": 98.8,
            "id": "80de2877-f17c-4e09-85ad-7313385082fa",
            "path": "summary.totalTax",
            "confidence": "0.87",
            "source": "D(1,7.1973,5.4822,7.5614,5.4812,7.5614,5.6302,7.1971,5.6302)",
            "error": null
          },
          "invoiceTotal": {
            "value": 618.8,
            "id": "ce177fcf-f55f-46fc-a515-e720418c227d",
            "path": "summary.invoiceTotal",
            "confidence": "0.92",
            "source": "D(1,6.8640,5.8014,7.5671,5.7993,7.5678,6.0356,6.8647,6.0377)",
            "error": null
          },
          "documentType": "invoice",
          "currencySymbol": "€"
        }
      },
      "lineItems": {
        "id": "43f8d523-8e1b-4edf-854b-5ac2262d05d3",
        "path": "lineItems",
        "value": {
          "items": {
            "id": "43f8d523-8e1b-4edf-854b-5ac2262d05d3",
            "path": "lineItems.items",
            "value": [
              {
                "srNo": {
                  "value": 1,
                  "path": "lineItems.items.0.srNo",
                  "confidence": "1.00",
                  "source": null,
                  "error": null
                },
                "description": {
                  "value": "Ersatzteile Heizung",
                  "path": "lineItems.items.0.description",
                  "confidence": "0.88",
                  "source": "D(1,1.4052,4.2752,2.6224,4.2830,2.6214,4.4425,1.4042,4.4347)",
                  "error": null
                },
                "quantity": {
                  "value": 1,
                  "path": "lineItems.items.0.quantity",
                  "confidence": "0.97",
                  "source": "D(1,3.9230,4.2871,3.9977,4.2874,3.9977,4.4140,3.9229,4.4140)",
                  "error": null
                },
                "unitPrice": {
                  "value": 320,
                  "path": "lineItems.items.0.unitPrice",
                  "confidence": "0.92",
                  "source": "D(1,5.3178,4.2765,5.7682,4.2778,5.7682,4.4311,5.3176,4.4311)",
                  "error": null
                },
                "totalPrice": {
                  "value": 320,
                  "path": "lineItems.items.0.totalPrice",
                  "confidence": "0.96",
                  "source": "D(1,7.1165,4.2770,7.5671,4.2785,7.5671,4.4304,7.1163,4.4290)",
                  "error": null
                },
                "Sachkonto": {
                  "value": 4910,
                  "path": "lineItems.items.0.Sachkonto",
                  "confidence": "1.00",
                  "source": null,
                  "error": null
                },
                "BUSchluessel": {
                  "value": 9,
                  "path": "lineItems.items.0.BUSchluessel",
                  "confidence": "1.00",
                  "source": null,
                  "error": null
                },
                "vatRate": {
                  "value": 19,
                  "path": "lineItems.items.0.vatRate",
                  "confidence": "0.00",
                  "source": null,
                  "error": null
                },
                "vatAmount": {
                  "value": 60.8,
                  "path": "lineItems.items.0.vatAmount",
                  "confidence": "0.00",
                  "source": null,
                  "error": null
                }
              },
              {
                "srNo": {
                  "value": 2,
                  "path": "lineItems.items.1.srNo",
                  "confidence": "1.00",
                  "source": null,
                  "error": null
                },
                "description": {
                  "value": "Arbeitsstunden",
                  "path": "lineItems.items.1.description",
                  "confidence": "0.90",
                  "source": "D(1,1.3998,4.6388,2.3530,4.6431,2.3530,4.7898,1.3994,4.7864)",
                  "error": null
                },
                "quantity": {
                  "value": 2,
                  "path": "lineItems.items.1.quantity",
                  "confidence": "0.97",
                  "source": "D(1,3.9101,4.6423,4.0034,4.6451,4.0034,4.7785,3.9097,4.7762)",
                  "error": null
                },
                "unitPrice": {
                  "value": 100,
                  "path": "lineItems.items.1.unitPrice",
                  "confidence": "0.96",
                  "source": "D(1,5.3297,4.6373,5.7682,4.6372,5.7682,4.7935,5.3298,4.7953)",
                  "error": null
                },
                "totalPrice": {
                  "value": 200,
                  "path": "lineItems.items.1.totalPrice",
                  "confidence": "0.96",
                  "source": "D(1,7.1164,4.6353,7.5671,4.6373,7.5671,4.7908,7.1164,4.7894)",
                  "error": null
                },
                "Sachkonto": {
                  "value": 4400,
                  "path": "lineItems.items.1.Sachkonto",
                  "confidence": "1.00",
                  "source": null,
                  "error": null
                },
                "BUSchluessel": {
                  "value": 9,
                  "path": "lineItems.items.1.BUSchluessel",
                  "confidence": "1.00",
                  "source": null,
                  "error": null
                },
                "vatRate": {
                  "value": 19,
                  "path": "lineItems.items.1.vatRate",
                  "confidence": "0.00",
                  "source": null,
                  "error": null
                },
                "vatAmount": {
                  "value": 38,
                  "path": "lineItems.items.1.vatAmount",
                  "confidence": "0.00",
                  "source": null,
                  "error": null
                }
              }
            ]
          }
        }
      }
    }
  },
  "processedAt": {
    "$date": "2025-11-03T18:54:37.856Z"
  },
  "analyticsId": "a1b2-c3d4-e5f6-g7h8i9j0k1l2"
}
]
