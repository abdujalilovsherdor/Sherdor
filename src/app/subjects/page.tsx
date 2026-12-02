import Link from 'next/link'

export default function SubjectsPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-4 dark:bg-gray-900">
      <div className="w-full max-w-2xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Matematika va Fizika
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Bo‘limni tanlang
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <Link
            href="/test/math"
            className="group rounded-2xl bg-white p-8 shadow-md transition-all hover:-translate-y-1 hover:shadow-lg dark:bg-gray-800"
          >
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-500 text-3xl text-white">
              📐
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Matematika
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Algebra, geometriya, trigonometriya
            </p>
            <div className="mt-3 inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
              12 daqiqa
            </div>
          </Link>

          <Link
            href="/test/physics"
            className="group rounded-2xl bg-white p-8 shadow-md transition-all hover:-translate-y-1 hover:shadow-lg dark:bg-gray-800"
          >
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500 text-3xl text-white">
              ⚛️
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Fizika
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Mexanika, elektr, optika, issiqlik
            </p>
            <div className="mt-3 inline-block rounded-full bg-purple-100 px-3 py-1 text-xs font-medium text-purple-700 dark:bg-purple-900/40 dark:text-purple-300">
              12 daqiqa
            </div>
          </Link>
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/"
            className="text-sm text-gray-500 underline hover:text-gray-700 dark:hover:text-gray-300"
          >
            ← Bosh sahifaga qaytish
          </Link>
        </div>
      </div>
    </main>
  )
}