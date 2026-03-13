export default function PostCard({ title, body }) {
  return (
    <div className="border rounded-lg p-4 shadow bg-blue-50 hover:bg-blue-100 transition">
      <h2 className="text-lg font-bold mb-2 text-blue-900">{title}</h2>
      <p className="text-gray-700">{body}</p>
    </div>
  );
}