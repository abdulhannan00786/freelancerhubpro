import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import PaymentMethodCard from './components/PaymentMethodCard';
import PaymentMethodModal from './components/PaymentMethodModal';
import FallbackComponent from './components/FallbackComponent';
import EscrowTimeline from './components/EscrowTimeline';
import TransactionHistory from './components/TransactionHistory';
import DisputeResolution from './components/DisputeResolution';
import CurrencyConverter from './components/CurrencyConverter';
import InvoiceGenerator from './components/InvoiceGenerator';

const PaymentEscrowCenter = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('pm_1');
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  // Mock data for payment methods
  const [paymentMethods, setPaymentMethods] = useState([
    {
      id: 'pm_1',
      type: 'card',
      brand: 'visa',
      last4: '4242',
      expiryMonth: '12',
      expiryYear: '2025',
      isDefault: true
    },
    {
      id: 'pm_2',
      type: 'card',
      brand: 'mastercard',
      last4: '8888',
      expiryMonth: '08',
      expiryYear: '2026',
      isDefault: false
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

  const handleAddPaymentMethod = (newMethod) => {
    setPaymentMethods(prev => {
      const updatedMethods = [...prev, newMethod];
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

  // Mock data for escrow milestones
  const escrowMilestones = [
    {
      id: 'ms_1',
      type: 'deposit',
      title: 'Initial Deposit',
      description: 'Client deposits project funds into escrow',
      amount: 5000,
      completedDate: '2024-01-15',
      requirements: ['Signed contract', 'Project scope agreement']
    },
    {
      id: 'ms_2',
      type: 'milestone',
      title: 'Design Phase Complete',
      description: 'First milestone: UI/UX designs approved',
      amount: 2000,
      completedDate: '2024-01-28',
      requirements: ['Design mockups', 'Client approval']
    },
    {
      id: 'ms_3',
      type: 'milestone',
      title: 'Development Phase',
      description: 'Second milestone: Core functionality implemented',
      amount: 2000,
      dueDate: '2024-02-15',
      requirements: ['Working prototype', 'Code review', 'Testing results']
    },
    {
      id: 'ms_4',
      type: 'review',
      title: 'Final Review',
      description: 'Client review and approval of completed work',
      amount: 0,
      dueDate: '2024-02-20',
      requirements: ['Final deliverables', 'Documentation']
    },
    {
      id: 'ms_5',
      type: 'release',
      title: 'Final Payment Release',
      description: 'Remaining funds released to freelancer',
      amount: 1000,
      dueDate: '2024-02-25',
      requirements: ['Project completion', 'Client satisfaction']
    }
  ];

  // Mock data for transactions
  const transactions = [
    {
      id: 'txn_001',
      type: 'payout',
      description: 'Milestone Payment - Design Phase',
      project: 'E-commerce Website',
      client: 'TechCorp Inc.',
      amount: 2000,
      currency: 'USD',
      status: 'completed',
      date: '2024-01-28'
    },
    {
      id: 'txn_002',
      type: 'payment',
      description: 'Project Deposit',
      project: 'Mobile App Development',
      client: 'StartupXYZ',
      amount: 3500,
      currency: 'USD',
      status: 'pending',
      date: '2024-01-25'
    },
    {
      id: 'txn_003',
      type: 'fee',
      description: 'Platform Service Fee',
      project: 'E-commerce Website',
      client: 'TechCorp Inc.',
      amount: 100,
      currency: 'USD',
      status: 'completed',
      date: '2024-01-28'
    },
    {
      id: 'txn_004',
      type: 'payout',
      description: 'Final Payment',
      project: 'Brand Identity Design',
      client: 'Creative Agency',
      amount: 1500,
      currency: 'USD',
      status: 'completed',
      date: '2024-01-20'
    },
    {
      id: 'txn_005',
      type: 'refund',
      description: 'Project Cancellation Refund',
      project: 'Website Redesign',
      client: 'Local Business',
      amount: 800,
      currency: 'USD',
      status: 'disputed',
      date: '2024-01-18'
    }
  ];

  // Mock data for disputes
  const disputes = [
    {
      id: 'disp_001',
      title: 'Work Quality Dispute',
      description: 'Client claims delivered work does not meet agreed specifications',
      project: 'Website Redesign',
      amount: 2500,
      status: 'under_review',
      priority: 'high',
      createdAt: '2024-01-20',
      timeline: [
        {
          action: 'Dispute filed by client',
          actor: 'Sarah Johnson',
          timestamp: '2024-01-20'
        },
        {
          action: 'Evidence submitted by freelancer',
          actor: 'John Doe',
          timestamp: '2024-01-21'
        },
        {
          action: 'Mediator assigned to case',
          actor: 'Platform Support',
          timestamp: '2024-01-22'
        }
      ],
      evidence: [
        { name: 'original_requirements.pdf', type: 'document' },
        { name: 'delivered_work_screenshots.zip', type: 'screenshot' },
        { name: 'client_communication.txt', type: 'communication' }
      ]
    },
    {
      id: 'disp_002',
      title: 'Payment Delay Issue',
      description: 'Milestone payment not released after approval',
      project: 'Mobile App Development',
      amount: 1800,
      status: 'resolved',
      priority: 'medium',
      createdAt: '2024-01-15',
      timeline: [
        {
          action: 'Dispute filed by freelancer',
          actor: 'Mike Chen',
          timestamp: '2024-01-15'
        },
        {
          action: 'Payment processed automatically',
          actor: 'System',
          timestamp: '2024-01-16'
        },
        {
          action: 'Dispute resolved',
          actor: 'Platform Support',
          timestamp: '2024-01-16'
        }
      ],
      evidence: [
        { name: 'milestone_approval.pdf', type: 'document' },
        { name: 'work_delivery_proof.zip', type: 'work_sample' }
      ]
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'payment-methods', label: 'Payment Methods', icon: 'CreditCard' },
    { id: 'escrow', label: 'Escrow Timeline', icon: 'Shield' },
    { id: 'transactions', label: 'Transaction History', icon: 'Receipt' },
    { id: 'disputes', label: 'Dispute Resolution', icon: 'AlertTriangle' },
    { id: 'currency', label: 'Currency Converter', icon: 'ArrowLeftRight' },
    { id: 'invoices', label: 'Invoice Generator', icon: 'FileText' }
  ];

  const handlePaymentMethodSelect = (methodId) => {
    setSelectedPaymentMethod(methodId);
  };

  const handleEditPaymentMethod = (methodId) => {
    console.log('Edit payment method:', methodId);
  };

  const handleDeletePaymentMethod = (methodId) => {
    console.log('Delete payment method:', methodId);
  };

  const handleFileDispute = (disputeData) => {
    console.log('File dispute:', disputeData);
  };

  const handleSubmitEvidence = (disputeId) => {
    console.log('Submit evidence for dispute:', disputeId);
  };

  const handleCurrencyConvert = (conversionData) => {
    console.log('Currency conversion:', conversionData);
  };

  const handleGenerateInvoice = (invoiceData) => {
    console.log('Generate invoice:', invoiceData);
  };

  const renderOverview = () => (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-success/10 rounded-lg">
              <Icon name="DollarSign" size={24} color="var(--color-success)" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Available Balance</p>
              <p className="text-2xl font-bold text-foreground">$12,450</p>
              <p className="text-xs text-success">+8.2% from last month</p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-warning/10 rounded-lg">
              <Icon name="Clock" size={24} color="var(--color-warning)" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Pending Payments</p>
              <p className="text-2xl font-bold text-foreground">$3,240</p>
              <p className="text-xs text-muted-foreground">2 transactions</p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Icon name="Shield" size={24} color="var(--color-primary)" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Escrow Protected</p>
              <p className="text-2xl font-bold text-foreground">$8,900</p>
              <p className="text-xs text-muted-foreground">5 active projects</p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-error/10 rounded-lg">
              <Icon name="AlertTriangle" size={24} color="var(--color-error)" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Active Disputes</p>
              <p className="text-2xl font-bold text-foreground">2</p>
              <p className="text-xs text-muted-foreground">1 high priority</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button
            variant="outline"
            fullWidth
            iconName="Plus"
            iconPosition="left"
            onClick={() => setActiveTab('payment-methods')}
          >
            Add Payment Method
          </Button>
          <Button
            variant="outline"
            fullWidth
            iconName="ArrowUpRight"
            iconPosition="left"
            onClick={() => alert('Payout request functionality - Coming soon!')}
          >
            Request Payout
          </Button>
          <Button
            variant="outline"
            fullWidth
            iconName="FileText"
            iconPosition="left"
            onClick={() => setActiveTab('invoices')}
          >
            Create Invoice
          </Button>
          <Button
            variant="default"
            fullWidth
            iconName="CreditCard"
            iconPosition="left"
            onClick={() => window.location.href = '/payment-checkout'}
          >
            Go to Checkout
          </Button>
          <Button
            variant="outline"
            fullWidth
            iconName="AlertTriangle"
            iconPosition="left"
            onClick={() => setActiveTab('disputes')}
          >
            File Dispute
          </Button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Recent Transactions</h3>
          <div className="space-y-4">
            {transactions?.slice(0, 3)?.map((transaction) => (
              <div key={transaction?.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-muted rounded-lg">
                    <Icon
                      name={transaction?.type === 'payout' ? 'ArrowUp' : 'ArrowDown'}
                      size={16}
                      color="var(--color-muted-foreground)"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{transaction?.description}</p>
                    <p className="text-xs text-muted-foreground">{transaction?.project}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-medium ${
                    transaction?.type === 'payout' ? 'text-success' : 'text-foreground'
                  }`}>
                    {transaction?.type === 'payout' ? '+' : ''}${transaction?.amount?.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground">{new Date(transaction.date)?.toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
          <Button
            variant="ghost"
            fullWidth
            iconName="ArrowRight"
            iconPosition="right"
            onClick={() => setActiveTab('transactions')}
            className="mt-4"
          >
            View All Transactions
          </Button>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Security & Trust</h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-3 p-3 bg-success/10 rounded-lg">
              <Icon name="Shield" size={20} color="var(--color-success)" />
              <div>
                <p className="text-sm font-medium text-foreground">SSL Encrypted</p>
                <p className="text-xs text-muted-foreground">All transactions are secure</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-success/10 rounded-lg">
              <Icon name="Lock" size={20} color="var(--color-success)" />
              <div>
                <p className="text-sm font-medium text-foreground">PCI Compliant</p>
                <p className="text-xs text-muted-foreground">Payment data protection</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-success/10 rounded-lg">
              <Icon name="CheckCircle" size={20} color="var(--color-success)" />
              <div>
                <p className="text-sm font-medium text-foreground">Dispute Protection</p>
                <p className="text-xs text-muted-foreground">94% resolution success rate</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    try {
      switch (activeTab) {
        case 'overview':
          return renderOverview();
        case 'payment-methods':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-foreground">Payment Methods</h3>
                <p className="text-sm text-muted-foreground">
                  Manage your payment methods and billing preferences
                </p>
              </div>
              <Button variant="default" iconName="Plus" iconPosition="left" onClick={() => setShowPaymentModal(true)}>
                Add New Method
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {paymentMethods?.map((method) => (
                <PaymentMethodCard
                  key={method?.id}
                  method={method}
                  isSelected={selectedPaymentMethod === method?.id}
                  onSelect={handlePaymentMethodSelect}
                  onEdit={handleEditPaymentMethod}
                  onDelete={handleDeletePaymentMethod}
                />
              ))}
            </div>
          </div>
        );
        case 'escrow':
          try {
            return <EscrowTimeline milestones={escrowMilestones} currentStep={2} />;
          } catch (error) {
            console.error('EscrowTimeline error:', error);
            return <FallbackComponent title="Escrow Timeline" description="Track project milestones and payments" iconName="Shield" />;
          }
        case 'transactions':
          try {
            return <TransactionHistory transactions={transactions} />;
          } catch (error) {
            console.error('TransactionHistory error:', error);
            return <FallbackComponent title="Transaction History" description="View all payment transactions" iconName="Receipt" />;
          }
        case 'disputes':
          try {
            return (
              <DisputeResolution
                disputes={disputes}
                onFileDispute={handleFileDispute}
                onSubmitEvidence={handleSubmitEvidence}
              />
            );
          } catch (error) {
            console.error('DisputeResolution error:', error);
            return <FallbackComponent title="Dispute Resolution" description="Manage payment disputes" iconName="AlertTriangle" />;
          }
        case 'currency':
          try {
            return <CurrencyConverter onConvert={handleCurrencyConvert} />;
          } catch (error) {
            console.error('CurrencyConverter error:', error);
            return <FallbackComponent title="Currency Converter" description="Convert between different currencies" iconName="ArrowLeftRight" />;
          }
        case 'invoices':
          try {
            return <InvoiceGenerator onGenerateInvoice={handleGenerateInvoice} />;
          } catch (error) {
            console.error('InvoiceGenerator error:', error);
            return <FallbackComponent title="Invoice Generator" description="Create and manage invoices" iconName="FileText" />;
          }
        default:
          return renderOverview();
      }
    } catch (error) {
      console.error('Tab content error:', error);
      return <FallbackComponent title="Tab Error" description="There was an error loading this tab" iconName="AlertCircle" />;
    }
  };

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
                <h1 className="text-3xl font-bold text-foreground">Payment & Escrow Center</h1>
                <p className="text-muted-foreground">
                  Secure transaction processing with comprehensive payment management
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="mb-8">
            <div className="border-b border-border">
              <nav className="flex space-x-8 overflow-x-auto">
                {tabs?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => setActiveTab(tab?.id)}
                    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                      activeTab === tab?.id
                        ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
                    }`}
                  >
                    <Icon name={tab?.icon} size={16} />
                    <span>{tab?.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Tab Content */}
          <div className="space-y-8">
            {renderTabContent()}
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

export default PaymentEscrowCenter;
