import React, { useEffect, useState } from 'react'
import { apiFunction } from '../util/apiFunction';
import Api from '../lib/Api';
import type { AssetInterface } from '../types/asset.type';
import toast from 'react-hot-toast';

function Dashboard() {
  const [assets, setAssets] = useState<AssetInterface[]>([]);
  const [file, setFile] = useState<Blob | null>(null);
  const UploadFile = apiFunction(async (e: any) => {
    e.preventDefault();
    if (!file) return;
    const formData = new FormData();
    formData.append("name", `newFile-${Date.now()}`)
    formData.append("__file__", file)
    const res = await Api.post("/api/asset", formData);
    if (res.status === 201) {
      toast.success("File Upload Success");
      setTimeout(() => {

        location.reload()
      }, 2000);
    }

  })

  useEffect(() => {
    apiFunction(async () => {
      const res = await Api.get("/api/asset");
      if (res.status === 200) {
        setAssets(res.data.data)
      }
    })()
  }, [])
  return (
    <div>
      <form onSubmit={UploadFile}>
        <input type="file" onChange={(e) => { setFile(e.target.files![0]) }} />
        <button type="submit">Submit</button>
      </form>
      {assets.map((a) => (<p>

        {JSON.stringify(a)}
      </p>))}

    </div>
  )
}

export default Dashboard