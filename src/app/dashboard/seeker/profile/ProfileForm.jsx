"use client";

import { useState } from "react";
import { Form, Input, Button, Label } from "@heroui/react";
import { toast } from "react-hot-toast";

export default function ProfileForm({ user }) {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
    };
    try {
      const res = await fetch('/api/auth/update-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        toast.success('Profile updated successfully!');
      } else {
        toast.error('Failed to update profile');
      }
    } catch {
      toast.error('Failed to update profile');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-[#121214] border border-zinc-800/60 rounded-xl p-6">
      <Form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex flex-col gap-1.5">
          <Label className="text-zinc-400 text-sm">Full Name</Label>
          <div className="w-full bg-[#1e1e20] border border-zinc-800 rounded-xl px-3 flex items-center">
            <Input name="name" defaultValue={user?.name} className="w-full bg-transparent text-zinc-200 text-base h-12 outline-none" />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label className="text-zinc-400 text-sm">Email</Label>
          <div className="w-full bg-[#1e1e20] border border-zinc-800 rounded-xl px-3 flex items-center">
            <Input value={user?.email} isDisabled className="w-full bg-transparent text-zinc-500 text-base h-12 outline-none" />
          </div>
          <p className="text-xs text-zinc-600">Email cannot be changed</p>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label className="text-zinc-400 text-sm">Role</Label>
          <div className="w-full bg-[#1e1e20] border border-zinc-800 rounded-xl px-3 flex items-center">
            <Input value={user?.role || 'seeker'} isDisabled className="w-full bg-transparent text-zinc-500 text-base h-12 outline-none capitalize" />
          </div>
        </div>

        <Button type="submit" isLoading={isLoading} className="bg-white text-black font-semibold rounded-xl px-6 py-2 text-sm">
          Save Changes
        </Button>
      </Form>
    </div>
  );
}
