---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Handle different types of email attachments including PDFs, inline images, and file uploads with validation and encoding.
title: Email attachments
image: https://developers.cloudflare.com/email-service/examples/email-sending/email-attachments/og.png?v=55b81084399408df
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/email-service/llms.txt
> Use this file to discover all available pages before exploring further.

# Email attachments

Send emails with various types of attachments including PDFs, images, and file uploads with proper validation.

This example demonstrates how to send emails with various types of attachments including PDFs, inline images, and file uploads.

Configure the email binding in your Wrangler configuration file:

```jsonc
{
	"send_email": [{ "name": "EMAIL" }],
	"vars": {
		"DOMAIN": "yourdomain.com",
	},
}
```

```toml
[[send_email]]
name = "EMAIL"

[vars]
DOMAIN = "yourdomain.com"
```

```typescript
interface Env {
	EMAIL: SendEmail;
	DOMAIN: string;
}

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		const url = new URL(request.url);

		if (url.pathname === "/send-invoice" && request.method === "POST") {
			return sendInvoiceWithPDF(request, env);
		}

		if (url.pathname === "/send-report" && request.method === "POST") {
			return sendReportWithImages(request, env);
		}

		if (url.pathname === "/upload-attachment" && request.method === "POST") {
			return sendEmailWithUpload(request, env);
		}

		return new Response("Not Found", { status: 404 });
	},
};
```

## PDF attachments

Generate and send PDF documents as email attachments:

```typescript
interface InvoiceData {
	number: string;
	customerName: string;
	date: string;
	dueDate: string;
	total: number;
}

interface InvoiceRequest {
	customerEmail: string;
	invoiceData: InvoiceData;
}

async function sendInvoiceWithPDF(
	request: Request,
	env: Env,
): Promise<Response> {
	const { customerEmail, invoiceData } = await request.json<InvoiceRequest>();

	// Generate PDF content
	const pdfContent = generateInvoicePDF(invoiceData);

	await env.EMAIL.send({
		to: customerEmail,
		from: `billing@${env.DOMAIN}`,
		subject: `Invoice #${invoiceData.number}`,
		html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1>Invoice #${invoiceData.number}</h1>
        <p>Dear ${invoiceData.customerName},</p>

        <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3>Invoice Details</h3>
          <p><strong>Invoice Number:</strong> ${invoiceData.number}</p>
          <p><strong>Date:</strong> ${new Date(invoiceData.date).toLocaleDateString()}</p>
          <p><strong>Amount Due:</strong> $${invoiceData.total}</p>
          <p><strong>Due Date:</strong> ${new Date(invoiceData.dueDate).toLocaleDateString()}</p>
        </div>

        <p>Please find your invoice attached. Payment is due within 30 days.</p>
        <p>Thank you for your business!</p>
      </div>
    `,
		attachments: [
			{
				filename: `invoice-${invoiceData.number}.pdf`,
				content: pdfContent,
				type: "application/pdf",
				disposition: "attachment",
			},
		],
	});

	return new Response(
		JSON.stringify({ success: true, message: "Invoice sent" }),
	);
}

function escapePDFString(value: unknown): string {
	return String(value)
		.replace(/\\/g, "\\\\")
		.replace(/\(/g, "\\(")
		.replace(/\)/g, "\\)")
		.replace(/\r/g, "\\r")
		.replace(/\n/g, "\\n");
}

function generateInvoicePDF(invoiceData: InvoiceData): Uint8Array {
	// Minimal PDF 1.4 generator (in practice, use a proper PDF library)
	const encoder = new TextEncoder();
	const stream = [
		"BT",
		"/F1 24 Tf",
		"50 700 Td",
		`(INVOICE #${escapePDFString(invoiceData.number)}) Tj`,
		"0 -50 Td",
		"/F1 12 Tf",
		`(Customer: ${escapePDFString(invoiceData.customerName)}) Tj`,
		"0 -20 Td",
		`(Date: ${escapePDFString(new Date(invoiceData.date).toLocaleDateString())}) Tj`,
		"0 -20 Td",
		`(Amount: $${escapePDFString(invoiceData.total)}) Tj`,
		"ET",
	].join("\n");

	const streamLength = encoder.encode(stream).byteLength;
	const objects = [
		"1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
		"2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
		"3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>\nendobj\n",
		"4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
		`5 0 obj\n<< /Length ${streamLength} >>\nstream\n${stream}\nendstream\nendobj\n`,
	];

	const chunks: Uint8Array[] = [];
	let byteOffset = 0;

	const append = (text: string): void => {
		const bytes = encoder.encode(text);
		chunks.push(bytes);
		byteOffset += bytes.byteLength;
	};

	append("%PDF-1.4\n");

	const offsets: number[] = [];
	for (const object of objects) {
		offsets.push(byteOffset);
		append(object);
	}

	const xrefOffset = byteOffset;
	append(`xref\n0 ${objects.length + 1}\n`);
	append("0000000000 65535 f \n");
	for (const offset of offsets) {
		append(`${String(offset).padStart(10, "0")} 00000 n \n`);
	}
	append(
		`trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`,
	);

	const pdf = new Uint8Array(byteOffset);
	let position = 0;
	for (const chunk of chunks) {
		pdf.set(chunk, position);
		position += chunk.byteLength;
	}

	return pdf;
}
```

## Inline images

Embed images directly in email content using Content-ID references:

```typescript
interface ReportMetrics {
	revenue: number;
	users: number;
	growth: number;
}

interface ReportData {
	title: string;
	period: string;
	metrics: ReportMetrics;
}

interface ReportRequest {
	recipientEmail: string;
	reportData: ReportData;
}

async function sendReportWithImages(
	request: Request,
	env: Env,
): Promise<Response> {
	const { recipientEmail, reportData } = await request.json<ReportRequest>();

	// Generate chart and logo images as SVG
	const chartImage = generateChartImage(reportData);
	const logoImage = getCompanyLogo();

	await env.EMAIL.send({
		to: recipientEmail,
		from: `reports@${env.DOMAIN}`,
		subject: `${reportData.title} - ${reportData.period}`,
		html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <!-- Company Logo (inline) -->
        <div style="text-align: center; margin-bottom: 30px;">
          <img src="cid:company-logo" alt="Company Logo" style="width: 200px; height: auto;">
        </div>

        <h1 style="color: #2563eb;">${reportData.title}</h1>
        <p style="color: #666;">Period: ${reportData.period}</p>

        <h2>Key Metrics</h2>
        <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Revenue:</strong> $${reportData.metrics.revenue.toLocaleString()}</p>
          <p><strong>New Users:</strong> ${reportData.metrics.users.toLocaleString()}</p>
          <p><strong>Growth Rate:</strong> ${reportData.metrics.growth}%</p>
        </div>

        <h2>Performance Chart</h2>
        <!-- Inline chart image -->
        <div style="text-align: center; margin: 20px 0;">
          <img src="cid:performance-chart" alt="Performance Chart"
               style="max-width: 100%; height: auto; border: 1px solid #ddd; border-radius: 4px;">
        </div>

        <p>For detailed analysis, please contact our team.</p>
      </div>
    `,
		attachments: [
			{
				filename: "company-logo.svg",
				content: logoImage,
				type: "image/svg+xml",
				disposition: "inline",
				contentId: "company-logo",
			},
			{
				filename: "performance-chart.svg",
				content: chartImage,
				type: "image/svg+xml",
				disposition: "inline",
				contentId: "performance-chart",
			},
		],
	});

	return new Response(
		JSON.stringify({ success: true, message: "Report sent" }),
	);
}

function generateChartImage(reportData: ReportData): Uint8Array {
	// Generate simple SVG chart (in practice, use a chart library)
	const chartSVG = `
    <svg width="400" height="200" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="200" fill="#f8f9fa" stroke="#dee2e6"/>
      <rect x="50" y="150" width="30" height="${Math.max(10, reportData.metrics.growth * 2)}" fill="#2563eb"/>
      <rect x="100" y="120" width="30" height="50" fill="#28a745"/>
      <rect x="150" y="100" width="30" height="70" fill="#ffc107"/>
      <rect x="200" y="80" width="30" height="90" fill="#dc3545"/>
      <text x="200" y="30" text-anchor="middle" font-family="Arial" font-size="16">Performance Chart</text>
    </svg>
  `;

	return new TextEncoder().encode(chartSVG);
}

function getCompanyLogo(): Uint8Array {
	// Simple SVG logo
	const logoSVG = `
    <svg width="200" height="60" xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="60" fill="#2563eb" rx="8"/>
      <text x="100" y="35" text-anchor="middle" font-family="Arial"
            font-size="24" font-weight="bold" fill="white">Company</text>
    </svg>
  `;

	return new TextEncoder().encode(logoSVG);
}
```

## File uploads

Handle file uploads and send them as email attachments with validation:

```typescript
async function sendEmailWithUpload(
	request: Request,
	env: Env,
): Promise<Response> {
	const formData = await request.formData();
	const file = formData.get("file");
	const recipientEmail = formData.get("email");
	const messageEntry = formData.get("message");
	const senderNameEntry = formData.get("senderName");

	if (
		!(file instanceof File) ||
		typeof recipientEmail !== "string" ||
		!recipientEmail
	) {
		return new Response(
			JSON.stringify({
				error: "Missing required fields: file and email",
			}),
			{ status: 400 },
		);
	}

	const message = typeof messageEntry === "string" ? messageEntry : "";
	const senderName =
		typeof senderNameEntry === "string" && senderNameEntry
			? senderNameEntry
			: "Someone";

	// Validate file
	const validation = validateFile(file);
	if (!validation.valid) {
		return new Response(
			JSON.stringify({
				error: validation.error,
			}),
			{ status: 400 },
		);
	}

	await env.EMAIL.send({
		to: recipientEmail,
		from: `uploads@${env.DOMAIN}`,
		subject: `File shared: ${file.name}`,
		html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #2563eb;">File Shared</h1>

        <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>${senderName}</strong> has shared a file with you.</p>
          ${message ? `<p><em>"${message}"</em></p>` : ""}
        </div>

        <div style="border: 1px solid #dee2e6; border-radius: 8px; padding: 20px; margin: 20px 0;">
          <h3 style="margin: 0 0 15px 0;">File Details</h3>
          <p><strong>Filename:</strong> ${file.name}</p>
          <p><strong>Size:</strong> ${formatFileSize(file.size)}</p>
          <p><strong>Type:</strong> ${getFileTypeDescription(file.type)}</p>
        </div>

        <p>The file is attached to this email for download.</p>

        <div style="background: #fff3cd; border: 1px solid #ffeaa7; padding: 15px; border-radius: 4px;">
          <p style="margin: 0; color: #856404;">
            <strong>Security notice:</strong> Always verify the source before opening attachments.
          </p>
        </div>
      </div>
    `,
		attachments: [
			{
				filename: file.name,
				content: await file.arrayBuffer(),
				type: file.type,
				disposition: "attachment",
			},
		],
	});

	return new Response(
		JSON.stringify({
			success: true,
			message: `File ${file.name} sent to ${recipientEmail}`,
		}),
	);
}

function validateFile(file: File): { valid: boolean; error?: string } {
	// The total message size limit is 25 MiB, including attachments.
	// Base64 encoding adds about 33% overhead, so cap the raw file at 18 MiB.
	// Refer to /email-service/platform/limits/ for details.
	const maxSize = 18 * 1024 * 1024;
	const allowedTypes = [
		"image/jpeg",
		"image/png",
		"image/gif",
		"application/pdf",
		"text/plain",
		"text/csv",
		"application/msword",
		"application/vnd.openxmlformats-officedocument.wordprocessingml.document",
		"application/vnd.ms-excel",
		"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
		"application/zip",
	];

	if (file.size === 0) {
		return { valid: false, error: "File is empty" };
	}

	if (file.size > maxSize) {
		return {
			valid: false,
			error: `File too large (max ${formatFileSize(maxSize)})`,
		};
	}

	if (!allowedTypes.includes(file.type)) {
		return { valid: false, error: "File type not allowed" };
	}

	// Check for dangerous extensions
	const dangerousExtensions = [".exe", ".bat", ".cmd", ".scr", ".vbs", ".js"];
	const fileName = file.name.toLowerCase();
	if (dangerousExtensions.some((ext) => fileName.endsWith(ext))) {
		return {
			valid: false,
			error: "File extension not allowed for security reasons",
		};
	}

	return { valid: true };
}

function formatFileSize(bytes: number): string {
	if (bytes === 0) return "0 Bytes";
	const k = 1024;
	const sizes = ["Bytes", "KB", "MB", "GB"];
	const i = Math.floor(Math.log(bytes) / Math.log(k));
	return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

function getFileTypeDescription(mimeType: string): string {
	const typeMap: Record<string, string> = {
		"image/jpeg": "JPEG Image",
		"image/png": "PNG Image",
		"image/gif": "GIF Image",
		"application/pdf": "PDF Document",
		"text/plain": "Text Document",
		"application/msword": "Word Document",
		"application/vnd.ms-excel": "Excel Spreadsheet",
		"application/zip": "ZIP Archive",
	};

	return typeMap[mimeType] || "Unknown";
}
```

## Next steps

- [Send method](https://developers.cloudflare.com/email-service/api/send-emails/workers-api/) — full reference for the `Attachment` interface and the `send()` method.
- [Limits](https://developers.cloudflare.com/email-service/platform/limits/) — message size and attachment limits.
- [Email headers](https://developers.cloudflare.com/email-service/reference/headers/) — set custom headers alongside attachments.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/email-service/examples/email-sending/email-attachments/#page","headline":"Email attachments","description":"Handle different types of email attachments including PDFs, inline images, and file uploads with validation and encoding.","url":"https://developers.cloudflare.com/email-service/examples/email-sending/email-attachments/","inLanguage":"en","image":"https://developers.cloudflare.com/email-service/examples/email-sending/email-attachments/og.png?v=55b81084399408df","dateModified":"2026-12-07","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
