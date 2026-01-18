export default function MissedList() {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-4">
                <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <div className="flex-1">
                        <p className="text-sm text-gray-900">New user registered</p>
                        <p className="text-xs text-gray-500">sarah.johnson@email.com • 2 minutes ago</p>
                    </div>
                </div>
                <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <div className="flex-1">
                        <p className="text-sm text-gray-900">Order completed</p>
                        <p className="text-xs text-gray-500">Order #15847 - $299.99 • 5 minutes ago</p>
                    </div>
                </div>
                <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                    <div className="flex-1">
                        <p className="text-sm text-gray-900">Product updated</p>
                        <p className="text-xs text-gray-500">iPhone 15 Pro - Stock: 25 • 8 minutes ago</p>
                    </div>
                </div>
                <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                    <div className="flex-1">
                        <p className="text-sm text-gray-900">Payment received</p>
                        <p className="text-xs text-gray-500">$1,245.00 from client • 12 minutes ago</p>
                    </div>
                </div>
            </div>
        </div>
    );
}