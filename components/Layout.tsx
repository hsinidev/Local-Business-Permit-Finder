
import React, { useState, useCallback } from 'react';

const Modal: React.FC<{ title: string; content: React.ReactNode; onClose: () => void }> = ({ title, content, onClose }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50 transition-opacity duration-300" onClick={onClose}>
            <div className="bg-gray-800 text-white rounded-lg shadow-2xl p-6 md:p-8 w-11/12 md:w-2/3 lg:w-1/2 max-w-4xl transform transition-transform duration-300 scale-95 animate-modal-enter" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-center border-b border-gray-600 pb-3 mb-4">
                    <h2 className="text-2xl font-bold text-cyan-400">{title}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white text-3xl">&times;</button>
                </div>
                <div className="prose prose-invert max-w-none text-gray-300 max-h-[70vh] overflow-y-auto">
                    {content}
                </div>
            </div>
        </div>
    );
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [modalContent, setModalContent] = useState<{ title: string; content: React.ReactNode } | null>(null);

    const openModal = useCallback((title: string, content: React.ReactNode) => {
        setModalContent({ title, content });
    }, []);

    const closeModal = useCallback(() => {
        setModalContent(null);
    }, []);

    const navLinks = [
        { name: 'About', content: <p>This Local Business Permit Finder is a high-fidelity placeholder UI designed to simulate the process of finding local business permits. It demonstrates a user-friendly interface for a civic-tech application.</p> },
        { name: 'Contact', content: <p>For inquiries, please reach out to us at <a href="mailto:hsini.web@gmail.com" className="text-cyan-400 hover:underline">hsini.web@gmail.com</a> or visit our website at <a href="https://doodax.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">doodax.com</a>.</p> },
        { name: 'Guide', content: <div><h3 className="font-bold">How to Use This Tool:</h3><ol className="list-decimal pl-5"><li>Select your Business Type from the dropdown menu.</li><li>Enter the City where your business is located.</li><li>Select the State from the dropdown menu.</li><li>Click "Search Required Permits" to see a simulated list of potential permits and instructional next steps.</li></ol></div> },
        { name: 'Privacy Policy', content: <p>We respect your privacy. This is a placeholder application and does not collect, store, or share any personal data. All information entered is used only for the purpose of the simulation and is discarded immediately.</p> },
        { name: 'Terms of Service', content: <p>By using this application, you agree that it is for informational and demonstrational purposes only. The information provided is not legal advice. You must consult with your local government authorities for actual permit requirements.</p> },
        { name: 'DMCA', content: <p>All content on this website is original or used for demonstration purposes. If you believe any content infringes on your copyright, please contact us at the email provided in the Contact section for prompt removal.</p> }
    ];

    return (
        <div className="relative min-h-screen bg-black">
            {/* Animated Galaxy Background */}
            <div className="stars"></div>
            <div className="twinkling"></div>
            <div className="nebula"></div>

            <div className="relative z-10 flex flex-col min-h-screen">
                <header className="bg-black bg-opacity-50 backdrop-blur-md sticky top-0 z-40">
                    <nav className="container mx-auto px-4 py-3">
                        <div className="flex justify-between items-center">
                            <h1 className="text-2xl font-bold text-white tracking-wider">PermitFinder</h1>
                            <div className="hidden md:flex space-x-4">
                                {navLinks.map(link => (
                                    <button key={link.name} onClick={() => openModal(link.name, link.content)} className="text-gray-300 hover:text-cyan-400 transition-colors duration-300">
                                        {link.name}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </nav>
                </header>

                <main className="flex-grow">
                    {children}
                </main>

                <footer className="bg-black bg-opacity-50 backdrop-blur-md py-6 mt-auto">
                    <div className="container mx-auto px-4 text-center text-gray-400">
                        <p className="mb-2">
                            <a href="https://github.com/hsinidev" target="_blank" rel="noopener noreferrer" className="font-bold text-[#FFD700] hover:text-yellow-200 transition-colors duration-300">
                                Powered by HSINI MOHAMED
                            </a>
                        </p>
                        <p className="text-sm">
                            <a href="https://doodax.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">doodax.com</a>
                            <span className="mx-2">|</span>
                            <a href="mailto:hsini.web@gmail.com" className="hover:text-white">hsini.web@gmail.com</a>
                        </p>
                    </div>
                </footer>
            </div>
            {modalContent && <Modal title={modalContent.title} content={modalContent.content} onClose={closeModal} />}
        </div>
    );
};

export default Layout;