'use client';

import { useMiniKit } from '@coinbase/minikit';
import { LogIn, LogOut, User } from 'lucide-react';
import { useState, useEffect } from 'react';

export function AuthButton() {
  const { isConnected, connect, disconnect, user } = useMiniKit();
  const [isLoading, setIsLoading] = useState(false);

  const handleConnect = async () => {
    setIsLoading(true);
    try {
      await connect();
    } catch (error) {
      console.error('Failed to connect:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDisconnect = async () => {
    setIsLoading(true);
    try {
      await disconnect();
    } catch (error) {
      console.error('Failed to disconnect:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isConnected && user) {
    return (
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2 text-sm">
          <User className="w-4 h-4" />
          <span className="text-foreground">
            {user.username || user.address?.slice(0, 6) + '...' + user.address?.slice(-4)}
          </span>
        </div>
        <button
          onClick={handleDisconnect}
          disabled={isLoading}
          className="btn-secondary text-sm"
        >
          {isLoading ? (
            <div className="w-4 h-4 border-2 border-muted-foreground border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <LogOut className="w-4 h-4 mr-2" />
              Disconnect
            </>
          )}
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={handleConnect}
      disabled={isLoading}
      className="btn-primary"
    >
      {isLoading ? (
        <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin mr-2" />
      ) : (
        <LogIn className="w-4 h-4 mr-2" />
      )}
      Connect Wallet
    </button>
  );
}

