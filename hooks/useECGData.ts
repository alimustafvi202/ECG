import { useEffect, useRef, useState } from 'react';

const SAMPLE_RATE = 60; // Hz
const SPEED = 2; // pixels per frame

export function useECGData() {
    const [data, setData] = useState<number[]>([]);
    const [heartRate, setHeartRate] = useState(72);
    const frameRef = useRef<number>(0);
    const phaseRef = useRef<number>(0);

    useEffect(() => {
        const interval = setInterval(() => {
            // Simulate Heart Rate fluctuation
            setHeartRate(prev => {
                const change = Math.random() > 0.5 ? 1 : -1;
                const newValue = prev + change;
                return newValue > 60 && newValue < 100 ? newValue : prev;
            });
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        let animationFrameId: number;

        const animate = () => {
            // Generate new point based on P-QRS-T wave simulation
            // Simple simulation:
            // Base line: 50
            // P wave: small bump
            // QRS: sharp spike
            // T wave: medium bump

            phaseRef.current += 0.05;
            if (phaseRef.current > Math.PI * 2) {
                phaseRef.current = 0;
            }

            // Very basic wave generation for visual effect
            // In a real app, we would use a proper ECG algorithm or real data
            const t = phaseRef.current;
            let y = 50;

            // P wave
            if (t > 0.5 && t < 1.0) {
                y -= 10 * Math.sin((t - 0.5) * Math.PI * 2);
            }
            // QRS complex
            else if (t > 1.2 && t < 1.4) {
                y -= 50 * Math.sin((t - 1.2) * Math.PI * 10); // Q and S
                if (t > 1.25 && t < 1.35) {
                    y -= 100; // R spike (inverted for screen coords usually, but let's say 0 is top)
                    // Actually let's make 0 top, so subtract goes up.
                }
            }
            // T wave
            else if (t > 1.6 && t < 2.2) {
                y -= 15 * Math.sin((t - 1.6) * Math.PI);
            }

            // Add some noise
            y += (Math.random() - 0.5) * 2;

            setData(prevData => {
                const newData = [...prevData, y];
                if (newData.length > 200) {
                    return newData.slice(newData.length - 200);
                }
                return newData;
            });

            animationFrameId = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return { data, heartRate };
}
