import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import PaymentMethodCard from '../payment-escrow-center/components/PaymentMethodCard';
import PaymentMethodModal from '../payment-escrow-center/components/PaymentMethodModal';
import PaymentSummary from '../payment-escrow-center/components/PaymentSummary';

const PaymentCheckout = () => {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('pm_1');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethods, setPaymentMethods] = useState([
    {
      id: 'pm_1',
      type: 'card',
      brand: 'visa',
      last4: '4242',
      expiryMonth: '12',
      expiryYear: '2025',
      isDefault: true,
      nickname: 'Primary Card'
    },
    {
      id: 'pm_2',
      type: 'card',
      brand: 'mastercard',
      last4: '8888',
      expiryMonth: '08',
      expiryYear: '2026',
      isDefault: false,
      nickname: 'Business Card'
    },
    {
      id: 'pm_3',
      type: 'bank',
      bankName: 'Chase Bank',
      last4: '1234',
      routingNumber: '021000021',
      isDefault: false
    },
    {
      id: 'pm_4',
      type: 'paypal',
      email: 'john.doe@email.com',
      isDefault: false
    }
  ]);

  // Sample order data
  const [orderData, setOrderData] = useState({
    subtotal: 2500.00,
    fees: [
      { name: 'Platform Service Fee', amount: 125.00, description: '5% of subtotal' },
      { name: 'Processing Fee', amount: 30.00, description: 'Payment processing' }
    ],
    discounts: [],
    taxRate: 0.08,
    currency: 'USD'
  });

  const [loading, setLoading] = useState(false);
  const [paymentStep, setPaymentStep] = useState('select'); // select, review, processing, complete

  const handlePaymentMethodSelect = (methodId) => {
    setSelectedPaymentMethod(methodId);
  };

  const handleAddPaymentMethod = (newMethod) => {
    setPaymentMethods(prev => {
      const updatedMethods = [...prev, newMethod];
      // If this is set as default, update other methods
      if (newMethod.setAsDefault) {
        return updatedMethods.map(method => ({
          ...method,
          isDefault: method.id === newMethod.id
        }));
      }
      return updatedMethods;
    });
    setSelectedPaymentMethod(newMethod.id);
  };

  const handleEditPaymentMethod = (methodId) => {
    console.log('Edit payment method:', methodId);
    // Implement edit functionality
  };

  const handleDeletePaymentMethod = (methodId) => {
    setPaymentMethods(prev => prev.filter(method => method.id !== methodId));
    if (selectedPaymentMethod === methodId) {
      setSelectedPaymentMethod(paymentMethods[0]?.id || null);
    }
  };

  const handleApplyPromo = async (promoCode) => {
    // Simulate promo code validation
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const validPromoCodes = {
      'WELCOME10': { name: 'Welcome Discount', amount: 250.00, description: '10% off your first order' },
      'SAVE5': { name: 'Save 5%', amount: 125.00, description: '5% discount' },
      'FREELANCER20': { name: 'Freelancer Special', amount: 500.00, description: '20% off for freelancers' }
    };

    if (validPromoCodes[promoCode]) {
      setOrderData(prev => ({
        ...prev,
        discounts: [...prev.discounts.filter(d => !d.isPromo), { ...validPromoCodes[promoCode], isPromo: true }]
      }));
    } else {
      throw new Error('Invalid promo code');
    }
  };

  const handlePaymentSubmit = async () => {
    setLoading(true);
    setPaymentStep('processing');

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 3000));
      setPaymentStep('complete');
    } catch (error) {
      console.error('Payment failed:', error);
      setPaymentStep('select');
    } finally {
      setLoading(false);
    }
  };

  const selectedMethod = paymentMethods.find(method => method.id === selectedPaymentMethod);

  const renderPaymentSuccess = () => (
    <div className="max-w-2xl mx-auto text-center py-12">
      <div className="mb-6">
        <div className="w-20 h-20 mx-auto bg-success/10 rounded-full flex items-center justify-center">
          <Icon name="CheckCircle" size={48} color="var(--color-success)" />
        </div>
      </div>
      <h2 className="text-2xl font-bold text-foreground mb-4">Payment Successful!</h2>
      <p className="text-muted-foreground mb-8">
        Your payment has been processed successfully. You will receive a confirmation email shortly.
      </p>
      <div className="space-y-4">
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-muted-foreground">Transaction ID</span>
            <span className="font-mono text-foreground">TXN-{Date.now()}</span>
          </div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-muted-foreground">Amount Paid</span>
            <span className="font-semibold text-foreground">
              ${(orderData.subtotal + (orderData.subtotal * orderData.taxRate) + 
                orderData.fees.reduce((sum, fee) => sum + fee.amount, 0) - 
                orderData.discounts.reduce((sum, discount) => sum + discount.amount, 0)).toLocaleString()}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Payment Method</span>
            <span className="text-foreground">
              {selectedMethod?.type === 'card' && `•••• ${selectedMethod.last4}`}
              {selectedMethod?.type === 'bank' && selectedMethod.bankName}
              {selectedMethod?.type === 'paypal' && 'PayPal'}
            </span>
          </div>
        </div>
        <div className="flex space-x-4">
          <Button variant="default" iconName="Download">
            Download Receipt
          </Button>
          <Button variant="outline" iconName="ArrowLeft" onClick={() => {
            if (window.history.length > 1) {
              window.history.back();
            } else {
              window.location.href = '/payment-escrow-center';
            }
          }}>
            Back to Dashboard
          </Button>
        </div>
      </div>
    </div>
  );

  const renderPaymentProcessing = () => (
    <div className="max-w-2xl mx-auto text-center py-12">
      <div className="mb-6">
        <div className="w-20 h-20 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
          <Icon name="Loader" size={48} color="var(--color-primary)" className="animate-spin" />
        </div>
      </div>
      <h2 className="text-2xl font-bold text-foreground mb-4">Processing Payment</h2>
      <p className="text-muted-foreground mb-8">
        Please wait while we process your payment. This may take a few moments.
      </p>
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-2 h-2 bg-success rounded-full"></div>
          <span className="text-foreground">Payment method verified</span>
        </div>
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
          <span className="text-foreground">Processing transaction</span>
        </div>
        <div className="flex items-center space-x-3">
          <div className="w-2 h-2 bg-muted rounded-full"></div>
          <span className="text-muted-foreground">Sending confirmation</span>
        </div>
      </div>
    </div>
  );

  const renderPaymentForm = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Payment Methods */}
      <div className="lg:col-span-2 space-y-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-4">Select Payment Method</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {paymentMethods.map((method) => (
              <PaymentMethodCard
                key={method.id}
                method={method}
                isSelected={selectedPaymentMethod === method.id}
                onSelect={handlePaymentMethodSelect}
                onEdit={handleEditPaymentMethod}
                onDelete={handleDeletePaymentMethod}
              />
            ))}
          </div>
          <Button 
            variant="outline" 
            iconName="Plus" 
            iconPosition="left"
            onClick={() => setShowPaymentModal(true)}
          >
            Add New Payment Method
          </Button>
        </div>

        {/* Billing Information */}
        {selectedMethod && (
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Billing Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                <input
                  type="email"
                  defaultValue="john.doe@email.com"
                  className="w-full px-3 py-2 border border-border rounded-lg bg-card text-foreground focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
                <input
                  type="tel"
                  defaultValue="+1 (555) 123-4567"
                  className="w-full px-3 py-2 border border-border rounded-lg bg-card text-foreground focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
            </div>
          </div>
        )}

        {/* Order Details */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Order Details</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name="Code" size={20} color="var(--color-primary)" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Web Development Project</p>
                  <p className="text-sm text-muted-foreground">Full-stack application development</p>
                </div>
              </div>
              <span className="font-medium text-foreground">${orderData.subtotal.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Summary */}
      <div className="lg:col-span-1">
        <PaymentSummary
          subtotal={orderData.subtotal}
          taxRate={orderData.taxRate}
          fees={orderData.fees}
          discounts={orderData.discounts}
          currency={orderData.currency}
          selectedPaymentMethod={selectedMethod}
          onApplyPromo={handleApplyPromo}
          onPaymentSubmit={handlePaymentSubmit}
          loading={loading}
        />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-2">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Icon name="CreditCard" size={24} color="var(--color-primary)" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Secure Checkout</h1>
                <p className="text-muted-foreground">
                  Complete your payment securely and quickly
                </p>
              </div>
            </div>
            
            {/* Progress Indicator */}
            <div className="flex items-center space-x-4 mt-6">
              <div className={`flex items-center space-x-2 ${
                paymentStep === 'select' ? 'text-primary' : 
                paymentStep === 'complete' ? 'text-success' : 'text-muted-foreground'
              }`}>
                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                  paymentStep === 'select' ? 'border-primary bg-primary text-white' :
                  paymentStep === 'complete' ? 'border-success bg-success text-white' :
                  'border-muted-foreground'
                }`}>
                  {paymentStep === 'complete' ? 
                    <Icon name="Check" size={16} /> : 
                    <span className="text-sm font-medium">1</span>
                  }
                </div>
                <span className="font-medium">Payment Method</span>
              </div>
              <div className={`w-8 h-1 ${
                paymentStep === 'processing' || paymentStep === 'complete' ? 'bg-primary' : 'bg-muted'
              }`} />
              <div className={`flex items-center space-x-2 ${
                paymentStep === 'processing' ? 'text-primary' : 
                paymentStep === 'complete' ? 'text-success' : 'text-muted-foreground'
              }`}>
                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                  paymentStep === 'processing' ? 'border-primary bg-primary text-white' :
                  paymentStep === 'complete' ? 'border-success bg-success text-white' :
                  'border-muted-foreground'
                }`}>
                  {paymentStep === 'complete' ? 
                    <Icon name="Check" size={16} /> : 
                    <span className="text-sm font-medium">2</span>
                  }
                </div>
                <span className="font-medium">Processing</span>
              </div>
              <div className={`w-8 h-1 ${
                paymentStep === 'complete' ? 'bg-success' : 'bg-muted'
              }`} />
              <div className={`flex items-center space-x-2 ${
                paymentStep === 'complete' ? 'text-success' : 'text-muted-foreground'
              }`}>
                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                  paymentStep === 'complete' ? 'border-success bg-success text-white' :
                  'border-muted-foreground'
                }`}>
                  {paymentStep === 'complete' ? 
                    <Icon name="Check" size={16} /> : 
                    <span className="text-sm font-medium">3</span>
                  }
                </div>
                <span className="font-medium">Complete</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8">
            {paymentStep === 'select' && renderPaymentForm()}
            {paymentStep === 'processing' && renderPaymentProcessing()}
            {paymentStep === 'complete' && renderPaymentSuccess()}
          </div>
        </div>
      </main>

      {/* Payment Method Modal */}
      <PaymentMethodModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        onAddMethod={handleAddPaymentMethod}
      />
    </div>
  );
};

export default PaymentCheckout;