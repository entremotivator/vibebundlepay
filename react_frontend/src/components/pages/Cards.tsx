import React, { useState } from 'react';
import { 
  CreditCard, 
  Plus, 
  Eye, 
  EyeOff, 
  MoreHorizontal,
  TrendingUp,
  DollarSign,
  Calendar,
  Lock
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const cards = [
  {
    id: '1',
    name: 'Primary Business Card',
    type: 'Visa',
    lastFour: '4521',
    holder: 'BundlPay Inc.',
    expiry: '12/26',
    limit: 50000,
    spent: 12450,
    status: 'active',
    isVirtual: false
  },
  {
    id: '2',
    name: 'Marketing Expenses',
    type: 'Mastercard',
    lastFour: '8934',
    holder: 'Marketing Dept',
    expiry: '08/25',
    limit: 25000,
    spent: 8200,
    status: 'active',
    isVirtual: true
  },
  {
    id: '3',
    name: 'Travel & Expenses',
    type: 'Visa',
    lastFour: '1567',
    holder: 'BundlPay Inc.',
    expiry: '05/27',
    limit: 15000,
    spent: 3890,
    status: 'active',
    isVirtual: false
  }
];

const recentTransactions = [
  {
    id: '1',
    merchant: 'AWS (Amazon Web Services)',
    amount: 1250.00,
    date: '2024-01-12',
    category: 'Infrastructure',
    cardId: '1'
  },
  {
    id: '2',
    merchant: 'Google Ads',
    amount: 2800.00,
    date: '2024-01-11',
    category: 'Marketing',
    cardId: '2'
  },
  {
    id: '3',
    merchant: 'Uber',
    amount: 45.60,
    date: '2024-01-10',
    category: 'Transportation',
    cardId: '3'
  },
  {
    id: '4',
    merchant: 'Microsoft Office',
    amount: 420.00,
    date: '2024-01-09',
    category: 'Software',
    cardId: '1'
  }
];

export function Cards() {
  const navigate = useNavigate();
  const [showNumbers, setShowNumbers] = useState<Record<string, boolean>>({});
  const [selectedCard, setSelectedCard] = useState(cards[0].id);

  const toggleCardVisibility = (cardId: string) => {
    setShowNumbers(prev => ({
      ...prev,
      [cardId]: !prev[cardId]
    }));
  };

  const getCardGradient = (type: string) => {
    switch (type.toLowerCase()) {
      case 'visa':
        return 'from-blue-600 to-purple-700';
      case 'mastercard':
        return 'from-red-500 to-pink-600';
      case 'amex':
        return 'from-emerald-500 to-teal-600';
      default:
        return 'from-slate-600 to-slate-800';
    }
  };

  const selectedCardData = cards.find(card => card.id === selectedCard);
  const cardTransactions = recentTransactions.filter(t => t.cardId === selectedCard);

  const totalSpent = cards.reduce((sum, card) => sum + card.spent, 0);
  const totalLimit = cards.reduce((sum, card) => sum + card.limit, 0);

  return (
    <div className="p-4 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-2">Corporate Cards</h1>
            <p className="text-slate-600">
              Manage your business credit cards and track spending
            </p>
          </div>
          <button 
            onClick={() => navigate('/cards/request')}
            className="flex items-center space-x-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <Plus className="w-5 h-5" />
            <span>Request Card</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl border border-slate-200 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-900">{cards.length}</p>
            <p className="text-sm text-slate-600">Active Cards</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl border border-slate-200 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-900">
              ${totalSpent.toLocaleString()}
            </p>
            <p className="text-sm text-slate-600">Total Spent</p>
            <p className="text-xs text-slate-500 mt-1">This month</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl border border-slate-200 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-900">
              ${(totalLimit - totalSpent).toLocaleString()}
            </p>
            <p className="text-sm text-slate-600">Available Credit</p>
            <p className="text-xs text-slate-500 mt-1">
              {Math.round(((totalLimit - totalSpent) / totalLimit) * 100)}% available
            </p>
          </div>
        </motion.div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
        {cards.map((card, index) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`relative h-48 rounded-2xl bg-gradient-to-br ${getCardGradient(card.type)} text-white p-6 cursor-pointer transition-all duration-200 transform hover:scale-105 hover:shadow-2xl ${
              selectedCard === card.id ? 'ring-4 ring-white ring-opacity-30' : ''
            }`}
            onClick={() => setSelectedCard(card.id)}
          >
            <div className="flex justify-between items-start mb-8">
              <div>
                <p className="text-white/80 text-sm">{card.name}</p>
                <p className="text-white/60 text-xs">{card.holder}</p>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleCardVisibility(card.id);
                  }}
                  className="p-1 text-white/80 hover:text-white transition-colors duration-200"
                >
                  {showNumbers[card.id] ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
                <button
                  onClick={(e) => e.stopPropagation()}
                  className="p-1 text-white/80 hover:text-white transition-colors duration-200"
                >
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                {card.isVirtual && (
                  <div className="bg-white/20 px-2 py-1 rounded text-xs">Virtual</div>
                )}
                <Lock className="w-3 h-3 text-white/60" />
              </div>

              <div className="flex justify-between items-end">
                <div>
                  <p className="text-2xl font-mono font-bold tracking-wider">
                    {showNumbers[card.id] ? `**** **** **** ${card.lastFour}` : '**** **** **** ****'}
                  </p>
                  <p className="text-white/80 text-sm mt-2">
                    {showNumbers[card.id] ? card.expiry : '**/**'}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold">
                    ${card.spent.toLocaleString()}
                  </p>
                  <p className="text-white/60 text-xs">
                    of ${card.limit.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            {/* Usage bar */}
            <div className="absolute bottom-2 left-6 right-6">
              <div className="w-full bg-white/20 rounded-full h-1">
                <div
                  className="bg-white rounded-full h-1 transition-all duration-500"
                  style={{ width: `${(card.spent / card.limit) * 100}%` }}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Card Details and Transactions */}
      {selectedCardData && (
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                {selectedCardData.name} - Transactions
              </h3>
              <p className="text-slate-600 text-sm">
                Recent activity for card ending in {selectedCardData.lastFour}
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <button className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors duration-200">
                Export
              </button>
              <button className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:from-indigo-600 hover:to-purple-700 transition-all duration-200">
                View All
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {cardTransactions.map((transaction, index) => (
              <motion.div
                key={transaction.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors duration-200"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{transaction.merchant}</p>
                    <p className="text-sm text-slate-600">{transaction.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-slate-900">
                    -${transaction.amount.toLocaleString()}
                  </p>
                  <p className="text-sm text-slate-600">
                    {new Date(transaction.date).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}