"use client";

import React, { useState } from "react";
import {
    Form,
    Input,
    TextArea,
    Select,
    Label,
    ListBox,
    Button,
} from "@heroui/react";
import { toast } from "react-hot-toast";

// Official Gravity UI Icons
import { Clock, Globe, Pin } from "@gravity-ui/icons";

import { useRouter } from "next/navigation";
import { createJob } from "@/lib/actions/jobs";

export default function PostJobForm({ recruiterId, companies }) {
    const router = useRouter();

    // সিলেক্ট কম্পোনেন্টগুলোর ভ্যালু ট্র্যাক করার জন্য স্টেটস (HeroUI এর জন্য বাধ্যতামুলক)
    const [selectedCategory, setSelectedCategory] = useState(new Set([]));
    const [selectedType, setSelectedType] = useState(new Set([]));
    const [selectedCurrency, setSelectedCurrency] = useState(new Set(["USD"]));

    const [isRemote, setIsRemote] = useState(false);
    const [errors, setErrors] = useState({});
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
        setErrors({});

        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());

        // HeroUI Select এর Set থেকে পিওর স্ট্রিং ভ্যালু এক্সট্র্যাক্ট করা
        const category = Array.from(selectedCategory)[0] || "";
        const type = Array.from(selectedType)[0] || "";
        const currency = Array.from(selectedCurrency)[0] || "USD";

        // ক্লায়েন্ট সাইড ভ্যালিডেশন চেকিং
        const newErrors = {};
        if (!data.title) newErrors.title = "Job title is required";
        if (!category) newErrors.category = "Please select a category";
        if (!type) newErrors.type = "Please select a job type";
        if (!isRemote && !data.location) newErrors.location = "Location is required for non-remote roles";
        if (!data.responsibilities) newErrors.responsibilities = "Responsibilities are required";
        if (!data.requirements) newErrors.requirements = "Requirements are required";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setIsLoading(true);

        // ফুল কমপ্লিট পেলোড স্ট্রাকচার তৈরি
        const payload = {
            title: data.title,
            salaryMin: data.salaryMin || "0",
            salaryMax: data.salaryMax || "0",
            deadline: data.deadline || "",
            responsibilities: data.responsibilities,
            requirements: data.requirements,
            benefits: data.benefits || "",
            location: isRemote ? "Remote" : data.location,
            isRemote,
            category,
            type,
            currency,
            companyId: companies._id,
            companyName: companies.name,
            companyLogo: companies.logo || "",
            status: "active",
            recruiterId: recruiterId,
        };

        try {
            const res = await createJob(payload);

            setIsLoading(false);
            toast.success("Job posted successfully!");

            router.push("/dashboard/recruiter");
            router.refresh();
        } catch (error) {
            setIsLoading(false);
            toast.error("Failed to post the job. Please try again.");
            console.error(error);
        }
    };

    const fieldWrapperClasses = "w-full bg-[#1e1e20] border border-zinc-800 focus-within:border-zinc-500 hover:border-zinc-700 rounded-xl transition-colors px-3 flex items-center";
    const inputElementClasses = "w-full bg-transparent text-zinc-200 placeholder:text-zinc-600 text-base h-12 outline-none border-none focus:ring-0";
    const textareaElementClasses = "w-full bg-transparent text-zinc-200 placeholder:text-zinc-600 text-base py-3 outline-none border-none focus:ring-0 resize-y";

    const selectTriggerClasses = "w-full bg-[#1e1e20] border border-zinc-800 hover:border-zinc-700 focus:border-zinc-500 rounded-xl h-12 px-3 flex items-center justify-between text-zinc-200 text-base transition-colors";
    const popoverClasses = "bg-[#1e1e20] border border-zinc-800 rounded-xl shadow-xl text-zinc-200 p-1 min-w-[200px]";
    const itemClasses = "px-3 py-2 text-sm rounded-lg text-zinc-300 hover:bg-zinc-800 focus:bg-zinc-800 cursor-pointer transition-colors flex items-center justify-between";

    return (
        <div className="min-h-screen bg-[#0d0d0e] flex items-center justify-center p-4 antialiased">
            <div className="w-full max-w-2xl bg-[#121214] border border-zinc-900 rounded-xl shadow-2xl overflow-hidden">

                {/* Header */}

                <div className="p-6 border-b border-zinc-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-xl font-semibold text-zinc-100">Post a New Job</h1>
                        <p className="text-sm text-zinc-500 mt-1">
                            Fill out the details below to publish your opening on HireLoop.
                        </p>
                    </div>

                    {/* 🏢 ফিক্সড এবং আল্ট্রা-ক্লিন কোম্পানি স্ট্যাটাস ব্যাজ সেকশন */}
                    <div className="flex items-center gap-2 text-xs bg-zinc-850/40 border border-zinc-800/80 text-zinc-400 px-3 py-2 rounded-xl self-start sm:self-center max-w-full sm:max-w-[340px] flex-nowrap overflow-hidden">
                        <span className="flex-shrink-0 text-zinc-500">Posting as:</span>

                        {/* কোম্পানি নাম - এক লাইনে থাকবে, বড় হলে truncate (...) হবে */}
                        <span
                            className="text-white font-medium truncate max-w-[120px] sm:max-w-[150px]"
                            title={companies?.name} // মাউস হভার করলে যেন পুরো নাম দেখা যায়
                        >
                            {companies?.name}
                        </span>

                        {companies?.status && (
                            <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-bold uppercase tracking-wider flex-shrink-0 ${companies.status === "active" || companies.status === "verified"
                                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                                : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                                }`}>
                                {companies.status}
                            </span>
                        )}
                    </div>
                </div>

                {/* Form Body */}
                <>
                    {/* Case 1: Company is under review */}
                    {companies.status !== "active" && (
                        <div className="p-12 w-full flex flex-col items-center justify-center min-h-[300px]">
                            <div className="max-w-md text-center p-8 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 backdrop-blur-sm flex flex-col items-center gap-4">
                                {/* একটি সুন্দর রিলেটেড আইকন যোগ করতে পারেন (যেমন: Lucide React এর Clock) */}
                                <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 mb-2 animate-pulse">
                                    <Clock size={24} />
                                </div>
                                <h2 className="text-base font-semibold text-zinc-200 tracking-wide">
                                    Your company is under review
                                </h2>
                                <p className="text-sm text-zinc-500 leading-relaxed">
                                    Please wait for administrative approval before you can register new job listings.
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Case 2: Company is active */}
                    {companies.status === "active" && (
                        <Form onSubmit={handleSubmit} validationBehavior="native" className="w-full">
                            <div className="p-6 space-y-10 w-full">

                                {/* SECTION 1: Job Info */}
                                <section className="space-y-6">
                                    <div className="border-b border-zinc-800 pb-2">
                                        <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                                            Job Information
                                        </h2>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Job Title */}
                                        <div className="md:col-span-2 flex flex-col gap-1.5">
                                            <Label className="text-zinc-400 font-medium text-sm">Job Title</Label>
                                            <div className={`${fieldWrapperClasses} ${errors.title ? 'border-red-500 ring-1 ring-red-500' : ''}`}>
                                                <Input
                                                    name="title"
                                                    placeholder="e.g. Senior Full-Stack Engineer"
                                                    className={inputElementClasses}
                                                />
                                            </div>
                                            {errors.title && <span className="text-xs text-red-500 mt-1">{errors.title}</span>}
                                        </div>

                                        {/* Job Category */}
                                        <div className="flex flex-col gap-1.5">
                                            <Label className="text-zinc-400 font-medium text-sm">Job Category</Label>
                                            <Select
                                                className="w-full"
                                                placeholder="Select Category"
                                                aria-label="Job Category"
                                                selectedKeys={selectedCategory}
                                                onSelectionChange={setSelectedCategory}
                                            >
                                                <Select.Trigger className={selectTriggerClasses}>
                                                    <Select.Value className="text-zinc-200" />
                                                    <Select.Indicator />
                                                </Select.Trigger>
                                                <Select.Popover className={popoverClasses}>
                                                    <ListBox>
                                                        {categories.map((cat) => (
                                                            <ListBox.Item id={cat.key} key={cat.key} textValue={cat.label} className={itemClasses}>
                                                                {cat.label}
                                                            </ListBox.Item>
                                                        ))}
                                                    </ListBox>
                                                </Select.Popover>
                                            </Select>
                                            {errors.category && <span className="text-xs text-red-500 mt-1">{errors.category}</span>}
                                        </div>

                                        {/* Job Type */}
                                        <div className="flex flex-col gap-1.5">
                                            <Label className="text-zinc-400 font-medium text-sm">Job Type</Label>
                                            <Select
                                                className="w-full"
                                                placeholder="Select Type"
                                                aria-label="Job Type"
                                                selectedKeys={selectedType}
                                                onSelectionChange={setSelectedType}
                                            >
                                                <Select.Trigger className={selectTriggerClasses}>
                                                    <Select.Value className="text-zinc-200" />
                                                    <Select.Indicator />
                                                </Select.Trigger>
                                                <Select.Popover className={popoverClasses}>
                                                    <ListBox>
                                                        {jobTypes.map((type) => (
                                                            <ListBox.Item id={type.key} key={type.key} textValue={type.label} className={itemClasses}>
                                                                {type.label}
                                                            </ListBox.Item>
                                                        ))}
                                                    </ListBox>
                                                </Select.Popover>
                                            </Select>
                                            {errors.type && <span className="text-xs text-red-500 mt-1">{errors.type}</span>}
                                        </div>

                                        {/* Min Salary */}
                                        <div className="flex flex-col gap-1.5">
                                            <Label className="text-zinc-400 font-medium text-sm">Minimum Salary</Label>
                                            <div className={fieldWrapperClasses}>
                                                <Input
                                                    name="salaryMin"
                                                    type="number"
                                                    placeholder="0"
                                                    className={inputElementClasses}
                                                />
                                            </div>
                                        </div>

                                        {/* Max Salary */}
                                        <div className="flex flex-col gap-1.5">
                                            <Label className="text-zinc-400 font-medium text-sm">Maximum Salary</Label>
                                            <div className={fieldWrapperClasses}>
                                                <Input
                                                    name="salaryMax"
                                                    type="number"
                                                    placeholder="0"
                                                    className={inputElementClasses}
                                                />
                                            </div>
                                        </div>

                                        {/* Currency */}
                                        <div className="flex flex-col gap-1.5">
                                            <Label className="text-zinc-400 font-medium text-sm">Currency</Label>
                                            <Select
                                                className="w-full"
                                                placeholder="USD"
                                                selectedKeys={selectedCurrency}
                                                onSelectionChange={setSelectedCurrency}
                                            >
                                                <Select.Trigger className={selectTriggerClasses}>
                                                    <Select.Value className="text-zinc-200" />
                                                    <Select.Indicator />
                                                </Select.Trigger>
                                                <Select.Popover className={popoverClasses}>
                                                    <ListBox>
                                                        {currencies.map((curr) => (
                                                            <ListBox.Item id={curr.key} key={curr.key} textValue={curr.key} className={itemClasses}>
                                                                {curr.label}
                                                            </ListBox.Item>
                                                        ))}
                                                    </ListBox>
                                                </Select.Popover>
                                            </Select>
                                        </div>

                                        {/* Deadline */}
                                        <div className="flex flex-col gap-1.5">
                                            <Label className="text-zinc-400 font-medium text-sm">Application Deadline</Label>
                                            <div className={fieldWrapperClasses}>
                                                <Input
                                                    name="deadline"
                                                    type="date"
                                                    className={inputElementClasses}
                                                />
                                            </div>
                                        </div>

                                        {/* Remote Switch Widget */}
                                        <div
                                            onClick={() => setIsRemote(!isRemote)}
                                            className="md:col-span-2 flex items-center justify-between mt-2 p-4 bg-zinc-900/50 rounded-xl border border-zinc-800/80 cursor-pointer hover:border-zinc-700/80 transition-all select-none active:scale-[0.99]"
                                        >
                                            <div className="flex flex-col gap-0.5">
                                                <span className="text-sm font-medium text-zinc-300 flex items-center gap-2">
                                                    <Globe size={16} className="text-zinc-500" /> Remote Position
                                                </span>
                                                <span className="text-xs text-zinc-500">This role can be executed from anywhere</span>
                                            </div>

                                            <div className={`w-10 h-6 rounded-full p-0.5 transition-colors duration-200 flex items-center ${isRemote ? 'bg-white' : 'bg-zinc-800'}`}>
                                                <div className={`w-5 h-5 rounded-full shadow-md transform transition-transform duration-200 ${isRemote ? 'bg-black translate-x-4' : 'bg-zinc-500 translate-x-0'}`} />
                                            </div>
                                        </div>

                                        {/* Location Input */}
                                        {!isRemote && (
                                            <div className="md:col-span-2 flex flex-col gap-1.5 animate-fadeIn">
                                                <Label className="text-zinc-400 font-medium text-sm">Location</Label>
                                                <div className={`${fieldWrapperClasses} ${errors.location ? 'border-red-500 ring-1 ring-red-500' : ''}`}>
                                                    <Pin size={16} className="text-zinc-500 mr-2 flex-shrink-0" />
                                                    <Input
                                                        name="location"
                                                        placeholder="City, Country"
                                                        className={inputElementClasses}
                                                    />
                                                </div>
                                                {errors.location && <span className="text-xs text-red-500 mt-1">{errors.location}</span>}
                                            </div>
                                        )}
                                    </div>
                                </section>

                                <hr className="border-zinc-900" />

                                {/* SECTION 2: Job Description */}
                                <section className="space-y-6">
                                    <div className="border-b border-zinc-800 pb-2">
                                        <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                                            Job Description
                                        </h2>
                                    </div>

                                    <div className="space-y-5">
                                        {/* Responsibilities */}
                                        <div className="flex flex-col gap-1.5">
                                            <Label className="text-zinc-400 font-medium text-sm">Responsibilities</Label>
                                            <div className={`${fieldWrapperClasses} items-start ${errors.responsibilities ? 'border-red-500 ring-1 ring-red-500' : ''}`}>
                                                <TextArea
                                                    name="responsibilities"
                                                    placeholder="Tell us about the day-to-day duties..."
                                                    rows={4}
                                                    className={textareaElementClasses}
                                                />
                                            </div>
                                            {errors.responsibilities && <span className="text-xs text-red-500 mt-1">{errors.responsibilities}</span>}
                                        </div>

                                        {/* Requirements */}
                                        <div className="flex flex-col gap-1.5">
                                            <Label className="text-zinc-400 font-medium text-sm">Requirements</Label>
                                            <div className={`${fieldWrapperClasses} items-start ${errors.requirements ? 'border-red-500 ring-1 ring-red-500' : ''}`}>
                                                <TextArea
                                                    name="requirements"
                                                    placeholder="Required experience, tech stack skills..."
                                                    rows={4}
                                                    className={textareaElementClasses}
                                                />
                                            </div>
                                            {errors.requirements && <span className="text-xs text-red-500 mt-1">{errors.requirements}</span>}
                                        </div>

                                        {/* Benefits */}
                                        <div className="flex flex-col gap-1.5">
                                            <Label className="text-zinc-400 font-medium text-sm">Benefits (Optional)</Label>
                                            <div className={`${fieldWrapperClasses} items-start`}>
                                                <TextArea
                                                    name="benefits"
                                                    placeholder="Health insurance, flexible PTO..."
                                                    rows={3}
                                                    className={textareaElementClasses}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </section>

                            </div>

                            {/* Form Footer Action Buttons */}
                            <div className="p-6 bg-zinc-900/30 border-t border-zinc-900/80 backdrop-blur-md flex justify-end gap-3 w-full sticky bottom-0 z-10">
                                <Button
                                    type="button"
                                    className="bg-transparent border border-zinc-800 text-zinc-300 hover:bg-zinc-800/50 rounded-xl px-5 py-2 text-sm font-medium transition-colors"
                                    onPress={() => window.history.back()}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    isLoading={isLoading}
                                    className="bg-white text-black font-semibold rounded-xl px-6 py-2 text-sm hover:bg-zinc-200 transition-all shadow-lg active:scale-[0.98]"
                                >
                                    Register Job Listing
                                </Button>
                            </div>
                        </Form>
                    )}
                </>
            </div>
        </div>
    );
}