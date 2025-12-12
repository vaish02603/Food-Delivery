import React from 'react';
import './ReceiptModal.css';

const ReceiptModal = ({ open, onClose, order, onDownload }) => {
  if (!open || !order) return null;
  const { items, amount, address, date, userId } = order;
  const orderDate = new Date(date).toLocaleString('en-IN');

  return (
    <div className="receipt-backdrop" onClick={onClose}>
      <div className="receipt-modal" onClick={(e) => e.stopPropagation()}>
        <div id="receipt-root" className="receipt-card">
          <header className="receipt-header">
            <div>
              <h2>Paripurna Foods</h2>
              <p className="tagline">Where Health Meets Taste!</p>
            </div>
            <div className="receipt-meta">
              <p><b>Order ID:</b> {String(userId).slice(-8).toUpperCase()}</p>
              <p><b>Date:</b> {orderDate}</p>
            </div>
          </header>

          <section className="address">
            <h3>Delivery To</h3>
            <p>{address.firstName} {address.lastName}</p>
            <p>{address.street}</p>
            <p>{address.city}, {address.state} - {address.zipcode}</p>
            <p>{address.country}</p>
            <p>Phone: {address.phone}</p>
          </section>

          <section className="items">
            <div className="items-head">
              <span>Item</span>
              <span>Qty</span>
              <span>Price</span>
              <span>Subtotal</span>
            </div>
            <div className="divider" />
            {items.map((it, idx) => (
              <div className="item-row" key={idx}>
                <span>{it.name}</span>
                <span>{it.quantity}</span>
                <span>₹{it.price}</span>
                <span>₹{it.price * it.quantity}</span>
              </div>
            ))}
          </section>

          <section className="totals">
            <div>
              <span>Subtotal</span>
              <span>₹{amount - 2}</span>
            </div>
            <div>
              <span>Delivery</span>
              <span>₹2</span>
            </div>
            <div className="grand">
              <span>Total</span>
              <span>₹{amount}</span>
            </div>
          </section>

          <footer className="receipt-footer">
            <p>Thank you for your order! Your food will be delivered soon.</p>
          </footer>
        </div>

        <div className="actions">
          <button className="btn-outline" onClick={onClose}>Close</button>
          <button className="btn-primary" onClick={onDownload}>Download PDF</button>
        </div>
      </div>
    </div>
  );
};

export default ReceiptModal;
