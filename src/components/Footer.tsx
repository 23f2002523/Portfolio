const Footer = () => {
    return (
        <footer className="py-8 bg-black/20 border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="text-center text-text-secondary text-sm">
                    © {new Date().getFullYear()} Sagar K Chaudhary. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
