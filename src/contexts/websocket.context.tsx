import { createContext, useContext, useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';

interface WebSocketContextType {
    socket: Socket | null;
    isConnected: boolean;
    sendMessage: (message: string) => void;
    setAuthSocket: (tenentCode: string, userId: string, token: string) => void;
}

const WebSocketContext = createContext<WebSocketContextType | undefined>(undefined);

const SOCKET_URL = process.env.NEXT_PUBLIC_API_ENDPOINT;

export const WebSocketProvider = ({ children }: { children: React.ReactNode }) => {
    const [socket, setSocket] = useState<Socket | null>(null);
    const [isConnected, setIsConnected] = useState(false);

    useEffect(() => {
        const newSocket = io(SOCKET_URL, {
            withCredentials: true,
            transports: ['websocket'],
        });

        setSocket(newSocket);

        newSocket.on('connect', () => {
            console.log('Connected:', newSocket.id);
            setIsConnected(true);
        });

        newSocket.on('disconnect', () => {
            console.log('Disconnected');
            setIsConnected(false);
        });

        return () => {
            newSocket.disconnect();
        };
    }, []);

    const sendMessage = (message: string) => {
        if (socket) {
            socket.emit('message', message);
        }
    };

    const setAuthSocket = (tenentCode: string, userId: string, token: string) => {
        console.log({ tenentCode, userId, token })
        setSocket(io(SOCKET_URL, { transports: ['websocket'], auth: { tenentCode, userId, token } }))
    }

    return (
        <WebSocketContext.Provider value={{ socket, isConnected, sendMessage, setAuthSocket }}>
            {children}
        </WebSocketContext.Provider>
    );
};

export const useWebSocket = () => {
    const context = useContext(WebSocketContext);
    if (!context) {
        throw new Error('useWebSocket must be used within a WebSocketProvider');
    }
    return context;
};
