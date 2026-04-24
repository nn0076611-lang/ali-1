import Image from "next/image";

export default function Home() {
  return (
    <div className="text-center p-6">
      <h1 className="text-3xl font-bold mb-4">Welcome to FoodieSpot</h1>

      <Image
        src="/food.jpg"
        alt="Food"
        width={500}
        height={300}
        className="mx-auto rounded-lg"
      />

      <p className="mt-4 text-gray-600">
        Delicious food delivered to your door. Fresh, tasty & fast!
      </p>
    </div>
  );
}