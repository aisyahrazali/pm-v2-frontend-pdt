import { Receipt, RefreshCw, ChevronDown } from 'lucide-react';

interface BillingOverview {
    monthlyRevenue: number;
    collectionRate: number;
    outstandingAmount: number;
    averageMonthlyBill: number;
    totalInvoices: number;
    paidInvoices: number;
    overdueInvoices: number;
    pendingInvoices: number;
}

interface HeaderProps {
    billingOverview: BillingOverview;
}

export function Header({ billingOverview }: HeaderProps) {
    return (
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 p-6 text-white">
            <div className="absolute inset-0 bg-black/5"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-white/5 to-white/0"></div>
            <div className="relative z-10">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-2 mb-2 group cursor-pointer hover:opacity-80 transition-opacity duration-200">
                            <h1 className="text-2xl font-bold">
                                SkyHill Residence
                            </h1>
                            <ChevronDown className="w-5 h-5 text-rose-00 group-hover:text-white transition-colors duration-200" />
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-100">Last Updated:</span>
                            <span className="text-sm text-gray-100">Today, 8:08 AM</span>
                            <RefreshCw className="w-4 h-4 text-gray-100" />
                        </div>
                    </div>
                    <div className="hidden lg:flex items-center space-x-6">
                        <div className="text-center">
                            <div className="text-2xl font-bold">{billingOverview.totalInvoices.toLocaleString()}</div>
                            <div className="text-gray-100 text-sm">Total Invoices</div>
                        </div>
                        <div className="w-px h-12 bg-rose-300/30"></div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-green-300">{billingOverview.paidInvoices.toLocaleString()}</div>
                            <div className="text-gray-100 text-sm">Paid</div>
                        </div>
                        <div className="w-px h-12 bg-rose-300/30"></div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-yellow-300">{billingOverview.pendingInvoices}</div>
                            <div className="text-gray-100 text-sm">Pending</div>
                        </div>
                        <div className="w-px h-12 bg-rose-300/30"></div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-red-300">{billingOverview.overdueInvoices}</div>
                            <div className="text-gray-100 text-sm">Overdue</div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="absolute top-4 right-4 opacity-20">
                <Receipt className="w-32 h-32 transform rotate-12" />
            </div>
        </div>
    );
}
