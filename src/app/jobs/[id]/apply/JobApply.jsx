"use client"
import React, { useState } from 'react';
import { Form, Button, TextField, Label, Input, Description, FieldError, TextArea } from '@heroui/react';
import { FiLink, FiMessageSquare, FiSend, FiRotateCcw } from 'react-icons/fi';
import { submitApplication } from '@/lib/actions/applications';

const JobApply = ({ job, applicant }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Read form data directly from the synthetic event
    const formData = new FormData(e.currentTarget);
    const data = {
      jobId: job?._id,
      jobTitle: job?.title,
      applicantId: applicant?.id,
      applicantName: applicant?.name,
      companyName: job?.companyName,
      applicantEmail: applicant?.email,
      resumeLink: formData.get('resumeLink'),
      status: 'applied',
      additionalNotes: formData.get('additionalNotes'),
    };


    const res = await submitApplication(data);
    if(res.insertedId){
        alert('Application submitted successfully!');
        window.location.reload();

    }
    console.log('Submitting Application Data:', data);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitting(false);
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-content1 rounded-2xl shadow-medium border border-divider">
      {/* Header section leveraging pre-loaded job details */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold tracking-tight text-foreground">
          Apply for {job?.title || 'this Position'}
        </h2>
        <p className="text-small text-default-500 mt-1">
          Review your details below and submit your application link.
        </p>
      </div>

      <Form 
        onSubmit={handleSubmit} 
        validationBehavior="native"
        className="flex flex-col gap-5"
      >
        {/* Resume Link Field (Required) */}
        <TextField isRequired name="resumeLink" type="url" className="w-full">
          <Label className="flex items-center gap-2 text-small font-medium text-foreground">
            <FiLink className="text-default-400" /> Resume Link
          </Label>
          <div className="relative flex items-center mt-1.5">
            <Input 
              name="resumeLink" 
              type="url"
              placeholder="https://drive.google.com/file/d/..." 
              className="w-full"
            />
          </div>
          <Description className="text-tiny text-default-400 mt-1">
            Provide a publicly accessible URL (Google Drive, Notion, or Dropbox).
          </Description>
          <FieldError className="text-tiny text-danger mt-1" />
        </TextField>

        {/* Additional Notes Field (Optional) */}
        <div className="w-full flex flex-col">
          <label className="flex items-center gap-2 text-small font-medium text-foreground mb-1.5">
            <FiMessageSquare className="text-default-400" /> Additional Information (Optional)
          </label>
          <TextArea
            name="additionalNotes"
            placeholder="Share anything else you want the hiring team to know..."
            className="w-full h-28"
            aria-label="Additional application notes"
          />
        </div>

        {/* Form Action Buttons */}
        <div className="flex items-center gap-3 mt-2 justify-end">
          <Button 
            type="reset" 
            variant="flat" 
            color="default"
            startContent={<FiRotateCcw />}
          >
            Reset
          </Button>
          <Button 
            type="submit" 
            color="primary"
            isLoading={isSubmitting}
            startContent={!isSubmitting && <FiSend />}
          >
            Submit Application
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default JobApply;