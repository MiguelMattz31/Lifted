import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 py-12">
      <main className="flex flex-col items-center justify-center space-y-8 bg-white p-12 shadow rounded-xl border border-gray-100 max-w-lg w-full text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900">
          Study Productivity App
        </h1>
        <p className="text-lg text-gray-600">
          Chegou a hora de organizar seus estudos, focar e atingir suas metas diárias.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full mt-4 text-base font-medium">
          <Link
            href="/login"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-md bg-indigo-600 px-5 text-white transition-colors hover:bg-indigo-500 sm:w-1/2"
          >
            Fazer Login
          </Link>
          <Link
            href="/register"
            className="flex h-12 w-full items-center justify-center rounded-md border border-gray-300 px-5 transition-colors hover:bg-gray-50 sm:w-1/2"
          >
            Cadastrar
          </Link>
        </div>
      </main>
    </div>
  );
}
