import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, MessageSquare, Send } from 'lucide-react';
import { useState } from 'react';

export default function ContactPage() {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div className="py-12 lg:py-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-12"
                >
                    <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">Kontakt oss</h1>
                    <p className="mt-4 text-xl text-slate-500 leading-relaxed">
                        Har du spørsmål, tilbakemeldinger eller forslag? Vi hører gjerne fra deg.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="space-y-6"
                    >
                        <div className="bg-emerald-50 rounded-3xl p-6">
                            <Mail className="w-6 h-6 text-emerald-500 mb-3" />
                            <h3 className="font-bold text-slate-900 mb-1">E-post</h3>
                            <p className="text-sm text-slate-500">kontakt@smartskatt.no</p>
                        </div>
                        <div className="bg-emerald-50 rounded-3xl p-6">
                            <Phone className="w-6 h-6 text-emerald-500 mb-3" />
                            <h3 className="font-bold text-slate-900 mb-1">Telefon</h3>
                            <p className="text-sm text-slate-500">22 00 00 00</p>
                        </div>
                        <div className="bg-emerald-50 rounded-3xl p-6">
                            <MapPin className="w-6 h-6 text-emerald-500 mb-3" />
                            <h3 className="font-bold text-slate-900 mb-1">Adresse</h3>
                            <p className="text-sm text-slate-500">Oslo, Norge</p>
                        </div>
                        <div className="bg-slate-50 rounded-3xl p-6">
                            <MessageSquare className="w-6 h-6 text-emerald-500 mb-3" />
                            <h3 className="font-bold text-slate-900 mb-1">Svartid</h3>
                            <p className="text-sm text-slate-500">Vi svarer vanligvis innen 1-2 virkedager.</p>
                        </div>
                    </motion.div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="lg:col-span-2"
                    >
                        {submitted ? (
                            <div className="bg-emerald-50 rounded-3xl p-12 text-center">
                                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <Send className="w-7 h-7 text-emerald-600" />
                                </div>
                                <h2 className="text-2xl font-bold text-slate-900 mb-2">Takk for din henvendelse!</h2>
                                <p className="text-slate-500">Vi har mottatt meldingen din og svarer deg så snart vi kan.</p>
                                <button
                                    onClick={() => {
                                        setSubmitted(false);
                                        setFormData({ name: '', email: '', subject: '', message: '' });
                                    }}
                                    className="mt-6 text-emerald-600 font-medium hover:text-emerald-700 transition-colors"
                                >
                                    Send en ny melding
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8">
                                <div className="space-y-6">
                                    <div className="grid sm:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Navn</label>
                                            <input
                                                id="name"
                                                type="text"
                                                required
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-slate-900"
                                                placeholder="Ditt navn"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">E-post</label>
                                            <input
                                                id="email"
                                                type="email"
                                                required
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-slate-900"
                                                placeholder="din@epost.no"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-2">Emne</label>
                                        <input
                                            id="subject"
                                            type="text"
                                            required
                                            value={formData.subject}
                                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-slate-900"
                                            placeholder="Hva gjelder henvendelsen?"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Melding</label>
                                        <textarea
                                            id="message"
                                            required
                                            rows={6}
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-slate-900 resize-none"
                                            placeholder="Skriv din melding her..."
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-500 text-white font-semibold px-8 py-3 rounded-xl transition-all hover:bg-emerald-600 hover:shadow-lg cursor-pointer"
                                    >
                                        <Send className="w-4 h-4" />
                                        Send melding
                                    </button>
                                </div>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
