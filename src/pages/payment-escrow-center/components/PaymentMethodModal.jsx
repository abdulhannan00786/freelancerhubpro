import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const PaymentMethodModal = ({ isOpen, onClose, onAddMethod }) => {
  const [selectedType, setSelectedType] = useState('card');
  const [formData, setFormData] = useState({
    // Card fields
    cardNumber: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: '',
    cardholderName: '',
    billingAddress: '',
    billingCity: '',
    billingState: '',
    billingZip: '',
    billingCountry: '',
    
    // Bank fields
    accountNumber: '',
    routingNumber: '',
    accountType: 'checking',
    bankName: '',
    accountHolderName: '',
    
    // PayPal fields
    email: '',
    
    // Crypto fields
    walletAddress: '',
    cryptoType: 'bitcoin',
    
    // Digital wallet fields
    walletType: 'apple_pay',
    phoneNumber: '',
    
    // Wire transfer fields
    wireAccountNumber: '',
    wireRoutingNumber: '',
    wireBankName: '',
    wireSwiftCode: '',
    wireIban: '',
    wireReference: '',
    
    // General fields
    nickname: '',
    setAsDefault: false
  });

  const paymentTypes = [
    { id: 'card', name: 'Credit/Debit Card', icon: 'CreditCard', description: 'Visa, Mastercard, Amex, Discover' },
    { id: 'bank', name: 'Bank Account', icon: 'Building2', description: 'Direct bank transfer (ACH)' },
    { id: 'paypal', name: 'PayPal', icon: 'Wallet', description: 'PayPal account' },
    { id: 'crypto', name: 'Cryptocurrency', icon: 'Bitcoin', description: 'Bitcoin, Ethereum, other crypto' },
    { id: 'digital_wallet', name: 'Digital Wallet', icon: 'Smartphone', description: 'Apple Pay, Google Pay, Samsung Pay' },
    { id: 'wire', name: 'Wire Transfer', icon: 'Send', description: 'International wire transfer' },
    { id: 'check', name: 'Check Payment', icon: 'FileText', description: 'Physical or digital check' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const paymentMethod = {
      id: `pm_${Date.now()}`,
      type: selectedType,
      ...formData,
      createdAt: new Date().toISOString()
    };
    onAddMethod(paymentMethod);
    onClose();
    // Reset form
    setFormData({});
    setSelectedType('card');
  };

  const renderCardForm = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-foreground mb-2">Card Number</label>
          <Input
            type="text"
            placeholder="1234 5678 9012 3456"
            value={formData.cardNumber}
            onChange={(e) => handleInputChange('cardNumber', e.target.value)}
            maxLength={19}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Expiry Month</label>
          <Input
            type="text"
            placeholder="MM"
            value={formData.expiryMonth}
            onChange={(e) => handleInputChange('expiryMonth', e.target.value)}
            maxLength={2}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Expiry Year</label>
          <Input
            type="text"
            placeholder="YYYY"
            value={formData.expiryYear}
            onChange={(e) => handleInputChange('expiryYear', e.target.value)}
            maxLength={4}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">CVV</label>
          <Input
            type="text"
            placeholder="123"
            value={formData.cvv}
            onChange={(e) => handleInputChange('cvv', e.target.value)}
            maxLength={4}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Cardholder Name</label>
          <Input
            type="text"
            placeholder="John Doe"
            value={formData.cardholderName}
            onChange={(e) => handleInputChange('cardholderName', e.target.value)}
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-foreground mb-2">Billing Address</label>
          <Input
            type="text"
            placeholder="123 Main St"
            value={formData.billingAddress}
            onChange={(e) => handleInputChange('billingAddress', e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">City</label>
          <Input
            type="text"
            placeholder="New York"
            value={formData.billingCity}
            onChange={(e) => handleInputChange('billingCity', e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">State</label>
          <Input
            type="text"
            placeholder="NY"
            value={formData.billingState}
            onChange={(e) => handleInputChange('billingState', e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">ZIP Code</label>
          <Input
            type="text"
            placeholder="10001"
            value={formData.billingZip}
            onChange={(e) => handleInputChange('billingZip', e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Country</label>
          <Input
            type="text"
            placeholder="USA"
            value={formData.billingCountry}
            onChange={(e) => handleInputChange('billingCountry', e.target.value)}
          />
        </div>
      </div>
    </div>
  );

  const renderBankForm = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Bank Name</label>
          <Input
            type="text"
            placeholder="Chase Bank"
            value={formData.bankName}
            onChange={(e) => handleInputChange('bankName', e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Account Holder Name</label>
          <Input
            type="text"
            placeholder="John Doe"
            value={formData.accountHolderName}
            onChange={(e) => handleInputChange('accountHolderName', e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Account Number</label>
          <Input
            type="text"
            placeholder="1234567890"
            value={formData.accountNumber}
            onChange={(e) => handleInputChange('accountNumber', e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Routing Number</label>
          <Input
            type="text"
            placeholder="021000021"
            value={formData.routingNumber}
            onChange={(e) => handleInputChange('routingNumber', e.target.value)}
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-foreground mb-2">Account Type</label>
          <select
            value={formData.accountType}
            onChange={(e) => handleInputChange('accountType', e.target.value)}
            className="w-full px-3 py-2 border border-border rounded-lg bg-card text-foreground focus:ring-2 focus:ring-primary/20 focus:border-primary"
          >
            <option value="checking">Checking</option>
            <option value="savings">Savings</option>
            <option value="business">Business</option>
          </select>
        </div>
      </div>
    </div>
  );

  const renderPayPalForm = () => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">PayPal Email</label>
        <Input
          type="email"
          placeholder="john.doe@email.com"
          value={formData.email}
          onChange={(e) => handleInputChange('email', e.target.value)}
        />
      </div>
    </div>
  );

  const renderCryptoForm = () => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Cryptocurrency Type</label>
        <select
          value={formData.cryptoType}
          onChange={(e) => handleInputChange('cryptoType', e.target.value)}
          className="w-full px-3 py-2 border border-border rounded-lg bg-card text-foreground focus:ring-2 focus:ring-primary/20 focus:border-primary"
        >
          <option value="bitcoin">Bitcoin (BTC)</option>
          <option value="ethereum">Ethereum (ETH)</option>
          <option value="litecoin">Litecoin (LTC)</option>
          <option value="ripple">Ripple (XRP)</option>
          <option value="cardano">Cardano (ADA)</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Wallet Address</label>
        <Input
          type="text"
          placeholder="1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa"
          value={formData.walletAddress}
          onChange={(e) => handleInputChange('walletAddress', e.target.value)}
        />
      </div>
    </div>
  );

  const renderDigitalWalletForm = () => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Digital Wallet Type</label>
        <select
          value={formData.walletType}
          onChange={(e) => handleInputChange('walletType', e.target.value)}
          className="w-full px-3 py-2 border border-border rounded-lg bg-card text-foreground focus:ring-2 focus:ring-primary/20 focus:border-primary"
        >
          <option value="apple_pay">Apple Pay</option>
          <option value="google_pay">Google Pay</option>
          <option value="samsung_pay">Samsung Pay</option>
          <option value="amazon_pay">Amazon Pay</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
        <Input
          type="tel"
          placeholder="+1 (555) 123-4567"
          value={formData.phoneNumber}
          onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
        />
      </div>
    </div>
  );

  const renderWireForm = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Bank Name</label>
          <Input
            type="text"
            placeholder="International Bank"
            value={formData.wireBankName}
            onChange={(e) => handleInputChange('wireBankName', e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Account Number</label>
          <Input
            type="text"
            placeholder="1234567890"
            value={formData.wireAccountNumber}
            onChange={(e) => handleInputChange('wireAccountNumber', e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Routing Number</label>
          <Input
            type="text"
            placeholder="021000021"
            value={formData.wireRoutingNumber}
            onChange={(e) => handleInputChange('wireRoutingNumber', e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">SWIFT Code</label>
          <Input
            type="text"
            placeholder="CHASUS33"
            value={formData.wireSwiftCode}
            onChange={(e) => handleInputChange('wireSwiftCode', e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">IBAN (Optional)</label>
          <Input
            type="text"
            placeholder="GB33BUKB20201555555555"
            value={formData.wireIban}
            onChange={(e) => handleInputChange('wireIban', e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Reference</label>
          <Input
            type="text"
            placeholder="Payment reference"
            value={formData.wireReference}
            onChange={(e) => handleInputChange('wireReference', e.target.value)}
          />
        </div>
      </div>
    </div>
  );

  const renderFormFields = () => {
    switch (selectedType) {
      case 'card':
        return renderCardForm();
      case 'bank':
        return renderBankForm();
      case 'paypal':
        return renderPayPalForm();
      case 'crypto':
        return renderCryptoForm();
      case 'digital_wallet':
        return renderDigitalWalletForm();
      case 'wire':
        return renderWireForm();
      case 'check':
        return (
          <div className="text-center py-8">
            <Icon name="FileText" size={48} color="var(--color-muted-foreground)" />
            <p className="mt-4 text-muted-foreground">
              Check payment details will be provided after selection
            </p>
          </div>
        );
      default:
        return null;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card border border-border rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b border-border p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-foreground">Add Payment Method</h2>
            <Button variant="ghost" iconName="X" onClick={onClose} />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {/* Payment Method Types */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-foreground mb-4">Choose Payment Method Type</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {paymentTypes.map((type) => (
                <div
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    selectedType === type.id
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon name={type.icon} size={20} />
                    <div>
                      <p className="font-medium text-foreground">{type.name}</p>
                      <p className="text-xs text-muted-foreground">{type.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form Fields */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-foreground mb-4">Payment Method Details</h3>
            {renderFormFields()}
          </div>

          {/* Additional Options */}
          <div className="mb-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Nickname (Optional)</label>
              <Input
                type="text"
                placeholder="My Primary Card"
                value={formData.nickname}
                onChange={(e) => handleInputChange('nickname', e.target.value)}
              />
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="setAsDefault"
                checked={formData.setAsDefault}
                onChange={(e) => handleInputChange('setAsDefault', e.target.checked)}
                className="rounded border-border text-primary focus:ring-primary/20"
              />
              <label htmlFor="setAsDefault" className="text-sm text-foreground">
                Set as default payment method
              </label>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end space-x-3">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="default">
              Add Payment Method
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PaymentMethodModal;