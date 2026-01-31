"use client";
import React from "react";

type Props = {
    name: string;
    description: string;
    loading: boolean;
    onClose: () => void;
    onChangeName: (value: string) => void; // corrigé
    onChangeDescription: (value: string) => void; // corrigé
    onSubmit: () => void;
    editMode?: boolean;
};

const CategoryModal: React.FC<Props> = ({
    name,
    description,
    loading,
    onClose,
    onChangeName,
    onChangeDescription,
    onSubmit,
    editMode = false,
}) => {
    return (
        <dialog id="categoryModal" className="modal">
            <div className="modal-box">
                <form method="dialog">
                    {/* Bouton pour fermer le modal */}
                    <button
                        className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
                        onClick={onClose}
                        type="button"
                    >
                        ✕
                    </button>
                </form>

                <h3 className="font-bold text-lg mb-4">
                    {editMode ? "Modifier la catégorie" : "Nouvelle catégorie"}
                </h3>

                <input
                    type="text"
                    placeholder="Nom de la catégorie"
                    className="input input-bordered w-full mb-4"
                    value={name}
                    onChange={(e) => onChangeName(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Description de la catégorie"
                    className="input input-bordered w-full mb-4"
                    value={description}
                    onChange={(e) => onChangeDescription(e.target.value)}
                />

                <button
                    className="btn btn-primary"
                    onClick={onSubmit}
                    type="button"
                    disabled={loading}
                >
                    {loading ? (editMode ? "Modifier..." : "Ajouter...") : editMode ? "Modifier" : "Ajouter"}
                </button>
            </div>
        </dialog>
    );
};

export default CategoryModal;
