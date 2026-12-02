import Link from 'next/link'

const sections = [
  {
    href: '/test/iq',
    title: 'IQ Test',
    description: 'Aqliy qobiliyatlarni baholash',
    time: '12 daqiqa',
    color: 'bg-blue-500',
    icon: '🧠',
  },
  {
    href: '/test/logic',
    title: 'Mantiqiy savollar',
    description: 'Mantiqiy fikrlash va xulosa',
    time: '10 daqiqa',
    color: 'bg-green-500',
    icon: '🤔',
  },
  {
    href: '/subjects',
    title: 'Matematika va Fizika',
    description: 'Matematika va fizika bo‘limlari',
    time: '12 daqiqa',
    color: 'bg-purple-500',
    icon: '📐',
  },
]

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-4 dark:bg-gray-900">
      <div className="w-full max-w-4xl">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
            IQ Test Platform
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
            O‘zbek tilida ishlaydigan bepul test platformasi — ro‘yxatdan
            o‘tmasdan, darhol boshlang
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {sections.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="group rounded-2xl bg-white p-6 shadow-md transition-all hover:-translate-y-1 hover:shadow-lg dark:bg-gray-800"
            >
              <div
                className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${s.color} text-2xl text-white`}
              >
                {s.icon}
              </div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                {s.title}
              </h2>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {s.description}
              </p>
              <div className="mt-3 inline-block rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                {s.time}
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center text-sm text-gray-400">
          <p>Barcha savollar A, B, C, D variantli</p>
          <p className="mt-1">
            Natijalar faqat shu sessiyada ko‘rsatiladi, saqlanmaydi
          </p>
        </div>
      </div>
    </main>
  )
}