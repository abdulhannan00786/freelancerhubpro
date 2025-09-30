import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const TransactionHistory = ({ transactions }) => {
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date');

  const filterOptions = [
    { value: 'all', label: 'All Transactions' },
    { value: 'completed', label: 'Completed' },
    { value: 'pending', label: 'Pending' },
    { value: 'disputed', label: 'Disputed' },
    { value: 'refunded', label: 'Refunded' }
  ];

  const sortOptions = [
    { value: 'date', label: 'Date' },
    { value: 'amount', label: 'Amount' },
    { value: 'status', label: 'Status' }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-success/10 text-success';
      case 'pending':
        return 'bg-warning/10 text-warning';
      case 'disputed':
        return 'bg-error/10 text-error';
      case 'refunded':
        return 'bg-muted text-muted-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getTransactionIcon = (type) => {
    switch (type) {
      case 'payment':
        return 'ArrowDown';
      case 'payout':
        return 'ArrowUp';
      case 'refund':
        return 'RotateCcw';
      case 'fee':
        return 'Minus';
      default:
        return 'DollarSign';
    }
  };

  const filteredTransactions = transactions?.filter(transaction => {
    if (filter === 'all') return true;
    return transaction?.status === filter;
  });

  const sortedTransactions = [...filteredTransactions]?.sort((a, b) => {
    switch (sortBy) {
      case 'amount':
        return b?.amount - a?.amount;
      case 'status':
        return a?.status?.localeCompare(b?.status);
      case 'date':
      default:
        return new Date(b.date) - new Date(a.date);
    }
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <h3 className="text-lg font-semibold text-foreground">Transaction History</h3>
        
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
          <Select
            options={filterOptions}
            value={filter}
            onChange={setFilter}
            className="w-full sm:w-48"
          />
          <Select
            options={sortOptions}
            value={sortBy}
            onChange={setSortBy}
            className="w-full sm:w-32"
          />
        </div>
      </div>
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 bg-card border border-border rounded-lg">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-success/10 rounded-lg">
              <Icon name="TrendingUp" size={20} color="var(--color-success)" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Earned</p>
              <p className="text-lg font-semibold text-foreground">$24,580</p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-card border border-border rounded-lg">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-warning/10 rounded-lg">
              <Icon name="Clock" size={20} color="var(--color-warning)" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Pending</p>
              <p className="text-lg font-semibold text-foreground">$3,240</p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-card border border-border rounded-lg">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Icon name="CreditCard" size={20} color="var(--color-primary)" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">This Month</p>
              <p className="text-lg font-semibold text-foreground">$4,890</p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-card border border-border rounded-lg">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-muted rounded-lg">
              <Icon name="Percent" size={20} color="var(--color-muted-foreground)" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Platform Fee</p>
              <p className="text-lg font-semibold text-foreground">$1,229</p>
            </div>
          </div>
        </div>
      </div>
      {/* Transactions List */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/30">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Transaction
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Project
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {sortedTransactions?.map((transaction) => (
                <tr key={transaction?.id} className="hover:bg-muted/20">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-muted rounded-lg">
                        <Icon
                          name={getTransactionIcon(transaction?.type)}
                          size={16}
                          color="var(--color-muted-foreground)"
                        />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {transaction?.description}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          ID: {transaction?.id}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className="text-sm text-foreground">{transaction?.project}</p>
                    <p className="text-xs text-muted-foreground">{transaction?.client}</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className={`text-sm font-medium ${
                      transaction?.type === 'payout' ? 'text-success' : 
                      transaction?.type === 'fee' ? 'text-error' : 'text-foreground'
                    }`}>
                      {transaction?.type === 'payout' ? '+' : transaction?.type === 'fee' ? '-' : ''}
                      ${transaction?.amount?.toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground">{transaction?.currency}</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(transaction?.status)}`}>
                      {transaction?.status?.charAt(0)?.toUpperCase() + transaction?.status?.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                    {new Date(transaction.date)?.toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <Button variant="ghost" size="sm" iconName="Eye" iconSize={14}>
                        View
                      </Button>
                      <Button variant="ghost" size="sm" iconName="Download" iconSize={14}>
                        Receipt
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {sortedTransactions?.length} of {transactions?.length} transactions
        </p>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" iconName="ChevronLeft" iconSize={14}>
            Previous
          </Button>
          <Button variant="outline" size="sm" iconName="ChevronRight" iconSize={14}>
            Next
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TransactionHistory;