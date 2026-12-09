import { useEffect, useState } from 'react'
import { apiFunction } from '../util/apiFunction';
import Api from '../lib/Api';
import type { AssetInterface } from '../types/asset.type';
import toast from 'react-hot-toast';
import { decryptFile, encryptFile } from '@time-file/browser-file-crypto';

function getFileExtension(filename: string) {
  const lastDotIndex = filename.lastIndexOf('.');
  if (lastDotIndex <= 0) {
    return '';
  }
  return filename.slice(lastDotIndex + 1);
}

function Dashboard() {
  const [assets, setAssets] = useState<AssetInterface[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [wantEncrypt, setWantEncrypt] = useState<boolean>(false);
  const [uploadFileStatus, setUploadFileStatus] = useState<boolean>(false);
  const [downloadFileStatus, setDownloadFileStatus] = useState<boolean>(false);

  const [password, setPassword] = useState<string>("my-secret-password");
  const [filename, setFileName] = useState<string>("");
  const downloadFile = apiFunction(async (asset: AssetInterface) => {
    const { url, extension, name } = asset;
    const fileData = await fetch(url, {
      method: "GET"
    })
    if (!fileData.ok) {
      toast.error("The file URL is not available.")
      return;
    }
    const a = document.createElement("a");
    if (extension) {
      const decrypted = await decryptFile(await fileData.arrayBuffer(), {
        password,
        onProgress: ({ phase, progress }) => console.log(`${phase}: ${progress}%`)
      });
      const newUrl = URL.createObjectURL(decrypted);
      a.href = newUrl;
      a.download = `${name}${extension ? `.${extension}` : ""}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(newUrl);
    }
    else {
      const newUrl = URL.createObjectURL(await fileData.blob());
      a.href = newUrl;
      a.download = `${name}.${getFileExtension(name)}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(newUrl);
    }

  }, setDownloadFileStatus)
  const deleteFile = apiFunction(async (id: string) => {
    const res = await Api.delete(`/api/asset/${id}`);
    if (res.status === 200) {
      toast.success("Delete Success");
      setAssets(assets.filter((a) => a._id != id));
    }
  })
  const uploadFile = apiFunction(async (e: any) => {
    e.preventDefault();
    if (!file) return;
    const formData = new FormData();
    formData.append("name", filename);
    if (wantEncrypt) {
      const encrypted = await encryptFile(file, {
        password,
        onProgress: ({ phase, progress }) => console.log(`${phase}: ${progress}%`)
      });
      formData.append("__file__", encrypted);
      formData.append("extension", getFileExtension(file.name));
    }
    else {
      formData.append("__file__", file);
    }
    const res = await Api.post("/api/asset", formData);
    if (res.status === 201) {
      toast.success("File Upload Success");
      loadData();
    }
  }, setUploadFileStatus)
  const loadData = apiFunction(async () => {
    const res = await Api.get("/api/asset");
    if (res.status === 200) {
      setAssets(res.data.data)
    }
  })
  useEffect(() => {
    loadData()
  }, [])
  return (
    <div>
      <form onSubmit={uploadFile}>
        <input type="file" onChange={(e) => {
          const file = e.target.files![0];
          setFile(file);
          setFileName(file.name.split(".")[0])
        }}
        />
        <input type="checkbox" id="want_encrypt" checked={wantEncrypt}
          onChange={() => {
            setWantEncrypt(!wantEncrypt)
          }}
        />
        <label htmlFor="want_encrypt">Encrypt The File</label>
        <input type="text" value={filename} onChange={(e) => setFileName(e.target.value)} />
        <button disabled={uploadFileStatus} type="submit">Submit</button>
      </form>
      {assets.map((a) => (<p>
        {JSON.stringify(a)}
        <button onClick={() => deleteFile(a._id)}>Delete</button>
        <button disabled={downloadFileStatus} onClick={() => downloadFile(a)}>download</button>
      </p>))}

    </div>
  )
}

export default Dashboard