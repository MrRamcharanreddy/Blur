import React from 'react';
import { Ghost } from 'lucide-react';

const HeatAvatar = ({ url, heat = 0, type = 'real', size = 'md' }) => {
    // Heat creates a pulsing ring. Higher heat = faster pulse, brighter color.
    // Heat range: 0-100

    let heatColor = 'border-gray-600';
    let shadow = '';
    let animation = '';

    if (heat > 80) {
        heatColor = 'border-red-500';
        shadow = 'shadow-[0_0_15px_red]';
        animation = 'animate-pulse';
    } else if (heat > 50) {
        heatColor = 'border-orange-400';
        shadow = 'shadow-[0_0_10px_orange]';
    }

    const sizeClasses = {
        sm: 'w-8 h-8',
        md: 'w-10 h-10',
        lg: 'w-14 h-14',
    };

    const containerSize = sizeClasses[size] || sizeClasses.md;

    return (
        <div className={`relative rounded-full p-[2px] border-2 ${heatColor} ${shadow} transition-all duration-500 ${animation}`}>
            <div className={`${containerSize} rounded-full overflow-hidden bg-black/50`}>
                {type === 'ghost' ? (
                    <div className="w-full h-full flex items-center justify-center bg-gray-900">
                        <Ghost size={size === 'sm' ? 14 : 20} className="text-gray-400" />
                    </div>
                ) : (
                    <img
                        src={url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${Math.random()}`}
                        alt="avatar"
                        className="w-full h-full object-cover"
                    />
                )}
            </div>
            {heat > 80 && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping" />
            )}
        </div>
    );
};

export default HeatAvatar;
