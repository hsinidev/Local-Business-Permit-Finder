
import React, { useState, useMemo } from 'react';
import { validateForm } from '../lib/formValidation';

interface FormData {
    businessType: string;
    city: string;
    state: string;
}

const businessTypes = [
    'Restaurant/Food Service',
    'Retail Store',
    'Consulting/Office',
    'Home-Based Business',
    'Construction/Trade',
    'Personal Care (Salon/Spa)',
];

const states = ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'];


const PermitFinderUI: React.FC = () => {
    const [formData, setFormData] = useState<FormData>({
        businessType: '',
        city: '',
        state: '',
    });
    const [showResults, setShowResults] = useState(false);
    const [submittedData, setSubmittedData] = useState<FormData | null>(null);

    const validationErrors = useMemo(() => validateForm(formData), [formData]);
    const isFormValid = Object.keys(validationErrors).length === 0;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setShowResults(false);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isFormValid) {
            setSubmittedData(formData);
            setShowResults(true);
        }
    };
    
    return (
        <section className="bg-gray-900 bg-opacity-70 backdrop-blur-lg p-6 md:p-10 rounded-xl shadow-2xl border border-gray-700 shadow-[0_0_15px_rgba(0,255,255,0.3)]">
            <div className="max-w-3xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-cyan-400 mb-2">Find Your Local Business Permits</h2>
                <p className="text-center text-gray-300 mb-8">Enter your business details below to get a simulated list of required permits.</p>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                    {/* Business Type */}
                    <div className="flex flex-col">
                        <label htmlFor="businessType" className="mb-2 font-semibold text-gray-200">Business Type</label>
                        <select id="businessType" name="businessType" value={formData.businessType} onChange={handleChange} className="bg-gray-800 border border-gray-600 text-white rounded-md p-3 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500">
                            <option value="" disabled>Select a category...</option>
                            {businessTypes.map(type => <option key={type} value={type}>{type}</option>)}
                        </select>
                        {validationErrors.businessType && <p className="text-red-400 text-sm mt-1">{validationErrors.businessType}</p>}
                    </div>

                    {/* City */}
                     <div className="flex flex-col">
                        <label htmlFor="city" className="mb-2 font-semibold text-gray-200">City</label>
                        <input type="text" id="city" name="city" placeholder="e.g., San Francisco" value={formData.city} onChange={handleChange} className="bg-gray-800 border border-gray-600 text-white rounded-md p-3 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500" />
                        {validationErrors.city && <p className="text-red-400 text-sm mt-1">{validationErrors.city}</p>}
                    </div>

                    {/* State */}
                    <div className="flex flex-col">
                        <label htmlFor="state" className="mb-2 font-semibold text-gray-200">State</label>
                        <select id="state" name="state" value={formData.state} onChange={handleChange} className="bg-gray-800 border border-gray-600 text-white rounded-md p-3 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500">
                            <option value="" disabled>Select a state...</option>
                            {states.map(state => <option key={state} value={state}>{state}</option>)}
                        </select>
                        {validationErrors.state && <p className="text-red-400 text-sm mt-1">{validationErrors.state}</p>}
                    </div>
                    
                    {/* Submit Button */}
                    <div className="flex flex-col md:mt-8">
                        <button type="submit" disabled={!isFormValid} className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-4 rounded-md transition-all duration-300 transform hover:scale-105 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:scale-100">
                            Search Required Permits
                        </button>
                    </div>
                </form>

                {showResults && submittedData && (
                    <div className="mt-10 pt-6 border-t border-gray-700 animate-fade-in">
                        <h3 className="text-2xl font-bold text-center text-yellow-400 mb-4">Simulated Permit Results</h3>
                        <div className="bg-gray-800 p-6 rounded-lg">
                            <h4 className="font-bold text-lg text-white mb-3">Potential Permits for a <span className="text-cyan-400">{submittedData.businessType}</span> in <span className="text-cyan-400">{submittedData.city}, {submittedData.state}</span>:</h4>
                            <ul className="list-disc list-inside text-gray-300 space-y-2">
                                <li>General Business License</li>
                                <li>Zoning Permit / Certificate of Occupancy</li>
                                <li>Health Department Permit</li>
                                <li>Fire Department Permit</li>
                                <li>Seller's Permit (State Board of Equalization)</li>
                            </ul>
                            <div className="mt-6 p-4 bg-yellow-900 bg-opacity-50 border border-yellow-700 rounded-md">
                                <p className="font-semibold text-yellow-300">Important Notice:</p>
                                <p className="text-yellow-200 text-sm">Actual permit requirements vary by municipality. Please click below to view the official <span className="font-bold">{submittedData.city} / County</span> government website for specific application forms and fee schedules.</p>
                            </div>
                            <div className="text-center mt-6">
                                <a href="#" onClick={(e) => e.preventDefault()} className="inline-block bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-6 rounded-md transition duration-300">
                                    Visit Official {submittedData.city} Government Site (Placeholder)
                                </a>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default PermitFinderUI;