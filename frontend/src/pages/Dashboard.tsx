import { useEffect, useState } from 'react'
import { apiFunction } from '../util/apiFunction';
import Api from '../lib/Api';
import type { AssetInterface, AssetShareInterface } from '../types/asset.type';
import toast from 'react-hot-toast';
import { decryptFile, encryptFile } from '@time-file/browser-file-crypto';
import Navbar from '../components/Navbar';
import {
  Upload,
  Lock,
  Unlock,
  FileText,
  Download,
  Trash2,
  X,
  Plus,
  FolderOpen,
  Loader2,
  ShieldCheck,
  ShieldAlert,
  EyeOff,
  Eye,
  Share,
  Link2,
  AlertCircle,
  Copy,
  Clock,
  RefreshCw,
  Share2,
} from "lucide-react";
import { IsExpired, utcToIndian } from '../util/time';
import { getFileExtension } from '../util/file';

const PASSWORD_KEY = "_password_1"
const MAX_ASSET_SIZE = 5520000;



function Dashboard() {
  const [assets, setAssets] = useState<AssetInterface[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [wantEncrypt, setWantEncrypt] = useState<boolean>(false);
  const [uploadFileStatus, setUploadFileStatus] = useState<boolean>(false);
  const [downloadFileStatus, setDownloadFileStatus] = useState<boolean>(false);
  const [sharedAsset, setSharedAsset] = useState<AssetShareInterface | null>(null);
  const [assetId, setAssetId] = useState<string>("");

  const shareUrl = sharedAsset ? `${window.location.origin}/shared/${sharedAsset.token}` : '';
  const expired = sharedAsset ? IsExpired(sharedAsset.expiresIn) : false;
  const [Modal, setModal] = useState<{ type: "share" | "upload", status: boolean }>({
    type: "share", status: false
  });


  const [showPassword, setShowPassword] = useState(false);

  const [password, setPassword] = useState<string>(() => localStorage.getItem(PASSWORD_KEY) ?? "");
  const [passwordInputs, setPasswordInputs] = useState<string>("");

  const [filename, setFileName] = useState<string>("");
  const closeAll = () => {
    setModal({ type: "upload", status: false });
    setFile(null);
    setFileName("");
    setWantEncrypt(false);
  }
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
        // onProgress: ({ phase, progress }) => console.log(`${phase}: ${progress}%`)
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
      a.download = `${name}.${getFileExtension(url)}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(newUrl);
    }

  }, setDownloadFileStatus)
  const shareAssetCreate = apiFunction(async () => {
    const res = await Api.post(`/api/asset/share/${assetId}`);
    if (res.status === 201) {
      toast.success("Share Link Generated");
      setSharedAsset(res.data.data)
    }
  })
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast.success("Link copied to clipboard");
    } catch (_) {
      toast.error("Failed to copy link");
    }
  };
  const deleteShareAsset = apiFunction(async () => {
    setSharedAsset(null);
    await Api.delete(`/api/asset/share/${sharedAsset?._id}`);
  })
  const deleteFile = apiFunction(async (a: AssetInterface) => {
    setAssets(assets.filter((asset) => asset._id != a._id));
    await Api.delete(`/api/asset/${a._id}`);
  }, undefined, () => {
    loadData()
  })
  const uploadFile = apiFunction(async (e: any) => {
    e.preventDefault();
    if (!password) {
      setPassword(passwordInputs);
      localStorage.setItem(PASSWORD_KEY, passwordInputs)
    }

    if (!file) return;
    const formData = new FormData();
    formData.append("name", filename);
    if (wantEncrypt) {
      let key = password || passwordInputs;
      const encrypted = await encryptFile(file, {
        password: key,
        // onProgress: ({ phase, progress }) => {
        //   console.log(`${phase}: ${progress}%`
        //   )
        // }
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
      closeAll();
      loadData();
    }
  }, setUploadFileStatus)
  // const uploadFile = apiFunction(async (e: any) => {
  //   e.preventDefault();
  //   if (!password) {
  //     setPassword(passwordInputs);
  //     localStorage.setItem(PASSWORD_KEY, passwordInputs)
  //   }
  //   if (!file) return;
  //   const res = await Api.post("/api/asset/generate-key");
  //   if (res.status === 201) {
  //     console.log(res.data.data)
  //     const { signature, timestamp, folder, cloudName, apiKey } =res.data.data;
  //     const formData = new FormData();
  //     formData.append('file', file);
  //     formData.append('api_key', apiKey);
  //     formData.append('timestamp', `${timestamp}`);
  //     formData.append('signature', signature);
  //     formData.append('folder', folder); 
  //     const uploadRes = await fetch(
  //       `https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`,
  //       {
  //         method: 'POST',
  //         body: formData,
  //       })
  //   }
  // }, setUploadFileStatus)
  const loadData = apiFunction(async () => {
    const res = await Api.get("/api/asset");
    if (res.status === 200) {
      setAssets(res.data.data)
    }
  })
  const loadShareData = apiFunction(async () => {
    const res = await Api.get(`/api/asset/share/get/${assetId}`, {
      validateStatus: () => true
    });
    if (res.status === 200) {
      setSharedAsset(res.data.data)
    }
    else if (res.status === 404) {
      setSharedAsset(null);
    }
  })
  useEffect(() => {
    if (Modal.type === "share" && Modal.status && assetId)
      loadShareData()
  }, [Modal])
  useEffect(() => {
    loadData()
  }, [])
  return (
    <div

      className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F] font-sans antialiased selection:bg-blue-500 selection:text-white">
      <Navbar />

      <main className="max-w-5xl mx-auto px-6 py-10">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-[#1D1D1F]">
              Vault Storage
            </h1>
            <p className="text-sm text-[#86868B] mt-1">
              Manage, encrypt, and access your files securely.
            </p>
          </div>

          {assets.length != 20 && <button
            onClick={() => setModal({ status: true, type: "upload" })}
            className="inline-flex items-center justify-center gap-2 bg-[#0071E3] hover:bg-[#0077ED] active:scale-[0.98] text-white text-sm font-medium px-5 py-2.5 rounded-full shadow-sm transition-all duration-200 cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            Upload File
          </button>}
        </div>

        {assets.length === 0 ? (
          <div className="bg-white/80 backdrop-blur-xl border border-black/[0.06] rounded-3xl p-6 sm:p-16 text-center shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-col items-center justify-center">
            <div className="w-16 h-16 rounded-2xl bg-[#F5F5F7] flex items-center justify-center mb-5 text-[#86868B]">
              <FolderOpen className="w-8 h-8 stroke-[1.5]" />
            </div>
            <h3 className="text-lg font-semibold text-[#1D1D1F]">
              No files uploaded yet
            </h3>
            <p className="text-sm text-[#86868B] max-w-sm mt-1.5 mb-6">
              Your vault is currently empty. Upload a file to store it safely or
              encrypt it with end-to-end protection.
            </p>
            <button
              onClick={() => setModal({ status: true, type: "upload" })}
              className="inline-flex items-center gap-2 bg-[#1D1D1F]
               hover:bg-black/80 active:scale-[0.98] text-white 
             text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition-all cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              Upload your first file
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-black/[0.06] shadow-[0_2px_12px_rgba(0,0,0,0.03)] overflow-hidden divide-y divide-black/[0.05]">
            {assets.map((a) => (
              <div
                key={a._id}
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 hover:bg-[#F5F5F7]/60 transition-colors duration-150"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-11 h-11 rounded-2xl bg-[#0071E3]/10 text-[#0071E3] flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-[#1D1D1F] truncate">
                        {a.name || "Untitled File"}
                      </p>
                      {a.extension ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                          <Lock className="w-3 h-3" />
                          Encrypted
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-gray-100 text-[#86868B]">
                          <Unlock className="w-3 h-3" />
                          Standard
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#86868B] truncate mt-0.5">
                      Type: {a.type.toUpperCase()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    disabled={downloadFileStatus}
                    onClick={() => downloadFile(a)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download
                  </button>
                  <button
                    onClick={() => { setModal({ status: true, type: "share" }); setAssetId(a._id) }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium bg-[#F5F5F7] hover:bg-[#E8E8ED] active:scale-[0.98] text-[#1D1D1F] disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer"
                  >
                    <Share className="w-3.5 h-3.5" />
                    Share
                  </button>
                  <button
                    onClick={() => deleteFile(a)}
                    title="Delete file"
                    className="p-2 rounded-full text-[#86868B] hover:text-[#FF3B30] hover:bg-[#FF3B30]/10 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      {Modal.status && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center
           justify-center 
         p-0 sm:p-4 bg-black/30 backdrop-blur-md animate-fadeIn"
        >
          <div
            className="w-full max-w-md bg-white/95 backdrop-blur-2xl 
            rounded-b-none
            sm:rounded-b-3xl
            rounded-t-3xl border border-white/40 shadow-[0_24px_48px_rgba(0,0,0,0.16)] p-6 sm:p-7 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-semibold tracking-tight text-[#1D1D1F]">
                  {Modal.type === "upload" ? `Upload Asset` : `Manage Share`}
                </h2>
                <p className="text-xs text-[#86868B] mt-0.5">
                  {Modal.type === "upload"
                    ? "Choose a file to upload and configure its security settings"
                    : "Manage sharing configure settings"}
                </p>
              </div>
              <button
                onClick={() => closeAll()}
                disabled={uploadFileStatus}
                className="w-8 h-8 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] flex items-center justify-center text-[#86868B] hover:text-[#1D1D1F] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {Modal.type === "upload" ?
              <>
                <form onSubmit={uploadFile} className="space-y-5">
                  <div>
                    <label className="block text-xs font-medium text-[#86868B] uppercase tracking-wider mb-2">
                      Select File
                    </label>
                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-black/15 hover:border-[#0071E3] rounded-2xl bg-[#F5F5F7]/60 hover:bg-[#0071E3]/[0.03] transition-all cursor-pointer px-4 text-center">
                      <Upload className="w-6 h-6 text-[#0071E3] mb-2" />
                      <span className="text-sm font-medium text-[#1D1D1F] truncate max-w-full">
                        {file ? file.name : "Click to choose a file"}
                      </span>
                      <span className="text-xs text-[#86868B] mt-0.5">
                        {file
                          ? `${(file.size / 1024).toFixed(1)} KB`
                          : "Any document, image, or archive"}
                      </span>
                      <input
                        type="file"
                        required
                        className="hidden"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            const selectedFile = e.target.files[0];
                            if (selectedFile.size > MAX_ASSET_SIZE) {
                              toast.error("Upto 5 MB Allowed")
                              return;
                            }
                            setFile(selectedFile);
                            setFileName(selectedFile.name.split(".")[0]);
                          }
                        }}
                      />
                    </label>
                  </div>

                  <div>
                    <label
                      htmlFor="filename_input"
                      className="block text-xs font-medium text-[#86868B] uppercase tracking-wider mb-2"
                    >
                      Display Name
                    </label>
                    <input
                      id="filename_input"
                      type="text"
                      required
                      placeholder="Enter file name..."
                      value={filename}
                      minLength={1}
                      onChange={(e) => setFileName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F5F5F7] border border-transparent focus:border-[#0071E3] focus:bg-white focus:outline-none text-sm text-[#1D1D1F] transition-all"
                    />
                  </div>

                  <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F5F5F7]">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center text-[#0071E3] shadow-xs">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <label
                          htmlFor="want_encrypt"
                          className="text-sm font-medium text-[#1D1D1F] block cursor-pointer"
                        >
                          Encrypt File
                        </label>
                        <span className="text-[11px] sm:text-xs text-[#86868B]">
                          Protect contents before uploading
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={wantEncrypt}
                      onClick={() => setWantEncrypt(!wantEncrypt)}
                      className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${wantEncrypt ? "bg-[#34C759]" : "bg-[#E5E5EA]"
                        }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${wantEncrypt ? "translate-x-5" : "translate-x-0"
                          }`}
                      />
                    </button>
                    <input
                      type="checkbox"
                      id="want_encrypt"
                      checked={wantEncrypt}
                      onChange={() => setWantEncrypt(!wantEncrypt)}
                      className="hidden"
                    />
                  </div>
                  {(wantEncrypt && !password) && <div>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        required
                        minLength={6}
                        maxLength={30}
                        placeholder="Enter encryption / decryption password"
                        value={passwordInputs}
                        onChange={(e) => setPasswordInputs(e.target.value)}
                        className="w-full pl-4 pr-11 py-3 rounded-2xl bg-[#F5F5F7] border border-transparent focus:border-[#0071E3] focus:bg-white focus:outline-none text-sm text-[#1D1D1F] placeholder:text-[#86868B] transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#86868B] hover:text-[#1D1D1F] transition-colors cursor-pointer"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    <div className="flex items-start gap-2 mt-2.5 px-1 text-xs text-[#86868B] leading-relaxed">
                      <ShieldAlert className="w-4 h-4 text-[#FF9F0A] shrink-0 mt-0.5" />
                      <p>
                        You only need to enter this password once. It's saved in this browser. If it's lost or cleared, your encrypted files can't be decrypted.
                      </p>
                    </div>
                  </div>}
                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => closeAll()}
                      disabled={uploadFileStatus}
                      className="flex-1 py-2.5 px-4 rounded-full text-sm font-medium bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      disabled={uploadFileStatus}
                      type="submit"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full text-sm font-medium bg-[#0071E3] hover:bg-[#0077ED] disabled:opacity-50 text-white shadow-sm transition-all cursor-pointer"
                    >
                      {uploadFileStatus ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Uploading...
                        </>
                      ) : (
                        "Upload"
                      )}
                    </button>
                  </div>
                </form>
              </> : <>{sharedAsset ? (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                        <Link2 className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-[15px] font-semibold text-gray-900 tracking-tight">
                          Public Share Link
                        </h3>
                        <p className="text-xs text-gray-500">
                          Anyone with this link can view
                        </p>
                      </div>
                    </div>

                    {expired ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-50 text-red-600 border border-red-100">
                        <AlertCircle className="w-3.5 h-3.5" />
                        Expired
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-600 border border-emerald-100">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Active
                      </span>
                    )}
                  </div>

                  <div
                    onClick={handleCopy}
                    title="Click to copy link"
                    className="group relative flex items-center justify-between gap-3 p-3 bg-gray-50/90 hover:bg-gray-100/80 border border-gray-200/80 rounded-xl cursor-pointer transition-all duration-150 active:scale-[0.99]"
                  >
                    <p className="text-sm text-gray-700 font-mono truncate select-all">
                      {shareUrl}
                    </p>
                    <button
                      type="button"
                      className="shrink-0 p-1.5 text-gray-500 group-hover:text-gray-900 bg-white rounded-lg shadow-xs border border-gray-200/60 transition-colors"
                    >

                      <Copy className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 text-xs px-1">
                    {expired ? (
                      <p className="text-red-600 font-medium flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        This link has expired. Regenerate a new one to continue sharing.
                      </p>
                    ) : (
                      <p className="text-gray-500 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                        Expires on <span className="font-medium text-gray-700">{utcToIndian(sharedAsset.expiresIn)}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2 border-t border-gray-100 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={deleteShareAsset}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-red-600 bg-red-50/70 hover:bg-red-100/80 rounded-xl transition-all duration-150 active:scale-[0.98]"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </button>

                    <button
                      type="button"
                      onClick={shareAssetCreate}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 shadow-xs rounded-xl transition-all duration-150 active:scale-[0.98]"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Regenerate
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-6 px-2 space-y-4">
                  <div className="w-12 h-12 bg-gray-100 text-gray-600 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
                    <Share2 className="w-5 h-5" />
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-[15px] font-semibold text-gray-900 tracking-tight">
                      Not Shared Yet
                    </h3>
                    <p className="text-xs text-gray-500 max-w-[240px] mx-auto leading-relaxed">
                      Create a secure, shareable link to grant temporary access to this asset.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={shareAssetCreate}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-full shadow-sm transition-all duration-150 active:scale-[0.97]"
                  >
                    <Link2 className="w-4 h-4" />
                    Create Share Link
                  </button>
                </div>
              )}</>}
          </div>
        </div>
      )}

    </div>
  )
}

export default Dashboard