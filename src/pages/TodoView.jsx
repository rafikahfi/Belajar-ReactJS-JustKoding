import TitleHeader from "../components/TitleHeader";

export default function TodoView() {
  return (
    <>
      <TitleHeader title="Todo" />
      <div className="grid gap-6 mb-6 grid-cols-2">
        {/* Tambah Form Todo */}
        <div className="border border-gray-300 p-3 rounded-2xl">
          <h2 className="text-2xl text-center font-semibold my-3">Tambah Todo</h2>
          <form>
            <div className="mb-6">
              <label htmlFor="title" className="block mb-2 font-medium">
                Title
              </label>
              <input id="title" type="text" className="w-full block p-2 bg-gray-50 border border-gray-300 rounded-lg" />
            </div>
            <div className="mb-6">
              <label htmlFor="body" className="block mb-2 font-medium">
                Body
              </label>
              <input id="body" type="text" className="w-full block p-2 bg-gray-50 border border-gray-300 rounded-lg" />
            </div>
            <div className="mb-6">
              <button
                id="body"
                type="submit"
                className="w-full block p-2 bg-orange-200 border border-gray-300 rounded-lg cursor-pointer hover:bg-orange-600 hover:text-white"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
        {/* Table Todo */}
        <div className="border border-gray-300 p-3 rounded-2xl">
          <h2 className="text-2xl text-center font-semibold my-3">Table Todo</h2>
          <table className="w-full text-sm text-left">
            <thead className="bg-orange-200 uppercase text-center">
              <tr>
                <th scope="col" className="px-6 py-3">
                  No
                </th>
                <th scope="col" className="px-6 py-3">
                  Title
                </th>
                <th scope="col" className="px-6 py-3">
                  Body
                </th>
              </tr>
            </thead>
            <tbody className="bg-orange-50 text-center">
              <tr>
                <td className="px-6 py-3">1</td>
                <td className="px-6 py-3">Bangun Tidur</td>
                <td className="px-6 py-3">Salat Subuh</td>
              </tr>
              <tr>
                <td className="px-6 py-3">2</td>
                <td className="px-6 py-3">Olahraga</td>
                <td className="px-6 py-3">Lari di Dekat Rumah</td>
              </tr>
              <tr>
                <td className="px-6 py-3">3</td>
                <td className="px-6 py-3">Nyari Gawe dan Belajar</td>
                <td className="px-6 py-3">Ngoding</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
