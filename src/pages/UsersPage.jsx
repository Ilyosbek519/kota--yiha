import React, { useEffect, useState } from "react";
import { db } from "../firebase/config";  
import { collection, getDocs } from "firebase/firestore";

export default function UserPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const usersCollection = collection(db, "users");
      const snapshot = await getDocs(usersCollection);
      const usersData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setUsers(usersData);
    } catch (error) {
      console.error("Foydalanuvchilarni olishda xatolik:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Foydalanuvchilar ro‘yxati (Firestore)</h1>
        <button
          onClick={fetchUsers}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded shadow disabled:opacity-50"
          disabled={loading}
        >
          {loading ? "Yuklanmoqda..." : "Yangilash"}
        </button>
      </div>

      {users.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {users.map(user => (
            <div 
              key={user.id} 
              className="bg-white rounded-lg shadow-md p-4 flex items-center space-x-4 hover:shadow-xl transition-shadow"
            >
              <img
                src={user.photoURL || "https://via.placeholder.com/64"}
                alt={user.displayName || "Foydalanuvchi rasmi"}
                className="w-16 h-16 rounded-full object-cover border-2 border-gray-300"
              />

              <div>
                <h2 className="text-lg font-semibold text-gray-900">{user.displayName || "Ism yo‘q"}</h2>
                <p className="text-sm text-gray-500">{user.email || "Email yo‘q"}</p>
              </div>

              <div
                className={`ml-auto w-4 h-4 rounded-full ${
                  user.online ? "bg-green-500" : "bg-gray-400"
                }`}
                title={user.online ? "Online" : "Offline"}
              />
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-600 text-center mt-20 text-lg">Foydalanuvchi topilmadi</p>
      )}
    </div>
  );
}
