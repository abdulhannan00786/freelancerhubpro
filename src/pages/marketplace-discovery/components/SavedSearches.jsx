import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const SavedSearches = ({ savedSearches, onLoadSearch, onDeleteSearch, onCreateAlert }) => {
  const [showCreateAlert, setShowCreateAlert] = useState(false);
  const [alertName, setAlertName] = useState('');
  const [alertEmail, setAlertEmail] = useState('');

  const handleCreateAlert = () => {
    if (alertName?.trim()) {
      onCreateAlert({
        name: alertName,
        email: alertEmail,
        frequency: 'daily'
      });
      setAlertName('');
      setAlertEmail('');
      setShowCreateAlert(false);
    }
  };

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Saved Searches</h3>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowCreateAlert(!showCreateAlert)}
        >
          <Icon name="Bell" size={16} className="mr-2" />
          Create Alert
        </Button>
      </div>
      {/* Create Alert Form */}
      {showCreateAlert && (
        <div className="mb-6 p-4 bg-muted rounded-lg space-y-4">
          <h4 className="font-medium text-foreground">Create Search Alert</h4>
          <Input
            label="Alert Name"
            type="text"
            placeholder="e.g., React Developers in NYC"
            value={alertName}
            onChange={(e) => setAlertName(e?.target?.value)}
          />
          <Input
            label="Email Notifications"
            type="email"
            placeholder="your.email@example.com"
            value={alertEmail}
            onChange={(e) => setAlertEmail(e?.target?.value)}
          />
          <div className="flex space-x-2">
            <Button
              variant="default"
              size="sm"
              onClick={handleCreateAlert}
              disabled={!alertName?.trim()}
            >
              Create Alert
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowCreateAlert(false)}
            >
              Cancel
            </Button>
          </div>
        </div>
      )}
      {/* Saved Searches List */}
      {savedSearches?.length === 0 ? (
        <div className="text-center py-8">
          <Icon name="Search" size={32} className="text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground">No saved searches yet</p>
          <p className="text-sm text-muted-foreground">
            Save your searches to quickly access them later
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {savedSearches?.map((search) => (
            <div
              key={search?.id}
              className="flex items-center justify-between p-3 bg-muted rounded-lg hover:bg-muted/80 transition-smooth"
            >
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="font-medium text-foreground">{search?.name}</h4>
                  {search?.hasAlert && (
                    <Icon name="Bell" size={14} className="text-primary" />
                  )}
                </div>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <span>{search?.type === 'freelancers' ? 'Freelancers' : 'Projects'}</span>
                  <span>•</span>
                  <span>{search?.resultsCount} results</span>
                  <span>•</span>
                  <span>Saved {formatDate(search?.createdAt)}</span>
                </div>
                {search?.query && (
                  <p className="text-sm text-muted-foreground mt-1 truncate">
                    "{search?.query}"
                  </p>
                )}
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onLoadSearch(search)}
                  className="text-primary hover:text-primary"
                >
                  <Icon name="Search" size={16} />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDeleteSearch(search?.id)}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <Icon name="Trash2" size={16} />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
      {/* Quick Actions */}
      <div className="mt-6 pt-4 border-t border-border">
        <h4 className="font-medium text-foreground mb-3">Quick Searches</h4>
        <div className="flex flex-wrap gap-2">
          {[
            'React Developers',
            'UI/UX Designers',
            'Content Writers',
            'Mobile Apps',
            'E-commerce Projects',
            'Logo Design'
          ]?.map((quickSearch, index) => (
            <Button
              key={index}
              variant="ghost"
              size="sm"
              onClick={() => onLoadSearch({ query: quickSearch, type: 'freelancers' })}
              className="text-xs"
            >
              {quickSearch}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SavedSearches;