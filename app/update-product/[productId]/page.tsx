"use client";

import { readProductById, updateProduct } from "@/app/actions";
import ProductImage from "@/app/components/ProductImage";
import Wrapper from "@/app/components/Wrapper";
import { FormDataType, Product } from "@/type";
import { useUser } from "@clerk/nextjs";
import { FileImage } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const page = ({ params }: { params: Promise<{ productId: string }> }) => {
  const { user } = useUser();
  const email = user?.primaryEmailAddress?.emailAddress as string;
  const [product, setProduct] = useState<Product | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormDataType>({
    id: "",
    name: "",
    description: "",
    price: 0,
    unit: "",
    imageUrl: "",
    categoryName: "",
  });

   const router = useRouter()

  const fetchProduct = async () => {
    try {
      const { productId } = await params;
      if (email) {
        const fetchProduct = await readProductById(productId, email);
        if (fetchProduct) {
          setProduct(fetchProduct);
          setFormData({
            id: fetchProduct.id,
            name: fetchProduct.name,
            description: fetchProduct.description,
            price: fetchProduct.price,
            unit: fetchProduct.unit,
            imageUrl: fetchProduct.imageUrl,
            categoryName: fetchProduct.categoryName,
          });
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [email]);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null
    setFile(selectedFile)

    if (selectedFile) {
      setPreviewUrl(URL.createObjectURL(selectedFile))
    }
  }
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    let imageUrl = formData.imageUrl;

    if (file) {
      if (formData.imageUrl) {
        const resDelete = await fetch("/api/upload", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ path: formData.imageUrl }),
        });

        const dataDelete = await resDelete.json();
        if (!dataDelete.success) {
          throw new Error("Erreur lors de la suppression de l'image");
        }
      }

      const imageData = new FormData();
      imageData.append("image", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: imageData,
      });

      const data = await res.json();
      if (!data.success) {
        throw new Error("Erreur upload image");
      }

      imageUrl = data.path;
    }

    await updateProduct({ ...formData, imageUrl }, email);
    toast.success("Produit mis à jour");
    router.push("/products")


  } catch (error) {
    console.log(error);
    toast.error("Erreur lors de la mise à jour du produit");
  }
};


  return (
    <Wrapper>
      <div>
        {product ? (
          <div>
            <h1 className="text-2xl font-bold mb-4">Mise à jour du produit</h1>
            <div className="flex md:flex-row flex-col md:items-center gap-14">
              <form onSubmit={handleSubmit} className="space-y-2 border-2 border-primary p-5 rounded-3xl md:w-[450px]">
                <div className="text-sm font-semibold mb-2">Nom</div>
                <input
                  type="text"
                  name="name"
                  placeholder="Nom du produit"
                  className="input input-bordered w-full"
                  value={formData.name}
                  onChange={handleInputChange}
                />
                <div className="text-sm font-semibold mb-2">Description</div>
                <textarea
                  name="description"
                  placeholder="Description"
                  className="textarea textarea-bordered w-full"
                  value={formData.description}
                  onChange={handleInputChange}
                />

                <div className="text-sm font-semibold mb-2">Prix</div>
                <input
                  type="number"
                  name="price"
                  placeholder="Prix"
                  className="input input-bordered w-full"
                  value={formData.price}
                  onChange={handleInputChange}
                />

                  <div className="text-sm font-semibold mb-2">Categorie</div>
                <input
                  type="text"
                  name="categoryName"
                  className="input input-bordered w-full"
                  value={formData.categoryName}
                  onChange={handleInputChange}
                 disabled
                />

                  <div className="text-sm font-semibold mb-2">Image</div>
                <input
                  type="file"
                  accept="image/*"
                  name="imageUrl"
                  className="input input-bordered w-[380px] md:w-[390px] ml-4"
                  onChange={handleFileChange}
                />

                  <div className="text-sm font-semibold mb-2">Unité</div>
                <input
                  type="text"
                  name="unit"
                  className="input input-bordered w-full"
                  value={formData.unit}
                  onChange={handleInputChange}
                  disabled
                />

                <button className="btn btn-primary mt-4">Mise à jour</button>
              </form>

            <div className="flex flex-col gap-4">

              <div className=" md:w-[450px] mt-4 md:mt-0 border-2 border-primary md:h-[300px] p-5 flex items-center justify-center rounded-3xl">
                {previewUrl || product?.imageUrl ? (
                  <ProductImage
                  src={previewUrl || product?.imageUrl || ''}
                  alt="preview"
                  heightClass="h-40"
                  widthClass="w-40"/>
                ) : (
                  <FileImage className="h-10 w-10 text-primary" />
                )}
            
              </div>

                 <div className=" md:w-[450px] mt-4 md:mt-0 border-2 border-primary md:h-[300px] p-5 flex items-center justify-center rounded-3xl">
                {formData.imageUrl && previewUrl !== null ? (
                  <ProductImage
                  src={formData.imageUrl}
                  alt="preview"
                  heightClass="h-40"
                  widthClass="w-40"/>
                ) : (
                  <FileImage className="h-10 w-10 text-primary" />
                )}
            
              </div>
            </div>

            </div>
          </div>
        ) : (
          <div className="flex justify-center items-center w-full">
            <span className="loading loading-spinner loading-xl"></span>
          </div>
        )}
      </div>
    </Wrapper>
  );
};
export default page;
