"use client";
import { useState, useRef } from "react";
import {
  Form,
  Input,
  Button,
  Label,
  Select,
  ListBox,
  TextArea,
} from "@heroui/react";
import {
  Briefcase,
  Globe,
  Pin,
  Persons,
  Pencil,
  ArrowUpFromSquare,
  CircleCheck,
  CircleXmark,
  Clock,
  ArrowLeft,
} from "@gravity-ui/icons";
import { createCompany } from "@/lib/actions/company";

// ─── Style tokens (matching your dark theme) ────────────────────────────────
const fieldWrapperClasses =
  "flex items-center w-full bg-[#18181b] border border-zinc-800/60 rounded-xl px-3 py-2.5 focus-within:border-zinc-600 transition-colors";
const inputElementClasses =
  "flex-1 bg-transparent outline-none text-sm text-zinc-100 placeholder:text-zinc-600 min-w-0";
const textareaElementClasses =
  "flex-1 bg-transparent outline-none text-sm text-zinc-100 placeholder:text-zinc-600 resize-none w-full";
const selectTriggerClasses =
  "w-full bg-[#18181b] border border-zinc-800/60 rounded-xl px-3 py-2.5 text-sm text-zinc-100 flex items-center justify-between focus:border-zinc-600 transition-colors";
const popoverClasses =
  "bg-[#18181b] border border-zinc-800/60 rounded-xl overflow-hidden shadow-xl";
const itemClasses =
  "px-3 py-2 text-sm text-zinc-300 hover:bg-zinc-800/60 cursor-pointer flex items-center justify-between transition-colors";

// ─── Data ────────────────────────────────────────────────────────────────────
const industries = [
  { key: "technology", label: "Technology" },
  { key: "finance", label: "Finance" },
  { key: "healthcare", label: "Healthcare" },
  { key: "education", label: "Education" },
  { key: "retail", label: "Retail" },
  { key: "manufacturing", label: "Manufacturing" },
  { key: "media", label: "Media & Entertainment" },
  { key: "real_estate", label: "Real Estate" },
  { key: "logistics", label: "Logistics & Supply Chain" },
  { key: "other", label: "Other" },
];

const employeeRanges = [
  { key: "1-10", label: "1–10 employees" },
  { key: "11-50", label: "11–50 employees" },
  { key: "51-200", label: "51–200 employees" },
  { key: "201-500", label: "201–500 employees" },
  { key: "501-1000", label: "501–1,000 employees" },
  { key: "1001+", label: "1,001+ employees" },
];

// ─── Status Badge ─────────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  const map = {
    pending: {
      label: "Pending Review",
      icon: <Clock size={13} />,
      cls: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    },
    approved: {
      label: "Approved",
      icon: <CircleCheck size={13} />,
      cls: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    },
    rejected: {
      label: "Rejected",
      icon: <CircleXmark size={13} />,
      cls: "bg-red-500/10 text-red-400 border-red-500/20",
    },
  };

  const { label, icon, cls } = map[status] ?? map.pending;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${cls}`}
    >
      {icon}
      {label}
    </span>
  );
}

// ─── Logo Upload Button ───────────────────────────────────────────────────────
function LogoUpload({ preview, onFileChange, uploading }) {
  const fileRef = useRef(null);
  return (
    <div className="flex flex-col gap-2">
      <Label className="text-zinc-400 font-medium text-sm">Company Logo</Label>
      <div
        onClick={() => fileRef.current?.click()}
        className="flex items-center gap-4 bg-[#18181b] border border-zinc-800/60 rounded-xl p-3 cursor-pointer hover:border-zinc-600 transition-colors"
      >
        {preview ? (
          <img
            src={preview}
            alt="Logo preview"
            className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
          />
        ) : (
          <div className="w-12 h-12 rounded-lg bg-zinc-800/70 flex items-center justify-center flex-shrink-0">
            <ArrowUpFromSquare size={20} className="text-zinc-500" />
          </div>
        )}
        <div className="flex flex-col">
          <span className="text-sm text-zinc-300 font-medium">
            {uploading ? "Uploading…" : preview ? "Change image" : "Upload image"}
          </span>
          <span className="text-xs text-zinc-600">PNG, JPG up to 5 MB</span>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="image/png,image/jpeg,image/jpg"
          className="hidden"
          onChange={onFileChange}
        />
      </div>
    </div>
  );
}

// ─── Detail Row ───────────────────────────────────────────────────────────────
function DetailRow({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 text-zinc-500">{icon}</div>
      <div className="flex flex-col gap-0.5">
        <span className="text-xs text-zinc-600 uppercase tracking-wider font-medium">
          {label}
        </span>
        <span className="text-sm text-zinc-200">{value || "—"}</span>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function CompanyForm({recruiterId, companies}) {
  const [company, setCompany] = useState(companies);
  const [mode, setMode] = useState("view"); 
  const [isLoading, setIsLoading] = useState(false);
  const [logoPreview, setLogoPreview] = useState(null);
  const [logoUrl, setLogoUrl] = useState("");
  const [logoUploading, setLogoUploading] = useState(false);
  const [errors, setErrors] = useState({});

  // ── Server-side upload ──────────────────────────────────────────────────
  const handleLogoChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLogoPreview(URL.createObjectURL(file));
    setLogoUploading(true);
    try {
      const reader = new FileReader();
      reader.onload = async (evt) => {
        const base64 = evt.target.result.split(',')[1];
        const res = await fetch('/api/upload', {
          method: "POST",
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ image: base64 })
        });
        const data = await res.json();
        if (data.url) setLogoUrl(data.url);
        setLogoUploading(false);
      };
      reader.readAsDataURL(file);
    } catch {
      console.error("Logo upload failed");
      setLogoUploading(false);
    }
  };

  // ── Validation ────────────────────────────────────────────────────────────
  const validate = (form) => {
    const errs = {};
    if (!form.get("name")?.trim()) errs.name = "Company name is required.";
    if (!form.get("industry")) errs.industry = "Please select an industry.";
    if (!form.get("location")?.trim()) errs.location = "Location is required.";
    if (!form.get("employeeCount")) errs.employeeCount = "Select a range.";
    return errs;
  };

  // ── Submit ────────────────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const errs = validate(formData);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setIsLoading(true);

    const payload = {
      name: formData.get("name"),
      website: formData.get("website"),
      industry: formData.get("industry"),
      location: formData.get("location"),
      employeeCount: formData.get("employeeCount"),
      description: formData.get("description"),
      logo: logoUrl,
      status: company && company?.status ? company?.status : "pending",
      recruiterId:recruiterId
    };


    try {
      const res = await createCompany(payload);
      if (!res?.insertedId) throw new Error(res?.message || 'Could not save the company profile');
      setCompany({ ...payload, _id: res.insertedId, status: 'pending' });
      setMode("view");
      alert('Company registered successfully! It will be visible after admin approval.');
    } catch (error) {
      alert(error.message || 'Could not save the company profile. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };


  // ─────────────────────────────────────────────────────────────────────────
  // STATE 1: No company registered
  // ─────────────────────────────────────────────────────────────────────────
  if (!company?._id && mode === "view") {
    return (
      <div className="min-h-[340px] flex flex-col items-center justify-center gap-5 bg-[#18181b] rounded-2xl border border-zinc-800/60 p-10">
        <div className="w-16 h-16 rounded-2xl bg-zinc-800/70 flex items-center justify-center">
          <Briefcase size={28} className="text-zinc-500" />
        </div>
        <div className="text-center">
          <p className="text-zinc-200 font-semibold text-base mb-1">
            No company registered
          </p>
          <p className="text-zinc-500 text-sm max-w-xs">
            Register your company to start posting jobs and managing your employer profile.
          </p>
        </div>
        <Button
          onPress={() => setMode("register")}
          className="bg-white text-black font-semibold rounded-xl px-6 py-2.5 text-sm hover:bg-zinc-200 transition-colors"
        >
          Register Company
        </Button>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // STATE 2: Register / Edit Form
  // ─────────────────────────────────────────────────────────────────────────
  if (mode === "register" || mode === "edit") {
    return (
      <div className="bg-[#0f0f11] rounded-2xl border border-zinc-800/60 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 border-b border-zinc-900 flex items-center gap-3">
          {mode === "edit" && (
            <button
              onClick={() => setMode("view")}
              className="text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              <ArrowLeft size={18} />
            </button>
          )}
          <div>
            <h1 className="text-base font-semibold text-zinc-100">
              {mode === "edit" ? "Edit Company" : "Register Company"}
            </h1>
            <p className="text-xs text-zinc-500 mt-0.5">
              {mode === "edit" ? "Update your company information below." : "Fill in your company details to get started."}
            </p>
          </div>
        </div>

        <Form onSubmit={handleSubmit} validationBehavior="native">
          <div className="p-6 space-y-8 w-full">
            {/* SECTION: Company Info */}
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-4">
                Company Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Company Name */}
                <div className="flex flex-col">
                  <Label className="text-zinc-400 font-medium text-sm mb-1">Company Name</Label>
                  <div className={`${fieldWrapperClasses} ${errors.name ? "border-red-500/60" : ""}`}>
                    <Input
                      name="name"
                      defaultValue={company?.name}
                      placeholder="e.g. Acme Corp"
                      className={inputElementClasses}
                    />
                  </div>
                  {errors.name && <span className="text-xs text-red-400 mt-1">{errors.name}</span>}
                </div>

                {/* Industry */}
                <div className="flex flex-col">
                  <Label className="text-zinc-400 font-medium text-sm mb-1">Industry / Category</Label>
                  <Select
                    name="industry"
                    defaultSelectedKey={company?.industry}
                    className="w-full"
                    placeholder="Select Industry"
                  >
                    <Select.Trigger className={selectTriggerClasses}>
                      <Select.Value />
                      <Select.Indicator />
                    </Select.Trigger>
                    <Select.Popover className={popoverClasses}>
                      <ListBox>
                        {industries.map((ind) => (
                          <ListBox.Item
                            key={ind.key}
                            id={ind.key}
                            textValue={ind.label}
                            className={itemClasses}
                          >
                            {ind.label}
                            <ListBox.ItemIndicator />
                          </ListBox.Item>
                        ))}
                      </ListBox>
                    </Select.Popover>
                  </Select>
                  {errors.industry && <span className="text-xs text-red-400 mt-1">{errors.industry}</span>}
                </div>

                {/* Website URL */}
                <div className="flex flex-col">
                  <Label className="text-zinc-400 font-medium text-sm mb-1">Website URL</Label>
                  <div className={fieldWrapperClasses}>
                    <span className="text-xs text-zinc-600 bg-zinc-800/80 border border-zinc-700/40 rounded-md px-2 py-0.5 mr-2 flex-shrink-0">
                      https://
                    </span>
                    <Input
                      name="website"
                      defaultValue={company?.website}
                      placeholder="www.company.com"
                      className={inputElementClasses}
                    />
                  </div>
                </div>

                {/* Location */}
                <div className="flex flex-col">
                  <Label className="text-zinc-400 font-medium text-sm mb-1">Location</Label>
                  <div className={`${fieldWrapperClasses} ${errors.location ? "border-red-500/60" : ""}`}>
                    <Pin size={15} className="text-zinc-500 mr-2 flex-shrink-0" />
                    <Input
                      name="location"
                      defaultValue={company?.location}
                      placeholder="City, Country"
                      className={inputElementClasses}
                    />
                  </div>
                  {errors.location && <span className="text-xs text-red-400 mt-1">{errors.location}</span>}
                </div>

                {/* Employee Count */}
                <div className="flex flex-col">
                  <Label className="text-zinc-400 font-medium text-sm mb-1">Employee Count Range</Label>
                  <Select
                    name="employeeCount"
                    defaultSelectedKey={company?.employeeCount}
                    className="w-full"
                    placeholder="Select Range"
                  >
                    <Select.Trigger className={selectTriggerClasses}>
                      <Select.Value />
                      <Select.Indicator />
                    </Select.Trigger>
                    <Select.Popover className={popoverClasses}>
                      <ListBox>
                        {employeeRanges.map((r) => (
                          <ListBox.Item
                            key={r.key}
                            id={r.key}
                            textValue={r.label}
                            className={itemClasses}
                          >
                            {r.label}
                            <ListBox.ItemIndicator />
                          </ListBox.Item>
                        ))}
                      </ListBox>
                    </Select.Popover>
                  </Select>
                  {errors.employeeCount && <span className="text-xs text-red-400 mt-1">{errors.employeeCount}</span>}
                </div>

                {/* Logo Upload */}
                <div className="flex flex-col">
                  <LogoUpload
                    preview={logoPreview || company?.logo}
                    onFileChange={handleLogoChange}
                    uploading={logoUploading}
                  />
                </div>

                {/* Description */}
                <div className="md:col-span-2 flex flex-col">
                  <Label className="text-zinc-400 font-medium text-sm mb-1">Brief Description</Label>
                  <div className={`${fieldWrapperClasses} items-start`}>
                    <TextArea
                      name="description"
                      defaultValue={company?.description}
                      placeholder="Tell us about your company's mission and culture…"
                      rows={4}
                      className={textareaElementClasses}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 bg-[#18181b] border-t border-zinc-900 flex justify-end gap-3 w-full">
            <Button
              type="button"
              variant="flat"
              className="bg-transparent border border-zinc-800 text-zinc-300 hover:bg-zinc-800/50 rounded-xl px-5 py-2 text-sm font-medium transition-colors"
              onPress={() => setMode("view")}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              isLoading={isLoading}
              disabled={logoUploading}
              className="bg-white text-black font-semibold rounded-xl px-6 py-2 text-sm hover:bg-zinc-200 transition-colors"
            >
              {mode === "edit" ? "Save Changes" : "Register Company"}
            </Button>
          </div>
        </Form>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // STATE 3: Company Details View
  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div className="bg-[#0f0f11] rounded-2xl border border-zinc-800/60 overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 border-b border-zinc-900 flex items-center justify-between">
        <h1 className="text-base font-semibold text-zinc-100">Company Profile</h1>
        <Button
          onPress={() => setMode("edit")}
          className="flex items-center gap-2 bg-transparent border border-zinc-700 text-zinc-300 hover:bg-zinc-800/50 rounded-xl px-4 py-2 text-sm font-medium transition-colors"
        >
          <Pencil size={14} />
          Edit
        </Button>
      </div>

      {/* Hero strip */}
      <div className="px-6 pt-6 pb-5 flex items-center gap-5 border-b border-zinc-900">
        {company.logo ? (
          <img
            src={company.logo}
            alt={`${company.name} logo`}
            className="w-16 h-16 rounded-2xl object-cover border border-zinc-800/60 flex-shrink-0"
          />
        ) : (
          <div className="w-16 h-16 rounded-2xl bg-zinc-800/70 flex items-center justify-center flex-shrink-0">
            <Briefcase size={24} className="text-zinc-500" />
          </div>
        )}
        <div className="flex flex-col gap-1.5 min-w-0">
          <h2 className="text-lg font-bold text-zinc-100 truncate">{company.name}</h2>
          <div className="flex items-center gap-2 flex-wrap">
            <StatusBadge status={company.status} />
            {company.industry && (
              <span className="text-xs text-zinc-500 bg-zinc-800/60 border border-zinc-800/60 rounded-full px-2.5 py-0.5">
                {industries.find((i) => i.key === company.industry)?.label ?? company.industry}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Detail grid */}
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
        <DetailRow
          icon={<Globe size={15} />}
          label="Website"
          value={
            company.website ? (
              <a
                href={`https://${company.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                {company.website}
              </a>
            ) : null
          }
        />
        <DetailRow
          icon={<Pin size={15} />}
          label="Location"
          value={company.location}
        />
        <DetailRow
          icon={<Persons size={15} />}
          label="Employee Count"
          value={
            employeeRanges.find((r) => r.key === company.employeeCount)?.label ??
            company.employeeCount
          }
        />
        <DetailRow
          icon={<Briefcase size={15} />}
          label="Industry"
          value={
            industries.find((i) => i.key === company.industry)?.label ??
            company.industry
          }
        />

        {company.description && (
          <div className="md:col-span-2 pt-2 border-t border-zinc-900">
            <p className="text-xs text-zinc-600 uppercase tracking-wider font-medium mb-2">
              About
            </p>
            <p className="text-sm text-zinc-300 leading-relaxed">
              {company.description}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
