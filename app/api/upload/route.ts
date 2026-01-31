import { NextRequest, NextResponse } from "next/server";
import { join } from "path";
import { existsSync, mkdirSync } from "fs";
import crypto from 'crypto'
import fs from 'fs'





export async function POST( request : NextRequest) {

    try {
        const data = await request.formData()
    const file : File = data.get('image') as unknown as File

    if(!file){
        return NextResponse.json({success : false, message : 'Aucun fichier selectionner'})
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    const  uploadDir = join(process.cwd(), 'public', 'uploads')
    
    if(!existsSync(uploadDir)){
        mkdirSync(uploadDir , {recursive : true})
    }

    const ext=file.name.split('.').pop()
    const uniqueName = crypto.randomUUID() + '.' + ext
    const filePath = join(uploadDir, uniqueName)
    await fs.promises.writeFile(filePath, buffer)
    const publicPath = `/uploads/${uniqueName}`
    
    return NextResponse.json({success : true, message : 'Fichier uploadé', path : publicPath})
        
    } catch (error) {
        console.log(error)
    }
}

export async function DELETE(request : NextRequest) {
    try {
       const {path} = await request.json()
       if(!path){
        return NextResponse.json({success : false, message : 'Aucun fichier selectionner'}, {status : 400})
       }
       const filePath = join(process.cwd(), 'public', 'uploads', path.split('/uploads/')[1])
       if(!existsSync(filePath)){
        return NextResponse.json({success : false, message : 'Fichier non trouvé'}, {status : 404})
       }
       await fs.promises.unlink(filePath)
       return NextResponse.json({success : true, message : 'Fichier supprimé'}, {status : 200})
    } catch (error) {
        console.log(error)
        return NextResponse.json({success : false, message : 'Erreur lors de la suppression de l\'image'}, {status : 500})
    }
}
    
