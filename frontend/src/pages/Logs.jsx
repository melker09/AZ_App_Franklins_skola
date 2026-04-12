import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../api/client";
import { Activity, Save, Calendar } from "lucide-react";

const Logs = () => {
    const queryClient = useQueryClient();
    const [energy, setEnergy] = useState(3);
    const [symptoms, setSymptoms] = useState("");

    const { data: logs, isLoading } = useQuery({
        queryKey: ["symptomLogs"],
        queryFn: async () => {
            const response = await api.getLogs();
            return response.data;
        },
    });

    const mutation = useMutation({
        mutationFn: async (newLog) => {
            const response = await api.createLog(newLog);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["symptomLogs"] });
            setSymptoms("");
            setEnergy(3);
        },
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        mutation.mutate({
            energy_level: parseInt(energy),
            symptoms: symptoms,
        });
    };

    return (
        <div className="p-4 max-w-2xl mx-auto">
            <header className="mb-8 text-center">
                <h1 className="text-3xl font-extrabold mb-2 flex items-center justify-center gap-2">
                    <Activity size={32} /> Hälsojournal
                </h1>
                <p className="text-lg">Logga dina symptom och energinivåer</p>
            </header>

            {/* Log Form */}
            <section className="bg-white p-6 rounded-lg contrast-border contrast-shadow mb-8">
                <h2 className="text-xl font-bold mb-4 border-b-2 border-black pb-2">
                    Ny Loggning
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-lg font-bold mb-2">
                            Energinivå:{" "}
                            <span className="text-blue-600">{energy}</span>/5
                        </label>
                        <input
                            type="range"
                            min="1"
                            max="5"
                            value={energy}
                            onChange={(e) => setEnergy(e.target.value)}
                            className="w-full h-4 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
                        />
                        <div className="flex justify-between text-sm font-bold mt-1 px-1">
                            <span>Mycket Låg</span>
                            <span>Hög</span>
                        </div>
                    </div>

                    <div>
                        <label
                            htmlFor="symptoms"
                            className="block text-lg font-bold mb-2"
                        >
                            Symptom & Anteckningar
                        </label>
                        <textarea
                            id="symptoms"
                            value={symptoms}
                            onChange={(e) => setSymptoms(e.target.value)}
                            placeholder="Ex: Huvudvärk, trötthet, yrsel..."
                            className="w-full p-3 border-2 border-black rounded-md text-lg focus:ring-2 focus:ring-blue-500 outline-none min-h-[120px]"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={mutation.isPending}
                        className="w-full btn-primary p-4 rounded-md text-xl flex items-center justify-center gap-2"
                    >
                        <Save size={24} />
                        {mutation.isPending ? "Sparar..." : "Spara Logg"}
                    </button>
                </form>
            </section>

            {/* History */}
            <section>
                <h2 className="text-2xl font-extrabold mb-4 flex items-center gap-2">
                    <Calendar size={24} /> Historik
                </h2>

                {isLoading ? (
                    <p className="text-center py-4">Laddar historik...</p>
                ) : logs && logs.length === 0 ? (
                    <div className="text-center p-8 bg-gray-200 rounded-lg border-2 border-dashed border-gray-400">
                        <p className="text-lg font-medium">
                            Inga loggar än. Börja logga idag!
                        </p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {logs.map((log) => (
                            <div
                                key={log.id}
                                className="bg-white p-4 rounded-lg contrast-border contrast-shadow"
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <span className="font-bold text-gray-600">
                                        {new Date(
                                            log.timestamp,
                                        ).toLocaleDateString("sv-SE")}{" "}
                                        {new Date(
                                            log.timestamp,
                                        ).toLocaleTimeString("sv-SE", {
                                            hour: "2-digit",
                                            minute: "2-digit",
                                        })}
                                    </span>
                                    <span
                                        className={`px-3 py-1 rounded-full font-extrabold border-2 border-black ${
                                            log.energy_level >= 4
                                                ? "bg-green-200"
                                                : log.energy_level <= 2
                                                  ? "bg-red-200"
                                                  : "bg-yellow-200"
                                        }`}
                                    >
                                        Energi: {log.energy_level}/5
                                    </span>
                                </div>
                                <p className="text-lg italic">
                                    "{log.symptoms}"
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            <footer className="mt-12 p-4 bg-yellow-100 border-2 border-yellow-600 rounded-md text-sm text-yellow-800 text-center">
                <strong>Medicinsk friskrivning:</strong> Pill Pal är ett
                stödverktyg och ersätter inte professionell medicinsk
                rådgivning. Kontakta alltid läkare vid frågor om din hälsa.
            </footer>
        </div>
    );
};

export default Logs;
