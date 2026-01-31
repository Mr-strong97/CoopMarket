"use client";

import { useState } from "react";
import Wrapper from "../components/Wrapper";
import { useUser } from "@clerk/nextjs";
import { toast } from "react-toastify";
import CategoryModal from "../components/CategoryModal";
import { createCategory, readCategory, updateCategory } from "../actions";
import { Category } from "@prisma/client";
import { useEffect } from "react";
import EmptyState from "../components/EmptyState";
import { Pencil } from "lucide-react";
import { Trash } from "lucide-react";
import { deleteCategory } from "../actions";

const Page = () => {
  const {user} = useUser();
  const email = user?.primaryEmailAddress?.emailAddress as string;

  const [name , setName] = useState("");
  const [description , setDescription] = useState("");
  const [loading , setLoading] = useState(false);
  const [editMode , setEditMode] = useState(false);
  const[editingCategoryId , setEditingCategoryId] = useState<string | null>(null);
  const [categories , setCategories] = useState<Category[]>([]);
  const loadCategories = async () => {
    if(email){
     const data =  await readCategory(email);
     if (data){
      setCategories(data);
     }

    }
  }
  useEffect(() => {
    loadCategories();
  }, [email]);

  const openCreateModal = () => {
    setName("");
    setDescription("");
    setLoading(false);
    setEditMode(false);
    (document.getElementById("categoryModal") as HTMLDialogElement).showModal();
    
  }

  const closeModal = () => {
    setName("");
    setDescription("");
    setEditMode(false);
    (document.getElementById("categoryModal") as HTMLDialogElement).close();
  }

  const handleCreateCategory = async () => {
    setLoading(true);
    if(email){
      await createCategory(email , name , description);
    }
     await loadCategories();
    closeModal();
    setLoading(false);
    toast.success("Catégorie ajoutée avec succès");
  }

  const handleUpdateCategory = async () => {
    setLoading(true);
    if(!editingCategoryId) return;
    if(email){
      await updateCategory(editingCategoryId , email , name , description);
    }
    await loadCategories();
    closeModal();
    setLoading(false);
    toast.success("Catégorie modifiée avec succès");
  }

  const openEditModal = (category: Category) => {
    setName(category.name);
    setDescription(category.description || "");
    setLoading(false);
    setEditMode(true);
    setEditingCategoryId(category.id);
    (document.getElementById("categoryModal") as HTMLDialogElement).showModal();  
     }

     const handleDeleteCategory = async (categoryId: string) => {
      const confirmeDelete = confirm("Êtes-vous sûr de vouloir supprimer cette catégorie ?");
      if(!confirmeDelete) return;
      await deleteCategory(categoryId, email);
      await loadCategories();
      toast.success("Catégorie supprimée avec succès");

     }
  return (
    <Wrapper>
     <div>
      <div className="my-4">
        <button className="btn btn-primary"
        onClick={openCreateModal}>Ajouter une catégorie</button>
      </div>

      {categories.length > 0 ?(

     <div>
      {categories.map((category) => (
        <div className="mb-2 p-5 border-2 border-base-200 rounded-3xl flex justify-between items-center" key={category.id}>
          <div>
            <strong className="text-lg">{category.name}</strong>
            <div className="text-sm">{category.description}</div>
          </div>
          <div className="flex gap-2">
            <button className="btn btn-sm bg-primary text-white"
             onClick={() => openEditModal(category)}> <Pencil className="w-4 h-4"/> </button>
            <button className="btn btn-sm bg-orange-500 text-white" onClick={() => handleDeleteCategory(category.id)}>
              <Trash className="w-4 h-4"/></button>

          </div>
        </div>
      ))}
     </div> 
      ):(
         <EmptyState
         message="Aucune catégorie trouvée"
         iconComponent="Group"
         />
      )}

     </div>
     <CategoryModal
     name={name}
     description={description}
     loading={loading}
     onClose={closeModal}
     onChangeName={setName}
     onChangeDescription={setDescription}
     onSubmit={editMode ? handleUpdateCategory : handleCreateCategory}
     editMode= {editMode}
     />

    </Wrapper>
  );
};

export default Page;
