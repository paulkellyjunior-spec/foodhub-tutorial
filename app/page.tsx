import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-3xl font-bold mb-4">Foodhub Tutorial Demo</h1>
      <p className="text-gray-600 mb-6">
        Learn how to create and manage discounts in the My Business Hub App.
      </p>
      <Link
        href="/tutorial"
        className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl shadow"
      >
        Go to Tutorial
      </Link>
    </main>
  );
}