import React, { useState } from 'react';
import { Bell, X } from 'lucide-react';

const NotificationBell = () => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications] = useState([
    {
      id: 1,
      type: 'weather',
      title: 'Temperature Alert',
      message: 'Temperature dropping 10°F in next 2 hours',
      time: '5 min ago',
      read: false
    },
    {
      id: 2,
      type: 'health',
      title: 'Pollen Alert',
      message: 'High tree pollen expected today',
      time: '1 hour ago',
      read: false
    },
    {
      id: 3,
      type: 'activity',
      title: 'Perfect Cycling Weather',
      message: 'Ideal conditions for cycling in 2 hours',
      time: '2 hours ago',
      read: true
    }
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="relative">
      <button
        onClick={() => setShowNotifications(!showNotifications)}
        className="relative p-2 text-gray-300 hover:text-white transition-colors"
      >
        <Bell className="w-6 h-6" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {showNotifications && (
        <div className="absolute right-0 top-full mt-2 w-80 bg-surface rounded-lg shadow-card border border-white/10 z-50">
          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <h3 className="font-semibold text-white">Notifications</h3>
            <button
              onClick={() => setShowNotifications(false)}
              className="text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="max-h-96 overflow-y-auto">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-4 border-b border-white/5 last:border-b-0 ${
                  !notification.read ? 'bg-accent/5' : ''
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium text-white text-sm">
                      {notification.title}
                    </h4>
                    <p className="text-gray-300 text-sm mt-1">
                      {notification.message}
                    </p>
                    <p className="text-gray-500 text-xs mt-2">
                      {notification.time}
                    </p>
                  </div>
                  {!notification.read && (
                    <div className="w-2 h-2 bg-accent rounded-full mt-1 ml-2"></div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationBell;