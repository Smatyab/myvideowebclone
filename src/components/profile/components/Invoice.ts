import { jsPDF } from "jspdf";
import { ISubPlan, IUserBase } from "@/interface/iUser";

export const generateInvoicePDF = async (item: ISubPlan, userBase: IUserBase): Promise<void> => {
    const { default: html2canvas } = await import("html2canvas");
    const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    const isGstApplicable = Boolean(item.is_gst_applicable);
    const companyName = isGstApplicable && item.company_name ? item.company_name : "MyVideoInvites";
    const companyAddress = "B-815, IT Park, Opposite AR Mall, Uttran, Surat, Gujarat - 394105";
    const companyPhone = "+91 92745 78205";
    const companyEmail = "support@myvideoinvites.com";
    const companyWebsite = "https://www.myvideoinvites.com";
    const companyWebsiteDisplay = "www.myvideoinvites.com";

    const formatDate = (value: string) => {
        if (!value) return "-";
        const parts = value.split(" ")[0].split("/");
        if (parts.length === 3) {
            const [day, month, year] = parts;
            return `${day.padStart(2, "0")}/${month.padStart(2, "0")}/${year}`;
        }
        const parsed = new Date(value.replace(" ", "T"));
        if (Number.isNaN(parsed.getTime())) {
            return value.split(" ")[0] || value;
        }
        const day = String(parsed.getDate()).padStart(2, "0");
        const month = String(parsed.getMonth() + 1).padStart(2, "0");
        const year = parsed.getFullYear();
        return `${day}/${month}/${year}`;
    };

    const toNumber = (value: string | number) => {
        if (typeof value === "number") return value;
        const parsed = Number(String(value).replace(/[^\d.-]/g, ""));
        return Number.isFinite(parsed) ? parsed : 0;
    };

    const amountToWords = (amount: number) => {
        const ones = [
            "",
            "One",
            "Two",
            "Three",
            "Four",
            "Five",
            "Six",
            "Seven",
            "Eight",
            "Nine",
            "Ten",
            "Eleven",
            "Twelve",
            "Thirteen",
            "Fourteen",
            "Fifteen",
            "Sixteen",
            "Seventeen",
            "Eighteen",
            "Nineteen",
        ];
        const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

        const belowHundred = (num: number) => {
            if (num < 20) return ones[num];
            const tenPart = tens[Math.floor(num / 10)];
            const onePart = ones[num % 10];
            return onePart ? `${tenPart} ${onePart}` : tenPart;
        };

        const belowThousand = (num: number) => {
            const hundredPart = Math.floor(num / 100);
            const rest = num % 100;
            if (!hundredPart) return belowHundred(rest);
            const restWords = belowHundred(rest);
            return restWords ? `${ones[hundredPart]} Hundred ${restWords}` : `${ones[hundredPart]} Hundred`;
        };

        const toIndianWords = (num: number) => {
            if (num === 0) return "Zero";

            const parts: string[] = [];
            const scales = [
                { value: 10000000, label: "Crore" },
                { value: 100000, label: "Lakh" },
                { value: 1000, label: "Thousand" },
            ];

            let remaining = num;
            for (const scale of scales) {
                if (remaining >= scale.value) {
                    const chunk = Math.floor(remaining / scale.value);
                    parts.push(`${belowThousand(chunk)} ${scale.label}`);
                    remaining %= scale.value;
                }
            }

            if (remaining > 0) {
                parts.push(belowThousand(remaining));
            }

            return parts.join(" ").trim();
        };

        const normalized = Number.isFinite(amount) ? Math.max(0, amount) : 0;
        const rupees = Math.floor(normalized);
        let paise = Math.round((normalized - rupees) * 100);

        let adjustedRupees = rupees;
        if (paise === 100) {
            adjustedRupees += 1;
            paise = 0;
        }

        const rupeesWords = toIndianWords(adjustedRupees);
        if (!paise) return `${rupeesWords} Rupees Only`;

        return `${rupeesWords} Rupees and ${toIndianWords(paise)} Paise Only`;
    };

    const formatNumberIndian = (num: number, includeSymbol = false, dropDecimalsIfZero = false) => {
        const formatted = new Intl.NumberFormat("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(num);
        const result = dropDecimalsIfZero && num % 1 === 0 ? formatted.split(".")[0] : formatted;
        return includeSymbol ? `₹ ${result}` : result;
    };

    const invoiceHtml = (data: {
        invoiceNo: string;
        invoiceDate: string;
        amountWords: string;
        taxable: string;
        cgst: string;
        sgst: string;
        totalQty: number;
        totalTaxFormatted: string;
        totalAmountFormatted: string;
        isGstApplicable: boolean;
        itemRows: Array<{
            sno: string;
            name: string;
            sub_type: string;
            sac: string;
            qty: string;
            rate: string;
            taxVal: string;
            taxPct: string;
            total: string;
        }>;
        customer: {
            name: string;
            email: string;
            phone: string;
            state: string;
        };
    }) => `
        <div class="selectable" style="font-family: 'Inter', sans-serif; background:#ffffff; color:#000000; width:794px; min-height:1020px; margin:0 auto; padding:24px; box-sizing:border-box;">
            <style>
                @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Inter:wght@400;500;600;700;800&family=Poppins:wght@400;500;600;700;800&display=swap');
                .selectable * { user-select: text !important; }
                .invoice-box {
                    border: 1.5px solid #000000;
                    background: #ffffff;
                    box-sizing: border-box;
                    width: 100%;
                }
                .header-table {
                    width: 100%;
                    border-collapse: collapse;
                }
                .header-table td {
                    border-bottom: 1.5px solid #000000;
                    vertical-align: top;
                    padding: 12px 15px;
                }
                .header-left {
                    width: 60%;
                    border-right: 1.5px solid #000000;
                }
                .header-right {
                    width: 40%;
                }
                .section-title-bar {
                    background-color: #e2efda;
                    border-bottom: 1.5px solid #000000;
                    padding: 6px 15px;
                    font-family: 'Poppins', sans-serif;
                    font-size: 13px;
                    font-weight: 700;
                    text-transform: uppercase;
                    color: #000000;
                    letter-spacing: 0.05em;
                }
                .bill-to-content {
                    padding: 12px 15px;
                    border-bottom: 1.5px solid #000000;
                }
                .items-table {
                    width: 100%;
                    border-collapse: collapse;
                }
                .items-table th {
                    background-color: #e2efda;
                    border-bottom: 1.5px solid #000000;
                    padding: 8px;
                    font-family: 'Poppins', sans-serif;
                    font-size: 12px;
                    font-weight: 700;
                    color: #000000;
                    text-align: left;
                    line-height: 1.4;
                }
                .items-table td {
                    padding: 10px 8px;
                    font-size: 13px;
                    color: #000000;
                    vertical-align: top;
                }
                .subtotal-bar {
                    background-color: #e2efda;
                    border-top: 1.5px solid #000000;
                    border-bottom: 1.5px solid #000000;
                }
                .subtotal-bar td {
                    padding: 8px;
                    font-weight: 700;
                    font-size: 13px;
                }
                .bottom-section {
                    display: flex;
                    width: 100%;
                }
                .bottom-left {
                    width: 55%;
                    border-right: 1.5px solid #000000;
                    min-height: 380px;
                    padding: 12px 15px;
                    box-sizing: border-box;
                    display: flex;
                    flex-direction: column;
                    justify-content: flex-end;
                }
                .bottom-right {
                    width: 45%;
                    padding: 12px 15px;
                    font-size: 13px;
                    box-sizing: border-box;
                }
                .summary-row {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 6px;
                }
                .summary-row.total {
                    font-weight: 700;
                    border-top: 1.5px solid #000000;
                    border-bottom: 1.5px solid #000000;
                    padding: 6px 0;
                    margin-top: 8px;
                    margin-bottom: 8px;
                }
                .words-section {
                    margin-top: 12px;
                    text-align: right;
                }
                .words-title {
                    font-size: 11px;
                    font-weight: 700;
                    color: #000000;
                    text-transform: uppercase;
                    letter-spacing: 0.02em;
                }
                .words-value {
                    font-weight: 500;
                    font-size: 12px;
                    margin-top: 2px;
                    line-height: 1.4;
                    color: #000000;
                }
                .footer-banner {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-top: 15px;
                    font-size: 11px;
                    color: #555555;
                }
            </style>
            
            <div class="invoice-box">
                <table class="header-table">
                    <tr>
                        <td class="header-left">
                            <div style="font-family:'Poppins', sans-serif; font-size:20px; font-weight:800; color:#000000; margin-bottom:4px;">
                                ${companyName}
                            </div>
                            <div style="font-size:12px; line-height:1.4; color:#000000; font-weight: 500;">
                                ${companyAddress}<br/>
                                <strong>Mobile :</strong> ${companyPhone}
                                ${data.isGstApplicable && item.gst_number ? `<br/><strong>GSTIN :</strong> ${item.gst_number}` : ""}
                                ${data.isGstApplicable && item.pan_number ? `<br/><strong>PAN Number :</strong> ${item.pan_number}` : ""}
                            </div>
                        </td>
                        <td class="header-right" style="text-align: right; position: relative;">
                            <div style="width: 100%; text-align: left; vertical-align: middle;">
                                <div style="display: inline-block; width: 45%; font-family:'Poppins', sans-serif; font-size: 16px; font-weight: 700; color: #000000; letter-spacing: 0.02em; vertical-align: middle; text-align: left; white-space: nowrap;">
                                    ${data.isGstApplicable ? "TAX INVOICE" : "INVOICE"}
                                </div><div style="display: inline-block; width: 55%; vertical-align: middle; text-align: right;">
                                    <span style="border: 1.5px solid #7f7f7f; border-radius: 4px; padding: 3px 8px; font-size: 10px; font-weight: 700; color: #7f7f7f; text-transform: uppercase; letter-spacing: 0.05em; display: inline-block; white-space: nowrap; box-sizing: border-box;">
                                        Original for Recipient
                                    </span>
                                </div>
                            </div>
                            <table style="width: 100%; font-size: 12px; border-collapse: collapse; margin-top: 8px;">
                                <tr>
                                    <td style="border: none; padding: 3px 0; text-align: left; color: #333;">Invoice No.</td>
                                    <td style="border: none; padding: 3px 0; text-align: right; font-weight: 700; color: #000;">${data.invoiceNo}</td>
                                </tr>
                                <tr>
                                    <td style="border: none; padding: 3px 0; text-align: left; color: #333;">Invoice Date</td>
                                    <td style="border: none; padding: 3px 0; text-align: right; font-weight: 700; color: #000;">${data.invoiceDate}</td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                </table>
                
                <div class="section-title-bar">Bill To</div>
                <div class="bill-to-content">
                    <div style="font-family:'Poppins', sans-serif; font-size:16px; font-weight:700; color:#000000; margin-bottom:2px;">
                        ${data.customer.name}
                    </div>
                    <div style="font-family:'Poppins', sans-serif; font-size:14px; font-weight:500; color:#000000; margin-bottom:2px;">
                        ${data.customer.email}
                    </div>
                    <div style="font-family:'Poppins', sans-serif; font-size:14px; font-weight:500; color:#000000; margin-bottom:2px;">
                        ${data.customer.phone}
                    </div>
                    <div style="font-size:13px; color:#000000;">
                        Place of Supply : ${data.customer.state}
                    </div>
                </div>
                
                <table class="items-table">
                    <thead>
                        ${data.isGstApplicable ? `
                        <tr>
                            <th style="width: 8%; text-align: center; border-right: 1.5px solid #000000;">S.No.</th>
                            <th style="width: 34%; border-right: 1.5px solid #000000;">Services</th>
                            <th style="width: 12%; text-align: center; border-right: 1.5px solid #000000;">SAC</th>
                            <th style="width: 10%; text-align: center; border-right: 1.5px solid #000000;">Qty.</th>
                            <th style="width: 10%; text-align: right; border-right: 1.5px solid #000000; padding-right: 8px;">Rate</th>
                            <th style="width: 12%; text-align: right; border-right: 1.5px solid #000000; padding-right: 8px;">Tax</th>
                            <th style="width: 14%; text-align: right; padding-right: 8px;">Amount</th>
                        </tr>
                        ` : `
                        <tr>
                            <th style="width: 10%; text-align: center; border-right: 1.5px solid #000000;">S.No.</th>
                            <th style="width: 50%; border-right: 1.5px solid #000000;">Services</th>
                            <th style="width: 15%; text-align: center; border-right: 1.5px solid #000000;">SAC</th>
                            <th style="width: 10%; text-align: center; border-right: 1.5px solid #000000;">Qty.</th>
                            <th style="width: 15%; text-align: right; padding-right: 8px;">Amount</th>
                        </tr>
                        `}
                    </thead>
                    <tbody>
                        ${data.isGstApplicable ? data.itemRows.map((row) => `
                            <tr style="border-bottom: 1px solid #e0e0e0;">
                                <td style="text-align: center; border-right: 1.5px solid #000000;">${row.sno}</td>
                                <td style="border-right: 1.5px solid #000000; font-weight: 700;">
                                    ${row.name.toUpperCase()}${row.sub_type ? ` / ${row.sub_type}` : ""} <br/>
                                    <span style="font-weight: 500; font-size: 12px; color: #475569;">(MyVideoInvites Subscription)</span>
                                </td>
                                <td style="text-align: center; border-right: 1.5px solid #000000;">${row.sac}</td>
                                <td style="text-align: center; border-right: 1.5px solid #000000;">${row.qty}</td>
                                <td style="text-align: right; border-right: 1.5px solid #000000; padding-right: 8px;">${row.rate}</td>
                                <td style="text-align: right; border-right: 1.5px solid #000000; padding-right: 8px; font-size: 12px; line-height: 1.2;">
                                    ${row.taxVal}<br/>
                                    <span style="font-size: 10px; color: #555555;">(${row.taxPct})</span>
                                </td>
                                <td style="text-align: right; padding-right: 8px; font-weight: 700;">${row.total}</td>
                            </tr>
                        `).join("") : data.itemRows.map((row) => `
                            <tr style="border-bottom: 1px solid #e0e0e0;">
                                <td style="text-align: center; border-right: 1.5px solid #000000;">${row.sno}</td>
                                <td style="border-right: 1.5px solid #000000; font-weight: 700;">
                                    ${row.name.toUpperCase()}${row.sub_type ? ` / ${row.sub_type}` : ""} <br/>
                                    <span style="font-weight: 500; font-size: 12px; color: #475569;">(MyVideoInvites Subscription)</span>
                                </td>
                                <td style="text-align: center; border-right: 1.5px solid #000000;">${row.sac}</td>
                                <td style="text-align: center; border-right: 1.5px solid #000000;">${row.qty}</td>
                                <td style="text-align: right; padding-right: 8px; font-weight: 700;">${row.total}</td>
                            </tr>
                        `).join("")}
                        <!-- Empty spacing row to push table down and keep vertical borders -->
                        ${data.isGstApplicable ? `
                        <tr style="height: 240px;">
                            <td style="border-right: 1.5px solid #000000;"></td>
                            <td style="border-right: 1.5px solid #000000;"></td>
                            <td style="border-right: 1.5px solid #000000;"></td>
                            <td style="border-right: 1.5px solid #000000;"></td>
                            <td style="border-right: 1.5px solid #000000;"></td>
                            <td style="border-right: 1.5px solid #000000;"></td>
                            <td></td>
                        </tr>
                        <tr class="subtotal-bar">
                            <td colspan="3" style="border-top: 1.5px solid #000000; border-right: 1.5px solid #000000; font-weight: 700; text-transform: uppercase;">Subtotal</td>
                            <td style="text-align: center; border-top: 1.5px solid #000000; border-right: 1.5px solid #000000; font-weight: 700;">${data.totalQty}</td>
                            <td style="border-top: 1.5px solid #000000; border-right: 1.5px solid #000000;"></td>
                            <td style="text-align: right; border-top: 1.5px solid #000000; border-right: 1.5px solid #000000; padding-right: 8px; font-weight: 700;">${data.totalTaxFormatted}</td>
                            <td style="text-align: right; border-top: 1.5px solid #000000; padding-right: 8px; font-weight: 700;">${data.totalAmountFormatted}</td>
                        </tr>
                        ` : `
                        <tr style="height: 240px;">
                            <td style="border-right: 1.5px solid #000000;"></td>
                            <td style="border-right: 1.5px solid #000000;"></td>
                            <td style="border-right: 1.5px solid #000000;"></td>
                            <td style="border-right: 1.5px solid #000000;"></td>
                            <td></td>
                        </tr>
                        <tr class="subtotal-bar">
                            <td colspan="3" style="border-top: 1.5px solid #000000; border-right: 1.5px solid #000000; font-weight: 700; text-transform: uppercase;">Subtotal</td>
                            <td style="text-align: center; border-top: 1.5px solid #000000; border-right: 1.5px solid #000000; font-weight: 700;">${data.totalQty}</td>
                            <td style="text-align: right; border-top: 1.5px solid #000000; padding-right: 8px; font-weight: 700;">${data.totalAmountFormatted}</td>
                        </tr>
                        `}
                    </tbody>
                </table>
                
                <div class="bottom-section">
                    <div class="bottom-left">
                        <div style="font-size: 11px; color: #555555; line-height: 1.5;">
                            <strong>MyVideoInvites</strong> is an online video invitation platform.<br/>
                            Thank you for your business!
                        </div>
                    </div>
                    <div class="bottom-right">
                        <table style="width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 8px;">
                            ${data.isGstApplicable ? `
                            <tr>
                                <td style="padding: 4px 0; text-align: left; color: #333333;">Taxable Amount</td>
                                <td style="padding: 4px 0; text-align: right; font-weight: 600; color: #000000;">${data.taxable}</td>
                            </tr>
                            <tr>
                                <td style="padding: 4px 0; text-align: left; color: #333333;">CGST @9%</td>
                                <td style="padding: 4px 0; text-align: right; font-weight: 600; color: #000000;">${data.cgst}</td>
                            </tr>
                            <tr>
                                <td style="padding: 4px 0; text-align: left; color: #333333;">SGST @9%</td>
                                <td style="padding: 4px 0; text-align: right; font-weight: 600; color: #000000;">${data.sgst}</td>
                            </tr>
                            ` : ""}
                            <tr>
                                <td style="padding: 6px 0; text-align: left; font-size: 14px; font-weight: 700;">Total Amount</td>
                                <td style="padding: 6px 0; text-align: right; font-size: 14px; font-weight: 700;">${data.totalAmountFormatted}</td>
                            </tr>   
                        </table>
                        
                        <div class="words-section">
                            <div class="words-title">Total Amount (in words)</div>
                            <div class="words-value">${data.amountWords}</div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="footer-banner">
                <div style="display: flex; justify-content: space-between; align-items: center; width: 100%; border-top: 1px dashed #cccccc; padding-top: 12px; margin-top: 10px; gap: 8px;">
                    ${data.isGstApplicable && item.company_name ? `
                        <div style="font-family:'Poppins', sans-serif; font-size: 18px; font-weight: 800; color: #000000; flex-shrink: 0;">
                            ${companyName}
                        </div>
                    ` : `
                        <img src="/logo/logo.svg" alt="${companyName}" style="height: 40px; width: auto; object-fit: contain; flex-shrink: 0;" />
                    `}
                    <div style="font-size: 10.5px; color: #555555; text-align: right; font-weight: 500; white-space: nowrap; flex-shrink: 0;">
                        For support: <a href="tel:${companyPhone.replace(/\s+/g, '')}" target="_blank" style="color: #000000; text-decoration: none; font-weight: 700;">Mobile No: ${companyPhone}</a> | <a href="mailto:${companyEmail}" target="_blank" style="color: #000000; text-decoration: none; font-weight: 700;">Email: ${companyEmail}</a> | visit <a href="${companyWebsite}" target="_blank" style="color: #000000; text-decoration: none; font-weight: 700;">${companyWebsiteDisplay}</a>
                    </div>
                </div>
            </div>
        </div>
    `;

    const balanceDueAmount = toNumber(item.amount);
    const taxableAmount = isGstApplicable ? balanceDueAmount / 1.18 : balanceDueAmount;
    const gstEachValue = isGstApplicable ? taxableAmount * 0.09 : 0;
    const totalGstValue = isGstApplicable ? gstEachValue * 2 : 0;

    const subType = (item as unknown as { sub_type?: string }).sub_type || item.validity || "";

    const customerDetails = {
        name: userBase?.user?.name || "Customer",
        email: userBase?.user?.email || "",
        phone: userBase?.user?.number || userBase?.user?.contact_no || "",
        state: (userBase as unknown as { ipData?: { region?: string } })?.ipData?.region || "Gujarat",
    };

    const invoiceNoFormatted = item.invoice_no || (item.transaction_id ? `#${item.transaction_id}` : "---");

    const invoicePayload = {
        invoiceNo: invoiceNoFormatted,
        invoiceDate: formatDate(item.purchase_date),
        amountWords: amountToWords(balanceDueAmount),
        taxable: formatNumberIndian(taxableAmount, true, true),
        cgst: formatNumberIndian(gstEachValue, true, false),
        sgst: formatNumberIndian(gstEachValue, true, false),
        totalQty: 1,
        totalTaxFormatted: formatNumberIndian(totalGstValue, true, false),
        totalAmountFormatted: formatNumberIndian(balanceDueAmount, true, false),
        isGstApplicable,
        itemRows: [
            {
                sno: "1",
                name: item.package_name || "SUBSCRIPTION",
                sub_type: subType,
                sac: "998313",
                qty: "1 PCS",
                rate: formatNumberIndian(taxableAmount, false, true),
                taxVal: formatNumberIndian(totalGstValue, false, false),
                taxPct: "18%",
                total: formatNumberIndian(balanceDueAmount, false, false),
            },
        ],
        customer: customerDetails,
    };

    const htmlData = invoiceHtml(invoicePayload);

    const container = document.createElement("div");
    container.style.position = "fixed";
    container.style.left = "-9999px";
    container.style.top = "0";
    container.style.width = "794px"; // A4 at ~96 DPI
    container.innerHTML = htmlData;
    document.body.appendChild(container);

    try {
        const canvas = await html2canvas(container, { scale: 2, useCORS: true, logging: false, windowWidth: 794 });
        const imgData = canvas.toDataURL("image/png");
        const imgProps = pdf.getImageProperties(imgData);
        const pdfWidth = pageWidth;
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

        if (pdfHeight > pageHeight) {
            const ratio = imgProps.width / imgProps.height;
            const adjHeight = pageHeight;
            const adjWidth = adjHeight * ratio;
            const xOffset = (pageWidth - adjWidth) / 2;
            pdf.addImage(imgData, "PNG", xOffset, 0, adjWidth, adjHeight, undefined, "FAST");
        } else {
            pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight, undefined, "FAST");
        }

        const targetHeight = pdfHeight > pageHeight ? pageHeight : pdfHeight;
        pdf.link(118, targetHeight - 11, 44, 6, { url: `mailto:${companyEmail}` });
        pdf.link(171, targetHeight - 11, 32, 6, { url: companyWebsite });

        pdf.save(`invoice-${item.invoice_no || item.transaction_id || "download"}.pdf`);
    } finally {
        document.body.removeChild(container);
    }
};

