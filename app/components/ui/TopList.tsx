export default function TopList() {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Top Products</h3>
                <button className="text-cordes-blue hover:text-cordes-dark text-sm font-medium">View All</button>
            </div>
            <div className="space-y-4">
                <div className="flex items-center space-x-4">
                    <img src="https://i.ytimg.com/vi/08JoSCHV9VY/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAC7M1K4hMJbmFQQFppnSNzsZAcRA" alt="Product" className="w-12 h-12 rounded-lg" />
                    <div className="flex-1">
                        <p className="font-medium text-gray-900">iPhone 15 Pro</p>
                        <p className="text-sm text-gray-600">Electronics</p>
                    </div>
                    <div className="text-right">
                        <p className="font-semibold text-gray-900">$1,299</p>
                        <p className="text-sm text-green-600">+12%</p>
                    </div>
                </div>
                <div className="flex items-center space-x-4">
                    <img src="https://i.ytimg.com/vi/08JoSCHV9VY/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAC7M1K4hMJbmFQQFppnSNzsZAcRA" alt="Product" className="w-12 h-12 rounded-lg" />
                    <div className="flex-1">
                        <p className="font-medium text-gray-900">MacBook Pro</p>
                        <p className="text-sm text-gray-600">Computers</p>
                    </div>
                    <div className="text-right">
                        <p className="font-semibold text-gray-900">$2,499</p>
                        <p className="text-sm text-green-600">+8%</p>
                    </div>
                </div>
                <div className="flex items-center space-x-4">
                    <img src="https://i.ytimg.com/vi/08JoSCHV9VY/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAC7M1K4hMJbmFQQFppnSNzsZAcRA" alt="Product" className="w-12 h-12 rounded-lg" />
                    <div className="flex-1">
                        <p className="font-medium text-gray-900">AirPods Pro</p>
                        <p className="text-sm text-gray-600">Audio</p>
                    </div>
                    <div className="text-right">
                        <p className="font-semibold text-gray-900">$249</p>
                        <p className="text-sm text-green-600">+15%</p>
                    </div>
                </div>
                <div className="flex items-center space-x-4">
                    <img src="https://i.ytimg.com/vi/08JoSCHV9VY/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAC7M1K4hMJbmFQQFppnSNzsZAcRA" alt="Product" className="w-12 h-12 rounded-lg" />
                    <div className="flex-1">
                        <p className="font-medium text-gray-900">Apple Watch</p>
                        <p className="text-sm text-gray-600">Wearables</p>
                    </div>
                    <div className="text-right">
                        <p className="font-semibold text-gray-900">$399</p>
                        <p className="text-sm text-green-600">+6%</p>
                    </div>
                </div>
            </div>
        </div>
    );
}