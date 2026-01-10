import React, { useState } from 'react'
import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { IconFileUpload } from '@tabler/icons-react';

interface FileUploaderProps{
    onFileSelect?:(file:File|null)=>void;
}
  
const FileUploader = ({onFileSelect}:FileUploaderProps) => {
    const [file,setFile] = useState();

    const onDrop = useCallback((acceptedFiles:File[]) => {
        const file = acceptedFiles[0]||null;

        onFileSelect?.(file);
    }, [onFileSelect])


  const {getRootProps, getInputProps, isDragActive, acceptedFiles} = useDropzone({
    onDrop,
    multiple:false,
    accept:{'application/pdf':['.pdf']},
    maxSize:20*1024*1024,
})

  
  return (
    <div className='w-full gradient-border cursor-pointer'>
        <div {...getRootProps()}>
            <input {...getInputProps()} />
            <div className='space-y-4 cursor-pointer'>
                <div className='mx-auto w-16 h-16 flex items-center justify-center'>
                    <IconFileUpload stroke={1.2} color="var(--color-neutral-400)" size={100}/>
                </div>

                {file?(
                    <div></div>
                ):(
                    <div>
                        <p className='text-lg text-gray-500'>
                            <span className='font-semibold'>
                                Click to Upload
                            </span>
                        </p>
                        <p className='text-lg text-gray-500'>PDF (max 20 MB)</p>
                    </div>
                )}

            </div>
        </div>
    </div> 
  )
}

export default FileUploader