import Navbar from './Navbar';
import NeuralNetworkBackground from './NeuralNetworkBackground';
import MouseSpotlight from './MouseSpotlight';

const Layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="min-h-screen text-text-primary relative selection:bg-accent/30">
            <NeuralNetworkBackground />
            <MouseSpotlight />
            <Navbar />
            <main className="relative z-10">{children}</main>
        </div>
    );
};

export default Layout;
