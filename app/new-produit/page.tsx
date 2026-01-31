"use client";

import { useUser } from '@clerk/nextjs'
import Wrapper from '../components/Wrapper'
import { useState, useEffect } from 'react'
import { Category } from '@prisma/client'
import { FormDataType } from '@/type'
import { readCategory } from '../actions'
import { FileImage } from 'lucide-react'
import ProductImage from '../components/ProductImage'
import { toast } from 'react-toastify'
import { createProduct } from '../actions'
import { useRouter } from 'next/navigation'

const Page = () => {
  const { user } = useUser()
  const email = user?.primaryEmailAddress?.emailAddress as string
  const router = useRouter()

  const [file, setFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [categories, setCategories] = useState<Category[]>([])
  const [formData, setFormData] = useState<FormDataType>({
    name: '',
    description: '',
    price: 0,
    categoryId: '',
    unit: '',
    imageUrl: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        if (email) {
          const data = await readCategory(email)
          if (data) setCategories(data)
        }
      } catch (error) {
        console.log('Erreur récupération catégories', error)
      }
    }

    fetchCategories()
  }, [email])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null
    setFile(selectedFile)

    if (selectedFile) {
      setPreviewUrl(URL.createObjectURL(selectedFile))
    }
  }


  const handleSubmit = async (e: React.FormEvent) => {
    if(!file){
        toast.error('Veuillez selectionner une image')
        return
    }
    try {
        const imageData = new FormData()
     
            imageData.append('image', file)
            const res = await fetch('/api/upload', {
                method: 'POST',
                body: imageData
            })
            const data = await res.json()
            if(!data.success){
                throw new Error("Erreur upload image")
            }else{
                formData.imageUrl = data.path
                await createProduct(
                    formData,
                    email
                )
                toast.success('Produit cree avec succes')
                router.push('/products')
            }
            
        
    } catch (error) {
        toast.error('Erreur creation produit')
    }
  }
  return (
    <Wrapper>
      <div className="flex justify-center items-center">
        <div>
          <h1 className="text-2xl font-bold mb-4">Créer un produit</h1>

          <section className="flex flex-col md:flex-row gap-14 w-full ">
            <div className="space-y-4 md:w-[450px] border-2 border-primary rounded-3xl p-5">
              <input
                type="text"
                name="name"
                placeholder="Nom du produit"
                className="input input-bordered w-full"
                value={formData.name}
                onChange={handleChange}
              />

              <textarea
                name="description"
                placeholder="Description"
                className="textarea textarea-bordered w-full"
                value={formData.description}
                onChange={handleChange}
              />

              <input
                type="number"
                name="price"
                placeholder="Prix"
                className="input input-bordered w-full"
                value={formData.price}
                onChange={handleChange}
              />

              <select
                name="categoryId"
                className="select select-bordered w-full"
                value={formData.categoryId}
                onChange={handleChange}
              >
                <option value="" disabled>
                  Sélectionner une catégorie
                </option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>

              <select
                name="unit"
                className="select select-bordered w-full"
                value={formData.unit}
                onChange={handleChange}
              >
                <option value="" disabled>
                  Sélectionner une unité
                </option>
                <option value="g">Gramme</option>
                <option value="kg">Kilogramme</option>
                <option value="l">Litre</option>
                <option value="pcs">Pièces</option>
              </select>

              <input
                type="file"
                accept="image/*"
                className="file-input file-input-bordered w-full"
                onChange={handleFileChange}
              />

              <button onClick={handleSubmit} className="btn btn-primary">Créer le produit</button>
            </div>

            <div className="md:w-[450px] mt-4 md:mt-0 border-2 border-primary md:h-[300px] p-5 flex items-center justify-center rounded-3xl">
              {previewUrl && previewUrl !== '' ? (
                <ProductImage
                  src={previewUrl}
                  alt="preview"
                  heightClass="h-40"
                  widthClass="w-40"
                />
              ) : (
                <FileImage className="h-10 w-10 text-primary" />
              )}
            </div>
          </section>
        </div>
      </div>
    </Wrapper>
  )
}

export default Page
