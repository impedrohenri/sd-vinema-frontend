import Link from "next/link";
import { getFiles, deleteFile } from "@/lib/api";

export default async function Home() {
  const files = await getFiles();

  return (
    <div className="p-6 bg-zinc-950 min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-4">Streaming App</h1>

      <Link href="/upload">
        <button className="mb-6 px-4 py-2 bg-blue-600 text-white rounded">
          Upload
        </button>
      </Link>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {files.map((f: any) => (
          <div
            key={f.name}
            className="bg-zinc-900 rounded-xl overflow-hidden shadow-lg flex flex-col"
          >
            {/* Poster neutro */}
            <div className="w-full aspect-[2/3] bg-gradient-to-br from-zinc-800 to-zinc-700 flex items-center justify-center">
              <div className="text-zinc-500 text-sm">
                no preview
              </div>
            </div>

            {/* Info */}
            <div className="p-3 flex flex-col gap-1 flex-1">
              <div className="font-semibold truncate">
                {f.name}
              </div>

              <div className="text-xs text-gray-400">
                {(f.size / 1024 / 1024).toFixed(2)} MB
              </div>

              <div className="text-xs text-gray-400">
                {new Date(f.lastModified).toLocaleDateString()}
              </div>

              {/* Buttons */}
              <div className="flex gap-2 mt-2">
                <Link href={`/player/${f.name}`} className="flex-1">
                  <button className="w-full bg-green-600 hover:bg-green-700 text-sm px-2 py-1 rounded">
                    Play
                  </button>
                </Link>

                <form
                  action={async () => {
                    "use server";
                    await deleteFile(f.name);
                  }}
                  className="flex-1"
                >
                  <button
                    type="submit"
                    className="w-full bg-red-600 hover:bg-red-700 text-sm px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </form>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}