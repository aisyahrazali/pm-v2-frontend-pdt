import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Button } from '../../../../components/ui/button';
import { CreditCard, ArrowRight, Building, Users, Calculator, Receipt } from 'lucide-react';

export default function EBilling() {
  const handleRedirect = () => {
    // This will be handled by App.tsx when the user clicks on e-billing
    window.location.reload();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-rose-500 via-pink-600 to-purple-700 p-6 text-white">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold mb-2">
                E-Billing System
              </h1>
              <p className="text-pink-200">
                Comprehensive property billing and financial management
              </p>
            </div>
            <CreditCard className="w-16 h-16 opacity-50" />
          </div>
        </div>
      </div>

      {/* Redirect Notice */}
      <Card className="bg-gradient-card border-2 border-rose-200 dark:border-rose-800">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <CreditCard className="w-5 h-5" style={{ color: 'var(--icon-gradient-12)' }} />
            <span>E-Billing Module</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center py-8">
          <div className="max-w-md mx-auto space-y-4">
            <div className="p-4 bg-rose-50 dark:bg-rose-950/30 rounded-lg">
              <CreditCard className="w-12 h-12 mx-auto mb-4" style={{ color: 'var(--icon-gradient-12)' }} />
              <h3 className="text-lg font-semibold mb-2">Access E-Billing System</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                The E-Billing module has its own dedicated interface with comprehensive billing features.
              </p>
              <Button
                onClick={handleRedirect}
                className="w-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white"
              >
                <span>Enter E-Billing System</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Feature Preview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-card">
          <CardContent className="p-6 text-center">
            <div className="p-3 bg-green-100 dark:bg-green-950/30 rounded-lg w-fit mx-auto mb-4">
              <Receipt className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-semibold mb-2">Invoice Management</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Generate, track, and manage property invoices
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-card">
          <CardContent className="p-6 text-center">
            <div className="p-3 bg-blue-100 dark:bg-blue-950/30 rounded-lg w-fit mx-auto mb-4">
              <Calculator className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-semibold mb-2">Payment Tracking</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Monitor payments and collection rates
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-card">
          <CardContent className="p-6 text-center">
            <div className="p-3 bg-purple-100 dark:bg-purple-950/30 rounded-lg w-fit mx-auto mb-4">
              <Building className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="font-semibold mb-2">Unit Management</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Configure billing for different unit types
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-card">
          <CardContent className="p-6 text-center">
            <div className="p-3 bg-orange-100 dark:bg-orange-950/30 rounded-lg w-fit mx-auto mb-4">
              <Users className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="font-semibold mb-2">Customer Groups</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Organize residents into billing groups
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}