'use client';
import React from 'react';
import { Provider } from 'react-redux';
import store from './redux/store';
import { WebSocketProvider } from './contexts/websocket.context';

const MainProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <WebSocketProvider>
        <Provider store={store}>{children}</Provider>
      </WebSocketProvider>
    </>
  );
};

export default MainProvider;
