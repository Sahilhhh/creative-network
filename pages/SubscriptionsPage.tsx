import React from 'react';
import Layout from '../components/Layout';

const plans = [
    {
        name: 'Basic Plan',
        description: 'Good video quality in SD (480p). Watch on 1 device at a time.',
        price: 9.99,
        isCurrent: false,
    },
    {
        name: 'Standard Plan',
        description: 'Great video quality in Full HD (1080p). Watch on 2 devices at a time.',
        price: 13.99,
        isCurrent: true,
    },
    {
        name: 'Premium Plan',
        description: 'Our best video quality in Ultra HD (4K) and HDR. Watch on 4 devices at a time.',
        price: 16.99,
        isCurrent: false,
    }
];

const SubscriptionsPage: React.FC = () => {
    return (
        <Layout>
            <div className="bg-black min-h-screen">
                <div className="container mx-auto px-6 md:px-8 py-12 md:py-20">
                    <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center text-white">My Subscription Plan</h1>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {plans.map(plan => (
                            <div 
                                key={plan.name}
                                className={`relative bg-[#1a1a1a] p-8 rounded-lg border flex flex-col ${plan.isCurrent ? 'border-yellow-500 ring-2 ring-yellow-500' : 'border-gray-800'}`}
                            >
                                {plan.isCurrent && (
                                    <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-yellow-500 text-black px-4 py-1 rounded-full text-sm font-bold">
                                        Current Plan
                                    </div>
                                )}
                                <h3 className="text-2xl font-bold mb-2 text-yellow-500">{plan.name}</h3>
                                <p className="text-gray-400 mb-4 flex-grow">{plan.description}</p>
                                <p className="text-4xl font-bold my-4 text-white">${plan.price}<span className="text-lg font-normal text-gray-400">/mo</span></p>
                                <button 
                                    className={`w-full mt-4 font-bold py-3 rounded-md transition-colors ${
                                        plan.isCurrent 
                                            ? 'bg-gray-700 text-gray-400 cursor-not-allowed' 
                                            : 'bg-transparent border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black'
                                    }`}
                                    disabled={plan.isCurrent}
                                >
                                    {plan.isCurrent ? 'Your Plan' : `Switch to ${plan.name.split(' ')[0]}`}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default SubscriptionsPage;
