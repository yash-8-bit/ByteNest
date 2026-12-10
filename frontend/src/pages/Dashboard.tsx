import { useEffect, useState } from 'react'
import { apiFunction } from '../util/apiFunction';
import Api from '../lib/Api';
import type { AssetInterface } from '../types/asset.type';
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
} from "lucide-react";
function getFileExtension(filename: string) {
  const lastDotIndex = filename.lastIndexOf('.');
  if (lastDotIndex <= 0) {
    return '';
  }
  return filename.slice(lastDotIndex + 1);
}

const PASSWORD_KEY = "_password_1"

function Dashboard() {
  const [assets, setAssets] = useState<AssetInterface[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [wantEncrypt, setWantEncrypt] = useState<boolean>(false);
  const [uploadFileStatus, setUploadFileStatus] = useState<boolean>(false);
  const [downloadFileStatus, setDownloadFileStatus] = useState<boolean>(false);


  const [isModalOpen, setIsModalOpen] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  const [password, setPassword] = useState<string>(() => localStorage.getItem(PASSWORD_KEY) ?? "");
  const [passwordInputs, setPasswordInputs] = useState<string>("");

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
      a.download = `${name}.${getFileExtension(name)}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(newUrl);
    }

  }, setDownloadFileStatus)
  const deleteFile = apiFunction(async (a: AssetInterface) => {
    setAssets(assets.filter((a) => a._id != a._id));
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
      setIsModalOpen(false);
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
    <div
      style={{ fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif" }}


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
            onClick={() => setIsModalOpen(true)}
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
              onClick={() => setIsModalOpen(true)}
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
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center
           justify-center 
         p-0 sm:p-4 bg-black/30 backdrop-blur-md animate-fadeIn"
        >
          <div
            className="w-full max-w-md bg-white/95 backdrop-blur-2xl rounded-3xl border border-white/40 shadow-[0_24px_48px_rgba(0,0,0,0.16)] p-6 sm:p-7 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-semibold tracking-tight text-[#1D1D1F]">
                  Upload Asset
                </h2>
                <p className="text-xs text-[#86868B] mt-0.5">
                  Choose a file and configure security settings
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                disabled={uploadFileStatus}
                className="w-8 h-8 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] flex items-center justify-center text-[#86868B] hover:text-[#1D1D1F] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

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
                  onClick={() => setIsModalOpen(false)}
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
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard