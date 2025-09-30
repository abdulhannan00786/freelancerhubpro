import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const TestComponents = () => {
  const [activeTab, setActiveTab] = useState('buttons');
  const [testResults, setTestResults] = useState([]);

  const addTestResult = (test, passed) => {
    setTestResults(prev => [...prev, { test, passed, time: new Date().toLocaleTimeString() }]);
  };

  const tabs = [
    { id: 'buttons', label: 'Button Tests', icon: 'MousePointer' },
    { id: 'icons', label: 'Icon Tests', icon: 'Star' },
    { id: 'navigation', label: 'Navigation Tests', icon: 'Navigation' },
    { id: 'interactions', label: 'Interaction Tests', icon: 'Zap' }
  ];

  const testButtons = [
    { variant: 'default', label: 'Default Button' },
    { variant: 'outline', label: 'Outline Button' },
    { variant: 'ghost', label: 'Ghost Button' },
    { variant: 'secondary', label: 'Secondary Button' },
    { variant: 'success', label: 'Success Button' },
    { variant: 'warning', label: 'Warning Button' },
    { variant: 'danger', label: 'Danger Button' }
  ];

  const testIcons = [
    'Check', 'X', 'Plus', 'Minus', 'ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown',
    'ChevronRight', 'ChevronLeft', 'ChevronUp', 'ChevronDown', 'Home', 'Settings',
    'User', 'Mail', 'Phone', 'Calendar', 'Clock', 'Star', 'Heart', 'ThumbsUp',
    'CreditCard', 'DollarSign', 'Receipt', 'Shield', 'Lock', 'Unlock', 'Eye', 'EyeOff'
  ];

  const renderButtonTests = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Button Variants</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {testButtons.map((button) => (
            <Button
              key={button.variant}
              variant={button.variant}
              onClick={() => {
                addTestResult(`${button.label} clicked`, true);
                alert(`${button.label} works!`);
              }}
              className="w-full"
            >
              {button.label}
            </Button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Button Sizes</h3>
        <div className="flex flex-wrap items-center gap-4">
          <Button size="xs" onClick={() => addTestResult('XS Button clicked', true)}>XS Button</Button>
          <Button size="sm" onClick={() => addTestResult('SM Button clicked', true)}>Small Button</Button>
          <Button size="default" onClick={() => addTestResult('Default Button clicked', true)}>Default Button</Button>
          <Button size="lg" onClick={() => addTestResult('Large Button clicked', true)}>Large Button</Button>
          <Button size="xl" onClick={() => addTestResult('XL Button clicked', true)}>XL Button</Button>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Buttons with Icons</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button iconName="Plus" iconPosition="left" onClick={() => addTestResult('Left icon button clicked', true)}>
            Icon Left
          </Button>
          <Button iconName="ArrowRight" iconPosition="right" onClick={() => addTestResult('Right icon button clicked', true)}>
            Icon Right
          </Button>
          <Button iconName="Download" onClick={() => addTestResult('Download button clicked', true)}>
            Download
          </Button>
          <Button iconName="Upload" variant="outline" onClick={() => addTestResult('Upload button clicked', true)}>
            Upload
          </Button>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Special States</h3>
        <div className="flex flex-wrap gap-4">
          <Button loading onClick={() => addTestResult('Loading button clicked', true)}>
            Loading Button
          </Button>
          <Button disabled onClick={() => addTestResult('Disabled button clicked', false)}>
            Disabled Button
          </Button>
          <Button fullWidth onClick={() => addTestResult('Full width button clicked', true)}>
            Full Width Button
          </Button>
        </div>
      </div>
    </div>
  );

  const renderIconTests = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Icon Grid</h3>
        <div className="grid grid-cols-6 md:grid-cols-8 lg:grid-cols-12 gap-4">
          {testIcons.map((iconName) => (
            <button
              key={iconName}
              onClick={() => {
                addTestResult(`${iconName} icon clicked`, true);
                alert(`Icon: ${iconName}`);
              }}
              className="p-3 border border-border rounded-lg hover:bg-muted transition-colors flex flex-col items-center space-y-2"
            >
              <Icon name={iconName} size={24} />
              <span className="text-xs text-muted-foreground">{iconName}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderNavigationTests = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Navigation Tests</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button 
            variant="outline" 
            fullWidth 
            onClick={() => {
              try {
                window.location.href = '/payment-escrow-center';
                addTestResult('Payment Escrow Center navigation', true);
              } catch (error) {
                addTestResult('Payment Escrow Center navigation', false);
              }
            }}
          >
            Go to Payment & Escrow Center
          </Button>
          
          <Button 
            variant="outline" 
            fullWidth 
            onClick={() => {
              try {
                window.location.href = '/payment-checkout';
                addTestResult('Payment Checkout navigation', true);
              } catch (error) {
                addTestResult('Payment Checkout navigation', false);
              }
            }}
          >
            Go to Payment Checkout
          </Button>
          
          <Button 
            variant="outline" 
            fullWidth 
            onClick={() => {
              try {
                window.location.href = '/payment-demo';
                addTestResult('Payment Demo navigation', true);
              } catch (error) {
                addTestResult('Payment Demo navigation', false);
              }
            }}
          >
            Go to Payment Demo
          </Button>
          
          <Button 
            variant="outline" 
            fullWidth 
            onClick={() => {
              try {
                window.location.href = '/';
                addTestResult('Homepage navigation', true);
              } catch (error) {
                addTestResult('Homepage navigation', false);
              }
            }}
          >
            Go to Homepage
          </Button>
        </div>
      </div>
    </div>
  );

  const renderInteractionTests = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Interactive Elements</h3>
        <div className="space-y-4">
          <div className="p-4 border border-border rounded-lg">
            <h4 className="font-medium text-foreground mb-2">Click Counter Test</h4>
            <div className="flex items-center space-x-4">
              <Button 
                variant="outline" 
                onClick={() => {
                  const count = (parseInt(document.getElementById('click-counter').textContent) || 0) + 1;
                  document.getElementById('click-counter').textContent = count;
                  addTestResult(`Click counter: ${count}`, true);
                }}
              >
                Click Me!
              </Button>
              <span>Clicks: <span id="click-counter" className="font-bold text-primary">0</span></span>
            </div>
          </div>

          <div className="p-4 border border-border rounded-lg">
            <h4 className="font-medium text-foreground mb-2">Form Interaction Test</h4>
            <div className="flex items-center space-x-4">
              <input
                type="text"
                placeholder="Type something..."
                className="px-3 py-2 border border-border rounded-lg bg-card text-foreground"
                onChange={(e) => {
                  document.getElementById('input-display').textContent = e.target.value || 'Nothing typed yet';
                  addTestResult('Input changed', true);
                }}
              />
              <span>Value: <span id="input-display" className="font-mono text-sm">Nothing typed yet</span></span>
            </div>
          </div>

          <div className="p-4 border border-border rounded-lg">
            <h4 className="font-medium text-foreground mb-2">Modal Test</h4>
            <Button 
              onClick={() => {
                const modal = document.getElementById('test-modal');
                modal.classList.remove('hidden');
                addTestResult('Modal opened', true);
              }}
            >
              Open Test Modal
            </Button>
            
            {/* Test Modal */}
            <div id="test-modal" className="hidden fixed inset-0 bg-black/50 flex items-center justify-center z-50">
              <div className="bg-card border border-border rounded-lg p-6 max-w-md w-full mx-4">
                <h3 className="text-lg font-semibold text-foreground mb-4">Test Modal</h3>
                <p className="text-muted-foreground mb-4">This is a test modal to verify modal functionality.</p>
                <div className="flex justify-end space-x-2">
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      document.getElementById('test-modal').classList.add('hidden');
                      addTestResult('Modal closed', true);
                    }}
                  >
                    Close
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'buttons':
        return renderButtonTests();
      case 'icons':
        return renderIconTests();
      case 'navigation':
        return renderNavigationTests();
      case 'interactions':
        return renderInteractionTests();
      default:
        return renderButtonTests();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Icon name="TestTube" size={32} color="var(--color-primary)" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Component Test Suite</h1>
                <p className="text-muted-foreground">
                  Test all buttons, tabs, and interactive elements
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Test Content */}
            <div className="lg:col-span-3">
              {/* Tabs */}
              <div className="mb-8">
                <div className="border-b border-border">
                  <nav className="flex space-x-8 overflow-x-auto">
                    {tabs.map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => {
                          setActiveTab(tab.id);
                          addTestResult(`Switched to ${tab.label}`, true);
                        }}
                        className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                          activeTab === tab.id
                            ? 'border-primary text-primary'
                            : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
                        }`}
                      >
                        <Icon name={tab.icon} size={16} />
                        <span>{tab.label}</span>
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

            {/* Test Results Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Test Results</h3>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {testResults.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No tests run yet</p>
                  ) : (
                    testResults.map((result, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm">
                        <Icon
                          name={result.passed ? 'CheckCircle' : 'XCircle'}
                          size={14}
                          color={result.passed ? 'var(--color-success)' : 'var(--color-error)'}
                        />
                        <span className="flex-1 truncate">{result.test}</span>
                        <span className="text-xs text-muted-foreground">{result.time}</span>
                      </div>
                    ))
                  )}
                </div>
                <div className="mt-4 pt-4 border-t border-border">
                  <Button
                    variant="outline"
                    fullWidth
                    size="sm"
                    onClick={() => {
                      setTestResults([]);
                      addTestResult('Test results cleared', true);
                    }}
                  >
                    Clear Results
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TestComponents;