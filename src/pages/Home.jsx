import { Home, Settings, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function HomePage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchImages = async () => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const accessKey = "JwyBQbAcakEEXcBkufus8DlgDfnqfWCUeRBR0XXzEKc"; 
      const res = await fetch(
        `https://api.unsplash.com/search/photos?page=1&per_page=30&query=${encodeURIComponent(
          query
        )}&client_id=${accessKey}`
      );
      const data = await res.json();
      if (data.results.length > 0) {
        setImages(data.results);
      } else {
        setImages([]);
      }
    } catch (err) {
      console.error("Rasm qidirishda xatolik:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <div className="w-20 bg-gray-700 text-white flex flex-col items-center py-4 space-y-6 border-r border-gray-500">
        <button
          className="p-3 hover:bg-gray-800 rounded-lg"
          onClick={() => navigate("/")}
        >
          <Home size={24} />
        </button>

        <button
          className="p-3 hover:bg-gray-800 rounded-lg"
          onClick={() => navigate("/users")}
        >
          <Users size={24} />
        </button>

        <button className="p-3 hover:bg-gray-800 rounded-lg mt-auto">
          <Settings size={24} />
        </button>
      </div>

      <div className="flex-1 bg-gray-600 p-6 text-white overflow-y-auto">
        <h1 className="text-2xl font-bold mb-4">Image Search</h1>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Rasm qidirish..."
            className="px-4 py-2 rounded-lg text-white flex-1 focus:outline-none focus:ring-2 focus:ring-blue-500 border"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            onClick={searchImages}
            className="bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Qidirish
          </button>
        </div>

        {loading && <p>Yuklanmoqda...</p>}
        {!loading && images.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {images.map((img) => (
              <img
                key={img.id}
                src={img.urls.small}
                alt={img.alt_description}
                className="w-full h-48 object-cover rounded-lg shadow-lg"
              />
            ))}
          </div>
        )}

        {!loading && images.length === 0 && query && (
          <p className="text-gray-300">Hech narsa topilmadi</p>
        )}
      </div>
    </div>
  );
}
