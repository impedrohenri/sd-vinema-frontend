const API = "http://107.170.7.31:8080/api";

export async function getFiles() {
  const res = await fetch(`${API}/files`, {
    cache: "no-store",
  });
  return res.json();
}

export function getStreamUrl(name: string) {
  return `${API}/stream/${name}`;
}

export async function deleteFile(name: string) {
  await fetch(`${API}/delete/${name}`, {
    method: "DELETE",
  });
}

export async function uploadFile(file: File) {
  const form = new FormData();
  form.append("file", file);

  await fetch(`${API}/upload`, {
    method: "POST",
    body: form,
  });
}