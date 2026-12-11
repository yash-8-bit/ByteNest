import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { apiFunction } from '../util/apiFunction';
import Api from '../lib/Api';
import type { AssetSharedInterface } from '../types/asset.type';
import { getFileExtension } from '../util/file';
import toast from 'react-hot-toast';
import {
    FileText,
    Image as ImageIcon,
    Film,
    Music,
    Archive,
    File,
    Lock,
    Unlock,
    Download,
    CheckCircle2,
    Loader2,
    ArrowUpRight,
    Link2Off,
} from "lucide-react";
import { utcToIndian } from '../util/time';
import Navbar from '../components/Navbar';

export default function SharedAsset() {
    const { token } = useParams();
    const [data, setData] = useState<AssetSharedInterface | null>(null);
    const [isDownloading, setIsDownloading] = useState(false);
    const downloadFile = apiFunction(async () => {
        if (!data) return;
        const { url, extension, name } = data.assetId;
        const fileData = await fetch(url, {
            method: "GET"
        })
        if (!fileData.ok) {
            toast.error("The file URL is not available.")
            return;
        }
        const a = document.createElement("a");
        const newUrl = URL.createObjectURL(await fileData.blob());
        a.href = newUrl;
        a.download = extension ? `${name}` : `${name}.${getFileExtension(url)}`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(newUrl);
    }, setIsDownloading)
    const loadData = apiFunction(async () => {
        const res = await Api.get(`/api/asset/share/${token}`, {
            withCredentials: false,
            validateStatus: () => true
        });
        if (res.status === 200) {
            setData(res.data.data)
        }
    })
    const [downloadSuccess, setDownloadSuccess] = useState(false);

    const handleDownloadClick = async () => {
        if (isDownloading) return;
        await downloadFile();
        setDownloadSuccess(true);
        setTimeout(() => setDownloadSuccess(false), 3000);
    };
    useEffect(() => {
        loadData()
    }, [])
    if (!data) {
        return (
            <>
                <Navbar />
                <div className="min-h-screen w-full bg-[#F5F5F7] text-[#1D1D1F] flex flex-col items-center justify-center p-6 antialiased selection:bg-[#0071E3]/15 selection:text-[#0071E3]">
                    <main className="w-full max-w-[400px] rounded-[28px] bg-white border border-black/[0.06] shadow-[0_2px_12px_rgba(0,0,0,0.03),0_20px_40px_-15px_rgba(0,0,0,0.05)] p-8 sm:p-9 text-center">
                        <div className="w-[72px] h-[72px] rounded-[20px] bg-[#F5F5F7] border border-black/[0.04] flex items-center justify-center mx-auto mb-5">
                            <Link2Off className="w-8 h-8 stroke-[1.5] text-[#86868B]" />
                        </div>

                        <h1 className="text-[21px] font-semibold tracking-[-0.022em] text-[#1D1D1F] leading-tight">
                            Link Expired or Broken
                        </h1>

                        <p className="mt-2 text-[13.5px] text-[#86868B] leading-relaxed px-1">
                            This share link may have expired, been removed, or is invalid. Ask the sender for a new link or share your own file.
                        </p>

                        <div className="mt-7">
                            <Link
                                to="/"
                                className="w-full h-[46px] rounded-[14px] bg-[#0071E3] hover:bg-[#0077ED] text-white font-medium text-[14.5px] tracking-[-0.01em] flex items-center justify-center gap-1.5 transition-all duration-200 active:scale-[0.985]"
                            >
                                <span>Try Drop Fest</span>
                                <ArrowUpRight className="w-4 h-4 stroke-[2]" />
                            </Link>
                        </div>
                    </main>
                </div>
            </>
        );
    }
    const isEncrypted = Boolean(data.assetId.extension);
    const fileType = data.assetId.type?.toLowerCase() || "";
    const renderFileIcon = () => {
        const baseClass = "w-9 h-9 stroke-[1.5]";
        if (fileType.includes("image"))
            return <ImageIcon className={`${baseClass} text-[#0071E3]`} />;
        if (fileType.includes("video"))
            return <Film className={`${baseClass} text-[#5E5CE6]`} />;
        if (fileType.includes("audio"))
            return <Music className={`${baseClass} text-[#FF2D55]`} />;
        if (fileType.includes("zip") || fileType.includes("archive") || fileType.includes("rar"))
            return <Archive className={`${baseClass} text-[#FF9500]`} />;
        if (fileType.includes("pdf") || fileType.includes("text") || fileType.includes("doc"))
            return <FileText className={`${baseClass} text-[#0071E3]`} />;
        return <File className={`${baseClass} text-[#1D1D1F]`} />;
    };

    return (
        <>
            <Navbar />

            <div className="min-h-screen w-full bg-[#F5F5F7] text-[#1D1D1F] flex flex-col items-center justify-center p-6 antialiased selection:bg-[#0071E3]/15 selection:text-[#0071E3]">

                <main className="w-full max-w-[400px] rounded-[28px] bg-white border border-black/[0.06] shadow-[0_2px_12px_rgba(0,0,0,0.03),0_20px_40px_-15px_rgba(0,0,0,0.05)] p-8 sm:p-9">

                    <div className="flex flex-col items-center text-center">
                        <div className="w-[76px] h-[76px] rounded-[22px] bg-[#F5F5F7] border border-black/[0.04] flex items-center justify-center mb-5">
                            {renderFileIcon()}
                        </div>

                        <h1 className="text-[21px] font-semibold tracking-[-0.022em] text-[#1D1D1F] leading-tight break-all max-w-full">
                            {data.assetId.name}
                        </h1>

                        <div className="mt-2 flex items-center justify-center gap-1.5 text-[13px] font-medium text-[#86868B]">
                            <span>{data.assetId.type || "Document"}</span>
                            <span>•</span>
                            <span className="inline-flex items-center gap-1 text-[#6E6E73]">
                                {isEncrypted ? (
                                    <>
                                        <Lock className="w-3 h-3 stroke-[2]" />
                                        <span>Encrypted</span>
                                    </>
                                ) : (
                                    <>
                                        <Unlock className="w-3 h-3 stroke-[2]" />
                                        <span>Decrypted</span>
                                    </>
                                )}
                            </span>
                        </div>
                    </div>

                    <div className="mt-7 rounded-2xl bg-[#F5F5F7]/70 border border-black/[0.04] divide-y divide-black/[0.06]">
                        <div className="flex items-center justify-between px-4 py-3 text-[13px]">
                            <span className="text-[#86868B]">Shared by</span>
                            <span className="font-medium text-[#1D1D1F] truncate max-w-[190px]">
                                {data.assetId.UserId?.name || "Unknown Sender"}
                            </span>
                        </div>

                        <div className="flex items-center justify-between px-4 py-3 text-[13px]">
                            <span className="text-[#86868B]">Expires</span>
                            <span className="font-medium text-[#1D1D1F] tabular-nums">
                                {utcToIndian(data.expiresIn)}
                            </span>
                        </div>
                    </div>

                    <div className="mt-7">
                        <button
                            type="button"
                            disabled={isDownloading}
                            onClick={handleDownloadClick}
                            className={`w-full h-[48px] rounded-[14px] font-medium text-[15px] tracking-[-0.01em] text-white flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.985] disabled:opacity-50 disabled:cursor-not-allowed ${downloadSuccess
                                ? "bg-[#34C759]"
                                : "bg-[#0071E3] hover:bg-[#0077ED]"
                                }`}
                        >
                            {isDownloading ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    <span>Preparing...</span>
                                </>
                            ) : downloadSuccess ? (
                                <>
                                    <CheckCircle2 className="w-4 h-4 stroke-[2]" />
                                    <span>Downloaded</span>
                                </>
                            ) : (
                                <>
                                    <Download className="w-4 h-4 stroke-[2]" />
                                    <span>Download</span>
                                </>
                            )}
                        </button>
                    </div>

                    <p className="mt-4 text-center text-[11.5px] text-[#86868B] leading-[1.45] px-2">
                        {isEncrypted
                            ? "Encrypted File"
                            : "Decypted File"}
                    </p>
                </main>
            </div>
        </>
    );
}