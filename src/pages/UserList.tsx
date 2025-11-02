import { motion } from "framer-motion";
import { Plus, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { Modal } from "../components/Modal";
import { Toast } from "../components/Toast";
import { UserCard } from "../components/UserCard";
import { UserForm } from "../components/UserForm";
import { UserSkeleton } from "../components/UserSkeleton";
import { useDebounce } from "../hooks/useDebounce";
import { useLocalUsers } from "../hooks/useLocalUsers";
import { useUsers } from "../hooks/useUsers";
import type { CombinedUser, LocalUser } from "../types";

export const UserList = () => {
  const navigate = useNavigate();
  const { data: apiUsers, isLoading, error } = useUsers();
  const { localUsers, addUser, removeUser } = useLocalUsers();
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  const allUsers = useMemo(() => {
    return [...(apiUsers || []), ...localUsers];
  }, [apiUsers, localUsers]);

  const filteredUsers = useMemo(() => {
    if (!debouncedSearchQuery.trim()) return allUsers;
    const query = debouncedSearchQuery.toLowerCase();
    return allUsers.filter(
      (user) =>
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query)
    );
  }, [allUsers, debouncedSearchQuery]);

  const handleAddUser = (userData: Omit<LocalUser, "id">) => {
    addUser(userData);
    setIsModalOpen(false);
    setShowToast(true);
  };

  const handleViewUser = (id: number) => {
    navigate(`/user/${id}`);
  };

  const handleDeleteUser = (id: number) => {
    const isLocal = localUsers.some((u) => u.id === id);
    if (isLocal) {
      removeUser(id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div className="relative flex-1 max-w-md w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button
          variant="primary"
          onClick={() => setIsModalOpen(true)}
          className="w-full sm:w-auto"
        >
          <Plus className="w-5 h-5 mr-2 inline" />
          Add User
        </Button>
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <UserSkeleton key={i} />
          ))}
        </div>
      )}

      {error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400"
        >
          Error loading users. Please try again later.
        </motion.div>
      )}

      {!isLoading && !error && filteredUsers.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12 text-gray-500 dark:text-gray-400"
        >
          {debouncedSearchQuery
            ? "No users found matching your search."
            : "No users available."}
        </motion.div>
      )}

      {!isLoading && !error && filteredUsers.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredUsers.map((user, index) => {
            const isLocal = localUsers.some((u) => u.id === user.id);
            return (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <UserCard
                  user={user as CombinedUser}
                  onView={handleViewUser}
                  onDelete={isLocal ? handleDeleteUser : undefined}
                  isLocal={isLocal}
                />
              </motion.div>
            );
          })}
        </motion.div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New User"
      >
        <UserForm
          onSubmit={handleAddUser}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>

      <Toast
        message="User successfully added!"
        isVisible={showToast}
        onClose={() => setShowToast(false)}
      />
    </div>
  );
};
