"use client";

import { useState } from "react";
import { Form, Input, TextArea, Select, Label, ListBox, Button } from "@heroui/react";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { updateJob } from "@/lib/actions/jobs";

export default function JobEditForm({ job, companies }) {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState(new Set(job?.category ? [job.category] : []));
  const [selectedType, setSelectedType] = useState(new Set(job?.type ? [job.type] : []));
  const [selectedCurrency, setSelectedCurrency] = useState(new Set([job?.currency || "USD"]));
  const [isRemote, setIsRemote] = useState(job?.isRemote || false);
  const [isLoading, setIsLoading] = useState(false);

  const categories = [
    { key: "technology", label: "Technology" },
    { key: "design", label: "Design" },
    { key: "marketing", label: "Marketing" },
    { key: "finance", label: "Finance" },
  ];

  const jobTypes = [
    { key: "full-time", label: "Full-time" },
    { key: "part-time", label: "Part-time" },
    { key: "contract", label: "Contract" },
    { key: "internship", label: "Internship" },
  ];

  const currencies = [
    { key: "USD", label: "USD ($)" },
    { key: "EUR", label: "EUR (€)" },
    { key: "GBP", label: "GBP (£)" },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    const category = Array.from(selectedCategory)[0] || job.category;
    const type = Array.from(selectedType)[0] || job.type;
    const currency = Array.from(selectedCurrency)[0] || job.currency;

    const payload = {
      title: data.title || job.title,
      salaryMin: data.salaryMin || job.salaryMin,
      salaryMax: data.salaryMax || job.salaryMax,
      deadline: data.deadline || job.deadline,
      responsibilities: data.responsibilities || job.responsibilities,
      requirements: data.requirements || job.requirements,
      benefits: data.benefits || job.benefits,
      location: isRemote ? "Remote" : (data.location || job.location),
      isRemote,
      category,
      type,
      currency,
      status: data.status || job.status,
    };

    try {
      const res = await updateJob(job._id || job.id, payload);
      if (res) {
        toast.success("Job updated successfully!");
        router.push("/dashboard/recruiter/jobs");
        router.refresh();
      }
    } catch (error) {
      toast.error("Failed to update job");
    } finally {
      setIsLoading(false);
    }
  };

  const fieldWrapperClasses = "w-full bg-[#1e1e20] border border-zinc-800 rounded-xl px-3 flex items-center";
  const inputElementClasses = "w-full bg-transparent text-zinc-200 placeholder:text-zinc-600 text-base h-12 outline-none";
  const textareaElementClasses = "w-full bg-transparent text-zinc-200 placeholder:text-zinc-600 text-base py-3 outline-none resize-y";
  const selectTriggerClasses = "w-full bg-[#1e1e20] border border-zinc-800 rounded-xl h-12 px-3 flex items-center justify-between text-zinc-200";
  const popoverClasses = "bg-[#1e1e20] border border-zinc-800 rounded-xl text-zinc-200 p-1";
  const itemClasses = "px-3 py-2 text-sm rounded-lg text-zinc-300 hover:bg-zinc-800 cursor-pointer";

  return (
    <div className="min-h-screen bg-[#0d0d0e] flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-[#121214] border border-zinc-900 rounded-xl overflow-hidden">
        <div className="p-6 border-b border-zinc-900">
          <h1 className="text-xl font-semibold text-zinc-100">Edit Job</h1>
          <p className="text-sm text-zinc-500 mt-1">Update the job posting details below.</p>
        </div>

        <Form onSubmit={handleSubmit} validationBehavior="native" className="w-full">
          <div className="p-6 space-y-6 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2 flex flex-col gap-1.5">
                <Label className="text-zinc-400 text-sm">Job Title</Label>
                <div className={fieldWrapperClasses}>
                  <Input name="title" defaultValue={job.title} className={inputElementClasses} />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label className="text-zinc-400 text-sm">Category</Label>
                <Select selectedKeys={selectedCategory} onSelectionChange={setSelectedCategory}>
                  <Select.Trigger className={selectTriggerClasses}>
                    <Select.Value />
                    <Select.Indicator />
                  </Select.Trigger>
                  <Select.Popover className={popoverClasses}>
                    <ListBox>
                      {categories.map(cat => (
                        <ListBox.Item id={cat.key} key={cat.key} textValue={cat.label} className={itemClasses}>
                          {cat.label}
                        </ListBox.Item>
                      ))}
                    </ListBox>
                  </Select.Popover>
                </Select>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label className="text-zinc-400 text-sm">Type</Label>
                <Select selectedKeys={selectedType} onSelectionChange={setSelectedType}>
                  <Select.Trigger className={selectTriggerClasses}>
                    <Select.Value />
                    <Select.Indicator />
                  </Select.Trigger>
                  <Select.Popover className={popoverClasses}>
                    <ListBox>
                      {jobTypes.map(t => (
                        <ListBox.Item id={t.key} key={t.key} textValue={t.label} className={itemClasses}>
                          {t.label}
                        </ListBox.Item>
                      ))}
                    </ListBox>
                  </Select.Popover>
                </Select>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label className="text-zinc-400 text-sm">Min Salary</Label>
                <div className={fieldWrapperClasses}>
                  <Input name="salaryMin" type="number" defaultValue={job.salaryMin} className={inputElementClasses} />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label className="text-zinc-400 text-sm">Max Salary</Label>
                <div className={fieldWrapperClasses}>
                  <Input name="salaryMax" type="number" defaultValue={job.salaryMax} className={inputElementClasses} />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label className="text-zinc-400 text-sm">Status</Label>
                <Select name="status" defaultSelectedKey={job.status || "active"}>
                  <Select.Trigger className={selectTriggerClasses}>
                    <Select.Value />
                    <Select.Indicator />
                  </Select.Trigger>
                  <Select.Popover className={popoverClasses}>
                    <ListBox>
                      <ListBox.Item id="active" textValue="active" className={itemClasses}>Active</ListBox.Item>
                      <ListBox.Item id="closed" textValue="closed" className={itemClasses}>Closed</ListBox.Item>
                    </ListBox>
                  </Select.Popover>
                </Select>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label className="text-zinc-400 text-sm">Deadline</Label>
                <div className={fieldWrapperClasses}>
                  <Input name="deadline" type="date" defaultValue={job.deadline} className={inputElementClasses} />
                </div>
              </div>

              <div className="md:col-span-2">
                <div onClick={() => setIsRemote(!isRemote)} className="flex items-center justify-between p-4 bg-zinc-900/50 rounded-xl border border-zinc-800/80 cursor-pointer">
                  <span className="text-sm text-zinc-300">Remote Position</span>
                  <div className={`w-10 h-6 rounded-full p-0.5 transition-colors flex items-center ${isRemote ? 'bg-white' : 'bg-zinc-800'}`}>
                    <div className={`w-5 h-5 rounded-full shadow-md transform transition-transform ${isRemote ? 'bg-black translate-x-4' : 'bg-zinc-500 translate-x-0'}`} />
                  </div>
                </div>
              </div>

              {!isRemote && (
                <div className="md:col-span-2 flex flex-col gap-1.5">
                  <Label className="text-zinc-400 text-sm">Location</Label>
                  <div className={fieldWrapperClasses}>
                    <Input name="location" defaultValue={job.location} className={inputElementClasses} />
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <Label className="text-zinc-400 text-sm">Responsibilities</Label>
              <div className={`${fieldWrapperClasses} items-start`}>
                <TextArea name="responsibilities" defaultValue={job.responsibilities} rows={3} className={textareaElementClasses} />
              </div>

              <Label className="text-zinc-400 text-sm">Requirements</Label>
              <div className={`${fieldWrapperClasses} items-start`}>
                <TextArea name="requirements" defaultValue={job.requirements} rows={3} className={textareaElementClasses} />
              </div>

              <Label className="text-zinc-400 text-sm">Benefits (Optional)</Label>
              <div className={`${fieldWrapperClasses} items-start`}>
                <TextArea name="benefits" defaultValue={job.benefits} rows={2} className={textareaElementClasses} />
              </div>
            </div>
          </div>

          <div className="p-6 bg-zinc-900/30 border-t border-zinc-900/80 flex justify-end gap-3 w-full">
            <Button type="button" className="bg-transparent border border-zinc-800 text-zinc-300 rounded-xl px-5 py-2 text-sm" onPress={() => router.back()}>
              Cancel
            </Button>
            <Button type="submit" isLoading={isLoading} className="bg-white text-black font-semibold rounded-xl px-6 py-2 text-sm">
              Save Changes
            </Button>
          </div>
        </Form>
      </div>
    </div>
  );
}
