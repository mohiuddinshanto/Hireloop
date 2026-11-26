"use client";

import { useState } from "react";
import { Table, Button, Modal } from "@heroui/react";
import { FiEye, FiEdit2, FiTrash2 } from "react-icons/fi";
import { useRouter } from "next/navigation";
import { deleteJob } from "@/lib/actions/jobs";
import { toast } from "react-hot-toast";

export default function JobTableClient({ jobs = [] }) {
  const router = useRouter();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deletingJob, setDeletingJob] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleView = (id) => {
    window.open(`/jobs/${id}`, '_blank');
  };

  const handleEdit = (id) => {
    router.push(`/dashboard/recruiter/jobs/${id}/edit`);
  };

  const confirmDelete = (job) => {
    setDeletingJob(job);
    setShowDeleteModal(true);
  };

  const handleDelete = async () => {
    if (!deletingJob) return;
    setIsDeleting(true);
    try {
      const res = await deleteJob(deletingJob._id || deletingJob.id);
      if (res) {
        toast.success('Job deleted successfully');
        setShowDeleteModal(false);
        setDeletingJob(null);
        router.refresh();
      }
    } catch (err) {
      toast.error('Failed to delete job');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="w-full bg-[#0d0d0e] p-4 rounded-xl text-white">
      <Table aria-label="Job Postings Table">
        <Table.ScrollContainer>
          <Table.Content className="min-w-[600px]">
            <Table.Header>
              <Table.Column isRowHeader className="bg-transparent text-gray-400 font-medium text-sm border-b border-zinc-800 pb-3">
                Job Title
              </Table.Column>
              <Table.Column className="bg-transparent text-gray-400 font-medium text-sm border-b border-zinc-800 pb-3">
                Type / Category
              </Table.Column>
              <Table.Column className="bg-transparent text-gray-400 font-medium text-sm border-b border-zinc-800 pb-3">
                Location
              </Table.Column>
              <Table.Column className="bg-transparent text-gray-400 font-medium text-sm border-b border-zinc-800 pb-3">
                Status
              </Table.Column>
              <Table.Column className="bg-transparent text-gray-400 font-medium text-sm border-b border-zinc-800 pb-3 text-right pr-6">
                Actions
              </Table.Column>
            </Table.Header>

            <Table.Body emptyContent={"No jobs found."}>
              {jobs.map((job) => (
                <Table.Row 
                  key={job._id || job.id} 
                  className="border-b border-zinc-900/50 last:border-none hover:bg-zinc-900/30 transition-colors"
                >
                  <Table.Cell className="py-4 font-semibold text-zinc-100">
                    {job.title}
                  </Table.Cell>
                  <Table.Cell className="py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-zinc-200">{job.type}</span>
                      <span className="text-xs text-zinc-500">{job.category}</span>
                    </div>
                  </Table.Cell>
                  <Table.Cell className="py-4 text-zinc-300">
                    {job.location}
                  </Table.Cell>
                  <Table.Cell className="py-4">
                    <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full capitalize ${
                      job.status === 'active' 
                        ? 'bg-green-950/40 text-green-400 border border-green-900/50'
                        : job.status === 'closed'
                        ? 'bg-red-950/40 text-red-400 border border-red-900/50'
                        : 'bg-yellow-950/40 text-yellow-400 border border-yellow-900/50'
                    }`}>
                      {job.status || "Active"}
                    </span>
                  </Table.Cell>
                  <Table.Cell className="py-4 text-right">
                    <div className="flex items-center justify-end gap-4 pr-4">
                      <button 
                        onClick={() => handleView(job._id || job.id)}
                        className="text-zinc-400 hover:text-white transition-colors p-1"
                        title="View"
                      >
                        <FiEye size={18} />
                      </button>
                      <button 
                        onClick={() => handleEdit(job._id || job.id)}
                        className="text-zinc-400 hover:text-white transition-colors p-1"
                        title="Edit"
                      >
                        <FiEdit2 size={16} />
                      </button>
                      <button 
                        onClick={() => confirmDelete(job)}
                        className="text-red-500/80 hover:text-red-400 transition-colors p-1"
                        title="Delete"
                      >
                        <FiTrash2 size={18} />
                      </button>
                    </div>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>

      <Modal isOpen={showDeleteModal} onOpenChange={(open) => { if (!open) setShowDeleteModal(false); }} className="dark text-white">
        <Modal.Backdrop className="bg-black/50 backdrop-blur-sm">
          <Modal.Container>
            <Modal.Dialog className="bg-[#1c1c1f] border border-[#27272a] rounded-2xl">
              <Modal.CloseTrigger className="text-gray-400 hover:text-white" onClick={() => setShowDeleteModal(false)} />
              <Modal.Header className="flex gap-2 items-center pt-6 px-6">
                <FiTrash2 className="text-red-500" size={20} />
                <Modal.Heading className="text-lg font-bold">Delete Job</Modal.Heading>
              </Modal.Header>
              <Modal.Body className="py-4 px-6 text-sm text-gray-300">
                Are you sure you want to delete <span className="font-bold text-white">&quot;{deletingJob?.title}&quot;</span>? This action cannot be undone.
              </Modal.Body>
              <Modal.Footer className="flex justify-end gap-3 pb-6 px-6">
                <Button 
                  size="sm" 
                  variant="flat" 
                  className="bg-[#27272a] text-white hover:bg-[#3f3f46]"
                  onClick={() => setShowDeleteModal(false)}
                >
                  Cancel
                </Button>
                <Button 
                  size="sm" 
                  className="bg-red-600 text-white font-semibold hover:bg-red-500"
                  onClick={handleDelete}
                  isLoading={isDeleting}
                >
                  Delete
                </Button>
              </Modal.Footer>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </div>
  );
}
