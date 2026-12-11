// LOCAL TEST ONLY: no real payment, no tracking.
window.fbq = function () {};
window.gtag = function () {};
window.Razorpay = function (options) {
  this.on = function () {};
  this.close = function () {};
  this.open = function () {
    var ok = confirm('LOCAL TEST MODE\nKoi paisa nahi kapay. Payment success ganvu?');
    if (ok) {
      setTimeout(function () {
        options.handler({ razorpay_payment_id: 'pay_LOCALTEST', razorpay_order_id: options.order_id, razorpay_signature: 'local' });
      }, 300);
    } else if (options.modal && options.modal.ondismiss) {
      options.modal.ondismiss();
    }
  };
};
