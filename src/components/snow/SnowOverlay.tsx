import React from 'react';

const SNOWFLAKES = [
  { left: '2%', size: 5, duration: '11s', delay: '0s', drift: '28px' },
  { left: '8%', size: 3, duration: '14s', delay: '4s', drift: '-22px' },
  { left: '14%', size: 6, duration: '9.5s', delay: '1s', drift: '34px' },
  { left: '21%', size: 4, duration: '12.5s', delay: '6s', drift: '-30px' },
  { left: '28%', size: 5, duration: '10.5s', delay: '2.5s', drift: '24px' },
  { left: '35%', size: 3, duration: '15s', delay: '8s', drift: '-26px' },
  { left: '42%', size: 6, duration: '9s', delay: '3s', drift: '30px' },
  { left: '49%', size: 4, duration: '13s', delay: '0.5s', drift: '-20px' },
  { left: '56%', size: 5, duration: '11.5s', delay: '5s', drift: '26px' },
  { left: '63%', size: 3, duration: '14.5s', delay: '7s', drift: '-32px' },
  { left: '70%', size: 6, duration: '10s', delay: '1.5s', drift: '24px' },
  { left: '77%', size: 4, duration: '12s', delay: '9s', drift: '-24px' },
  { left: '84%', size: 5, duration: '10.8s', delay: '2s', drift: '30px' },
  { left: '91%', size: 3, duration: '15.5s', delay: '6.5s', drift: '-28px' },
  { left: '97%', size: 5, duration: '11.2s', delay: '3.5s', drift: '22px' },
];

// Capa de nieve a pantalla completa sobre toda la app (no interfiere con clics)
export const SnowOverlay: React.FC = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden="true">
      {SNOWFLAKES.map((flake, idx) => (
        <span
          key={idx}
          className="snow-flake"
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
            ['--snow-drift' as string]: flake.drift,
          }}
        />
      ))}
    </div>
  );
};
