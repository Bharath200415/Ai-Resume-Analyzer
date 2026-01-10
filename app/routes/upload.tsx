import React from 'react'
import FileUploader from '~/components/FileUploader';
import Navbar from '~/components/Navbar'
import {type FormEvent, useState } from 'react';

const upload = () => {
    const [isprocessing,setIsprocessing] = useState(false);
    const [statusText,setStatusText] = useState('');
    const [file,setFile] = useState<File|null>(null);
    const handleFileSelect=(file:File|null)=>{
        setFile(file)
    }
    const handleSubmit=(e:FormEvent<HTMLFormElement>)=>{

    }

  return (
    <main className="bg-[url('images/bg-main.svg')] bg-cover">
        <Navbar/>
        
        <section className = "main-section">
            <div className='page-heading py-14'>
                <h1>Smart AI feedback for your resume</h1>
                {isprocessing?(
                    <>
                        <h2>{statusText}</h2>
                        <img src = "/images/resume-scan.gif" className='w-full'/>
                    </>
                ):(
                    <h2>Drop your resume for an ATS score and improvement tips</h2>
                )}
                {!isprocessing && (
                    <form id="upload-form" onSubmit={handleSubmit} className='flex flex-col gap-4 mt-8 '>
                        <div className='form-div'>
                            <label htmlFor='company-name'>Company Name</label>
                            <input type="text" name="company-name" className='placeholder:text-neutral-200' placeholder="Company" id="company-name"></input>
                        </div>
                        <div className='form-div'>
                            <label htmlFor='job-title'>Job Title</label>
                            <input type="text" name="job-title" className='placeholder:text-neutral-200' placeholder="job-title" id="job-title"></input>
                        </div>
                        <div className='form-div'>
                            <label htmlFor='job-description'>Job Description</label>
                            <textarea rows={5} name="job-description" className='placeholder:text-neutral-200' placeholder="job-description" id="job-description"></textarea>
                        </div>
                        <div className='form-div'>
                            <label htmlFor='uploader'>Upload Resume</label>
                           <FileUploader onFileSelect={handleFileSelect}/>
                        </div>

                        <button className='primary-button' type="submit" >Analyze Resume </button>
                    </form>

                )}
            </div>
        </section>
    </main>
  )
}

export default upload