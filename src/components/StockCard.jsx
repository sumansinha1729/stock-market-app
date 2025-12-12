import React from 'react';

const StockCard = ({ stock }) => {
  const { name, symbol, price, change, changePercent, error } = stock;

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 border border-red-200">
        <div className="mb-4">
          <h3 className="text-xl font-semibold text-gray-800">{name}</h3>
          <p className="text-sm text-gray-500">{symbol}</p>
        </div>
        <p className="text-red-500 text-sm">Unable to fetch data</p>
      </div>
    );
  }

  const isPositive = change >= 0;
  const changeColor = isPositive ? 'text-green-600' : 'text-red-600';
  const bgColor = isPositive ? 'bg-green-50' : 'bg-red-50';

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-6 border border-gray-200">
      <div className="mb-4">
        <h3 className="text-xl font-semibold text-gray-800">{name}</h3>
        <p className="text-sm text-gray-500">{symbol}</p>
      </div>

      <div className="mb-3">
        <span className="text-3xl font-bold text-gray-900">
          ₹{price?.toFixed(2) || 'N/A'}
        </span>
      </div>

      <div className={`${bgColor} ${changeColor} rounded-md p-3 flex justify-between items-center`}>
        <span className="font-semibold">
          {isPositive ? '+' : ''}{change?.toFixed(2) || '0.00'}
        </span>
        <span className="font-semibold">
          {isPositive ? '+' : ''}{changePercent?.toFixed(2) || '0.00'}%
        </span>
      </div>
    </div>
  );
};

export default StockCard;
