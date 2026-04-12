import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Trash2, Pill, Clock } from "lucide-react";
import { api } from "../api/client";

const Medications = () => {
    const queryClient = useQueryClient();
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        dosage: "",
        time: "08:00",
    });

    const {
        data: meds,
        isLoading,
        isError,
    } = useQuery({
        queryKey: ["medications"],
        queryFn: async () => {
            const response = await api.getMedications();
            return response.data;
        },
    });

    const addMutation = useMutation({
        mutationFn: async (data) => {
            const response = await api.createMedication(data);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["medications"] });
            setShowForm(false);
            setFormData({ name: "", dosage: "", time: "08:00" });
        },
    });

    const deleteMutation = useMutation({
        mutationFn: async (id) => {
            const response = await api.deleteMedication(id);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["medications"] });
        },
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.dosage) return;
        addMutation.mutate(formData);
    };

    if (isLoading)
        return (
            <div className="p-8 text-center text-xl font-bold">Laddar...</div>
        );
    if (isError)
        return (
            <div className="p-8 text-center text-red-600 font-bold">
                Ett fel uppstod vid hämtning av data.
            </div>
        );

    return (
        <div className="p-4 max-w-2xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-extrabold text-black">
                    Mina Mediciner
                </h1>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="btn-primary p-3 rounded-full flex items-center gap-2 text-lg"
                >
                    <Plus size={24} />
                    <span>{showForm ? "Avbryt" : "Lägg till"}</span>
                </button>
            </div>

            {showForm && (
                <form
                    onSubmit={handleSubmit}
                    className="bg-white p-6 rounded-lg contrast-border mb-8 space-y-4"
                >
                    <div>
                        <label className="block text-lg font-bold mb-1">
                            Namn på medicin
                        </label>
                        <input
                            type="text"
                            className="w-full p-3 border-2 border-black rounded-md text-lg"
                            placeholder="t.ex. Vitamin Å"
                            value={formData.name}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    name: e.target.value,
                                })
                            }
                            required
                        />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-lg font-bold mb-1">
                                Dosering
                            </label>
                            <input
                                type="text"
                                className="w-full p-3 border-2 border-black rounded-md text-lg"
                                placeholder="t.ex. 500mg"
                                value={formData.dosage}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        dosage: e.target.value,
                                    })
                                }
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-lg font-bold mb-1">
                                Tid
                            </label>
                            <input
                                type="time"
                                className="w-full p-3 border-2 border-black rounded-md text-lg"
                                value={formData.time}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        time: e.target.value,
                                    })
                                }
                                required
                            />
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="w-full btn-primary p-4 rounded-md text-xl font-bold uppercase tracking-wide"
                    >
                        Spara Medicin
                    </button>
                </form>
            )}

            <div className="space-y-4">
                {meds && meds.length === 0 ? (
                    <div className="text-center p-10 bg-white rounded-lg border-2 border-dashed border-gray-400 text-gray-600">
                        Inga mediciner tillagda ännu. Klicka på + för att börja.
                    </div>
                ) : (
                    meds?.map((med) => (
                        <div
                            key={med.id}
                            className="bg-white p-4 rounded-lg contrast-border flex items-center justify-between shadow-sm"
                        >
                            <div className="flex items-center gap-4">
                                <div className="bg-black text-white p-3 rounded-full">
                                    <Pill size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-extrabold text-black">
                                        {med.name}
                                    </h3>
                                    <div className="flex items-center gap-3 text-gray-700 font-medium">
                                        <span className="flex items-center gap-1">
                                            <Clock size={16} /> {med.time}
                                        </span>
                                        <span>•</span>
                                        <span>{med.dosage}</span>
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={() => deleteMutation.mutate(med.id)}
                                className="p-3 text-red-600 hover:bg-red-50 rounded-full transition-colors"
                                aria-label="Ta bort"
                            >
                                <Trash2 size={24} />
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Medications;
