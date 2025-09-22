import React from 'react';
import { useUser } from '../contexts/UserContext';
import { 
  Crown, 
  Check, 
  X, 
  Star,
  Zap,
  Shield
} from 'lucide-react';

const Subscription = () => {
  const { user, upgradeSubscription } = useUser();

  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      description: 'Basic weather forecasts',
      icon: Star,
      color: 'text-gray-400',
      bgColor: 'bg-gray-500/10',
      borderColor: 'border-gray-500/20',
      features: [
        { name: 'Basic weather forecasts', included: true },
        { name: '2 saved locations', included: true },
        { name: 'Basic activity recommendations', included: true },
        { name: 'Hyper-local alerts', included: false },
        { name: 'Advanced health insights', included: false },
        { name: 'Unlimited locations', included: false },
        { name: 'Priority support', included: false }
      ]
    },
    {
      id: 'active',
      name: 'Active',
      price: '$5/month',
      description: 'For outdoor enthusiasts',
      icon: Zap,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20',
      popular: true,
      features: [
        { name: 'Everything in Free', included: true },
        { name: '5 saved locations', included: true },
        { name: 'Hyper-local micro-climate alerts', included: true },
        { name: 'Activity-specific planning', included: true },
        { name: 'Extended forecasts', included: true },
        { name: 'Advanced health insights', included: false },
        { name: 'Priority support', included: false }
      ]
    },
    {
      id: 'wellness',
      name: 'Wellness',
      price: '$8/month',
      description: 'Complete health & weather insights',
      icon: Shield,
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/20',
      features: [
        { name: 'Everything in Active', included: true },
        { name: 'Unlimited saved locations', included: true },
        { name: 'Personalized health advice', included: true },
        { name: 'Advanced environmental data', included: true },
        { name: 'Health condition tracking', included: true },
        { name: 'Priority support', included: true },
        { name: 'Data export', included: true }
      ]
    }
  ];

  const handleUpgrade = (planId) => {
    if (planId !== user.subscriptionTier) {
      upgradeSubscription(planId);
      // In a real app, this would integrate with Stripe or another payment processor
      alert(`Upgraded to ${planId} plan! (This is a demo)`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <Crown className="w-12 h-12 text-accent mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-white mb-2">Choose Your Plan</h2>
        <p className="text-gray-300">Get hyper-personalized weather insights for your lifestyle</p>
      </div>

      {/* Current Plan Status */}
      <div className="bg-surface/30 rounded-lg p-4 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-white">Current Plan</h3>
            <p className="text-gray-300">
              You're currently on the <span className="font-medium text-accent">
                {user.subscriptionTier.charAt(0).toUpperCase() + user.subscriptionTier.slice(1)}
              </span> plan
            </p>
          </div>
          <div className={`px-4 py-2 rounded-lg ${
            user.subscriptionTier === 'wellness' ? 'bg-purple-500/20 text-purple-400' :
            user.subscriptionTier === 'active' ? 'bg-blue-500/20 text-blue-400' :
            'bg-gray-500/20 text-gray-400'
          }`}>
            {user.subscriptionTier.charAt(0).toUpperCase() + user.subscriptionTier.slice(1)}
          </div>
        </div>
      </div>

      {/* Pricing Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => {
          const Icon = plan.icon;
          const isCurrentPlan = user.subscriptionTier === plan.id;
          
          return (
            <div
              key={plan.id}
              className={`relative rounded-xl p-6 backdrop-blur-sm border ${plan.bgColor} ${plan.borderColor} ${
                plan.popular ? 'ring-2 ring-accent' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-accent text-white px-3 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-6">
                <Icon className={`w-12 h-12 ${plan.color} mx-auto mb-4`} />
                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-gray-300 text-sm mb-4">{plan.description}</p>
                <div className="text-3xl font-bold text-white">{plan.price}</div>
              </div>

              <div className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    {feature.included ? (
                      <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
                    ) : (
                      <X className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    )}
                    <span className={`text-sm ${
                      feature.included ? 'text-white' : 'text-gray-400'
                    }`}>
                      {feature.name}
                    </span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => handleUpgrade(plan.id)}
                disabled={isCurrentPlan}
                className={`w-full py-3 rounded-lg font-medium transition-all duration-200 ${
                  isCurrentPlan
                    ? 'bg-gray-500/20 text-gray-400 cursor-not-allowed'
                    : plan.id === 'free'
                    ? 'bg-white/10 text-white hover:bg-white/20'
                    : 'bg-accent text-white hover:bg-accent/80'
                }`}
              >
                {isCurrentPlan ? 'Current Plan' : plan.id === 'free' ? 'Downgrade' : 'Upgrade'}
              </button>
            </div>
          );
        })}
      </div>

      {/* Features Comparison */}
      <div className="bg-surface/30 rounded-lg p-6 backdrop-blur-sm">
        <h3 className="font-semibold text-white mb-4">Why Upgrade?</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-blue-400 mb-3">Active Tier Benefits</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>• Hyper-local micro-climate alerts down to street level</li>
              <li>• Activity-specific planning with optimal timing</li>
              <li>• Extended 14-day forecasts</li>
              <li>• Up to 5 saved locations</li>
              <li>• Advanced weather visualizations</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium text-purple-400 mb-3">Wellness Tier Benefits</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>• Personalized health recommendations</li>
              <li>• Advanced air quality & pollen tracking</li>
              <li>• Health condition impact analysis</li>
              <li>• Unlimited saved locations</li>
              <li>• Priority customer support</li>
              <li>• Complete data export capabilities</li>
            </ul>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="bg-surface/30 rounded-lg p-6 backdrop-blur-sm">
        <h3 className="font-semibold text-white mb-4">Frequently Asked Questions</h3>
        
        <div className="space-y-4">
          <div>
            <h4 className="font-medium text-white mb-2">Can I change my plan anytime?</h4>
            <p className="text-gray-300 text-sm">
              Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.
            </p>
          </div>
          
          <div>
            <h4 className="font-medium text-white mb-2">What payment methods do you accept?</h4>
            <p className="text-gray-300 text-sm">
              We accept all major credit cards, PayPal, and Apple Pay for your convenience.
            </p>
          </div>
          
          <div>
            <h4 className="font-medium text-white mb-2">Is there a free trial?</h4>
            <p className="text-gray-300 text-sm">
              Yes! New users get a 7-day free trial of the Wellness tier to experience all features.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Subscription;