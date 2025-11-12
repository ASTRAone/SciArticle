import React from 'react';
// import useWebSocket, { ReadyState } from 'react-use-websocket';

// import { Socket, io } from 'socket.io-client';

import { useInitial } from '@hooks/useInitial';
// import { useToast } from '@hooks/useToast';

import { Toast } from '@components/_shared/Toast';

import { AppRoutes } from './AppRoutes';
// import { useAppSelector } from './redux/store';

// const URL_WEB_SOCKET = 'ws://10.242.107.104:8020/api/v1/notify';

export const App: React.FC = () => {
  // const toast = useToast();

  // const { access_token } = useAppSelector((store) => store.auth);

  // const socketIO = io(URL_WEB_SOCKET, {
  //   reconnectionDelayMax: 100000,
  //   extraHeaders: {
  //     token: access_token ?? '',
  //   },
  //   reconnection: true,
  //   reconnectionAttempts: 10000,
  //   rejectUnauthorized: true,
  // });

  // socketIO.on('connection', (socket: Socket) => {
  //   console.log(`⚡: ${socket.id} user just connected`);
  //   socket.on('disconnect', () => {
  //     console.log('A user disconnected');
  //   });
  //   socket.on('message', (data) => {
  //     socket.emit('response', data);
  //   });
  //   socket.on('connected', (data) => {
  //     console.log('connected');
  //   });
  // });

  // toast.success({ title: '1234', text: '5678' });

  useInitial();

  return (
    <>
      <Toast />
      <AppRoutes />
    </>
  );
};
