import { Shield, Mail, Phone, MapPin } from 'lucide-react';

export default function SiteFooter() {
    return (
        <footer className="bg-slate-900 text-slate-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                                <Shield className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-xl font-black text-white">
                                Smart<span className="text-emerald-400">Skatt</span>
                            </span>
                        </div>
                        <p className="text-sm text-slate-400 leading-relaxed">
                            Norges mest brukervennlige portal for skatteinformasjon. Vi hjelper privatpersoner og
                            bedrifter med å navigere i det norske skattesystemet.
                        </p>
                    </div>

                    {/* Privatperson */}
                    <div>
                        <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Privatperson</h3>
                        <ul className="space-y-3">
                            <li><a href="/privat" className="text-sm text-slate-400 hover:text-emerald-400 transition-colors no-underline">Skatt for privatpersoner</a></li>
                            <li><a href="/privat/skattekort" className="text-sm text-slate-400 hover:text-emerald-400 transition-colors no-underline">Skattekort-guide</a></li>
                            <li><a href="/privat/fradrag" className="text-sm text-slate-400 hover:text-emerald-400 transition-colors no-underline">Fradragsoversikt</a></li>
                            <li><a href="/kalkulatorer" className="text-sm text-slate-400 hover:text-emerald-400 transition-colors no-underline">Skattekalkulator</a></li>
                        </ul>
                    </div>

                    {/* Bedrift */}
                    <div>
                        <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Bedrift</h3>
                        <ul className="space-y-3">
                            <li><a href="/bedrift" className="text-sm text-slate-400 hover:text-emerald-400 transition-colors no-underline">Skatt for bedrifter</a></li>
                            <li><a href="/bedrift/aksjeselskap" className="text-sm text-slate-400 hover:text-emerald-400 transition-colors no-underline">Skatt i AS</a></li>
                            <li><a href="/bedrift/enkeltpersonforetak" className="text-sm text-slate-400 hover:text-emerald-400 transition-colors no-underline">Skatt i ENK</a></li>
                            <li><a href="/kalkulatorer/bedrift" className="text-sm text-slate-400 hover:text-emerald-400 transition-colors no-underline">Bedriftskalkulator</a></li>
                        </ul>
                    </div>

                    {/* Kontakt */}
                    <div>
                        <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Kontakt</h3>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-2 text-sm text-slate-400">
                                <Mail className="w-4 h-4 text-emerald-400" />
                                kontakt@smartskatt.no
                            </li>
                            <li className="flex items-center gap-2 text-sm text-slate-400">
                                <Phone className="w-4 h-4 text-emerald-400" />
                                22 00 00 00
                            </li>
                            <li className="flex items-center gap-2 text-sm text-slate-400">
                                <MapPin className="w-4 h-4 text-emerald-400" />
                                Oslo, Norge
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-slate-800">
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                        <p className="text-sm text-slate-500">
                            &copy; {new Date().getFullYear()} SmartSkatt.no. Alle rettigheter reservert.
                        </p>
                        <div className="flex gap-6">
                            <a href="/om" className="text-sm text-slate-500 hover:text-emerald-400 transition-colors no-underline">Om oss</a>
                            <a href="/kontakt" className="text-sm text-slate-500 hover:text-emerald-400 transition-colors no-underline">Kontakt</a>
                            <span className="text-sm text-slate-500">Personvern</span>
                        </div>
                    </div>
                    <p className="text-xs text-slate-600 mt-4 text-center sm:text-left">
                        Informasjonen på SmartSkatt.no er kun ment som generell veiledning og erstatter ikke profesjonell rådgivning. Sjekk alltid med Skatteetaten eller en autorisert regnskapsfører for din spesifikke situasjon.
                    </p>
                </div>
            </div>
        </footer>
    );
}
