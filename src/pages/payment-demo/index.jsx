import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import PaymentMethodCard from '../payment-escrow-center/components/PaymentMethodCard';
import PaymentMethodModal from '../payment-escrow-center/components/PaymentMethodModal';
import PaymentSummary from '../payment-escrow-center/components/PaymentSummary';

const PaymentDemo = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState('demo_1');
  
  // Demo payment methods showcasing all types
  const [paymentMethods, setPaymentMethods] = useState([
    {
      id: 'demo_1',
      type: 'card',
      brand: 'visa',
      last4: '4242',
      expiryMonth: '12',
      expiryYear: '2025',
      isDefault: true,
      nickname: 'Primary Visa Card'
    },
    {
      id: 'demo_2',
      type: 'card',
      brand: 'mastercard',
      last4: '8888',
      expiryMonth: '08',
      expiryYear: '2026',
      isDefault: false,
      nickname: 'Business Mastercard'
    },
    {
      id: 'demo_3',
      type: 'bank',
      bankName: 'Chase Bank',
      last4: '1234',
      routingNumber: '021000021',
      isDefault: false,
      accountType: 'checking'
    },
    {
      id: 'demo_4',
      type: 'paypal',
      email: 'demo@freelancehub.com',
      isDefault: false
    },
    {
      id: 'demo_5',
      type: 'crypto',
      cryptoType: 'bitcoin',
      walletAddress: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
      isDefault: false
    },
    {
      id: 'demo_6',
      type: 'digital_wallet',
      walletType: 'apple_pay',
      phoneNumber: '+1 (555) 123-4567',
      isDefault: false
    },
    {
      id: 'demo_7',
      type: 'wire',
      wireBankName: 'International Bank',
      wireSwiftCode: 'CHASUS33',
      wireAccountNumber: '9876543210',
      isDefault: false
    }
  ]);

  const handleAddMethod = (newMethod) => {
    setPaymentMethods(prev => [...prev, newMethod]);
  };

  const handleEdit = (methodId) => {
    alert(`Edit functionality for ${methodId} - This would open an edit modal`);
  };

  const handleDelete = (methodId) => {
    if (confirm('Are you sure you want to delete this payment method?')) {
      setPaymentMethods(prev => prev.filter(m => m.id !== methodId));
      if (selectedMethod === methodId) {
        setSelectedMethod(paymentMethods[0]?.id);
      }
    }
  };

  const demoOrderData = {
    subtotal: 3500.00,
    fees: [
      { name: 'Platform Service Fee', amount: 175.00, description: '5% of subtotal' },
      { name: 'Payment Processing Fee', amount: 35.00, description: 'Standard processing fee' }
    ],
    discounts: [
      { name: 'First Time User', amount: 350.00, description: '10% discount for new users' }
    ],
    taxRate: 0.08,
    currency: 'USD'
  };

  const handlePromoApply = async (promoCode) => {
    // Demo promo codes
    const promoCodes = {
      'DEMO10': { name: 'Demo Discount', amount: 350.00, description: '10% demo discount' },
      'WELCOME': { name: 'Welcome Bonus', amount: 525.00, description: '15% welcome discount' }
    };
    
    if (promoCodes[promoCode]) {
      return promoCodes[promoCode];
    }
    throw new Error('Invalid promo code. Try "DEMO10" or "WELCOME"');
  };

  const handlePaymentSubmit = () => {
    alert('Demo payment submitted! In a real app, this would process the payment.');
  };

  const selectedMethodData = paymentMethods.find(m => m.id === selectedMethod);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Icon name="CreditCard" size={32} color="var(--color-primary)" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-foreground">Payment System Demo</h1>
                <p className="text-lg text-muted-foreground">
                  Complete payment solution for FreelanceHub Pro
                </p>
              </div>
            </div>
            
            <div className="bg-card border border-border rounded-lg p-6 max-w-2xl mx-auto">
              <h2 className="text-xl font-semibold text-foreground mb-4">Features Included</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <Icon name="Check" size={16} color="var(--color-success)" />
                  <span>Credit/Debit Cards</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Check" size={16} color="var(--color-success)" />
                  <span>Bank Transfers</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Check" size={16} color="var(--color-success)" />
                  <span>PayPal Integration</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Check" size={16} color="var(--color-success)" />
                  <span>Cryptocurrency</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Check" size={16} color="var(--color-success)" />
                  <span>Digital Wallets</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Check" size={16} color="var(--color-success)" />
                  <span>Wire Transfers</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Check" size={16} color="var(--color-success)" />
                  <span>Tax Calculations</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Check" size={16} color="var(--color-success)" />
                  <span>Promo Codes</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Check" size={16} color="var(--color-success)" />
                  <span>Fee Management</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Payment Methods Demo */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Payment Methods</h2>
                <p className="text-muted-foreground mb-6">
                  All supported payment method types with complete functionality
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {paymentMethods.map((method) => (
                  <PaymentMethodCard
                    key={method.id}
                    method={method}
                    isSelected={selectedMethod === method.id}
                    onSelect={setSelectedMethod}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </div>

              <div className="flex space-x-4 mb-8">
                <Button
                  variant="default"
                  iconName="Plus"
                  iconPosition="left"
                  onClick={() => setShowModal(true)}
                >
                  Add New Payment Method
                </Button>
                <Button
                  variant="outline"
                  iconName="ArrowRight"
                  iconPosition="right"
                  onClick={() => {
                    try {
                      window.location.href = '/payment-checkout';
                    } catch (error) {
                      console.error('Navigation error:', error);
                      alert('Navigation to checkout page');
                    }
                  }}
                >
                  Go to Full Checkout
                </Button>
              </div>

              {/* Demo Features */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Try These Demo Features</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Add Payment Method</p>
                      <p className="text-sm text-muted-foreground">Click "Add New Payment Method" to see the comprehensive form</p>
                    </div>
                    <Button size="sm" onClick={() => setShowModal(true)}>Try It</Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Apply Promo Code</p>
                      <p className="text-sm text-muted-foreground">Use codes "DEMO10" or "WELCOME" in the payment summary</p>
                    </div>
                    <span className="text-sm font-mono bg-muted px-2 py-1 rounded">DEMO10</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Select Payment Methods</p>
                      <p className="text-sm text-muted-foreground">Click different payment method cards to see details update</p>
                    </div>
                    <Icon name="MousePointer" size={20} color="var(--color-muted-foreground)" />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Summary Demo */}
            <div className="lg:col-span-1">
              <PaymentSummary
                subtotal={demoOrderData.subtotal}
                taxRate={demoOrderData.taxRate}
                fees={demoOrderData.fees}
                discounts={demoOrderData.discounts}
                currency={demoOrderData.currency}
                selectedPaymentMethod={selectedMethodData}
                onApplyPromo={handlePromoApply}
                onPaymentSubmit={handlePaymentSubmit}
                loading={false}
              />
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-12 text-center">
            <div className="bg-card border border-border rounded-lg p-6 max-w-2xl mx-auto">
              <h3 className="text-lg font-semibold text-foreground mb-4">Explore More</h3>
              <div className="flex flex-wrap justify-center gap-4">
                <Button variant="outline" onClick={() => {
                  try {
                    window.location.href = '/payment-escrow-center';
                  } catch (error) {
                    console.error('Navigation error:', error);
                  }
                }}>
                  Payment & Escrow Center
                </Button>
                <Button variant="outline" onClick={() => {
                  try {
                    window.location.href = '/payment-checkout';
                  } catch (error) {
                    console.error('Navigation error:', error);
                  }
                }}>
                  Full Checkout Process
                </Button>
                <Button variant="outline" onClick={() => {
                  try {
                    window.location.href = '/';
                  } catch (error) {
                    console.error('Navigation error:', error);
                  }
                }}>
                  Back to Homepage
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Payment Method Modal */}
      <PaymentMethodModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onAddMethod={handleAddMethod}
      />
    </div>
  );
};

export default PaymentDemo;