export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="max-w-3xl text-center">
        <h1 className="mb-4 text-4xl font-bold">Xin chao! 👋</h1>
        <p className="mb-2 text-xl text-gray-700">
          Ho va ten: <strong>Nguyen Ngoc Tue Quang</strong>
        </p>
        <p className="mb-2 text-xl text-gray-700">
          MSSV: <strong>2212447</strong>
        </p>
        <p className="mb-2 text-xl text-gray-700">
          Lop: <strong>CTK46</strong>
        </p>
        <p className="mb-6 text-xl text-gray-700">
          Gioi thieu: Minh yeu thich phat trien web hien dai voi Next.js, Git
          va cac cong cu AI ho tro lap trinh.
        </p>
        <div className="rounded-lg bg-blue-100 p-4">
          <p className="text-blue-800">
            🚀 Muc tieu hoc tap: lam chu Next.js App Router va Git workflow
            chuan trong mon hoc nay.
          </p>
        </div>
      </div>
    </main>
  );
}
