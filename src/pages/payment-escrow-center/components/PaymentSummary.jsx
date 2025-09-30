import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const PaymentSummary = ({ 
  subtotal = 0, 
  taxRate = 0.08, 
  fees = [],
  discounts = [],
  currency = 'USD',
  onApplyPromo = () => {},
  onPaymentSubmit = () => {},
  selectedPaymentMethod = null,
  loading = false
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');

  // Calculate totals
  const taxAmount = subtotal * taxRate;
  const totalFees = fees.reduce((sum, fee) => sum + (fee.amount || 0), 0);
  const totalDiscounts = discounts.reduce((sum, discount) => sum + (discount.amount || 0), 0);
  const grandTotal = subtotal + taxAmount + totalFees - totalDiscounts;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency
    }).format(amount);
  };

  const handleApplyPromo = async () => {
    if (!promoCode.trim()) {
      setPromoError('Please enter a promo code');
      return;
    }

    try {
      setPromoError('');
      await onApplyPromo(promoCode);
      setPromoApplied(true);
    } catch (error) {
      setPromoError(error.message || 'Invalid promo code');
    }
  };

  const PaymentBreakdownItem = ({ label, amount, description, type = 'normal' }) => (
    <div className={`flex items-center justify-between py-2 ${
      type === 'total' ? 'border-t border-border pt-4 font-semibold text-lg' :
      type === 'subtotal' ? 'pb-2' : ''
    }`}>
      <div className="flex-1">
        <span className={`text-sm ${
          type === 'total' ? 'text-foreground font-semibold' : 'text-foreground'
        }`}>
          {label}
        </span>
        {description && (
          <p className="text-xs text-muted-foreground mt-1">{description}</p>
        )}
      </div>
      <span className={`${
        type === 'total' ? 'text-foreground font-bold text-lg' :
        type === 'fee' ? 'text-warning' :
        type === 'discount' ? 'text-success' :
        type === 'tax' ? 'text-muted-foreground' :
        'text-foreground'
      }`}>
        {type === 'discount' ? '-' : ''}{formatCurrency(Math.abs(amount))}
      </span>
    </div>
  );

  return (
    <div className="bg-card border border-border rounded-lg p-6 space-y-6">
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Icon name="Receipt" size={20} color="var(--color-primary)" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Payment Summary</h3>
          <p className="text-sm text-muted-foreground">Review your order details</p>
        </div>
      </div>

      {/* Payment Breakdown */}
      <div className="space-y-1">
        <PaymentBreakdownItem 
          label="Subtotal" 
          amount={subtotal} 
          type="subtotal"
        />

        {/* Fees */}
        {fees.map((fee, index) => (
          <PaymentBreakdownItem
            key={index}
            label={fee.name}
            amount={fee.amount}
            description={fee.description}
            type="fee"
          />
        ))}

        {/* Tax */}
        {taxRate > 0 && (
          <PaymentBreakdownItem
            label={`Tax (${(taxRate * 100).toFixed(1)}%)`}
            amount={taxAmount}
            type="tax"
          />
        )}

        {/* Discounts */}
        {discounts.map((discount, index) => (
          <PaymentBreakdownItem
            key={index}
            label={discount.name}
            amount={discount.amount}
            description={discount.description}
            type="discount"
          />
        ))}

        {/* Total */}
        <PaymentBreakdownItem
          label="Total"
          amount={grandTotal}
          type="total"
        />
      </div>

      {/* Promo Code */}
      <div className="border-t border-border pt-4">
        <h4 className="text-sm font-medium text-foreground mb-3">Promo Code</h4>
        <div className="flex space-x-2">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Enter promo code"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
              disabled={promoApplied}
            />
            {promoError && (
              <p className="text-xs text-error mt-1">{promoError}</p>
            )}
            {promoApplied && (
              <p className="text-xs text-success mt-1 flex items-center">
                <Icon name="CheckCircle" size={12} className="mr-1" />
                Promo code applied successfully
              </p>
            )}
          </div>
          <Button
            variant="outline"
            onClick={handleApplyPromo}
            disabled={promoApplied || !promoCode.trim()}
          >
            Apply
          </Button>
        </div>
      </div>

      {/* Payment Method Selection Display */}
      {selectedPaymentMethod && (
        <div className="border-t border-border pt-4">
          <h4 className="text-sm font-medium text-foreground mb-3">Payment Method</h4>
          <div className="flex items-center space-x-3 p-3 border border-border rounded-lg">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Icon 
                name={
                  selectedPaymentMethod.type === 'card' ? 'CreditCard' :
                  selectedPaymentMethod.type === 'bank' ? 'Building2' :
                  selectedPaymentMethod.type === 'paypal' ? 'Wallet' :
                  selectedPaymentMethod.type === 'crypto' ? 'Bitcoin' :
                  'CreditCard'
                } 
                size={16} 
                color="var(--color-primary)" 
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">
                {selectedPaymentMethod.type === 'card' && `•••• •••• •••• ${selectedPaymentMethod.last4}`}
                {selectedPaymentMethod.type === 'bank' && `${selectedPaymentMethod.bankName} •••••${selectedPaymentMethod.last4}`}
                {selectedPaymentMethod.type === 'paypal' && selectedPaymentMethod.email}
              </p>
              <p className="text-xs text-muted-foreground">
                {selectedPaymentMethod.nickname || 
                 (selectedPaymentMethod.type === 'card' ? `${selectedPaymentMethod.brand} ending in ${selectedPaymentMethod.last4}` :
                  selectedPaymentMethod.type === 'bank' ? selectedPaymentMethod.bankName :
                  selectedPaymentMethod.type === 'paypal' ? 'PayPal Account' : 'Payment Method')}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Security Notice */}
      <div className="border-t border-border pt-4">
        <div className="flex items-start space-x-3 p-3 bg-muted/30 rounded-lg">
          <Icon name="Shield" size={16} color="var(--color-success)" />
          <div>
            <p className="text-xs font-medium text-foreground">Secure Payment</p>
            <p className="text-xs text-muted-foreground">
              Your payment information is encrypted and secure. We use industry-standard SSL protection.
            </p>
          </div>
        </div>
      </div>

      {/* Payment Actions */}
      <div className="space-y-3">
        <Button
          variant="default"
          fullWidth
          size="lg"
          onClick={onPaymentSubmit}
          disabled={!selectedPaymentMethod || loading || grandTotal <= 0}
          loading={loading}
        >
          {loading ? 'Processing...' : `Pay ${formatCurrency(grandTotal)}`}
        </Button>
        
        <div className="text-center">
          <p className="text-xs text-muted-foreground">
            By clicking "Pay", you agree to our{' '}
            <button className="text-primary hover:underline">Terms of Service</button>
            {' '}and{' '}
            <button className="text-primary hover:underline">Privacy Policy</button>
          </p>
        </div>
      </div>

      {/* Additional Payment Options */}
      <div className="border-t border-border pt-4">
        <h4 className="text-sm font-medium text-foreground mb-3">Other Options</h4>
        <div className="space-y-2">
          <Button variant="outline" fullWidth size="sm" iconName="Calendar" onClick={() => alert('Schedule Payment - Coming Soon!')}>
            Schedule Payment
          </Button>
          <Button variant="outline" fullWidth size="sm" iconName="Split" onClick={() => alert('Split Payment - Coming Soon!')}>
            Split Payment
          </Button>
          <Button variant="outline" fullWidth size="sm" iconName="Repeat" onClick={() => alert('Recurring Payment - Coming Soon!')}>
            Set up Recurring Payment
          </Button>
        </div>
      </div>

      {/* Payment Timeline Estimate */}
      <div className="border-t border-border pt-4">
        <h4 className="text-sm font-medium text-foreground mb-3">Processing Time</h4>
        <div className="space-y-2 text-xs text-muted-foreground">
          {selectedPaymentMethod?.type === 'card' && (
            <p>• Credit/Debit Card: Instant processing</p>
          )}
          {selectedPaymentMethod?.type === 'bank' && (
            <p>• Bank Transfer: 1-3 business days</p>
          )}
          {selectedPaymentMethod?.type === 'paypal' && (
            <p>• PayPal: Instant processing</p>
          )}
          {selectedPaymentMethod?.type === 'crypto' && (
            <p>• Cryptocurrency: 10-60 minutes (network dependent)</p>
          )}
          {!selectedPaymentMethod && (
            <p>Select a payment method to see processing times</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentSummary;