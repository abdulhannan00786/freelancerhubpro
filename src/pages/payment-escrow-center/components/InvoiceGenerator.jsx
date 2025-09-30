import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const InvoiceGenerator = ({ onGenerateInvoice }) => {
  const [invoiceData, setInvoiceData] = useState({
    clientName: '',
    clientEmail: '',
    projectName: '',
    description: '',
    amount: '',
    currency: 'USD',
    dueDate: '',
    items: [{ description: '', quantity: 1, rate: '', amount: 0 }]
  });

  const [showPreview, setShowPreview] = useState(false);

  const currencies = [
    { value: 'USD', label: 'USD - US Dollar' },
    { value: 'EUR', label: 'EUR - Euro' },
    { value: 'GBP', label: 'GBP - British Pound' },
    { value: 'CAD', label: 'CAD - Canadian Dollar' }
  ];

  const templates = [
    { value: 'standard', label: 'Standard Invoice' },
    { value: 'detailed', label: 'Detailed Invoice' },
    { value: 'milestone', label: 'Milestone Invoice' },
    { value: 'recurring', label: 'Recurring Invoice' }
  ];

  const handleInputChange = (field, value) => {
    setInvoiceData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...invoiceData?.items];
    newItems[index] = {
      ...newItems?.[index],
      [field]: value,
      amount: field === 'quantity' || field === 'rate' 
        ? (newItems?.[index]?.quantity || 1) * (newItems?.[index]?.rate || 0)
        : newItems?.[index]?.amount
    };
    
    setInvoiceData(prev => ({
      ...prev,
      items: newItems
    }));
  };

  const addItem = () => {
    setInvoiceData(prev => ({
      ...prev,
      items: [...prev?.items, { description: '', quantity: 1, rate: '', amount: 0 }]
    }));
  };

  const removeItem = (index) => {
    if (invoiceData?.items?.length > 1) {
      setInvoiceData(prev => ({
        ...prev,
        items: prev?.items?.filter((_, i) => i !== index)
      }));
    }
  };

  const calculateTotal = () => {
    return invoiceData?.items?.reduce((total, item) => total + (item?.amount || 0), 0);
  };

  const calculateTax = (subtotal) => {
    return subtotal * 0.1; // 10% tax rate
  };

  const generateInvoiceNumber = () => {
    const date = new Date();
    const year = date?.getFullYear();
    const month = String(date?.getMonth() + 1)?.padStart(2, '0');
    const random = Math.floor(Math.random() * 1000)?.toString()?.padStart(3, '0');
    return `INV-${year}${month}-${random}`;
  };

  const InvoicePreview = () => {
    const subtotal = calculateTotal();
    const tax = calculateTax(subtotal);
    const total = subtotal + tax;
    const invoiceNumber = generateInvoiceNumber();

    return (
      <div className="bg-white p-8 rounded-lg shadow-soft max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">INVOICE</h1>
            <p className="text-gray-600">#{invoiceNumber}</p>
          </div>
          <div className="text-right">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <Icon name="Briefcase" size={16} color="white" />
              </div>
              <span className="text-lg font-bold text-gray-900">FreelanceHub Pro</span>
            </div>
            <p className="text-sm text-gray-600">Professional Freelance Platform</p>
          </div>
        </div>
        {/* Client & Project Info */}
        <div className="grid grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Bill To:</h3>
            <p className="text-gray-800">{invoiceData?.clientName || 'Client Name'}</p>
            <p className="text-gray-600">{invoiceData?.clientEmail || 'client@email.com'}</p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Project:</h3>
            <p className="text-gray-800">{invoiceData?.projectName || 'Project Name'}</p>
            <p className="text-gray-600">Due: {invoiceData?.dueDate || 'Not specified'}</p>
          </div>
        </div>
        {/* Items Table */}
        <div className="mb-8">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="text-left py-2 text-gray-900">Description</th>
                <th className="text-center py-2 text-gray-900">Qty</th>
                <th className="text-right py-2 text-gray-900">Rate</th>
                <th className="text-right py-2 text-gray-900">Amount</th>
              </tr>
            </thead>
            <tbody>
              {invoiceData?.items?.map((item, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="py-3 text-gray-800">{item?.description || 'Service description'}</td>
                  <td className="py-3 text-center text-gray-800">{item?.quantity}</td>
                  <td className="py-3 text-right text-gray-800">${item?.rate || '0.00'}</td>
                  <td className="py-3 text-right text-gray-800">${item?.amount?.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Totals */}
        <div className="flex justify-end">
          <div className="w-64">
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Subtotal:</span>
              <span className="text-gray-800">${subtotal?.toFixed(2)}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Tax (10%):</span>
              <span className="text-gray-800">${tax?.toFixed(2)}</span>
            </div>
            <div className="flex justify-between py-2 border-t border-gray-200 font-semibold">
              <span className="text-gray-900">Total:</span>
              <span className="text-gray-900">${total?.toFixed(2)} {invoiceData?.currency}</span>
            </div>
          </div>
        </div>
        {/* Footer */}
        <div className="mt-8 pt-8 border-t border-gray-200 text-center">
          <p className="text-sm text-gray-600">
            Thank you for your business! Payment is due within 30 days.
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Invoice Generator</h3>
          <p className="text-sm text-muted-foreground">
            Create professional invoices for your projects
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            iconName="Eye"
            iconPosition="left"
            onClick={() => setShowPreview(!showPreview)}
          >
            {showPreview ? 'Hide Preview' : 'Show Preview'}
          </Button>
        </div>
      </div>
      <div className={`grid ${showPreview ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'} gap-6`}>
        {/* Invoice Form */}
        <div className="bg-card border border-border rounded-lg p-6 space-y-6">
          <div>
            <h4 className="font-medium text-foreground mb-4">Invoice Details</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Template"
                options={templates}
                value="standard"
                onChange={() => {}}
              />
              <Select
                label="Currency"
                options={currencies}
                value={invoiceData?.currency}
                onChange={(value) => handleInputChange('currency', value)}
              />
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-medium text-foreground">Client Information</h4>
            <Input
              label="Client Name"
              type="text"
              placeholder="Enter client name"
              value={invoiceData?.clientName}
              onChange={(e) => handleInputChange('clientName', e?.target?.value)}
              required
            />
            <Input
              label="Client Email"
              type="email"
              placeholder="client@email.com"
              value={invoiceData?.clientEmail}
              onChange={(e) => handleInputChange('clientEmail', e?.target?.value)}
              required
            />
          </div>

          <div className="space-y-4">
            <h4 className="font-medium text-foreground">Project Information</h4>
            <Input
              label="Project Name"
              type="text"
              placeholder="Enter project name"
              value={invoiceData?.projectName}
              onChange={(e) => handleInputChange('projectName', e?.target?.value)}
              required
            />
            <Input
              label="Due Date"
              type="date"
              value={invoiceData?.dueDate}
              onChange={(e) => handleInputChange('dueDate', e?.target?.value)}
            />
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium text-foreground">Line Items</h4>
              <Button
                variant="outline"
                size="sm"
                iconName="Plus"
                iconSize={14}
                onClick={addItem}
              >
                Add Item
              </Button>
            </div>

            {invoiceData?.items?.map((item, index) => (
              <div key={index} className="p-4 border border-border rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">Item {index + 1}</span>
                  {invoiceData?.items?.length > 1 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Trash2"
                      iconSize={14}
                      onClick={() => removeItem(index)}
                    />
                  )}
                </div>

                <Input
                  label="Description"
                  type="text"
                  placeholder="Service description"
                  value={item?.description}
                  onChange={(e) => handleItemChange(index, 'description', e?.target?.value)}
                />

                <div className="grid grid-cols-3 gap-3">
                  <Input
                    label="Quantity"
                    type="number"
                    placeholder="1"
                    value={item?.quantity}
                    onChange={(e) => handleItemChange(index, 'quantity', parseInt(e?.target?.value) || 1)}
                  />
                  <Input
                    label="Rate"
                    type="number"
                    placeholder="0.00"
                    value={item?.rate}
                    onChange={(e) => handleItemChange(index, 'rate', parseFloat(e?.target?.value) || 0)}
                  />
                  <Input
                    label="Amount"
                    type="text"
                    value={`$${item?.amount?.toFixed(2)}`}
                    readOnly
                    className="bg-muted/50"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-border">
            <div className="text-lg font-semibold text-foreground">
              Total: ${calculateTotal()?.toFixed(2)} {invoiceData?.currency}
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                iconName="Save"
                iconPosition="left"
              >
                Save Draft
              </Button>
              <Button
                variant="default"
                iconName="Send"
                iconPosition="left"
                onClick={() => onGenerateInvoice && onGenerateInvoice(invoiceData)}
              >
                Generate Invoice
              </Button>
            </div>
          </div>
        </div>

        {/* Preview */}
        {showPreview && (
          <div className="space-y-4">
            <h4 className="font-medium text-foreground">Invoice Preview</h4>
            <div className="border border-border rounded-lg overflow-hidden">
              <InvoicePreview />
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" iconName="Download" iconSize={14}>
                Download PDF
              </Button>
              <Button variant="outline" size="sm" iconName="Mail" iconSize={14}>
                Email Invoice
              </Button>
              <Button variant="outline" size="sm" iconName="Printer" iconSize={14}>
                Print
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InvoiceGenerator;