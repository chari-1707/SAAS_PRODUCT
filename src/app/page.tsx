import Image from "next/image";

export default function Home() {
  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        DaisyUI Theme Test
      </h1>

      {/* Default theme */}
      <div className="card bg-base-100 shadow-xl p-6 mb-6">
        <h2 className="card-title">Default Theme</h2>
        <p>This uses the default light theme.</p>

        <button className="btn btn-primary mt-4">
          Primary Button
        </button>
      </div>

      {/* Cupcake theme */}
      <div
        data-theme="cupcake"
        className="card bg-base-100 shadow-xl p-6"
      >
        <h2 className="card-title">Cupcake Theme</h2>
        <p>This uses the cupcake theme.</p>

        <button className="btn btn-primary mt-4">
          Cupcake Button
        </button>
      </div>
    </main>
  );
}