# Quick Start

> Source: https://kling.ai/document-api/guides/get-started/quick-start
> Locale: en
> Current Tab: Quick Start
> This content is optimized for LLMs. In-page tabs are expanded and UI-only controls are omitted.

---

Below is a detailed guide for using the new system’s API services. We recommend following the steps for a smooth and efficient integration. If you have any questions, please feel free to contact our technical support team at any time.

## Step 1: Access the KlingAI API Platform

- Visit https://kling.ai/dev

|                                    KlingAI API Platform                                     |
| :-----------------------------------------------------------------------------------------: |
| ![](https://p4-kling.klingai.com/kcdn/cdn-kcdn112452/api-doc/home-zh.55d5cacfb9f241d7.webp) |

## Step 2: Resource Package Purchase & Balance Top-Up

You can make purchases based on your actual usage needs:

**API Resource Packages:** API resource packages for both Video Generation and Image Generation are now fully available for purchase. For Video Generation, you can choose from four resource package options: Basic Resource Pack, Pro Resource Pack, General Resource Pack, and Flagship Resource Pack, with supported models and capabilities varying by package.

- Purchase Video Generation API Resource Packages: https://kling.ai/dev/pricing?scrollTo=video
- Purchase Image Generation API Resource Packages: https://kling.ai/dev/pricing?scrollTo=image

**Customized Services:** If current online resource packages cannot meet your business needs, or if you require customized/bulk purchases, please click <a class="link-plain" href="#business-consult">Business Inquiry</a> to fill out a questionnaire. We will contact you as soon as possible to assist with balance top-up services.

**Note:** Kling API supports calls billed by unit and balance. For detailed pricing information, please visit the "<a class="link-plain" href="/document-api/pricing/base/video">Pricing</a>" page.

## Step 3: Log into the Developer Console

1. Visit https://kling.ai/dev/api-key

|                                        the Developer Console                                         |
| :--------------------------------------------------------------------------------------------------: |
| ![](https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/api-doc/console-login-en.2f2d1932d8e7c2c4.webp) |

2. Log in using your email. Your console account is the same as your Kling AI web account.

## Step 4: Set up API Authentication

Obtain API Key

Create and name your API key for easy management. You can copy the API Key with one click.

| Create API Key                                                                                        | Copy API Key                                                                                       | Manage API Key                                                                                        |
| :---------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------- |
| ![](https://s15-kling.klingai.com/kos/s101/nlav112918/api-doc/overseas-api-key.d7e4f04a284a6668.webp) | ![](https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/api-doc/api-key-copy-en.778d7dc5d7f09428.png) | ![](https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/api-doc/api-key-manage-en.90aaa1354497f3f6.webp) |

1. Open the Kling AI console and log in.

2. Click the "**+ Create a new API Key**" button.

3. In the popup, name your **API Key** and confirm. The **API Key** will then be displayed on the page.

4. Copy the **API Key**. It will only be shown once — please store it securely.

5. Add the **API Key** to the **Request Header** as an **Authorization** field.

- Format: **Authorization = "Bearer XXX"**, where XXX is the **API Key** obtained in Step 1 (Note: include a space between "Bearer" and the key.)

## Step 5: Call the API Service

> API Domain: `https://api-singapore.klingai.com`

## Step 6: Monitor Usage in the Console

| View API Call Volume & Trends                                                                      | View Resource Package Consumption & Trends                                                           | Query unit deduction details                                                                              | Query balance deduction details                                                                         |
| -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| ![](https://p4-kling.klingai.com/kcdn/cdn-kcdn112452/api-doc/usage-calls-en.36b80a24b85ab7d5.webp) | ![](https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/api-doc/usage-package-en.39a7ecfa283ee98d.webp) | ![](https://p4-kling.klingai.com/kcdn/cdn-kcdn112452/api-doc/usage-package-bill-en.3e76700e13ea21b4.webp) | ![](https://p4-kling.klingai.com/kcdn/cdn-kcdn112452/api-doc/usage-quota-bill-en.b603578377d74da5.webp) |
