import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PaymentMethodCard = ({ method, isSelected, onSelect, onEdit, onDelete }) => {
  const getMethodIcon = (type) => {
    switch (type) {
      case 'card':
        return 'CreditCard';
      case 'bank':
        return 'Building2';
      case 'paypal':
        return 'Wallet';
      case 'crypto':
        return 'Bitcoin';
      case 'digital_wallet':
        return 'Smartphone';
      case 'wire':
        return 'Send';
      case 'check':
        return 'FileText';
      default:
        return 'CreditCard';
    }
  };

  const getMethodBrand = (brand) => {
    const brands = {
      'visa': 'Visa',
      'mastercard': 'Mastercard',
      'amex': 'American Express',
      'discover': 'Discover',
      'paypal': 'PayPal',
      'bitcoin': 'Bitcoin',
      'ethereum': 'Ethereum',
      'litecoin': 'Litecoin',
      'ripple': 'Ripple (XRP)',
      'cardano': 'Cardano',
      'apple_pay': 'Apple Pay',
      'google_pay': 'Google Pay',
      'samsung_pay': 'Samsung Pay',
      'amazon_pay': 'Amazon Pay'
    };
    return brands?.[brand] || brand;
  };

  return (
    <div
      className={`relative p-6 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
        isSelected
          ? 'border-primary bg-primary/5 shadow-soft'
          : 'border-border bg-card hover:border-primary/50 hover:shadow-soft'
      }`}
      onClick={() => onSelect(method?.id)}
    >
      {/* Selection Indicator */}
      <div className="absolute top-4 right-4">
        <div
          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
            isSelected
              ? 'border-primary bg-primary' :'border-muted-foreground/30'
          }`}
        >
          {isSelected && <Icon name="Check" size={12} color="white" />}
        </div>
      </div>
      {/* Method Info */}
      <div className="flex items-start space-x-4">
        <div className={`p-3 rounded-lg ${isSelected ? 'bg-primary/10' : 'bg-muted'}`}>
          <Icon
            name={getMethodIcon(method?.type)}
            size={24}
            color={isSelected ? 'var(--color-primary)' : 'var(--color-muted-foreground)'}
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-1">
            <h3 className="font-semibold text-foreground">
              {getMethodBrand(method?.brand)}
            </h3>
            {method?.isDefault && (
              <span className="px-2 py-1 text-xs font-medium bg-success/10 text-success rounded-full">
                Default
              </span>
            )}
          </div>

          <p className="text-sm text-muted-foreground mb-2">
            {method?.type === 'card' && `•••• •••• •••• ${method?.last4}`}
            {method?.type === 'bank' && `${method?.bankName} •••••${method?.last4}`}
            {method?.type === 'paypal' && method?.email}
            {method?.type === 'crypto' && `${method?.walletAddress?.slice(0, 8)}...${method?.walletAddress?.slice(-6)}`}
            {method?.type === 'digital_wallet' && `${getMethodBrand(method?.walletType)} - ${method?.phoneNumber}`}
            {method?.type === 'wire' && `${method?.wireBankName} - ${method?.wireSwiftCode}`}
            {method?.type === 'check' && 'Check Payment Method'}
          </p>

          {method?.type === 'card' && (
            <p className="text-xs text-muted-foreground">
              Expires {method?.expiryMonth}/{method?.expiryYear}
            </p>
          )}

          {method?.type === 'bank' && (
            <p className="text-xs text-muted-foreground">
              Routing: •••••{method?.routingNumber?.slice(-4)}
            </p>
          )}

          {method?.type === 'crypto' && (
            <p className="text-xs text-muted-foreground">
              {getMethodBrand(method?.cryptoType)} Wallet
            </p>
          )}

          {method?.type === 'digital_wallet' && (
            <p className="text-xs text-muted-foreground">
              Digital Wallet Service
            </p>
          )}

          {method?.type === 'wire' && (
            <p className="text-xs text-muted-foreground">
              International Wire Transfer
            </p>
          )}
        </div>
      </div>
      {/* Actions */}
      <div className="flex items-center justify-end space-x-2 mt-4 pt-4 border-t border-border">
        <Button
          variant="ghost"
          size="sm"
          iconName="Edit2"
          iconSize={14}
          onClick={(e) => {
            e?.stopPropagation();
            onEdit(method?.id);
          }}
        >
          Edit
        </Button>
        <Button
          variant="ghost"
          size="sm"
          iconName="Trash2"
          iconSize={14}
          onClick={(e) => {
            e?.stopPropagation();
            onDelete(method?.id);
          }}
        >
          Remove
        </Button>
      </div>
    </div>
  );
};

export default PaymentMethodCard;