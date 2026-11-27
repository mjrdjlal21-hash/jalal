export default function Home() {
  return (
    <main dir="rtl" className="min-h-screen bg-gray-50 text-gray-900">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <h1 className="text-2xl font-bold">جلال</h1>
          <nav className="flex gap-6 text-sm">
            <a href="#" className="hover:text-blue-600">خانه</a>
            <a href="#" className="hover:text-blue-600">مقالات علمی</a>
            <a href="#" className="hover:text-blue-600">درباره ما</a>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <h2 className="text-4xl font-bold md:text-6xl">پایگاه مقالات علمی جلال</h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
          مقالات، پژوهش‌ها و مطالب علمی را در یک مکان پیدا کنید.
        </p>
        <button className="mt-8 rounded-xl bg-blue-600 px-7 py-3 font-medium text-white hover:bg-blue-700">
          مشاهده مقالات
        </button>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <h3 className="mb-8 text-2xl font-bold">آخرین مقالات</h3>
        <div className="grid gap-6 md:grid-cols-3">
          {["عنوان مقاله اول", "عنوان مقاله دوم", "عنوان مقاله سوم"].map((title) => (
            <article key={title} className="rounded-2xl bg-white p-6 shadow-sm">
              <h4 className="text-xl font-bold">{title}</h4>
              <p className="mt-3 text-gray-600">
                توضیح کوتاهی درباره مقاله در این قسمت قرار می‌گیرد.
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
