import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

/**
 * Generate a text receipt for an order
 * @param {Object} orderData - The order data containing items, amount, address, etc.
 * @returns {string} - The receipt content as text
 */
export const generateTextReceipt = (orderData) => {
  const { items, amount, address, date } = orderData;
  const orderDate = new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  let receipt = `===============================
        FOOD ORDER RECEIPT
===============================

Order Date: ${orderDate}
Order ID: ${orderData.userId.slice(-8).toUpperCase()}

DELIVERY ADDRESS:
${address.firstName} ${address.lastName}
${address.street}
${address.city}, ${address.state} - ${address.zipcode}
${address.country}
Phone: ${address.phone}

===============================
         ORDER DETAILS
===============================

`;

  items.forEach((item, index) => {
    receipt += `${index + 1}. ${item.name}\n`;
    receipt += `   Quantity: ${item.quantity}\n`;
    receipt += `   Price: ₹${item.price}\n`;
    receipt += `   Subtotal: ₹${item.price * item.quantity}\n\n`;
  });

  receipt += `===============================
        PAYMENT SUMMARY
===============================

Subtotal: ₹${amount - 2}
Delivery Fee: ₹2
===============================
TOTAL: ₹${amount}
===============================

Thank you for your order!
Your food will be delivered soon.

** This is a demo receipt - No payment required **

`;

  return receipt;
};

/**
 * Generate and download a PDF receipt for an order
 * @param {Object} orderData - The order data containing items, amount, address, etc.
 */
export const downloadPDFReceipt = (orderData) => {
  const { items, amount, address, date } = orderData;
  const orderDate = new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const doc = new jsPDF();

  // Header
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text('FOOD ORDER RECEIPT', 20, 30);

  // Order details
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text(`Order Date: ${orderDate}`, 20, 50);
  doc.text(`Order ID: ${orderData.userId.slice(-8).toUpperCase()}`, 20, 60);

  // Delivery Address
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('DELIVERY ADDRESS:', 20, 80);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`${address.firstName} ${address.lastName}`, 20, 95);
  doc.text(`${address.street}`, 20, 105);
  doc.text(`${address.city}, ${address.state} - ${address.zipcode}`, 20, 115);
  doc.text(`${address.country}`, 20, 125);
  doc.text(`Phone: ${address.phone}`, 20, 135);

  // Order Items Header
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('ORDER DETAILS:', 20, 155);

  let yPosition = 170;
  items.forEach((item, index) => {
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`${index + 1}. ${item.name}`, 20, yPosition);
    yPosition += 10;
    doc.text(`   Quantity: ${item.quantity}`, 20, yPosition);
    yPosition += 10;
    doc.text(`   Price: ₹${item.price}`, 20, yPosition);
    yPosition += 10;
    doc.text(`   Subtotal: ₹${item.price * item.quantity}`, 20, yPosition);
    yPosition += 15;
  });

  // Payment Summary
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('PAYMENT SUMMARY:', 20, yPosition);

  yPosition += 15;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Subtotal: ₹${amount - 2}`, 20, yPosition);
  yPosition += 10;
  doc.text(`Delivery Fee: ₹2`, 20, yPosition);
  yPosition += 15;

  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text(`TOTAL: ₹${amount}`, 20, yPosition);
  yPosition += 20;

  // Footer
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('Thank you for your order!', 20, yPosition);
  yPosition += 10;
  doc.text('Your food will be delivered soon.', 20, yPosition);
  yPosition += 15;
  doc.text('** This is a demo receipt - No payment required **', 20, yPosition);

  // Save the PDF
  doc.save(`receipt-${orderData.userId.slice(-8).toUpperCase()}.pdf`);
};

/**
 * Generate and download a text receipt for an order
 * @param {Object} orderData - The order data containing items, amount, address, etc.
 */
export const downloadTextReceipt = (orderData) => {
  const receiptContent = generateTextReceipt(orderData);

  // Create a blob with the receipt content
  const blob = new Blob([receiptContent], { type: 'text/plain' });

  // Create a download link
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `receipt-${orderData.userId.slice(-8).toUpperCase()}.txt`;

  // Trigger the download
  document.body.appendChild(link);
  link.click();

  // Clean up
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};

/**
 * Capture a DOM element and download a nicely formatted PDF
 * Useful to export the styled modal as a PDF identical to what user sees
 * @param {string} elementId - DOM id to capture
 * @param {string} filename - filename to save
 */
export const downloadPDFFromElement = async (elementId, filename = 'receipt.pdf') => {
  const node = document.getElementById(elementId);
  if (!node) return;

  const canvas = await html2canvas(node, {
    useCORS: true,
    backgroundColor: '#ffffff',
    scale: window.devicePixelRatio || 2,
  });

  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();

  const imgWidth = pdfWidth;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;

  let heightLeft = imgHeight;
  let position = 0;

  // Add first page
  pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
  heightLeft -= pdfHeight;

  // Add extra pages if content is longer than one page
  while (heightLeft > 0) {
    position = heightLeft - imgHeight; // move up for next slice
    pdf.addPage();
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
    heightLeft -= pdfHeight;
  }

  pdf.save(filename);
};
