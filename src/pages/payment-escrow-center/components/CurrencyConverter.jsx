import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const CurrencyConverter = ({ onConvert }) => {
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [amount, setAmount] = useState('');
  const [convertedAmount, setConvertedAmount] = useState('');
  const [exchangeRate, setExchangeRate] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Mock exchange rates - in real app, this would come from an API
  const exchangeRates = {
    'USD': { 'EUR': 0.85, 'GBP': 0.73, 'JPY': 110.0, 'CAD': 1.25, 'AUD': 1.35, 'CHF': 0.92, 'CNY': 6.45 },
    'EUR': { 'USD': 1.18, 'GBP': 0.86, 'JPY': 129.5, 'CAD': 1.47, 'AUD': 1.59, 'CHF': 1.08, 'CNY': 7.60 },
    'GBP': { 'USD': 1.37, 'EUR': 1.16, 'JPY': 150.8, 'CAD': 1.71, 'AUD': 1.85, 'CHF': 1.26, 'CNY': 8.84 },
    'JPY': { 'USD': 0.0091, 'EUR': 0.0077, 'GBP': 0.0066, 'CAD': 0.011, 'AUD': 0.012, 'CHF': 0.0084, 'CNY': 0.059 },
    'CAD': { 'USD': 0.80, 'EUR': 0.68, 'GBP': 0.58, 'JPY': 88.0, 'AUD': 1.08, 'CHF': 0.74, 'CNY': 5.16 },
    'AUD': { 'USD': 0.74, 'EUR': 0.63, 'GBP': 0.54, 'JPY': 81.5, 'CAD': 0.93, 'CHF': 0.68, 'CNY': 4.78 },
    'CHF': { 'USD': 1.09, 'EUR': 0.93, 'GBP': 0.79, 'JPY': 119.6, 'CAD': 1.35, 'AUD': 1.47, 'CNY': 7.02 },
    'CNY': { 'USD': 0.155, 'EUR': 0.132, 'GBP': 0.113, 'JPY': 17.05, 'CAD': 0.194, 'AUD': 0.209, 'CHF': 0.142 }
  };

  const currencies = [
    { value: 'USD', label: 'USD - US Dollar' },
    { value: 'EUR', label: 'EUR - Euro' },
    { value: 'GBP', label: 'GBP - British Pound' },
    { value: 'JPY', label: 'JPY - Japanese Yen' },
    { value: 'CAD', label: 'CAD - Canadian Dollar' },
    { value: 'AUD', label: 'AUD - Australian Dollar' },
    { value: 'CHF', label: 'CHF - Swiss Franc' },
    { value: 'CNY', label: 'CNY - Chinese Yuan' }
  ];

  const popularPairs = [
    { from: 'USD', to: 'EUR', label: 'USD → EUR' },
    { from: 'USD', to: 'GBP', label: 'USD → GBP' },
    { from: 'EUR', to: 'USD', label: 'EUR → USD' },
    { from: 'GBP', to: 'USD', label: 'GBP → USD' }
  ];

  useEffect(() => {
    if (fromCurrency && toCurrency && fromCurrency !== toCurrency) {
      const rate = exchangeRates?.[fromCurrency]?.[toCurrency] || 1;
      setExchangeRate(rate);
      
      if (amount && !isNaN(amount)) {
        const converted = (parseFloat(amount) * rate)?.toFixed(2);
        setConvertedAmount(converted);
      }
    } else if (fromCurrency === toCurrency) {
      setExchangeRate(1);
      setConvertedAmount(amount);
    }
  }, [fromCurrency, toCurrency, amount]);

  const handleSwapCurrencies = () => {
    const temp = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(temp);
  };

  const handleQuickPair = (from, to) => {
    setFromCurrency(from);
    setToCurrency(to);
  };

  const getCurrencySymbol = (currency) => {
    const symbols = {
      'USD': '$', 'EUR': '€', 'GBP': '£', 'JPY': '¥',
      'CAD': 'C$', 'AUD': 'A$', 'CHF': 'CHF', 'CNY': '¥'
    };
    return symbols?.[currency] || currency;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Currency Converter</h3>
        <div className="text-xs text-muted-foreground">
          Last updated: {lastUpdated?.toLocaleTimeString()}
        </div>
      </div>
      {/* Quick Pairs */}
      <div className="flex flex-wrap gap-2">
        {popularPairs?.map((pair, index) => (
          <Button
            key={index}
            variant="outline"
            size="sm"
            onClick={() => handleQuickPair(pair?.from, pair?.to)}
            className={`${fromCurrency === pair?.from && toCurrency === pair?.to ? 'bg-primary/10 border-primary' : ''}`}
          >
            {pair?.label}
          </Button>
        ))}
      </div>
      {/* Converter */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="space-y-4">
          {/* From Currency */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">From</label>
            <div className="flex space-x-3">
              <div className="flex-1">
                <Input
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e?.target?.value)}
                />
              </div>
              <div className="w-48">
                <Select
                  options={currencies}
                  value={fromCurrency}
                  onChange={setFromCurrency}
                />
              </div>
            </div>
          </div>

          {/* Swap Button */}
          <div className="flex justify-center">
            <Button
              variant="outline"
              size="sm"
              iconName="ArrowUpDown"
              iconSize={16}
              onClick={handleSwapCurrencies}
              className="rounded-full"
            />
          </div>

          {/* To Currency */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">To</label>
            <div className="flex space-x-3">
              <div className="flex-1">
                <div className="relative">
                  <Input
                    type="text"
                    value={convertedAmount}
                    readOnly
                    className="bg-muted/50"
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-muted-foreground">
                    {getCurrencySymbol(toCurrency)}
                  </div>
                </div>
              </div>
              <div className="w-48">
                <Select
                  options={currencies}
                  value={toCurrency}
                  onChange={setToCurrency}
                />
              </div>
            </div>
          </div>

          {/* Exchange Rate Info */}
          {exchangeRate && (
            <div className="p-4 bg-muted/30 rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Icon name="TrendingUp" size={16} color="var(--color-success)" />
                  <span className="text-sm font-medium text-foreground">
                    1 {fromCurrency} = {exchangeRate?.toFixed(4)} {toCurrency}
                  </span>
                </div>
                <div className="text-xs text-muted-foreground">
                  Live rate
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Historical Rates */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h4 className="font-medium text-foreground mb-4">Exchange Rate Trends</h4>
        <div className="space-y-3">
          {[
            { period: '24h', change: '+0.12%', rate: '0.8523' },
            { period: '7d', change: '-0.34%', rate: '0.8498' },
            { period: '30d', change: '+1.23%', rate: '0.8445' },
            { period: '90d', change: '+2.15%', rate: '0.8367' }
          ]?.map((trend, index) => (
            <div key={index} className="flex items-center justify-between py-2">
              <div className="flex items-center space-x-3">
                <span className="text-sm text-muted-foreground w-8">{trend?.period}</span>
                <span className="text-sm text-foreground">{trend?.rate}</span>
              </div>
              <span className={`text-sm font-medium ${
                trend?.change?.startsWith('+') ? 'text-success' : 'text-error'
              }`}>
                {trend?.change}
              </span>
            </div>
          ))}
        </div>
      </div>
      {/* Convert Button */}
      <Button
        variant="default"
        fullWidth
        iconName="ArrowRight"
        iconPosition="right"
        onClick={() => onConvert && onConvert({ fromCurrency, toCurrency, amount, convertedAmount })}
        disabled={!amount || !convertedAmount}
      >
        Use This Conversion
      </Button>
    </div>
  );
};

export default CurrencyConverter;