export default function Chart() {
    return (
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-lg font-semibold text-gray-900">Revenue Analytics</h3>
                    <p className="text-gray-600 text-sm">Monthly revenue overview</p>
                </div>
                <div className="flex items-center space-x-2">
                    <button className="px-3 py-1 text-sm bg-cordes-blue text-white rounded-md">6M</button>
                    <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-md">1Y</button>
                </div>
            </div>
            <div className="h-80">
                <canvas id="revenueChart"></canvas>
            </div>
        </div>
    );
}