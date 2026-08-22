"use client";

import { useEffect, useState } from "react";
import { fetchNfts } from "@/lib/alchemy";

export default function NftGrid({ address }) {
  const [nfts, setNfts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const result = await fetchNfts(address);
        setNfts(result);
      } catch (err) {
        console.error(err);
        setError("Couldn't fetch NFTs for this address.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [address]);

  if (loading) return <p className="mt-8 text-gray-500">Loading NFTs...</p>;
  if (error) return <p className="mt-8 text-red-500">{error}</p>;
  if (nfts.length === 0)
    return <p className="mt-8 text-gray-500">No NFTs found for this address.</p>;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-8 w-full max-w-5xl">
      {nfts.map((nft, i) => {
        const image = nft.image?.cachedUrl || nft.image?.originalUrl;
        return (
          <div key={i} className="border border-gray-200 rounded-lg overflow-hidden shadow-sm">
            {image ? (
              <img src={image} alt={nft.name || "NFT"} className="w-full h-40 object-cover" />
            ) : (
              <div className="w-full h-40 bg-gray-100 flex items-center justify-center text-gray-400 text-sm">
                No image
              </div>
            )}
            <div className="p-3">
              <p className="text-sm font-medium truncate">{nft.name || "Unnamed"}</p>
              <p className="text-xs text-gray-500 truncate">{nft.contract?.name}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}