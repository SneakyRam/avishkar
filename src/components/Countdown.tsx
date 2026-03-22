import { useState, useEffect } from 'react';

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const targetDate = new Date('2025-04-15T00:00:00'); // Example date

    const timer = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const TimeUnit = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center">
      <div className="bg-white shadow-lg rounded-2xl w-24 h-24 md:w-32 md:h-32 flex items-center justify-center mb-2">
        <span className="text-4xl md:text-6xl font-bold text-gray-800">
          {value.toString().padStart(2, '0')}
        </span>
      </div>
      <span className="text-lg md:text-xl font-semibold text-gray-700">{label}</span>
    </div>
  );

  return (
    <div className="flex items-center justify-center space-x-4 md:space-x-12 py-8">
      <TimeUnit value={timeLeft.days} label="Days" />
      <span className="text-4xl md:text-6xl font-bold text-gray-800 self-start mt-8">:</span>
      <TimeUnit value={timeLeft.hours} label="Hours" />
      <span className="text-4xl md:text-6xl font-bold text-gray-800 self-start mt-8">:</span>
      <TimeUnit value={timeLeft.minutes} label="Minutes" />
      <span className="text-4xl md:text-6xl font-bold text-gray-800 self-start mt-8">:</span>
      <TimeUnit value={timeLeft.seconds} label="Seconds" />
    </div>
  );
}
