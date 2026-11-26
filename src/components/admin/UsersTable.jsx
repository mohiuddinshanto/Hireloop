"use client";

import React, { useState, useTransition } from 'react';
import { Table, Modal, Button } from '@heroui/react';
import { FaUserGraduate, FaBriefcase, FaUserShield, FaExclamationTriangle } from 'react-icons/fa';
import { updateUserRole } from '@/lib/actions/users';

const UserTable = ({ users: initialUsers }) => {
  // ১. স্টেট এবং ট্রানজিশন ডিক্লারেশন
  const [users, setUsers] = useState(initialUsers);
  const [isPending, startTransition] = useTransition();
  
  // HeroUI মডাল ওপেন/ক্লোজ করার জন্য ডিফল্ট রিঅ্যাক্ট স্টেট
  const [isOpen, setIsOpen] = useState(false);
  
  // মডালে কোন ইউজারের ডেটা দেখাবে তা ট্র্যাক করার স্টেট
  const [pendingAction, setPendingAction] = useState({
    userId: null,
    currentRole: null,
    newRole: null,
    userName: ""
  });

  // ২. রোল চেঞ্জের রিকোয়েস্ট ট্রিগার (মডাল ওপেন করবে)
  const triggerToggleRole = (userId, currentRole, userName) => {
    const newRole = currentRole === 'seeker' ? 'recruiter' : 'seeker';
    setPendingAction({ userId, currentRole, newRole, userName });
    setIsOpen(true); // মডাল ওপেন হবে
  };

  const triggerMakeAdmin = (userId, userName) => {
    setPendingAction({ userId, currentRole: 'user', newRole: 'admin', userName });
    setIsOpen(true); // মডাল ওপেন হবে
  };

  // ৩. মডালে "Confirm" চাপলে ফাইনাল অ্যাকশন ফায়ার হবে
  const handleConfirmRoleChange = () => {
    const { userId, newRole } = pendingAction;
    if (!userId || !newRole) return;

    // UI-তে ইনস্ট্যান্ট আপডেট (Optimistic Update)
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
    setIsOpen(false); // মডাল বন্ধ হবে

    startTransition(async () => {
      try {
        await updateUserRole(userId, newRole);
        console.log(`Successfully updated to ${newRole}`);
      } catch (error) {
        console.error("Failed to update role, reverting...", error);
        setUsers(initialUsers); // এরর হলে আগের ডেটায় ফিরে যাবে
      }
    });
  };

  // ৪. সাসপেন্ড এবং ডিলিট হ্যান্ডলার
  const handleStatusChange = (userId, currentStatus) => {
    console.log(`User ID: ${userId} - Changing status`);
  };

  const handleDelete = (userId) => {
    console.log(`Deleting user ID: ${userId}`);
  };

  return (
    <div className={`w-full bg-[#1e1e1e] text-white p-6 rounded-xl relative ${isPending ? 'opacity-70 pointer-events-none' : ''}`}>
      
      {/* ব্যাকএন্ডে সেভ হওয়ার সময় গ্লোবাল লোডিং মেসেজ */}
      {isPending && (
        <div className="absolute top-4 right-6 bg-amber-500 text-black px-3 py-1 rounded-md text-xs font-bold animate-pulse z-50">
          Updating Database...
        </div>
      )}

      <div className="mb-6">
        <h2 className="text-xl font-bold">Managing all registered users</h2>
        <p className="text-sm text-gray-400">Seekers, Recruiters, and Admins with role control.</p>
        <p className="text-xs text-gray-500 mt-1">Total Users: {users?.length || 0}</p>
      </div>

      <Table className="bg-[#18181b] rounded-lg">
        <Table.ScrollContainer>
          <Table.Content aria-label="Registered Users Table">
            <Table.Header>
              <Table.Column isRowHeader className="text-gray-400 bg-[#27272a]">User Name</Table.Column>
              <Table.Column className="text-gray-400 bg-[#27272a]">Email Address</Table.Column>
              <Table.Column className="text-gray-400 bg-[#27272a]">Role</Table.Column>
              <Table.Column className="text-gray-400 bg-[#27272a]">Join Date</Table.Column>
              <Table.Column className="text-gray-400 bg-[#27272a]">Status</Table.Column>
              <Table.Column className="text-gray-400 bg-[#27272a] text-right">Actions</Table.Column>
            </Table.Header>
            
            <Table.Body>
              {users?.map((user) => {
                const userId = user.id;
                const joinDate = user.createdAt?.$date 
                  ? new Date(user.createdAt.$date).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
                  : 'N/A';
                
                const isSuspended = user.status === 'suspended'; 
                const isAdmin = user.role === 'admin';

                return (
                  <Table.Row key={userId} className="border-b border-[#27272a] last:border-none hover:bg-[#27272a]/30 transition-colors">
                    {/* User Name & Avatar */}
                    <Table.Cell>
                      <div className="flex items-center gap-3">
                        {user.image ? (
                          <img src={user.image} alt={user.name} className="w-10 h-10 rounded-full object-cover" />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-[#3f3f46] flex items-center justify-center text-sm font-bold text-gray-300">
                            {user.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'U'}
                          </div>
                        )}
                        <span className="font-medium text-gray-200">{user.name || 'Unknown User'}</span>
                      </div>
                    </Table.Cell>

                    {/* Email */}
                    <Table.Cell className="text-gray-400">{user.email}</Table.Cell>

                    {/* Role Tag */}
                    <Table.Cell>
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium capitalize ${
                        isAdmin 
                          ? 'bg-amber-950/40 text-amber-400 border border-amber-900/60' 
                          : 'bg-[#27272a] text-gray-300'
                      }`}>
                        {isAdmin && <FaUserShield size={12} />}
                        {user.role === 'recruiter' && <FaBriefcase size={12} />}
                        {user.role === 'seeker' && <FaUserGraduate size={12} />}
                        {user.role || 'seeker'}
                      </span>
                    </Table.Cell>

                    {/* Join Date */}
                    <Table.Cell className="text-gray-400">{joinDate}</Table.Cell>

                    {/* Status */}
                    <Table.Cell>
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        isSuspended 
                          ? 'bg-red-950/50 text-red-400 border border-red-900' 
                          : 'bg-green-950/50 text-green-400 border border-green-900'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${isSuspended ? 'bg-red-500' : 'bg-green-500'}`} />
                        {isSuspended ? 'Suspended' : 'Active'}
                      </span>
                    </Table.Cell>

                    {/* Actions Row */}
                    <Table.Cell className="text-right">
                      <div className="flex items-center justify-end gap-3 text-sm">
                        {isAdmin ? (
                          <button 
                            onClick={() => triggerToggleRole(userId, 'admin', user.name)}
                            className="text-amber-500 hover:text-amber-400 transition-colors font-medium"
                          >
                            Remove Admin
                          </button>
                        ) : (
                          <>
                            <button 
                              onClick={() => triggerToggleRole(userId, user.role, user.name)}
                              className="text-gray-400 hover:text-white transition-colors"
                            >
                              {user.role === 'recruiter' ? 'Make Seeker' : 'Make Recruiter'}
                            </button>

                            <button 
                              onClick={() => triggerMakeAdmin(userId, user.name)}
                              className="text-amber-500 hover:text-amber-400 transition-colors font-medium"
                            >
                              Make Admin
                            </button>
                          </>
                        )}

                        {!isAdmin && (
                          <button 
                            onClick={() => handleStatusChange(userId, user.status)}
                            className={`${isSuspended ? 'text-green-500 hover:text-green-400' : 'text-red-500 hover:text-red-400'} transition-colors`}
                          >
                            {isSuspended ? 'Activate' : 'Suspend'}
                          </button>
                        )}

                        {isSuspended && (
                          <button 
                            onClick={() => handleDelete(userId)}
                            className="text-gray-400 hover:text-red-500 transition-colors"
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </Table.Cell>
                  </Table.Row>
                );
              })}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
        <Table.Footer />
      </Table>

      {/* ==================== HEROUI DYNAMIC CONFIRMATION MODAL ==================== */}
      {/* isOpen প্রপটি এখন সরাসরি আমাদের লোকাল স্টেট থেকে কন্ট্রোল হচ্ছে */}
      <Modal isOpen={isOpen} onOpenChange={(open) => setIsOpen(open)} className="dark text-white">
        <Modal.Backdrop className="bg-black/50 backdrop-blur-sm">
          <Modal.Container>
            <Modal.Dialog className="bg-[#1c1c1f] border border-[#27272a] rounded-2xl">
              <Modal.CloseTrigger className="text-gray-400 hover:text-white" onClick={() => setIsOpen(false)} />
              
              <Modal.Header className="flex gap-2 items-center pt-6 px-6">
                <FaExclamationTriangle className="text-amber-500" size={20} />
                <Modal.Heading className="text-lg font-bold">Confirm Role Change</Modal.Heading>
              </Modal.Header>
              
              <Modal.Body className="py-4 px-6 text-sm text-gray-300">
                Are you sure you want to change the role of{" "}
                <span className="font-bold text-white text-base">&quot;{pendingAction.userName || 'this user'}&quot;</span> to{" "}
                <span className="capitalize font-bold text-amber-400 text-base">{pendingAction.newRole}</span>? 
                {pendingAction.newRole === 'admin' && " This will grant them full administrative access over the system."}
              </Modal.Body>
              
              <Modal.Footer className="flex justify-end gap-3 pb-6 px-6">
                <Button 
                  size="sm" 
                  variant="flat" 
                  className="bg-[#27272a] text-white hover:bg-[#3f3f46]"
                  onClick={() => setIsOpen(false)}
                >
                  Cancel
                </Button>
                <Button 
                  size="sm" 
                  className="bg-amber-500 text-black font-semibold hover:bg-amber-400"
                  onClick={handleConfirmRoleChange}
                >
                  Confirm Change
                </Button>
              </Modal.Footer>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>

    </div>
  );
};

export default UserTable;