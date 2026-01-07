import { useEffect, useRef } from 'react';

interface Node {
    x: number;
    y: number;
    vx: number;
    vy: number;
    connections: number[];
    pulsePhase: number;
}

const NeuralNetworkBackground = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Set canvas size
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Create nodes (neurons)
        const nodeCount = 50;
        const nodes: Node[] = [];
        const maxDistance = 150;

        // Initialize nodes
        for (let i = 0; i < nodeCount; i++) {
            nodes.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                connections: [],
                pulsePhase: Math.random() * Math.PI * 2
            });
        }

        // Data packets flowing through connections
        interface DataPacket {
            fromNode: number;
            toNode: number;
            progress: number;
            speed: number;
        }
        const dataPackets: DataPacket[] = [];

        // Create data packet
        const createDataPacket = () => {
            if (nodes.length < 2) return;

            const fromNode = Math.floor(Math.random() * nodes.length);
            const node = nodes[fromNode];

            if (node.connections.length > 0) {
                const toNode = node.connections[Math.floor(Math.random() * node.connections.length)];
                dataPackets.push({
                    fromNode,
                    toNode,
                    progress: 0,
                    speed: 0.01 + Math.random() * 0.02
                });
            }
        };

        // Animation loop
        const animate = () => {
            // Clear canvas with dark blue background
            ctx.fillStyle = '#021638';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Update nodes
            nodes.forEach((node, i) => {
                // Move nodes
                node.x += node.vx;
                node.y += node.vy;

                // Bounce off edges
                if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
                if (node.y < 0 || node.y > canvas.height) node.vy *= -1;

                // Keep in bounds
                node.x = Math.max(0, Math.min(canvas.width, node.x));
                node.y = Math.max(0, Math.min(canvas.height, node.y));

                // Update pulse phase
                node.pulsePhase += 0.05;

                // Find connections
                node.connections = [];
                for (let j = i + 1; j < nodes.length; j++) {
                    const dx = nodes[j].x - node.x;
                    const dy = nodes[j].y - node.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < maxDistance) {
                        node.connections.push(j);

                        // Draw connection line with reduced opacity
                        const opacity = (1 - distance / maxDistance) * 0.15; // Reduced from 0.3
                        ctx.strokeStyle = `rgba(0, 180, 216, ${opacity})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(node.x, node.y);
                        ctx.lineTo(nodes[j].x, nodes[j].y);
                        ctx.stroke();
                    }
                }
            });

            // Draw nodes (neurons)
            nodes.forEach(node => {
                const pulse = Math.sin(node.pulsePhase) * 0.5 + 0.5;
                const radius = 3 + pulse * 2;

                // Outer glow - reduced opacity
                const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, radius * 3);
                gradient.addColorStop(0, `rgba(0, 180, 216, ${0.3 * pulse})`); // Reduced from 0.6
                gradient.addColorStop(1, 'rgba(0, 180, 216, 0)');
                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.arc(node.x, node.y, radius * 3, 0, Math.PI * 2);
                ctx.fill();

                // Core node - reduced opacity
                ctx.fillStyle = `rgba(0, 180, 216, ${0.4 + pulse * 0.1})`; // Reduced from 0.8 + pulse * 0.2
                ctx.beginPath();
                ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
                ctx.fill();

                // Inner highlight - reduced opacity
                ctx.fillStyle = `rgba(144, 224, 239, ${0.25 + pulse * 0.25})`; // Reduced from 0.5 + pulse * 0.5
                ctx.beginPath();
                ctx.arc(node.x, node.y, radius * 0.5, 0, Math.PI * 2);
                ctx.fill();
            });

            // Update and draw data packets
            dataPackets.forEach((packet, index) => {
                packet.progress += packet.speed;

                if (packet.progress >= 1) {
                    dataPackets.splice(index, 1);
                    return;
                }

                const fromNode = nodes[packet.fromNode];
                const toNode = nodes[packet.toNode];

                if (!fromNode || !toNode) return;

                // Calculate packet position
                const x = fromNode.x + (toNode.x - fromNode.x) * packet.progress;
                const y = fromNode.y + (toNode.y - fromNode.y) * packet.progress;

                // Draw data packet with trail - reduced opacity
                const gradient = ctx.createRadialGradient(x, y, 0, x, y, 8);
                gradient.addColorStop(0, 'rgba(0, 180, 216, 0.6)'); // Reduced from 1
                gradient.addColorStop(0.5, 'rgba(0, 119, 182, 0.3)'); // Reduced from 0.6
                gradient.addColorStop(1, 'rgba(144, 224, 239, 0)');

                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.arc(x, y, 8, 0, Math.PI * 2);
                ctx.fill();

                // Core packet - slightly reduced opacity
                ctx.fillStyle = 'rgba(202, 240, 248, 0.8)'; // Added slight transparency
                ctx.beginPath();
                ctx.arc(x, y, 3, 0, Math.PI * 2);
                ctx.fill();
            });

            requestAnimationFrame(animate);
        };

        // Start animation
        animate();

        // Create data packets at intervals
        const packetInterval = setInterval(() => {
            if (Math.random() > 0.3) {
                createDataPacket();
            }
        }, 200);

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            clearInterval(packetInterval);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed top-0 left-0 w-full h-full -z-10 bg-deep-blue"
            style={{ pointerEvents: 'none' }}
        />
    );
};

export default NeuralNetworkBackground;
