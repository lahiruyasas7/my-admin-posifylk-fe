import React from 'react'

type Props = {
    onClick: () => void;
    className?: string;
    title?: string;
    children: React.ReactNode;
    active: boolean
}

export default function CheckoutViewButton({ onClick, active, className, title, children }: Props) {
    return (
        <button
            onClick={onClick}
            className={`
                flex h-full aspect-square items-center p-2 bg-gray-200 shadow-md hover:bg-gray-300 transition 
                ${active ? 'border-2 border-accent' : ''} 
                ${className}
                `}
            title={title}
        >
            {children}
        </button>
    )
}
